#!/usr/bin/env python3
"""
Solarium Modern Glass Conservatory Natatorium (solarium-2134255688)
Parametric CadQuery / OpenCASCADE CAD Generator (Cantus Engineering v2.0 E6)

Generates:
  1. Lossless STEP AP242 Engineering Assemblies:
     - mfg/solarium_curtainwall_thermal_break_node.step
     - mfg/solarium_arch_hinge_clevis_2205.step
     - mfg/solarium_floor_slot_diffuser_316l.step
  2. OpenCASCADE Round-Trip Verification Report:
     - mfg/step_verify.json
  3. 100% Watertight 3D-Printable Models (<= 256x256x256 mm bed):
     - mfg/solarium_1to100_vault_teaching.stl & .3mf
     - mfg/solarium_1to2_thermal_break_node.stl & .3mf
"""
from __future__ import annotations

import argparse
import json
import math
import struct
import zipfile
from pathlib import Path
from typing import Dict, List, Tuple

import cadquery as cq
import numpy as np

# =============================================================================
# TOP-LEVEL PARAMETRIC ENGINEERING VARIABLES (Synced with UI Tab 2)
# =============================================================================
SPAN_M: float = 16.18            # Clear vault span X (m)
RISE_M: float = 3.39             # Elliptical arch rise f (m); H_spring=10.81 m, H_crown=14.20 m
ARCH_H_MM: float = 260.0         # Primary Q355D arch box girder height (mm)
ARCH_W_MM: float = 160.0         # Primary Q355D arch box girder width (mm)
MULLION_DEPTH_MM: float = 180.0  # Thermally-broken 6063-T6 curtain wall mullion depth (mm)
THERMAL_BREAK_MM: float = 34.0   # Dual PA66-GF25 polyamide thermal-break strip span (mm)
SLOT_WIDTH_MM: float = 35.0      # AISI 316L perimeter floor slot diffuser opening b_0 (mm)
GLASS_U_W_M2K: float = 0.85      # Triple Low-E 90% Argon IGU center-of-glass U-value (W/m2K)

# Derived canonical architectural constants (matching src/hall.mjs + src/walls.mjs)
H_SPRING_M: float = 10.81
BAY_PITCH_M: float = 5.00
MULLION_WIDTH_MM: float = 65.0
IGU_TOTAL_MM: float = 53.52      # 6 + 14Ar + 6LowE + 14Ar + (6+1.52PVB+6)
ARCH_WALL_MM: float = 12.0


def _shape_metrics(shape: cq.Shape) -> Dict[str, object]:
    solids = shape.Solids()
    bb = shape.BoundingBox()
    vol = float(sum(s.Volume() for s in solids))
    return {
        "solid_count": len(solids),
        "volume_mm3": round(vol, 4),
        "bbox_mm": {
            "x_min": round(bb.xmin, 3), "x_max": round(bb.xmax, 3), "dx": round(bb.xlen, 3),
            "y_min": round(bb.ymin, 3), "y_max": round(bb.ymax, 3), "dy": round(bb.ylen, 3),
            "z_min": round(bb.zmin, 3), "z_max": round(bb.zmax, 3), "dz": round(bb.zlen, 3),
        },
    }


# =============================================================================
# 1. CURTAIN WALL PA66-GF25 THERMAL-BREAK NODE ASSEMBLY (STEP AP242)
# =============================================================================
def build_curtainwall_thermal_break_node(extrude_len: float = 280.0) -> Tuple[cq.Assembly, List[Tuple[str, cq.Shape]]]:
    """
    Coordinate convention:
      X = sightline width (center 0, width 65 mm; left/right IGU wings extend +/-117 mm)
      Y = section depth (interior mullion back Y=0 -> exterior snap cap Y~256 mm)
      Z = vertical mullion axis [0, extrude_len]
    """
    W = MULLION_WIDTH_MM          # 65 mm sightline
    D_total = MULLION_DEPTH_MM    # 180 mm structural mullion depth
    tb_len = THERMAL_BREAK_MM     # 34 mm PA66-GF25 thermal break span
    wall = 3.2

    # Interior multi-chamber aluminum main mullion
    D_int = D_total - tb_len - 20.0  # 126 mm interior structural box
    inner_mullion = cq.Workplane("XY").center(0, D_int / 2.0).rect(W, D_int).extrude(extrude_len)
    ch1_h = (D_int - 3.0 * wall) * 0.55
    ch2_h = (D_int - 3.0 * wall) * 0.45
    cut1 = cq.Workplane("XY").center(0, wall + ch1_h / 2.0).rect(W - 2 * wall, ch1_h).extrude(extrude_len)
    cut2 = cq.Workplane("XY").center(0, 2 * wall + ch1_h + ch2_h / 2.0).rect(W - 2 * wall, ch2_h).extrude(extrude_len)
    inner_mullion = inner_mullion.cut(cut1).cut(cut2)

    # Dovetail receiver jaws & central screw boss
    jaw_y = D_int
    for sx in (-1.0, 1.0):
        jaw = cq.Workplane("XY").center(sx * (W * 0.30), jaw_y + 2.5).rect(11.0, 7.0).extrude(extrude_len)
        inner_mullion = inner_mullion.union(jaw)
        slot = cq.Workplane("XY").center(sx * (W * 0.30), jaw_y + 3.6).rect(4.6, 5.2).extrude(extrude_len)
        inner_mullion = inner_mullion.cut(slot)
    boss = cq.Workplane("XY").center(0, jaw_y + 2.5).rect(12.0, 7.0).extrude(extrude_len)
    inner_mullion = inner_mullion.union(boss)

    # Dual 34 mm PA66-GF25 polyamide thermal-break strips
    y_tb0 = D_int + 1.0
    y_tb1 = y_tb0 + tb_len
    pa_strips = []
    for sx in (-1.0, 1.0):
        cx = sx * (W * 0.30)
        web = cq.Workplane("XY").center(cx, (y_tb0 + y_tb1) / 2.0).rect(3.8, tb_len).extrude(extrude_len)
        foot = cq.Workplane("XY").center(cx, y_tb0 + 2.0).rect(4.4, 4.0).extrude(extrude_len)
        head = cq.Workplane("XY").center(cx, y_tb1 - 2.0).rect(4.4, 4.0).extrude(extrude_len)
        fin = cq.Workplane("XY").center(cx - sx * 4.5, (y_tb0 + y_tb1) / 2.0).rect(8.5, 2.2).extrude(extrude_len)
        pa_strips.append(web.union(foot).union(head).union(fin))
    pa66_dual = pa_strips[0].union(pa_strips[1])

    # Exterior thermal-isolated aluminum nose carrier
    y_nose0 = y_tb1 - 3.0
    nose_h = 20.0
    outer_nose = cq.Workplane("XY").center(0, y_nose0 + nose_h / 2.0).rect(W, nose_h).extrude(extrude_len)
    nose_cav = cq.Workplane("XY").center(0, y_nose0 + nose_h / 2.0).rect(W - 2 * wall, nose_h - 2 * wall).extrude(extrude_len)
    outer_nose = outer_nose.cut(nose_cav)
    for sx in (-1.0, 1.0):
        nslot = cq.Workplane("XY").center(sx * (W * 0.30), y_nose0 + 1.8).rect(4.6, 4.0).extrude(extrude_len)
        outer_nose = outer_nose.cut(nslot)

    # Interior & exterior EPDM glazing gaskets
    y_glass_in = y_nose0 + nose_h + 4.0
    y_glass_out = y_glass_in + IGU_TOTAL_MM
    gaskets = None
    for sx in (-1.0, 1.0):
        g_in = cq.Workplane("XY").center(sx * (W * 0.38), y_glass_in - 2.0).rect(11.0, 4.0).extrude(extrude_len)
        g_out = cq.Workplane("XY").center(sx * (W * 0.38), y_glass_out + 2.0).rect(11.0, 4.0).extrude(extrude_len)
        g_pair = g_in.union(g_out)
        gaskets = g_pair if gaskets is None else gaskets.union(g_pair)

    # Central PA66 thermal glazing isolator core between left & right IGU panels
    glazing_isolator = (
        cq.Workplane("XY")
        .center(0, (y_glass_in + y_glass_out) / 2.0)
        .rect(18.0, IGU_TOTAL_MM - 2.0)
        .extrude(extrude_len)
    )
    iso_hollow = (
        cq.Workplane("XY")
        .center(0, (y_glass_in + y_glass_out) / 2.0)
        .rect(11.0, IGU_TOTAL_MM - 10.0)
        .extrude(extrude_len)
    )
    glazing_isolator = glazing_isolator.cut(iso_hollow)

    # Exterior 6063-T6 Pressure Plate & Snap-On Rain Cap
    y_pp0 = y_glass_out + 4.0
    pressure_plate = cq.Workplane("XY").center(0, y_pp0 + 7.0).rect(W, 14.0).extrude(extrude_len)
    pp_recess = cq.Workplane("XY").center(0, y_pp0 + 9.5).rect(24.0, 7.0).extrude(extrude_len)
    pressure_plate = pressure_plate.cut(pp_recess)

    y_cap0 = y_pp0 + 14.5
    snap_cap = cq.Workplane("XY").center(0, y_cap0 + 10.0).rect(W + 1.0, 20.0).extrude(extrude_len)
    cap_hollow = cq.Workplane("XY").center(0, y_cap0 + 8.5).rect(W - 5.0, 15.0).extrude(extrude_len)
    snap_cap = snap_cap.cut(cap_hollow)

    # Stainless M6 thermal-isolated fastening screws
    fasteners = None
    for z_pos in (45.0, extrude_len / 2.0, extrude_len - 45.0):
        bolt = (
            cq.Workplane("XZ")
            .workplane(offset=-(y_nose0 + nose_h))
            .center(0, z_pos)
            .circle(3.0)
            .extrude(-(IGU_TOTAL_MM + 18.0))
        )
        head = (
            cq.Workplane("XZ")
            .workplane(offset=-(y_pp0 + 9.5))
            .center(0, z_pos)
            .circle(5.5)
            .extrude(-4.0)
        )
        b_full = bolt.union(head)
        fasteners = b_full if fasteners is None else fasteners.union(b_full)

    # Triple-Glazed 90% Argon Low-E IGU stacks (left & right) + warm-edge spacers
    pane_w = 105.0
    x_offset = 12.0 + pane_w / 2.0
    t_inner_lam, t_gap, t_mid, t_outer = 13.52, 14.0, 6.0, 6.0
    y_p1 = y_glass_in + t_inner_lam / 2.0
    y_sp1 = y_glass_in + t_inner_lam + t_gap / 2.0
    y_p2 = y_glass_in + t_inner_lam + t_gap + t_mid / 2.0
    y_sp2 = y_glass_in + t_inner_lam + t_gap + t_mid + t_gap / 2.0
    y_p3 = y_glass_in + t_inner_lam + t_gap + t_mid + t_gap + t_outer / 2.0

    glass_panes = None
    spacers = None
    for sx in (-1.0, 1.0):
        cx = sx * x_offset
        p1 = cq.Workplane("XY").center(cx, y_p1).rect(pane_w, t_inner_lam).extrude(extrude_len)
        p2 = cq.Workplane("XY").center(cx, y_p2).rect(pane_w, t_mid).extrude(extrude_len)
        p3 = cq.Workplane("XY").center(cx, y_p3).rect(pane_w, t_outer).extrude(extrude_len)
        gp = p1.union(p2).union(p3)
        glass_panes = gp if glass_panes is None else glass_panes.union(gp)

        sp_cx = sx * 18.0
        sp1 = cq.Workplane("XY").center(sp_cx, y_sp1).rect(10.0, t_gap - 0.6).extrude(extrude_len)
        sp2 = cq.Workplane("XY").center(sp_cx, y_sp2).rect(10.0, t_gap - 0.6).extrude(extrude_len)
        sp = sp1.union(sp2)
        spacers = sp if spacers is None else spacers.union(sp)

    parts = [
        ("Al6063_Inner_Mullion", inner_mullion.val(), cq.Color(0.28, 0.34, 0.40, 1.0)),
        ("PA66_GF25_Thermal_Break_34mm", pa66_dual.val(), cq.Color(0.14, 0.14, 0.16, 1.0)),
        ("Al6063_Outer_Nose_Carrier", outer_nose.val(), cq.Color(0.32, 0.38, 0.44, 1.0)),
        ("PA66_Glazing_Isolator_Core", glazing_isolator.val(), cq.Color(0.18, 0.18, 0.22, 1.0)),
        ("EPDM_Glazing_Gaskets", gaskets.val(), cq.Color(0.08, 0.08, 0.09, 1.0)),
        ("Al6063_Pressure_Plate", pressure_plate.val(), cq.Color(0.35, 0.41, 0.47, 1.0)),
        ("Al6063_Exterior_Snap_Cap", snap_cap.val(), cq.Color(0.45, 0.50, 0.56, 1.0)),
        ("A4_Stainless_Fasteners", fasteners.val(), cq.Color(0.76, 0.78, 0.80, 1.0)),
        ("Triple_LowE_Argon_IGU_Panes", glass_panes.val(), cq.Color(0.55, 0.82, 0.88, 0.55)),
        ("Warm_Edge_Argon_Spacers", spacers.val(), cq.Color(0.20, 0.22, 0.24, 1.0)),
    ]

    assy = cq.Assembly(name="Solarium_CurtainWall_ThermalBreak_Node")
    for name, shp, col in parts:
        assy.add(shp, name=name, color=col)
    return assy, [(n, s) for n, s, _ in parts]


# =============================================================================
# 2. DUPLEX 2205 PINNED ARCH HINGE CLEVIS ASSEMBLY (STEP AP242)
# =============================================================================
def build_arch_hinge_clevis_2205() -> Tuple[cq.Assembly, List[Tuple[str, cq.Shape]]]:
    base_l, base_w, base_t = 360.0, 280.0, 28.0
    ear_l, ear_t = 280.0, 25.0
    pin_d = 55.0
    pin_z = base_t + 155.0  # 183.0 mm
    ear_gap = 72.0

    # 1. Duplex 2205 Anchor Base Plate with 4x Ø22 mm anchor bolt holes
    base = cq.Workplane("XY").rect(base_l, base_w).extrude(base_t).edges("|Z").fillet(12.0)
    hole_pts = [(-135.0, -95.0), (135.0, -95.0), (-135.0, 95.0), (135.0, 95.0)]
    base = base.faces(">Z").workplane().pushPoints(hole_pts).hole(22.0, base_t)

    # 2. Twin CNC-milled Duplex 2205 Ear Plates (280 x 220 x 25 mm, overlapping base by 1 mm for clean weldment union)
    def make_ear_plate(y_center: float) -> cq.Workplane:
        R_top = 65.0
        trap = (
            cq.Workplane("XZ")
            .workplane(offset=-y_center - ear_t / 2.0)
            .moveTo(-ear_l / 2.0, base_t - 1.0)
            .lineTo(ear_l / 2.0, base_t - 1.0)
            .lineTo(R_top, pin_z)
            .lineTo(-R_top, pin_z)
            .close()
            .extrude(ear_t)
        )
        crown = (
            cq.Workplane("XZ")
            .workplane(offset=-y_center - ear_t / 2.0)
            .center(0.0, pin_z)
            .circle(R_top)
            .extrude(ear_t)
        )
        ear = trap.union(crown)
        bore = (
            cq.Workplane("XZ")
            .workplane(offset=-y_center - ear_t / 2.0 - 2.0)
            .center(0.0, pin_z)
            .circle(pin_d / 2.0)
            .extrude(ear_t + 4.0)
        )
        return ear.cut(bore)

    ear_y = ear_gap / 2.0 + ear_t / 2.0  # +/- 48.5 mm
    clevis_base_weldment = base.union(make_ear_plate(+ear_y)).union(make_ear_plate(-ear_y))

    # Welded triangular stiffening gussets (1 mm overlap into ear plate & base plate)
    for sy in (-1.0, 1.0):
        for sx in (-1.0, 1.0):
            g = (
                cq.Workplane("YZ")
                .workplane(offset=sx * 72.0 - 9.0)
                .moveTo(sy * (ear_gap / 2.0 + ear_t - 1.5), base_t - 1.0)
                .lineTo(sy * (base_w / 2.0 - 16.0), base_t - 1.0)
                .lineTo(sy * (ear_gap / 2.0 + ear_t - 1.5), base_t + 108.0)
                .close()
                .extrude(18.0)
            )
            clevis_base_weldment = clevis_base_weldment.union(g)

    # 3. Machined Duplex 2205 Ø55 mm H7 Structural Hinge Pin + Retaining End Caps
    pin_len = 210.0
    pin = (
        cq.Workplane("XZ")
        .workplane(offset=-pin_len / 2.0)
        .center(0.0, pin_z)
        .circle(pin_d / 2.0 - 0.05)
        .extrude(pin_len)
    )
    for sy in (-1.0, 1.0):
        cap = (
            cq.Workplane("XZ")
            .workplane(offset=(pin_len / 2.0 - 12.0) if sy > 0 else (-pin_len / 2.0))
            .center(0.0, pin_z)
            .circle(pin_d / 2.0 + 9.0)
            .extrude(12.0)
        )
        pin = pin.union(cap)

    # 4. CuSn8/PTFE Self-Lubricating Bushing Sleeve
    bushing = (
        cq.Workplane("XZ")
        .workplane(offset=-32.0)
        .center(0.0, pin_z)
        .circle(32.5)
        .circle(pin_d / 2.0 + 0.1)
        .extrude(64.0)
    )

    # 5. Upper Q355D Arch Box Girder Stub (ARCH_H_MM x ARCH_W_MM x 12 mm) + Central Clevis Tongue
    tongue_t = 60.0
    tongue_r = 68.0
    tongue = cq.Workplane("XZ").workplane(offset=-tongue_t / 2.0).center(0.0, pin_z).circle(tongue_r).extrude(tongue_t)
    tongue_neck = (
        cq.Workplane("XZ")
        .workplane(offset=-tongue_t / 2.0)
        .moveTo(-tongue_r, pin_z)
        .lineTo(tongue_r, pin_z)
        .lineTo(ARCH_H_MM / 2.0 * 0.82, pin_z + 132.0)
        .lineTo(-ARCH_H_MM / 2.0 * 0.82, pin_z + 132.0)
        .close()
        .extrude(tongue_t)
    )
    tongue = tongue.union(tongue_neck)
    tongue_bore = cq.Workplane("XZ").workplane(offset=-tongue_t / 2.0 - 2.0).center(0.0, pin_z).circle(32.6).extrude(tongue_t + 4.0)
    tongue = tongue.cut(tongue_bore)

    stub_z0 = pin_z + 130.0
    end_plate = cq.Workplane("XY").workplane(offset=stub_z0).rect(ARCH_H_MM, ARCH_W_MM).extrude(22.0)
    box_stub = (
        cq.Workplane("XY")
        .workplane(offset=stub_z0 + 21.0)
        .rect(ARCH_H_MM, ARCH_W_MM)
        .rect(ARCH_H_MM - 2 * ARCH_WALL_MM, ARCH_W_MM - 2 * ARCH_WALL_MM)
        .extrude(211.0)
    )
    arch_stub = tongue.union(end_plate).union(box_stub)

    parts = [
        ("Duplex2205_Clevis_Base_Weldment", clevis_base_weldment.val(), cq.Color(0.68, 0.72, 0.76, 1.0)),
        ("Duplex2205_Hinge_Pin_Dia55H7", pin.val(), cq.Color(0.80, 0.82, 0.85, 1.0)),
        ("CuSn8_PTFE_Bearing_Bushing", bushing.val(), cq.Color(0.78, 0.56, 0.24, 1.0)),
        ("Q355D_Arch_Box_Girder_Stub", arch_stub.val(), cq.Color(0.24, 0.28, 0.32, 1.0)),
    ]
    assy = cq.Assembly(name="Solarium_Arch_Hinge_Clevis_Duplex2205")
    for name, shp, col in parts:
        assy.add(shp, name=name, color=col)
    return assy, [(n, s) for n, s, _ in parts]


# =============================================================================
# 3. AISI 316L PERIMETER FLOOR SLOT DIFFUSER & COANDA PLENUM (STEP AP242)
# =============================================================================
def build_floor_slot_diffuser_316l(seg_len: float = 500.0) -> Tuple[cq.Assembly, List[Tuple[str, cq.Shape]]]:
    b0 = SLOT_WIDTH_MM
    flange_w = 160.0
    plenum_w = 210.0
    plenum_h = 180.0
    t_ss = 2.5

    # 1. Flush brushed AISI 316L floor grille frame with central b_0 slot & heel-proof cross-bars
    grille = cq.Workplane("XY").center(0.0, -7.0).rect(flange_w, 14.0).extrude(seg_len)
    slot_cut = cq.Workplane("XY").center(0.0, -7.0).rect(b0, 16.0).extrude(seg_len)
    grille = grille.cut(slot_cut)
    for zp in range(25, int(seg_len), 25):
        bar = cq.Workplane("XY").workplane(offset=zp - 1.5).center(0.0, -5.0).rect(b0 + 6.0, 8.0).extrude(3.0)
        grille = grille.union(bar)

    # 2. Aerodynamic Coanda guide vanes (canted +12 deg toward +X East glazing)
    vanes = None
    for vx in (-11.0, 0.0, 11.0):
        vane = (
            cq.Workplane("XY")
            .center(vx, -42.0)
            .transformed(rotate=(0, 0, -12.0))
            .rect(2.2, 54.0)
            .extrude(seg_len - 16.0)
            .translate((0, 0, 8.0))
        )
        vanes = vane if vanes is None else vanes.union(vane)

    # 3. AISI 316L TIG-welded floor plenum box + side Ø110 mm supply duct spigot
    plenum_outer = cq.Workplane("XY").center(0.0, -14.0 - plenum_h / 2.0).rect(plenum_w, plenum_h).extrude(seg_len)
    plenum_inner = (
        cq.Workplane("XY")
        .center(0.0, -14.0 - plenum_h / 2.0)
        .rect(plenum_w - 2 * t_ss, plenum_h - 2 * t_ss)
        .extrude(seg_len - 2 * t_ss)
        .translate((0, 0, t_ss))
    )
    neck_open = (
        cq.Workplane("XY")
        .center(0.0, -14.0)
        .rect(b0 + 26.0, 20.0)
        .extrude(seg_len - 2 * t_ss)
        .translate((0, 0, t_ss))
    )
    plenum = plenum_outer.cut(plenum_inner).cut(neck_open)

    spigot_od = 110.0
    spigot = (
        cq.Workplane("YZ")
        .workplane(offset=-plenum_w / 2.0 - 55.0)
        .center(-14.0 - plenum_h * 0.55, seg_len / 2.0)
        .circle(spigot_od / 2.0)
        .circle(spigot_od / 2.0 - 2.0)
        .extrude(57.5)
    )
    spigot_hole = (
        cq.Workplane("YZ")
        .workplane(offset=-plenum_w / 2.0 - 5.0)
        .center(-14.0 - plenum_h * 0.55, seg_len / 2.0)
        .circle(spigot_od / 2.0 - 2.0)
        .extrude(14.0)
    )
    plenum = plenum.cut(spigot_hole).union(spigot)

    # 4. Internal flow-equalizer perforated baffle plate
    baffle = (
        cq.Workplane("XY")
        .center(0.0, -82.0)
        .rect(plenum_w - 8.0, 2.0)
        .extrude(seg_len - 12.0)
        .translate((0, 0, 6.0))
    )
    for zp in range(40, int(seg_len) - 30, 52):
        for xp in (-55.0, 0.0, 55.0):
            port = cq.Workplane("XY").workplane(offset=zp - 12.0).center(xp, -82.0).rect(28.0, 8.0).extrude(24.0)
            baffle = baffle.cut(port)

    # 5. 20 mm Closed-Cell Elastomeric Thermal Insulation Jacket
    ins_t = 20.0
    ins_outer = (
        cq.Workplane("XY")
        .center(0.0, -14.0 - plenum_h / 2.0 - ins_t / 2.0)
        .rect(plenum_w + 2 * ins_t, plenum_h + ins_t)
        .extrude(seg_len)
    )
    ins_cut = (
        cq.Workplane("XY")
        .center(0.0, -14.0 - plenum_h / 2.0 + 0.5)
        .rect(plenum_w + 0.4, plenum_h + 1.0)
        .extrude(seg_len)
    )
    ins_spigot_cut = (
        cq.Workplane("YZ")
        .workplane(offset=-plenum_w / 2.0 - ins_t - 5.0)
        .center(-14.0 - plenum_h * 0.55, seg_len / 2.0)
        .circle(spigot_od / 2.0 + 1.0)
        .extrude(ins_t + 10.0)
    )
    insulation = ins_outer.cut(ins_cut).cut(ins_spigot_cut)

    parts = [
        ("AISI316L_Linear_Slot_Grille_35mm", grille.val(), cq.Color(0.76, 0.78, 0.80, 1.0)),
        ("AISI316L_Coanda_Guide_Vanes_12deg", vanes.val(), cq.Color(0.62, 0.68, 0.74, 1.0)),
        ("AISI316L_Plenum_Box_Spigot", plenum.val(), cq.Color(0.56, 0.60, 0.64, 1.0)),
        ("AISI316L_Flow_Equalizer_Baffle", baffle.val(), cq.Color(0.46, 0.52, 0.58, 1.0)),
        ("Elastomeric_20mm_Insulation_Wrap", insulation.val(), cq.Color(0.15, 0.16, 0.18, 1.0)),
    ]
    assy = cq.Assembly(name="Solarium_Floor_Slot_Diffuser_316L")
    for name, shp, col in parts:
        assy.add(shp, name=name, color=col)
    return assy, [(n, s) for n, s, _ in parts]


# =============================================================================
# 4. WATERTIGHT 3D-PRINTABLE MODELS (<= 256 x 256 x 256 mm BUILD PLATE)
# =============================================================================
def build_printable_1to100_vault_teaching() -> cq.Workplane:
    """
    1:100 3-bay architectural conservatory arch vault teaching model.
    Dimensions: X ~ 174 mm, Y ~ 154 mm, Z ~ 166 mm (strictly <= 256 mm cube).
    Single unified OpenCASCADE manifold solid!
    """
    scale = 10.0
    half_span = (SPAN_M / 2.0) * scale       # 80.9 mm
    h_spring = H_SPRING_M * scale            # 108.1 mm
    f_rise = RISE_M * scale                  # 33.9 mm
    bay = BAY_PITCH_M * scale                # 50.0 mm
    length_y = 3.0 * bay + 4.0               # 154.0 mm
    base_h = 16.0

    # 1. Foundation plinth with recessed heated swimming pool & perimeter East floor slot trench
    base = cq.Workplane("XY").rect(half_span * 2.0 + 12.0, length_y).extrude(base_h)
    pool_cut = cq.Workplane("XY").workplane(offset=6.0).rect(85.0, 122.0).extrude(12.0)
    trench_cut = cq.Workplane("XY").workplane(offset=12.5).center(76.8, 0.0).rect(3.2, 140.0).extrude(5.0)
    model = base.cut(pool_cut).cut(trench_cut)

    # 2. West 2-story gallery colonnade
    west_outer = cq.Workplane("XY").workplane(offset=base_h - 1.5).center(-83.0, 0.0).rect(5.0, length_y).extrude(h_spring + 2.5)
    gallery_slab = cq.Workplane("XY").workplane(offset=base_h + 48.0).center(-70.0, 0.0).rect(28.0, length_y).extrude(4.0)
    model = model.union(west_outer).union(gallery_slab)

    rib_ys = [-75.0, -25.0, 25.0, 75.0]
    for ry in rib_ys:
        pier = cq.Workplane("XY").workplane(offset=base_h - 1.5).center(-57.5, ry).rect(6.5, 6.5).extrude(h_spring + 2.0)
        model = model.union(pier)
    west_cornice = cq.Workplane("XY").workplane(offset=base_h + h_spring - 10.0).center(-57.5, 0.0).rect(7.0, length_y).extrude(11.0)
    model = model.union(west_cornice)

    # 3. East curtain wall pilasters, sill wall, cornice & mullions
    east_sill = cq.Workplane("XY").workplane(offset=base_h - 1.5).center(82.5, 0.0).rect(5.5, length_y).extrude(16.5)
    east_cornice = cq.Workplane("XY").workplane(offset=base_h + h_spring - 10.0).center(82.5, 0.0).rect(6.5, length_y).extrude(11.0)
    model = model.union(east_sill).union(east_cornice)
    for ry in rib_ys:
        pilaster = cq.Workplane("XY").workplane(offset=base_h - 1.5).center(82.5, ry).rect(7.5, 7.5).extrude(h_spring + 2.5)
        model = model.union(pilaster)
    for bay_c in (-50.0, 0.0, 50.0):
        for dy in (-14.0, 0.0, 14.0):
            mull = cq.Workplane("XY").workplane(offset=base_h + 13.0).center(81.5, bay_c + dy).rect(3.2, 2.8).extrude(h_spring - 21.0)
            model = model.union(mull)
        for tz in (42.0, 70.0, 92.0):
            trans = cq.Workplane("XY").workplane(offset=base_h + tz).center(81.5, bay_c).rect(3.0, 48.0).extrude(2.8)
            model = model.union(trans)

    # 4. Elliptical Vault Primary Arch Ribs + Knee Braces
    def make_arch_solid(y_center: float, thickness_y: float, depth_radial: float) -> cq.Workplane:
        n_seg = 32
        outer_pts, inner_pts = [], []
        for i in range(n_seg + 1):
            th = math.pi * i / n_seg
            xo = (half_span + depth_radial * 0.55) * math.cos(th)
            zo = base_h + h_spring + (f_rise + depth_radial * 0.55) * math.sin(th)
            xi = (half_span - depth_radial * 0.45) * math.cos(th)
            zi = base_h + h_spring + (f_rise - depth_radial * 0.45) * math.sin(th)
            outer_pts.append((xo, zo))
            inner_pts.append((xi, zi))
        # Extend springline feet 3 mm downward into east/west cornices for overlap union
        outer_pts[0] = (outer_pts[0][0], base_h + h_spring - 3.0)
        outer_pts[-1] = (outer_pts[-1][0], base_h + h_spring - 3.0)
        inner_pts[0] = (inner_pts[0][0], base_h + h_spring - 3.0)
        inner_pts[-1] = (inner_pts[-1][0], base_h + h_spring - 3.0)
        poly = outer_pts + list(reversed(inner_pts))
        return cq.Workplane("XZ").workplane(offset=-y_center - thickness_y / 2.0).polyline(poly).close().extrude(thickness_y)

    for ry in rib_ys:
        model = model.union(make_arch_solid(ry, thickness_y=4.8, depth_radial=5.8))
        for sx in (-1.0, 1.0):
            brace = (
                cq.Workplane("XZ")
                .workplane(offset=-ry - 2.0)
                .moveTo(sx * 83.0, base_h + 95.0)
                .lineTo(sx * 79.0, base_h + 95.0)
                .lineTo(sx * 67.5, base_h + 123.5)
                .lineTo(sx * 72.0, base_h + 123.5)
                .close()
                .extrude(4.0)
            )
            model = model.union(brace)

    # 5. Longitudinal purlins + cutaway roof glazing bay + raised ridge exhaust skylight hood
    for i in range(1, 10):
        th = math.pi * i / 10.0
        px = half_span * math.cos(th)
        pz = base_h + h_spring + f_rise * math.sin(th)
        purlin = cq.Workplane("XZ").workplane(offset=-length_y / 2.0).center(px, pz).rect(3.4, 3.4).extrude(length_y)
        model = model.union(purlin)

    model = model.union(make_arch_solid(-50.0, thickness_y=49.0, depth_radial=2.6))
    ridge_hood = (
        cq.Workplane("XZ")
        .workplane(offset=-22.0)
        .moveTo(-14.0, base_h + h_spring + f_rise - 2.0)
        .lineTo(14.0, base_h + h_spring + f_rise - 2.0)
        .lineTo(10.0, base_h + h_spring + f_rise + 5.5)
        .lineTo(-10.0, base_h + h_spring + f_rise + 5.5)
        .close()
        .extrude(44.0)
    )
    model = model.union(ridge_hood)
    return model


def build_printable_1to2_thermal_break_node() -> cq.Workplane:
    """
    1:2 scale cutaway teaching sample of the PA66-GF25 thermally-broken curtain wall node.
    Dimensions: X = 128 mm, Y = 143 mm, Z = 62 mm (strictly <= 256 mm cube).
    Single unified OpenCASCADE manifold solid!
    """
    s = 0.5
    W = MULLION_WIDTH_MM * s
    D_int = (MULLION_DEPTH_MM - THERMAL_BREAK_MM - 20.0) * s  # 63.0 mm
    tb_len = THERMAL_BREAK_MM * s                             # 17.0 mm
    H = 56.0
    base_t = 6.0

    base_y_len = D_int + tb_len + 10.0 + 27.0 + 18.0 + 8.0
    base = cq.Workplane("XY").center(0.0, base_y_len / 2.0 - 4.0).rect(128.0, base_y_len).extrude(base_t).edges("|Z").fillet(4.0)

    mw = 2.4
    inner = cq.Workplane("XY").workplane(offset=base_t - 0.8).center(0, D_int / 2.0).rect(W, D_int).extrude(H + 0.8)
    c1 = cq.Workplane("XY").workplane(offset=base_t).center(0, mw + 16.0).rect(W - 2 * mw, 30.0).extrude(H + 2.0)
    c2 = cq.Workplane("XY").workplane(offset=base_t).center(0, D_int - mw - 12.0).rect(W - 2 * mw, 22.0).extrude(H + 2.0)
    model = base.union(inner.cut(c1).cut(c2))

    # Dual 34 mm (17 mm @ 1:2) PA66-GF25 strips + baffle fins
    y_tb0, y_tb1 = D_int - 1.2, D_int + tb_len + 1.2
    for sx in (-1.0, 1.0):
        cx = sx * (W * 0.30)
        strip = cq.Workplane("XY").workplane(offset=base_t - 0.8).center(cx, (y_tb0 + y_tb1) / 2.0).rect(2.8, tb_len + 2.4).extrude(H + 0.8)
        fin = cq.Workplane("XY").workplane(offset=base_t - 0.8).center(cx - sx * 2.8, (y_tb0 + y_tb1) / 2.0).rect(5.4, 2.0).extrude(H + 0.8)
        model = model.union(strip).union(fin)

    # Exterior nose carrier
    y_nose = D_int + tb_len
    nose = cq.Workplane("XY").workplane(offset=base_t - 0.8).center(0, y_nose + 5.0).rect(W, 10.0).extrude(H + 0.8)
    nose_c = cq.Workplane("XY").workplane(offset=base_t).center(0, y_nose + 5.0).rect(W - 5.0, 5.2).extrude(H + 2.0)
    model = model.union(nose.cut(nose_c))

    # Central glazing isolator + pressure plate + cutaway snap cap
    igu_t = IGU_TOTAL_MM * s
    y_g0, y_g1 = y_nose + 10.0, y_nose + 10.0 + igu_t
    iso = cq.Workplane("XY").workplane(offset=base_t - 0.8).center(0, (y_g0 + y_g1) / 2.0).rect(10.0, igu_t + 2.4).extrude(H + 0.8)
    iso_c = cq.Workplane("XY").workplane(offset=base_t).center(0, (y_g0 + y_g1) / 2.0).rect(5.0, igu_t - 6.0).extrude(H + 2.0)
    model = model.union(iso.cut(iso_c))

    pp = cq.Workplane("XY").workplane(offset=base_t - 0.8).center(0, y_g1 + 3.5).rect(W, 7.2).extrude(H + 0.8)
    cap = cq.Workplane("XY").workplane(offset=base_t - 0.8).center(0, y_g1 + 11.2).rect(W + 1.0, 9.8).extrude(H * 0.72 + 0.8)
    cap_c = cq.Workplane("XY").workplane(offset=base_t).center(0, y_g1 + 10.5).rect(W - 5.0, 5.5).extrude(H * 0.72 + 2.0)
    model = model.union(pp).union(cap.cut(cap_c))

    # Left & Right stepped cutaway triple-glazed IGU panes + warm-edge spacers
    pane_w = 50.0
    for sx in (-1.0, 1.0):
        cx = sx * (5.2 + pane_w / 2.0)
        h_in = H * (0.92 if sx < 0 else 0.85)
        h_mid = H * (0.78 if sx < 0 else 0.72)
        h_out = H * (0.64 if sx < 0 else 0.60)
        p1 = cq.Workplane("XY").workplane(offset=base_t - 0.8).center(cx, y_g0 + 3.4).rect(pane_w, 6.8).extrude(h_in + 0.8)
        p2 = cq.Workplane("XY").workplane(offset=base_t - 0.8).center(cx, y_g0 + 15.2).rect(pane_w, 3.2).extrude(h_mid + 0.8)
        p3 = cq.Workplane("XY").workplane(offset=base_t - 0.8).center(cx, y_g0 + 25.2).rect(pane_w, 3.2).extrude(h_out + 0.8)
        sp_cx = sx * 9.0
        sp1 = cq.Workplane("XY").workplane(offset=base_t - 0.8).center(sp_cx, y_g0 + 10.2).rect(8.0, 8.2).extrude(h_mid + 0.8)
        sp2 = cq.Workplane("XY").workplane(offset=base_t - 0.8).center(sp_cx, y_g0 + 20.2).rect(8.0, 8.2).extrude(h_out + 0.8)
        model = model.union(p1).union(p2).union(p3).union(sp1).union(sp2)

    return model


# =============================================================================
# 5. PURE-NUMPY BINARY STL HALF-EDGE WATERTIGHT VERIFIER & OPC 3MF WRITER
# =============================================================================
def _read_binary_stl(path: Path) -> np.ndarray:
    """Returns triangles as float64 array of shape (N, 3, 3)."""
    data = path.read_bytes()
    n_tris = struct.unpack_from("<I", data, 80)[0]
    dt = np.dtype([
        ("normal", "<f4", (3,)),
        ("v", "<f4", (3, 3)),
        ("attr", "<u2"),
    ])
    arr = np.frombuffer(data, dtype=dt, offset=84, count=n_tris)
    return arr["v"].astype(np.float64)


def _write_binary_stl(path: Path, tris: np.ndarray, header_text: str = "Solarium Cantus Engineering E6") -> None:
    n_tris = len(tris)
    v0, v1, v2 = tris[:, 0], tris[:, 1], tris[:, 2]
    normals = np.cross(v1 - v0, v2 - v0)
    norms = np.linalg.norm(normals, axis=1, keepdims=True)
    normals = np.divide(normals, np.maximum(norms, 1e-12))

    dt = np.dtype([
        ("normal", "<f4", (3,)),
        ("v", "<f4", (3, 3)),
        ("attr", "<u2"),
    ])
    out = np.zeros(n_tris, dtype=dt)
    out["normal"] = normals.astype(np.float32)
    out["v"] = tris.astype(np.float32)
    hdr = header_text.encode("ascii", errors="ignore")[:80].ljust(80, b"\x00")
    with open(path, "wb") as f:
        f.write(hdr)
        f.write(struct.pack("<I", n_tris))
        f.write(out.tobytes())


def _write_opc_3mf(path: Path, verts: np.ndarray, faces: np.ndarray, model_name: str) -> None:
    """Writes a standards-compliant 3MF Core Spec 1.2.3 OPC ZIP package."""
    content_types = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">\n'
        '  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>\n'
        '  <Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/>\n'
        '</Types>\n'
    )
    rels = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">\n'
        '  <Relationship Target="/3D/3dmodel.model" Id="rel0" '
        'Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/>\n'
        '</Relationships>\n'
    )
    v_lines = [f'          <vertex x="{x:.4f}" y="{y:.4f}" z="{z:.4f}"/>' for x, y, z in verts]
    t_lines = [f'          <triangle v1="{a}" v2="{b}" v3="{c}"/>' for a, b, c in faces]
    model_xml = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<model unit="millimeter" xml:lang="en-US" '
        'xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02">\n'
        f'  <metadata name="Title">{model_name}</metadata>\n'
        '  <metadata name="Designer">Cantus Engineering v2.0 E6 — Solarium</metadata>\n'
        '  <resources>\n'
        f'    <object id="1" name="{model_name}" type="model">\n'
        '      <mesh>\n'
        '        <vertices>\n'
        + "\n".join(v_lines) + "\n"
        '        </vertices>\n'
        '        <triangles>\n'
        + "\n".join(t_lines) + "\n"
        '        </triangles>\n'
        '      </mesh>\n'
        '    </object>\n'
        '  </resources>\n'
        '  <build>\n'
        '    <item objectid="1"/>\n'
        '  </build>\n'
        '</model>\n'
    )
    with zipfile.ZipFile(path, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
        zf.writestr("[Content_Types].xml", content_types)
        zf.writestr("_rels/.rels", rels)
        zf.writestr("3D/3dmodel.model", model_xml)


def verify_and_export_step(
    name: str,
    assy: cq.Assembly,
    parts: List[Tuple[str, cq.Shape]],
    step_path: Path,
) -> Dict[str, object]:
    assy.save(str(step_path), exportType="STEP")
    ref_compound = cq.Compound.makeCompound([s for _, s in parts])
    ref_m = _shape_metrics(ref_compound)

    reimported = cq.importers.importStep(str(step_path))
    re_compound = cq.Compound.makeCompound(reimported.vals())
    re_m = _shape_metrics(re_compound)

    vol_dev_pct = abs(re_m["volume_mm3"] - ref_m["volume_mm3"]) / max(ref_m["volume_mm3"], 1e-9) * 100.0
    bbox_dev_mm = max(
        abs(re_m["bbox_mm"]["dx"] - ref_m["bbox_mm"]["dx"]),
        abs(re_m["bbox_mm"]["dy"] - ref_m["bbox_mm"]["dy"]),
        abs(re_m["bbox_mm"]["dz"] - ref_m["bbox_mm"]["dz"]),
    )
    passed = (vol_dev_pct < 0.01) and (re_m["solid_count"] == ref_m["solid_count"]) and (bbox_dev_mm < 0.05)

    return {
        "name": name,
        "file": step_path.name,
        "bytes": step_path.stat().st_size,
        "part_names": [n for n, _ in parts],
        "ref_solid_count": ref_m["solid_count"],
        "reimport_solid_count": re_m["solid_count"],
        "ref_volume_mm3": ref_m["volume_mm3"],
        "reimport_volume_mm3": re_m["volume_mm3"],
        "volume_dev_pct": round(vol_dev_pct, 6),
        "bbox_mm": re_m["bbox_mm"],
        "bbox_max_dev_mm": round(bbox_dev_mm, 4),
        "passed": passed,
    }


def export_watertight_stl_3mf(
    name: str,
    wp: cq.Workplane,
    stl_path: Path,
    threemf_path: Path,
    tol: float = 0.08,
    ang_tol: float = 0.20,
) -> Dict[str, object]:
    cq.exporters.export(wp, str(stl_path), exportType="STL", tolerance=tol, angularTolerance=ang_tol)
    tris = _read_binary_stl(stl_path)

    # Seat cleanly on Z=0 build plate and center XY
    mins = tris.reshape(-1, 3).min(axis=0)
    maxs = tris.reshape(-1, 3).max(axis=0)
    shift = np.array([-0.5 * (mins[0] + maxs[0]), -0.5 * (mins[1] + maxs[1]), -mins[2]])
    tris = tris + shift

    # Deduplicate vertices at 1e-4 mm precision for exact topological half-edge verification
    flat = tris.reshape(-1, 3)
    quant = np.round(flat * 1e4).astype(np.int64)
    _, unique_idx, inv = np.unique(quant, axis=0, return_index=True, return_inverse=True)
    verts = flat[unique_idx]
    faces = inv.reshape(-1, 3)

    # Drop any degenerate triangles (where two vertex indices coincide)
    non_deg = (faces[:, 0] != faces[:, 1]) & (faces[:, 1] != faces[:, 2]) & (faces[:, 2] != faces[:, 0])
    faces = faces[non_deg]
    tris = verts[faces]

    # Exact signed volume
    signed_vol = float(np.sum(np.einsum("ij,ij->i", tris[:, 0], np.cross(tris[:, 1], tris[:, 2]))) / 6.0)
    if signed_vol < 0.0:
        faces = faces[:, [0, 2, 1]]
        tris = verts[faces]
        signed_vol = -signed_vol

    # Exact half-edge manifold & winding check
    e0 = faces[:, [0, 1]]
    e1 = faces[:, [1, 2]]
    e2 = faces[:, [2, 0]]
    dir_edges = np.vstack([e0, e1, e2])
    undir_edges = np.sort(dir_edges, axis=1)

    _, undir_counts = np.unique(undir_edges, axis=0, return_counts=True)
    boundary_edges = int(np.sum(undir_counts == 1))
    non_manifold_edges = int(np.sum(undir_counts != 2))

    # Winding consistency: every directed edge (a,b) must occur exactly once and its reverse (b,a) must occur once
    dir_keys = dir_edges[:, 0].astype(np.int64) * (len(verts) + 1) + dir_edges[:, 1].astype(np.int64)
    rev_keys = dir_edges[:, 1].astype(np.int64) * (len(verts) + 1) + dir_edges[:, 0].astype(np.int64)
    dir_sorted = np.sort(dir_keys)
    rev_sorted = np.sort(rev_keys)
    all_unique_dir = len(np.unique(dir_sorted)) == len(dir_sorted)
    winding_ok = bool(all_unique_dir and np.array_equal(dir_sorted, rev_sorted))
    is_watertight = bool(boundary_edges == 0 and non_manifold_edges == 0 and winding_ok and signed_vol > 0.0)

    # Re-write bed-seated binary STL and standard OPC 3MF
    _write_binary_stl(stl_path, tris)
    _write_opc_3mf(threemf_path, verts, faces, name)

    ext = verts.max(axis=0) - verts.min(axis=0)
    fits_256 = bool(ext[0] <= 256.0 and ext[1] <= 256.0 and ext[2] <= 256.0)

    return {
        "name": name,
        "stl_file": stl_path.name,
        "threemf_file": threemf_path.name,
        "stl_bytes": stl_path.stat().st_size,
        "threemf_bytes": threemf_path.stat().st_size,
        "faces": int(len(faces)),
        "vertices": int(len(verts)),
        "is_watertight": is_watertight,
        "is_winding_consistent": winding_ok,
        "boundary_edges": boundary_edges,
        "non_manifold_edges": non_manifold_edges,
        "volume_mm3": round(signed_vol, 2),
        "volume_cm3": round(signed_vol / 1000.0, 2),
        "extents_mm": [round(float(e), 2) for e in ext],
        "fits_256_bed": fits_256,
        "verification_method": "Exact directed half-edge manifold audit (undirected_deg==2, twin_match==100%, signed_vol>0)",
    }


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate Solarium E6 Parametric CAD (STEP/STL/3MF)")
    parser.add_argument(
        "--out-dir",
        type=Path,
        default=Path(__file__).resolve().parent.parent / "mfg",
        help="Output directory for STEP/STL/3MF/verification artifacts",
    )
    args = parser.parse_args()
    mfg_dir: Path = args.out_dir
    mfg_dir.mkdir(parents=True, exist_ok=True)

    print("[1/5] Building Curtain Wall PA66-GF25 Thermal-Break Node STEP AP242...")
    assy1, parts1 = build_curtainwall_thermal_break_node()
    v1 = verify_and_export_step(
        "Curtain Wall PA66-GF25 Thermal-Break Node",
        assy1, parts1, mfg_dir / "solarium_curtainwall_thermal_break_node.step",
    )
    print(f"      -> solids={v1['reimport_solid_count']}, vol_dev={v1['volume_dev_pct']}%, passed={v1['passed']}, bytes={v1['bytes']}")

    print("[2/5] Building Duplex 2205 Arch Hinge Clevis STEP AP242...")
    assy2, parts2 = build_arch_hinge_clevis_2205()
    v2 = verify_and_export_step(
        "Duplex 2205 Springline Arch Hinge Clevis",
        assy2, parts2, mfg_dir / "solarium_arch_hinge_clevis_2205.step",
    )
    print(f"      -> solids={v2['reimport_solid_count']}, vol_dev={v2['volume_dev_pct']}%, passed={v2['passed']}, bytes={v2['bytes']}")

    print("[3/5] Building AISI 316L Perimeter Floor Slot Diffuser STEP AP242...")
    assy3, parts3 = build_floor_slot_diffuser_316l()
    v3 = verify_and_export_step(
        "AISI 316L Floor Slot Diffuser & Coanda Plenum",
        assy3, parts3, mfg_dir / "solarium_floor_slot_diffuser_316l.step",
    )
    print(f"      -> solids={v3['reimport_solid_count']}, vol_dev={v3['volume_dev_pct']}%, passed={v3['passed']}, bytes={v3['bytes']}")

    step_verify = {
        "schema_version": "2.0",
        "kernel": "OpenCASCADE 7.9.3 / CadQuery 2.8.0 (AP242)",
        "parametric_inputs": {
            "SPAN_M": SPAN_M, "RISE_M": RISE_M, "ARCH_H_MM": ARCH_H_MM, "ARCH_W_MM": ARCH_W_MM,
            "MULLION_DEPTH_MM": MULLION_DEPTH_MM, "THERMAL_BREAK_MM": THERMAL_BREAK_MM,
            "SLOT_WIDTH_MM": SLOT_WIDTH_MM, "GLASS_U_W_M2K": GLASS_U_W_M2K,
        },
        "all_passed": all(v["passed"] for v in (v1, v2, v3)),
        "max_volume_dev_pct": round(max(v["volume_dev_pct"] for v in (v1, v2, v3)), 6),
        "files": [v1, v2, v3],
    }
    with open(mfg_dir / "step_verify.json", "w", encoding="utf-8") as f:
        json.dump(step_verify, f, ensure_ascii=False, indent=2)

    print("[4/5] Building 1:100 3-Bay Vault Teaching Model (STL + 3MF)...")
    vault_wp = build_printable_1to100_vault_teaching()
    p1 = export_watertight_stl_3mf(
        "1:100 3-Bay Conservatory Arch Vault Teaching Model",
        vault_wp,
        mfg_dir / "solarium_1to100_vault_teaching.stl",
        mfg_dir / "solarium_1to100_vault_teaching.3mf",
        tol=0.12, ang_tol=0.25,
    )
    print(f"      -> watertight={p1['is_watertight']}, non_manifold={p1['non_manifold_edges']}, extents={p1['extents_mm']} mm, 3mf={p1['threemf_bytes']} B")

    print("[5/5] Building 1:2 Thermal-Break Node Cutaway Sample (STL + 3MF)...")
    node_wp = build_printable_1to2_thermal_break_node()
    p2 = export_watertight_stl_3mf(
        "1:2 Curtain Wall PA66-GF25 Thermal-Break Node Cutaway",
        node_wp,
        mfg_dir / "solarium_1to2_thermal_break_node.stl",
        mfg_dir / "solarium_1to2_thermal_break_node.3mf",
        tol=0.06, ang_tol=0.16,
    )
    print(f"      -> watertight={p2['is_watertight']}, non_manifold={p2['non_manifold_edges']}, extents={p2['extents_mm']} mm, 3mf={p2['threemf_bytes']} B")

    with open(mfg_dir / "print_mesh_verify.json", "w", encoding="utf-8") as f:
        json.dump({
            "parts": [p1, p2],
            "all_watertight": bool(p1["is_watertight"] and p2["is_watertight"]),
            "all_fit_256": bool(p1["fits_256_bed"] and p2["fits_256_bed"]),
        }, f, indent=2)

    assert step_verify["all_passed"], f"STEP round-trip failed: {step_verify}"
    assert p1["is_watertight"] and p2["is_watertight"], f"Non-watertight printable mesh: p1={p1}, p2={p2}"
    assert p1["fits_256_bed"] and p2["fits_256_bed"], "Printable model exceeds 256 mm build plate!"
    print("ALL CAD EXPORTS + STEP ROUND-TRIP + WATERTIGHT 3MF PASSED!")


if __name__ == "__main__":
    main()
