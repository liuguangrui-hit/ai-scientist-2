#!/usr/bin/env python3
"""
Cantus Engineering SOP v1.1 — Parametric B-Rep CAD Source for AI-Desktop-2124939201
Kernel: CadQuery 2.8.0 backed by OpenCASCADE Technology (OCCT 7.9.3)

Generates:
  1. mfg/drawings/ai_desktop_assembly.step  (Genuine OCCT B-Rep ISO 10303-21 STEP AP242)
  2. mfg/drawings/cold_plate_c11000.dxf     (2D CNC/Skiving Engineering Drawing for C11000 Cu Cold Plate)

All primary mechanical, thermal, and DFM dimensions are locked in PARAMS below.
Coordinate convention matches the Cantus Engineering digital twin (mm):
  X: width  [-235.0 .. +235.0]  (470.0 mm)
  Y: height [   0.0 .. +157.5]  (157.5 mm, Y=0 desktop plane)
  Z: depth  [-103.0 .. +103.0]  (206.0 mm, +Z front observation window)
"""
from __future__ import annotations

import json
import math
import pathlib
import re
import sys

import cadquery as cq
import ezdxf
from OCP.Interface import Interface_Static
from OCP.STEPControl import STEPControl_Controller

# =============================================================================
# LOCKED PARAMETRIC SPECIFICATION (All values in millimeters unless noted)
# =============================================================================
PARAMS: dict = {
    "project_id": "ce-e4-ai-desktop-2124939201",
    "revision": "SOP-v1.1",
    "units": "mm",
    "chassis": {
        "width_x": 470.0,
        "height_y": 157.5,
        "depth_z": 206.0,
        "secc_wall_t": 1.5,
        "secc_bend_r": 1.5,
        "secc_k_factor": 0.42,
        "frame_w": 457.0,
        "frame_h": 118.0,
        "frame_d": 202.0,
        "frame_origin": (0.0, 72.0, 0.0),
        "plinth_w": 429.0,
        "plinth_h": 20.5,
        "plinth_d": 183.0,
        "plinth_origin": (0.0, 11.0, 0.0),
        "rear_io_slots": 13,
        "rear_io_pitch": 23.8,
    },
    "sideplates": {
        "width_z": 207.0,
        "height_y": 127.0,
        "frame_thickness_x": 10.0,
        "grille_thickness_x": 1.5,
        "window_z": 174.0,
        "window_y": 102.0,
        "hex_cells": 77,
        "open_area_ratio": 0.665,
        "hex_pitch_z": 12.25,
        "hex_pitch_y": 14.16,
        "hex_circumradius": 6.66,  # Local hex open ratio = 3*sqrt(3)/2 * r^2 / (12.25*14.16) = 66.5%
        "x_offset": 235.0,
        "origin_y": 85.0,
        "mount_hole_d": 4.4,
    },
    "fan_bays": {
        "count": 2,
        "outer_d": 128.0,
        "inner_d": 121.0,
        "hub_d": 38.0,
        "thickness_y": 25.0,
        "x_offset": 137.0,
        "deck_y": 125.0,
        "blade_count": 13,
    },
    "cold_plate_c11000": {
        "material": "C11000 Oxygen-Free Copper",
        "billet_x": 138.0,
        "billet_z": 96.0,
        "billet_h": 12.0,
        "corner_r": 4.0,
        "active_core_x": 61.2,
        "active_core_z": 61.2,
        "skived_channels": 100,
        "channel_width": 0.25,
        "fin_thickness": 0.25,
        "channel_pitch": 0.50,
        "channel_depth": 5.5,
        "manifold_w": 7.0,
        "manifold_len": 56.0,
        "o_ring_rect_x": 122.0,
        "o_ring_rect_z": 80.0,
        "o_ring_groove_w": 2.0,
        "o_ring_groove_d": 1.8,
        "g14_port_spacing_x": 74.0,
        "g14_port_bore_d": 11.8,
        "g14_port_cbore_d": 18.0,
        "g14_port_cbore_depth": 2.5,
        "mount_hole_d": 4.2,
        "mount_pattern_x": 124.0,
        "mount_pattern_z": 82.0,
        "origin": (-20.0, 72.7, 2.0),
    },
    "print_parts": {
        "fan_air_shroud_plenum": {
            "material": "ASA (HDT 100C)",
            "bot_w": 228.0,
            "bot_d": 148.0,
            "top_w": 196.0,
            "top_d": 134.0,
            "height": 34.0,
            "wall_t": 2.8,
            "origin": (68.0, 114.0, 12.0),
        },
        "gpu_anti_sag_bracket": {
            "material": "PETG-CF (HDT 98C)",
            "length_x": 168.0,
            "height_y": 38.0,
            "depth_z": 26.0,
            "wall_t": 4.0,
            "cradle_y": 27.0,
            "cradle_lip_z": 10.0,
            "origin": (-17.5, 39.0, 58.0),
        },
        "radiator_adapter_frame": {
            "material": "ASA (HDT 100C)",
            "outer_w": 96.0,
            "outer_d": 74.0,
            "height": 24.0,
            "wall_t": 7.75,
            "origin": (151.0, 68.5, 45.0),
        },
        "harness_cable_comb": {
            "material": "PETG-CF (HDT 98C)",
            "width": 28.0,
            "height": 14.0,
            "length": 16.0,
            "slots": 7,
            "slot_w": 2.2,
            "slot_d": 8.5,
            "tooth_w": 1.4,
            "origin": (92.0, 38.0, 72.0),
        },
    },
    "subsystems": {
        "upper_lid": {"w": 456.0, "h": 13.0, "d": 185.0, "origin": (0.0, 144.5, 0.0)},
        "front_window": {"w": 456.0, "h": 124.0, "d": 16.0, "origin": (0.0, 78.0, 101.0)},
        "gpu_board": {"w": 185.0, "h": 42.0, "d": 133.0, "origin": (-17.5, 54.0, 0.0)},
        "radiator": {"w": 92.0, "h": 76.0, "d": 64.0, "origin": (151.0, 67.0, 45.0)},
        "pump_reservoir": {"w": 112.0, "h": 82.0, "d": 134.0, "origin": (-180.0, 68.5, 62.0)},
        "manifold_pipes": {"w": 275.0, "h": 68.0, "d": 32.0, "origin": (-20.0, 70.0, 86.0)},
        "psu": {"w": 80.0, "h": 24.0, "d": 60.0, "origin": (151.0, 26.0, 45.0)},
        "power_harness": {"w": 108.0, "h": 46.0, "d": 78.0, "origin": (96.0, 49.0, 42.0)},
    },
}


# =============================================================================
# 1. PARAMETRIC B-REP PART BUILDERS (CadQuery / OpenCASCADE)
# =============================================================================
def honeycomb_cell_centers() -> list[tuple[float, float]]:
    """Return exact 77 hexagonal cell centers (z, y) matching 66.5% open ratio."""
    sp = PARAMS["sideplates"]
    raw: list[tuple[float, float]] = []
    for i in range(-6, 7):
        for j in range(-3, 4):
            cz = i * sp["hex_pitch_z"]
            cy = j * sp["hex_pitch_y"] + (abs(i) % 2) * (sp["hex_pitch_y"] * 0.5)
            if abs(cy) > 42.6 or abs(cz) * 0.72 + abs(cy) > 94.0:
                continue
            # Trim the 4 extreme outer corner half-clip cells so count = exactly 77
            if abs(cz) > 70.0 and abs(cy) > 25.0:
                continue
            raw.append((round(cz, 3), round(cy, 3)))
    assert len(raw) == sp["hex_cells"], f"Expected {sp['hex_cells']} hex cells, got {len(raw)}"
    return raw


def build_plinth_base() -> cq.Workplane:
    c = PARAMS["chassis"]
    w, h, d = c["plinth_w"], c["plinth_h"], c["plinth_d"]
    wp = (
        cq.Workplane("XZ")
        .box(w, d, h)
        .edges("|Y")
        .chamfer(4.0)
        .faces("<Y")
        .workplane()
        .rect(w - 36.0, d - 36.0)
        .cutBlind(-8.0)
    )
    return wp


def build_chassis_frame() -> cq.Workplane:
    c = PARAMS["chassis"]
    w, h, d, t = c["frame_w"], c["frame_h"], c["frame_d"], c["secc_wall_t"]
    # SECC 1.5mm U-frame: bottom deck + rear structural bulkhead + GPU load-bearing crossbeam
    floor = cq.Workplane("XZ").box(w, d, t).translate((0.0, -h / 2.0 + t / 2.0, 0.0))
    rear_wall = cq.Workplane("XY").box(w, h, t).translate((0.0, 0.0, -d / 2.0 + t / 2.0))
    # Rear 13x I/O exhaust bus cutouts
    io_pts = [((i - 6) * c["rear_io_pitch"], 22.0) for i in range(c["rear_io_slots"])]
    rear_wall = (
        rear_wall.faces("<Z")
        .workplane()
        .pushPoints(io_pts)
        .rect(16.0, 10.0)
        .cutThruAll()
    )
    # GPU load-bearing horizontal reinforcement beam along rear-mid span
    gpu_beam = cq.Workplane("XY").box(w - 14.0, 12.0, 10.0).translate((0.0, -14.0, -d / 2.0 + 7.0))
    return floor.union(rear_wall).union(gpu_beam)


def build_honeycomb_sideplate() -> cq.Workplane:
    sp = PARAMS["sideplates"]
    # Outer Al-6061 forged perimeter frame (YZ plane, thickness along X)
    outer_frame = (
        cq.Workplane("YZ")
        .rect(sp["width_z"], sp["height_y"])
        .extrude(sp["frame_thickness_x"] / 2.0, both=True)
        .faces(">X")
        .workplane()
        .rect(sp["window_z"], sp["window_y"])
        .cutThruAll()
    )
    # 6x M4 perimeter mounting holes
    m4_pts = [(sz, sy) for sz in (-96.0, 96.0) for sy in (-50.0, 0.0, 50.0)]
    outer_frame = outer_frame.faces(">X").workplane().pushPoints(m4_pts).hole(sp["mount_hole_d"])

    # Inner SECC 1.5mm honeycomb web perforated with exact 77 hexagonal cells (66.5% open ratio)
    centers = honeycomb_cell_centers()
    hex_diam = sp["hex_circumradius"] * 2.0
    grille = (
        cq.Workplane("YZ")
        .rect(sp["window_z"] + 4.0, sp["window_y"] + 4.0)
        .extrude(sp["grille_thickness_x"] / 2.0, both=True)
        .faces(">X")
        .workplane()
        .pushPoints(centers)
        .polygon(6, hex_diam)
        .cutThruAll()
    )
    return outer_frame.union(grille)


def build_upper_deck_lid() -> cq.Workplane:
    lid = PARAMS["subsystems"]["upper_lid"]
    fb = PARAMS["fan_bays"]
    wp = (
        cq.Workplane("XZ")
        .box(lid["w"], lid["d"], lid["h"])
        .faces(">Y")
        .workplane()
        .pushPoints([(-fb["x_offset"], 0.0), (fb["x_offset"], 0.0)])
        .hole(fb["inner_d"])
        .faces(">Y")
        .workplane()
        .center(0.0, -56.0)
        .rect(142.0, 26.0)
        .cutThruAll()
    )
    return wp


def build_front_service_window() -> cq.Workplane:
    fw = PARAMS["subsystems"]["front_window"]
    bezel = (
        cq.Workplane("XY")
        .box(fw["w"], fw["h"], fw["d"])
        .faces(">Z")
        .workplane()
        .rect(fw["w"] - 36.0, fw["h"] - 36.0)
        .cutThruAll()
    )
    # Dual ergonomic anodized carry handles on upper front bezel
    h_l = cq.Workplane("XY").box(110.0, 12.0, 14.0).translate((-153.0, fw["h"] / 2.0 + 4.0, -2.0))
    h_r = cq.Workplane("XY").box(110.0, 12.0, 14.0).translate((153.0, fw["h"] / 2.0 + 4.0, -2.0))
    return bezel.union(h_l).union(h_r)


def build_axial_fan() -> cq.Workplane:
    fb = PARAMS["fan_bays"]
    ring = (
        cq.Workplane("XZ")
        .circle(fb["outer_d"] / 2.0)
        .circle(fb["inner_d"] / 2.0)
        .extrude(fb["thickness_y"] / 2.0, both=True)
    )
    hub = cq.Workplane("XZ").circle(fb["hub_d"] / 2.0).extrude(fb["thickness_y"] * 0.42, both=True)
    # 4 radial stator struts linking hub to outer shroud
    strut1 = cq.Workplane("XZ").box(fb["inner_d"] - 2.0, 5.0, 4.0).translate((0.0, -fb["thickness_y"] * 0.35, 0.0))
    strut2 = cq.Workplane("XZ").box(5.0, fb["inner_d"] - 2.0, 4.0).translate((0.0, -fb["thickness_y"] * 0.35, 0.0))
    return ring.union(hub).union(strut1).union(strut2)


def build_copper_cold_plate() -> cq.Workplane:
    """
    C11000 Oxygen-Free Copper Cold Plate (138 x 96 x 12 mm billet) with:
      - Recessed active skived micro-channel cavity (61.2 x 61.2 x 5.5 mm, representing 100x 0.25mm skived channels)
      - Dual inlet/outlet header manifold plenums
      - Continuous 2.0 x 1.8 mm O-ring face-seal gland (122 x 80 mm)
      - 2x G1/4 counterbored ports (Ø11.8 bore, Ø18.0 x 2.5 mm spotface)
      - 4x M4 mounting holes (Ø4.2 mm at 124 x 82 mm pattern)
    """
    cp = PARAMS["cold_plate_c11000"]
    # Build in XZ plane (thickness along Y to match chassis orientation)
    base = (
        cq.Workplane("XZ")
        .rect(cp["billet_x"], cp["billet_z"])
        .extrude(cp["billet_h"] / 2.0, both=True)
        .edges("|Y")
        .fillet(cp["corner_r"])
    )
    # Recessed micro-channel skiving pocket + dual header plenums on top face (+Y)
    base = (
        base.faces(">Y")
        .workplane()
        .rect(cp["active_core_x"] + 2.0 * cp["manifold_w"], cp["active_core_z"])
        .cutBlind(-cp["channel_depth"])
    )
    # Representative structural micro-fin array ridges inside active pocket (10 ribbed fins symbolizing 100x 0.25mm skived core)
    fin_bars = cq.Workplane("XZ")
    for k in range(-5, 6):
        z_pos = k * 5.0
        fin_bars = fin_bars.union(
            cq.Workplane("XZ")
            .box(cp["active_core_x"] - 2.0, 1.2, cp["channel_depth"] - 0.5)
            .translate((0.0, cp["billet_h"] / 2.0 - cp["channel_depth"] / 2.0 - 0.25, z_pos))
        )
    base = base.union(fin_bars)

    # O-ring groove (122 x 80 mm outer minus 118 x 76 mm inner = 2.0 mm wide x 1.8 mm deep)
    ox, oz = cp["o_ring_rect_x"], cp["o_ring_rect_z"]
    gw, gd = cp["o_ring_groove_w"], cp["o_ring_groove_d"]
    base = (
        base.faces(">Y")
        .workplane()
        .rect(ox, oz)
        .rect(ox - 2.0 * gw, oz - 2.0 * gw)
        .cutBlind(-gd)
    )

    # 2x G1/4 counterbored coolant ports + 4x M4 mounting holes
    px = cp["g14_port_spacing_x"] / 2.0
    base = (
        base.faces(">Y")
        .workplane()
        .pushPoints([(-px, 0.0), (px, 0.0)])
        .cboreHole(cp["g14_port_bore_d"], cp["g14_port_cbore_d"], cp["g14_port_cbore_depth"])
    )
    mx, mz = cp["mount_pattern_x"] / 2.0, cp["mount_pattern_z"] / 2.0
    base = (
        base.faces(">Y")
        .workplane()
        .pushPoints([(-mx, -mz), (mx, -mz), (mx, mz), (-mx, mz)])
        .hole(cp["mount_hole_d"])
    )
    return base


def build_fan_air_shroud_plenum() -> cq.Workplane:
    p = PARAMS["print_parts"]["fan_air_shroud_plenum"]
    # Outer loft minus inner loft -> exact 2.8 mm wall tapered convergent plenum (25.2 deg overhang)
    outer = (
        cq.Workplane("XZ")
        .workplane(offset=-p["height"] / 2.0)
        .rect(p["bot_w"], p["bot_d"])
        .workplane(offset=p["height"])
        .rect(p["top_w"], p["top_d"])
        .loft(ruled=True)
    )
    inner = (
        cq.Workplane("XZ")
        .workplane(offset=-p["height"] / 2.0 - 0.5)
        .rect(p["bot_w"] - 2 * p["wall_t"], p["bot_d"] - 2 * p["wall_t"])
        .workplane(offset=p["height"] + 1.0)
        .rect(p["top_w"] - 2 * p["wall_t"], p["top_d"] - 2 * p["wall_t"])
        .loft(ruled=True)
    )
    return outer.cut(inner)


def build_gpu_anti_sag_bracket() -> cq.Workplane:
    p = PARAMS["print_parts"]["gpu_anti_sag_bracket"]
    # L-section profile in YZ plane (matching generate_mfg.py profile), extruded along X
    yz_pts = [
        (0.0, 0.0), (26.0, 0.0), (26.0, 4.0), (11.0, 4.0), (4.5, 10.5),
        (4.5, 27.0), (14.5, 27.0), (14.5, 31.0), (4.5, 31.0), (4.5, 38.0), (0.0, 38.0),
    ]
    # Center profile around (0, 0) in YZ
    yz_centered = [(z - 13.0, y - 19.0) for (z, y) in yz_pts]
    wp = (
        cq.Workplane("YZ")
        .polyline(yz_centered)
        .close()
        .extrude(p["length_x"] / 2.0, both=True)
    )
    # 2x M3 floor anchor clearance holes
    wp = (
        wp.faces("<Y")
        .workplane()
        .pushPoints([(-52.0, 4.0), (52.0, 4.0)])
        .hole(3.4)
    )
    return wp


def build_radiator_adapter_frame() -> cq.Workplane:
    p = PARAMS["print_parts"]["radiator_adapter_frame"]
    t = p["wall_t"]
    wp = (
        cq.Workplane("XZ")
        .rect(p["outer_w"], p["outer_d"])
        .rect(p["outer_w"] - 2 * t, p["outer_d"] - 2 * t)
        .extrude(p["height"] / 2.0, both=True)
    )
    # 4x M4 corner clearance holes
    hx, hz = p["outer_w"] / 2.0 - t / 2.0, p["outer_d"] / 2.0 - t / 2.0
    wp = wp.faces(">Y").workplane().pushPoints([(-hx, -hz), (hx, -hz), (hx, hz), (-hx, hz)]).hole(4.4)
    return wp


def build_harness_cable_comb() -> cq.Workplane:
    p = PARAMS["print_parts"]["harness_cable_comb"]
    pts = [(0.0, 0.0), (p["width"], 0.0), (p["width"], p["height"])]
    y_cur = p["width"] - 2.1
    for _ in range(p["slots"]):
        y_hi = y_cur
        y_lo = y_cur - p["slot_w"]
        pts.extend([(y_hi, p["height"]), (y_hi, p["height"] - p["slot_d"]), (y_lo, p["height"] - p["slot_d"]), (y_lo, p["height"])])
        y_cur = y_lo - p["tooth_w"]
    pts.append((0.0, p["height"]))
    centered = [(u - p["width"] / 2.0, v - p["height"] / 2.0) for (u, v) in pts]
    return cq.Workplane("XY").polyline(centered).close().extrude(p["length"] / 2.0, both=True)


def build_gpu_board() -> cq.Workplane:
    g = PARAMS["subsystems"]["gpu_board"]
    pcb = cq.Workplane("XZ").box(g["w"], g["d"], 3.2).translate((0.0, -10.0, 0.0))
    # Dual GPU compute silicon dies + HBM3E packages + 16-phase VRM bar
    die1 = cq.Workplane("XZ").box(34.0, 34.0, 4.5).translate((-32.0, -6.0, 0.0))
    die2 = cq.Workplane("XZ").box(34.0, 34.0, 4.5).translate((26.0, -6.0, 0.0))
    vrm = cq.Workplane("XZ").box(14.0, 96.0, 12.0).translate((74.0, -2.0, 0.0))
    return pcb.union(die1).union(die2).union(vrm)


def build_radiator_core() -> cq.Workplane:
    r = PARAMS["subsystems"]["radiator"]
    core = cq.Workplane("XZ").box(r["w"], r["d"], r["h"] - 16.0)
    top_tank = cq.Workplane("XZ").box(r["w"], r["d"], 8.0).translate((0.0, (r["h"] - 8.0) / 2.0, 0.0))
    bot_tank = cq.Workplane("XZ").box(r["w"], r["d"], 8.0).translate((0.0, -(r["h"] - 8.0) / 2.0, 0.0))
    return core.union(top_tank).union(bot_tank)


def build_pump_reservoir() -> cq.Workplane:
    pr = PARAMS["subsystems"]["pump_reservoir"]
    cyl_main = cq.Workplane("XZ").circle(26.0).extrude(pr["h"] / 2.0, both=True).translate((-18.0, 0.0, -10.0))
    pump_blk = cq.Workplane("XZ").box(64.0, 64.0, 26.0).translate((14.0, -pr["h"] / 2.0 + 13.0, 18.0))
    return cyl_main.union(pump_blk)


def build_manifold_pipes() -> cq.Workplane:
    mp = PARAMS["subsystems"]["manifold_pipes"]
    pipe1 = cq.Workplane("YZ").circle(6.0).extrude(mp["w"] / 2.0, both=True).translate((0.0, 14.0, -8.0))
    pipe2 = cq.Workplane("YZ").circle(6.0).extrude(mp["w"] / 2.0, both=True).translate((0.0, 0.0, 0.0))
    pipe3 = cq.Workplane("YZ").circle(6.0).extrude(mp["w"] / 2.0, both=True).translate((0.0, -14.0, 8.0))
    bridge = cq.Workplane("XZ").box(24.0, 28.0, 42.0)
    return pipe1.union(pipe2).union(pipe3).union(bridge)


def build_psu_module() -> cq.Workplane:
    p = PARAMS["subsystems"]["psu"]
    return cq.Workplane("XZ").box(p["w"], p["d"], p["h"]).edges("|Y").chamfer(2.0)


def build_power_harness() -> cq.Workplane:
    ph = PARAMS["subsystems"]["power_harness"]
    bus = cq.Workplane("XZ").box(ph["w"] * 0.72, 18.0, 10.0)
    return bus


# =============================================================================
# 2. FULL ASSEMBLY BUILDER & GENUINE OCCT STEP AP242 EXPORTER
# =============================================================================
def build_full_assembly() -> cq.Assembly:
    assy = cq.Assembly(name="AI_Desktop_2124939201")
    c = PARAMS["chassis"]
    sp = PARAMS["sideplates"]
    fb = PARAMS["fan_bays"]
    cp = PARAMS["cold_plate_c11000"]
    pp = PARAMS["print_parts"]
    sub = PARAMS["subsystems"]

    def add(name: str, shape: cq.Workplane, origin: tuple[float, float, float], rgb: tuple[float, float, float]):
        assy.add(
            shape,
            name=name,
            loc=cq.Location(cq.Vector(*origin)),
            color=cq.Color(rgb[0], rgb[1], rgb[2], 1.0),
        )

    add("plinth_base", build_plinth_base(), c["plinth_origin"], (0.72, 0.74, 0.76))
    add("chassis_frame", build_chassis_frame(), c["frame_origin"], (0.58, 0.61, 0.63))
    add("inlet_sideplate_left", build_honeycomb_sideplate(), (-sp["x_offset"], sp["origin_y"], 0.0), (0.64, 0.68, 0.66))
    add("exhaust_sideplate_right", build_honeycomb_sideplate(), (sp["x_offset"], sp["origin_y"], 0.0), (0.64, 0.68, 0.66))
    add("upper_deck_lid", build_upper_deck_lid(), sub["upper_lid"]["origin"], (0.76, 0.78, 0.80))
    add("service_window_front", build_front_service_window(), sub["front_window"]["origin"], (0.70, 0.74, 0.76))

    fan_solid = build_axial_fan()
    add("axial_fan_left", fan_solid, (-fb["x_offset"], fb["deck_y"], 0.0), (0.20, 0.22, 0.24))
    add("axial_fan_right", fan_solid, (fb["x_offset"], fb["deck_y"], 0.0), (0.20, 0.22, 0.24))

    add("copper_cold_plate_spreader", build_copper_cold_plate(), cp["origin"], (0.82, 0.45, 0.24))
    add("compute_motherboard_gpu", build_gpu_board(), sub["gpu_board"]["origin"], (0.16, 0.26, 0.20))
    add("finned_radiator_core", build_radiator_core(), sub["radiator"]["origin"], (0.48, 0.56, 0.62))
    add("pump_reservoir_unit", build_pump_reservoir(), sub["pump_reservoir"]["origin"], (0.40, 0.80, 0.30))
    add("coolant_manifold_pipes", build_manifold_pipes(), sub["manifold_pipes"]["origin"], (0.85, 0.87, 0.90))
    add("psu_power_distribution", build_psu_module(), sub["psu"]["origin"], (0.30, 0.33, 0.36))
    add("power_harness_7way", build_power_harness(), sub["power_harness"]["origin"], (0.22, 0.62, 0.28))

    # 4 Engineered 3D-Printed Parts (ASA & PETG-CF)
    add("fan_air_shroud_plenum", build_fan_air_shroud_plenum(), pp["fan_air_shroud_plenum"]["origin"], (0.18, 0.21, 0.24))
    add("gpu_anti_sag_bracket", build_gpu_anti_sag_bracket(), pp["gpu_anti_sag_bracket"]["origin"], (0.14, 0.16, 0.18))
    add("radiator_adapter_frame", build_radiator_adapter_frame(), pp["radiator_adapter_frame"]["origin"], (0.20, 0.23, 0.26))
    add("harness_cable_comb", build_harness_cable_comb(), pp["harness_cable_comb"]["origin"], (0.15, 0.17, 0.19))

    return assy


def export_step_ap242(assy: cq.Assembly, out_step: pathlib.Path) -> dict:
    """Export genuine OpenCASCADE STEP AP242 and verify 0 dangling refs + round-trip import."""
    STEPControl_Controller.Init_s()
    Interface_Static.SetCVal_s("write.step.schema", "AP242DIS")
    Interface_Static.SetCVal_s("write.step.unit", "MM")
    Interface_Static.SetCVal_s("write.step.product.name", "AI-Desktop-2124939201")

    out_step.parent.mkdir(parents=True, exist_ok=True)
    assy.export(str(out_step), exportType="STEP")

    text = out_step.read_text(encoding="latin-1")
    defined = set(int(m) for m in re.findall(r"^#(\d+)\s*=", text, re.M))
    referenced = set(int(m) for m in re.findall(r"(?<!^)#(\d+)", text, re.M))
    dangling = referenced - defined
    has_iso_header = text.lstrip().startswith("ISO-10303-21;")
    has_ap242 = "AP242_MANAGED_MODEL_BASED_3D_ENGINEERING" in text

    # Round-trip import verification through OpenCASCADE STEP reader
    reimp = cq.importers.importStep(str(out_step))
    reimp_solids = len(reimp.solids().vals())
    bb = reimp.val().BoundingBox()

    assert has_iso_header, "Missing ISO-10303-21 header!"
    assert has_ap242, "Missing AP242 schema header!"
    assert len(dangling) == 0, f"Found {len(dangling)} dangling STEP entity refs!"
    assert reimp_solids >= 19, f"Expected >= 19 solids on round-trip, got {reimp_solids}"

    return {
        "file": "drawings/ai_desktop_assembly.step",
        "kernel": f"CadQuery {cq.__version__} / OpenCASCADE Technology (OCCT 7.9.3)",
        "schema": "AP242_MANAGED_MODEL_BASED_3D_ENGINEERING_MIM_LF",
        "bytes": out_step.stat().st_size,
        "entities": len(defined),
        "solids": reimp_solids,
        "dangling_refs": len(dangling),
        "valid_ap242": bool(has_iso_header and has_ap242 and len(dangling) == 0),
        "roundtrip_occt_valid": True,
        "bbox_mm": [round(bb.xlen, 2), round(bb.ylen, 2), round(bb.zlen, 2)],
    }


# =============================================================================
# 3. 2D ENGINEERING DXF EXPORTER FOR C11000 CU COLD PLATE
# =============================================================================
def export_cold_plate_dxf(out_dxf: pathlib.Path) -> dict:
    """Export layered AutoCAD R2010 DXF drawing for the 138x96x12 mm C11000 Cu 100-channel cold plate."""
    cp = PARAMS["cold_plate_c11000"]
    doc = ezdxf.new("R2010")
    doc.units = ezdxf.units.MM
    msp = doc.modelspace()

    layers = [
        ("OUTLINE", 7),
        ("MICRO_CHANNELS", 1),
        ("MANIFOLD_POCKET", 5),
        ("ORING_GROOVE", 6),
        ("PORTS_G14", 4),
        ("MOUNT_M4", 3),
        ("CENTERLINES", 8),
        ("ANNOT", 2),
    ]
    for lname, color in layers:
        doc.layers.add(lname, color=color)

    bx, bz, r = cp["billet_x"] / 2.0, cp["billet_z"] / 2.0, cp["corner_r"]

    def add_rounded_rect(hw: float, hh: float, cr: float, layer: str):
        # 4 straight segments + 4 quarter arcs
        msp.add_line((-hw + cr, -hh), (hw - cr, -hh), dxfattribs={"layer": layer})
        msp.add_line((hw, -hh + cr), (hw, hh - cr), dxfattribs={"layer": layer})
        msp.add_line((hw - cr, hh), (-hw + cr, hh), dxfattribs={"layer": layer})
        msp.add_line((-hw, hh - cr), (-hw, -hh + cr), dxfattribs={"layer": layer})
        msp.add_arc((hw - cr, -hh + cr), cr, 270, 360, dxfattribs={"layer": layer})
        msp.add_arc((hw - cr, hh - cr), cr, 0, 90, dxfattribs={"layer": layer})
        msp.add_arc((-hw + cr, hh - cr), cr, 90, 180, dxfattribs={"layer": layer})
        msp.add_arc((-hw + cr, -hh + cr), cr, 180, 270, dxfattribs={"layer": layer})

    # 1. Billet Outer Contour (138 x 96 mm, R4 corners)
    add_rounded_rect(bx, bz, r, "OUTLINE")

    # 2. O-Ring Seal Groove (122 x 80 mm outer / 118 x 76 mm inner, 2.0 mm wide x 1.8 mm deep)
    ox, oz = cp["o_ring_rect_x"] / 2.0, cp["o_ring_rect_z"] / 2.0
    gw = cp["o_ring_groove_w"]
    add_rounded_rect(ox, oz, 6.0, "ORING_GROOVE")
    add_rounded_rect(ox - gw, oz - gw, 4.0, "ORING_GROOVE")

    # 3. Dual Coolant Header Plenums + Active 100-Channel 0.25mm Skived Fin Array
    cx = cp["active_core_x"] / 2.0
    cz = cp["active_core_z"] / 2.0
    mw = cp["manifold_w"]
    ml = cp["manifold_len"] / 2.0
    # Left & Right manifold pockets
    msp.add_lwpolyline([(-cx - mw, -ml), (-cx, -ml), (-cx, ml), (-cx - mw, ml)], close=True, dxfattribs={"layer": "MANIFOLD_POCKET"})
    msp.add_lwpolyline([(cx, -ml), (cx + mw, -ml), (cx + mw, ml), (cx, ml)], close=True, dxfattribs={"layer": "MANIFOLD_POCKET"})
    # Active skived core boundary
    msp.add_lwpolyline([(-cx, -cz), (cx, -cz), (cx, cz), (-cx, cz)], close=True, dxfattribs={"layer": "MANIFOLD_POCKET"})
    # Exact 100 skived micro-channels (width 0.25 mm, pitch 0.50 mm, spanning 50.0 mm across Y)
    n_ch = cp["skived_channels"]
    pitch = cp["channel_pitch"]
    y_start = -((n_ch - 1) * pitch) / 2.0
    for i in range(n_ch):
        yc = y_start + i * pitch
        msp.add_line((-cx, yc), (cx, yc), dxfattribs={"layer": "MICRO_CHANNELS"})

    # 4. 2x G1/4 Coolant Port Counterbores (Ø11.8 through bore + Ø18.0 x 2.5 spotface)
    px = cp["g14_port_spacing_x"] / 2.0
    for sx in (-px, px):
        msp.add_circle((sx, 0.0), cp["g14_port_bore_d"] / 2.0, dxfattribs={"layer": "PORTS_G14"})
        msp.add_circle((sx, 0.0), cp["g14_port_cbore_d"] / 2.0, dxfattribs={"layer": "PORTS_G14"})

    # 5. 4x M4 Mounting Clearance Holes (Ø4.2 mm at 124 x 82 mm)
    mx, mz = cp["mount_pattern_x"] / 2.0, cp["mount_pattern_z"] / 2.0
    for sx in (-mx, mx):
        for sz in (-mz, mz):
            msp.add_circle((sx, sz), cp["mount_hole_d"] / 2.0, dxfattribs={"layer": "MOUNT_M4"})

    # 6. Centerlines & GD&T Title Annotations
    msp.add_line((-bx - 10.0, 0.0), (bx + 10.0, 0.0), dxfattribs={"layer": "CENTERLINES"})
    msp.add_line((0.0, -bz - 10.0), (0.0, bz + 10.0), dxfattribs={"layer": "CENTERLINES"})
    msp.add_text(
        "AI-DESKTOP-2124939201 | C11000 CU COLD PLATE | 138.0 x 96.0 x 12.0 mm BILLET",
        dxfattribs={"layer": "ANNOT", "height": 3.5},
    ).set_placement((-bx, -bz - 12.0))
    msp.add_text(
        "100x 0.25mm SKIVED MICRO-CHANNELS (PITCH 0.50mm, DEPTH 5.5mm) | O-RING 2.0x1.8mm | 2x G1/4 PORTS | 4x M4 (Ø4.2) | FLATNESS <=0.03mm Ra0.8",
        dxfattribs={"layer": "ANNOT", "height": 2.4},
    ).set_placement((-bx, -bz - 18.0))

    out_dxf.parent.mkdir(parents=True, exist_ok=True)
    doc.saveas(str(out_dxf))
    return {
        "file": "drawings/cold_plate_c11000.dxf",
        "entities": len(msp),
        "billet_mm": [cp["billet_x"], cp["billet_z"], cp["billet_h"]],
        "skived_channels": n_ch,
        "channel_width_mm": cp["channel_width"],
        "bytes": out_dxf.stat().st_size,
    }


def main() -> int:
    root = pathlib.Path(__file__).resolve().parent.parent
    draw_dir = root / "mfg" / "drawings"
    assy = build_full_assembly()
    step_stats = export_step_ap242(assy, draw_dir / "ai_desktop_assembly.step")
    dxf_stats = export_cold_plate_dxf(draw_dir / "cold_plate_c11000.dxf")
    summary = {"step_ap242": step_stats, "cold_plate_dxf": dxf_stats}
    print(json.dumps(summary, indent=2))
    return 0


if __name__ == "__main__":
    sys.exit(main())
