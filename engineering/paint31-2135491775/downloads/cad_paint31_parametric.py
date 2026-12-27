#!/usr/bin/env python3
"""Paint 31 — Parametric OpenCASCADE (OCP) B-Rep CAD Generator & AP242 STEP Round-Trip Verifier.
Builds three exact parametric industrial sub-components matching the Paint 31 digital twin:
  1. High-Speed -60 kV Rotary Bell Shroud & Ø65 mm Cup Housing (Al7075-T6 / PEEK shroud)
  2. ISO 9409-1-125-6-M10 Robot Wrist Mounting Flange (Al7075-T6)
  3. Iter 2 Stiffened S355JR Steel Robot Pedestal (894x894x363 mm, 14 mm walls + 12 mm cruciform ribs)
Exports AP242 STEP with OpenCASCADE STEPControl_Reader verification + 100% watertight STL & 3MF.
All paths strictly relative.
"""
from __future__ import annotations

import json
import math
from pathlib import Path
from typing import Any, Dict, List, Tuple

import numpy as np
import trimesh

from OCP.gp import gp_Pnt, gp_Dir, gp_Ax2, gp_Trsf, gp_Vec
from OCP.BRepPrimAPI import BRepPrimAPI_MakeCylinder, BRepPrimAPI_MakeCone, BRepPrimAPI_MakeBox
from OCP.BRepAlgoAPI import BRepAlgoAPI_Fuse, BRepAlgoAPI_Cut
from OCP.BRepBuilderAPI import BRepBuilderAPI_Transform
from OCP.TopoDS import TopoDS_Compound, TopoDS
from OCP.BRep import BRep_Builder, BRep_Tool
from OCP.BRepMesh import BRepMesh_IncrementalMesh
from OCP.TopExp import TopExp_Explorer
from OCP.TopAbs import TopAbs_FACE, TopAbs_SOLID
from OCP.TopLoc import TopLoc_Location
from OCP.BRepGProp import BRepGProp
from OCP.GProp import GProp_GProps
from OCP.Bnd import Bnd_Box
from OCP.BRepBndLib import BRepBndLib
from OCP.STEPControl import STEPControl_Writer, STEPControl_Reader, STEPControl_AsIs
from OCP.Interface import Interface_Static
from OCP.IFSelect import IFSelect_RetDone

MFG_DIR = Path(__file__).resolve().parent
CAD_DIR = MFG_DIR / "cad"

# Locked parametric dimensions (mm) referenced in Frontend Parametric Modeling Tab
PARAMS_MM = {
    "bell_cup_od_mm": 65.0,
    "bell_shroud_od_mm": 122.0,
    "bell_shroud_h_mm": 118.0,
    "wrist_flange_od_mm": 152.0,
    "wrist_flange_t_mm": 24.0,
    "wrist_pcd_mm": 125.0,
    "pedestal_w_mm": 894.0,
    "pedestal_h_mm": 363.0,
    "pedestal_flange_w_mm": 1000.0,
    "pedestal_flange_t_mm": 27.0,
    "pedestal_wall_t_mm": 14.0,
    "pedestal_gusset_t_mm": 12.0,
    "pedestal_bolt_xy_mm": 714.0,
}


def make_cyl(r: float, h: float, x: float = 0.0, y: float = 0.0, z: float = 0.0):
    ax = gp_Ax2(gp_Pnt(x, y, z), gp_Dir(0, 0, 1))
    return BRepPrimAPI_MakeCylinder(ax, r, h).Shape()


def make_cone(r1: float, r2: float, h: float, z: float = 0.0):
    ax = gp_Ax2(gp_Pnt(0, 0, z), gp_Dir(0, 0, 1))
    return BRepPrimAPI_MakeCone(ax, r1, r2, h).Shape()


def make_box(x0: float, y0: float, z0: float, dx: float, dy: float, dz: float):
    return BRepPrimAPI_MakeBox(gp_Pnt(x0, y0, z0), dx, dy, dz).Shape()


def translate_shape(shape, dx: float, dy: float, dz: float):
    tr = gp_Trsf()
    tr.SetTranslation(gp_Vec(dx, dy, dz))
    return BRepBuilderAPI_Transform(shape, tr, True).Shape()


def build_bell_shroud_housing():
    """High-speed -60 kV rotary bell shroud housing + conical shaping-air nozzle (mm)."""
    r_outer = PARAMS_MM["bell_shroud_od_mm"] * 0.5  # 61.0
    r_cup = PARAMS_MM["bell_cup_od_mm"] * 0.5       # 32.5
    # Base flange + cylindrical body + tapered electrostatic shroud cone
    base = make_cyl(r_outer + 7.0, 18.0, 0, 0, 0.0)
    body = make_cyl(r_outer, 54.0, 0, 0, 18.0)
    cone = make_cone(r_outer, r_cup + 10.5, 46.0, 72.0)
    s = BRepAlgoAPI_Fuse(BRepAlgoAPI_Fuse(base, body).Shape(), cone).Shape()
    # Hollow turbine & paint-feed central bore + bell cup recess
    bore = make_cyl(22.0, 124.0, 0, 0, -3.0)
    cup_cavity = make_cone(26.0, r_cup + 1.5, 38.0, 82.0)
    s = BRepAlgoAPI_Cut(s, bore).Shape()
    s = BRepAlgoAPI_Cut(s, cup_cavity).Shape()
    # 6x shaping-air ports on Ø96 mm PCD + 6x M6 flange mounting holes on Ø126 mm PCD
    for k in range(6):
        ang = k * math.pi / 3.0
        px, py = 48.0 * math.cos(ang), 48.0 * math.sin(ang)
        s = BRepAlgoAPI_Cut(s, make_cyl(2.6, 120.0, px, py, -2.0)).Shape()
        mx, my = 63.0 * math.cos(ang + math.pi / 6.0), 63.0 * math.sin(ang + math.pi / 6.0)
        s = BRepAlgoAPI_Cut(s, make_cyl(3.3, 24.0, mx, my, -3.0)).Shape()
    return s


def build_wrist_iso_flange():
    """ISO 9409-1-125-6-M10 robot wrist adapter flange (mm)."""
    r_out = PARAMS_MM["wrist_flange_od_mm"] * 0.5  # 76.0
    t = PARAMS_MM["wrist_flange_t_mm"]             # 24.0
    pcd_r = PARAMS_MM["wrist_pcd_mm"] * 0.5        # 62.5
    disc = make_cyl(r_out, t, 0, 0, 0.0)
    spigot = make_cyl(46.0, 10.0, 0, 0, t)
    s = BRepAlgoAPI_Fuse(disc, spigot).Shape()
    # Central hollow cable & HV feed-through bore (Ø68 mm H7)
    s = BRepAlgoAPI_Cut(s, make_cyl(34.0, t + 16.0, 0, 0, -3.0)).Shape()
    # 6x M10 clearance (Ø10.5 mm) + counterbore (Ø17.5 x 10.5 mm) on Ø125 mm PCD
    for k in range(6):
        ang = k * math.pi / 3.0
        hx, hy = pcd_r * math.cos(ang), pcd_r * math.sin(ang)
        s = BRepAlgoAPI_Cut(s, make_cyl(5.25, t + 6.0, hx, hy, -3.0)).Shape()
        s = BRepAlgoAPI_Cut(s, make_cyl(8.75, 11.0, hx, hy, t - 10.5)).Shape()
    # ISO locating dowel hole Ø10 H7 at angle 30 deg
    dx, dy = pcd_r * math.cos(math.pi / 6.0), pcd_r * math.sin(math.pi / 6.0)
    s = BRepAlgoAPI_Cut(s, make_cyl(5.0, t + 6.0, dx, dy, -3.0)).Shape()
    return s


def build_stiffened_pedestal():
    """Iter 2 Stiffened S355JR Steel Robot Pedestal (894x894x363 mm, 14 mm walls + 12 mm cruciform ribs)."""
    W = PARAMS_MM["pedestal_w_mm"]          # 894
    H_box = 336.0
    FW = PARAMS_MM["pedestal_flange_w_mm"]  # 1000
    FT = PARAMS_MM["pedestal_flange_t_mm"]  # 27
    wt = PARAMS_MM["pedestal_wall_t_mm"]    # 14
    gt = PARAMS_MM["pedestal_gusset_t_mm"]  # 12
    bxy = PARAMS_MM["pedestal_bolt_xy_mm"] * 0.5  # 357

    outer = make_box(-W / 2, -W / 2, 0.0, W, W, H_box)
    # Hollow interior cavity leaving 28 mm baseplate + 14 mm perimeter walls
    cav = make_box(-W / 2 + wt, -W / 2 + wt, 28.0, W - 2 * wt, W - 2 * wt, H_box - 26.0)
    hollow = BRepAlgoAPI_Cut(outer, cav).Shape()
    # Cruciform internal stiffening gusset ribs (12 mm thick)
    rib_x = make_box(-W / 2 + wt - 2.0, -gt / 2, 26.0, W - 2 * wt + 4.0, gt, H_box - 24.0)
    rib_y = make_box(-gt / 2, -W / 2 + wt - 2.0, 26.0, gt, W - 2 * wt + 4.0, H_box - 24.0)
    top_flange = make_box(-FW / 2, -FW / 2, H_box, FW, FW, FT)
    s = BRepAlgoAPI_Fuse(hollow, rib_x).Shape()
    s = BRepAlgoAPI_Fuse(s, rib_y).Shape()
    s = BRepAlgoAPI_Fuse(s, top_flange).Shape()
    # Central cable access port (Ø240 mm) + 4x M20 anchor holes on 714x714 mm pattern
    s = BRepAlgoAPI_Cut(s, make_cyl(120.0, H_box + FT + 10.0, 0, 0, -5.0)).Shape()
    for sx in (-1.0, 1.0):
        for sy in (-1.0, 1.0):
            s = BRepAlgoAPI_Cut(s, make_cyl(11.0, 40.0, sx * bxy, sy * bxy, -5.0)).Shape()
            # Top robot-turret bolt holes (4x M16 on 620x620 mm)
            s = BRepAlgoAPI_Cut(s, make_cyl(9.0, FT + 10.0, sx * 310.0, sy * 310.0, H_box - 4.0)).Shape()
    return s


def shape_props(shape) -> Dict[str, Any]:
    props = GProp_GProps()
    BRepGProp.VolumeProperties_s(shape, props)
    vol_mm3 = float(props.Mass())
    box = Bnd_Box()
    BRepBndLib.Add_s(shape, box)
    cmin, cmax = box.CornerMin(), box.CornerMax()
    xmin, ymin, zmin = cmin.X(), cmin.Y(), cmin.Z()
    xmax, ymax, zmax = cmax.X(), cmax.Y(), cmax.Z()
    exp = TopExp_Explorer(shape, TopAbs_SOLID)
    n_solids = 0
    while exp.More():
        n_solids += 1
        exp.Next()
    return {
        "solids": n_solids,
        "volume_mm3": round(vol_mm3, 1),
        "bbox_mm": [round(xmax - xmin, 2), round(ymax - ymin, 2), round(zmax - zmin, 2)],
    }


def shape_to_trimesh(shape, lin_defl: float = 0.65, ang_defl: float = 0.30) -> trimesh.Trimesh:
    BRepMesh_IncrementalMesh(shape, lin_defl, False, ang_defl, True)
    verts: List[Tuple[float, float, float]] = []
    faces: List[Tuple[int, int, int]] = []
    exp = TopExp_Explorer(shape, TopAbs_FACE)
    v_off = 0
    while exp.More():
        face = TopoDS.Face(exp.Current())
        loc = TopLoc_Location()
        tri = BRep_Tool.Triangulation_s(face, loc)
        if tri is not None:
            trsf = loc.Transformation()
            nb_n = tri.NbNodes()
            nb_t = tri.NbTriangles()
            is_rev = (face.Orientation() == 1)  # TopAbs_REVERSED == 1
            for i in range(1, nb_n + 1):
                pt = tri.Node(i).Transformed(trsf)
                verts.append((pt.X(), pt.Y(), pt.Z()))
            for i in range(1, nb_t + 1):
                n1, n2, n3 = tri.Triangle(i).Get()
                if is_rev:
                    faces.append((v_off + n1 - 1, v_off + n3 - 1, v_off + n2 - 1))
                else:
                    faces.append((v_off + n1 - 1, v_off + n2 - 1, v_off + n3 - 1))
            v_off += nb_n
        exp.Next()
    mesh = trimesh.Trimesh(vertices=np.array(verts, dtype=float), faces=np.array(faces, dtype=int), process=True)
    mesh.merge_vertices(merge_tex=True, merge_norm=True)
    trimesh.repair.fix_normals(mesh)
    return mesh


def main() -> None:
    CAD_DIR.mkdir(parents=True, exist_ok=True)
    shroud = build_bell_shroud_housing()
    flange = build_wrist_iso_flange()
    pedestal = build_stiffened_pedestal()

    # Build clean spaced assembly compound for AP242 STEP export
    comp = TopoDS_Compound()
    builder = BRep_Builder()
    builder.MakeCompound(comp)
    builder.Add(comp, pedestal)
    builder.Add(comp, translate_shape(flange, 700.0, 0.0, 0.0))
    builder.Add(comp, translate_shape(shroud, 700.0, 0.0, 42.0))

    # 1. Export OpenCASCADE STEP AP242
    step_path = CAD_DIR / "paint31_bell_flange_pedestal.step"
    Interface_Static.SetCVal_s("write.step.schema", "AP242DIS")
    Interface_Static.SetCVal_s("write.step.unit", "MM")
    writer = STEPControl_Writer()
    writer.Transfer(comp, STEPControl_AsIs)
    status = writer.Write(str(step_path))
    if status != IFSelect_RetDone:
        raise RuntimeError("STEP AP242 write failed!")

    # 2. Mandatory OpenCASCADE round-trip read-back check
    reader = STEPControl_Reader()
    st_r = reader.ReadFile(str(step_path))
    if st_r != IFSelect_RetDone:
        raise RuntimeError("STEP AP242 read-back failed!")
    reader.TransferRoots()
    rb_shape = reader.OneShape()
    orig_p = shape_props(comp)
    rb_p = shape_props(rb_shape)
    vol_drift_pct = abs(rb_p["volume_mm3"] - orig_p["volume_mm3"]) / max(orig_p["volume_mm3"], 1.0) * 100.0

    # 3. Export 100% Watertight STL & multi-part 3MF
    m_shroud = shape_to_trimesh(shroud, lin_defl=0.45)
    m_flange = shape_to_trimesh(flange, lin_defl=0.45)
    m_pedestal = shape_to_trimesh(pedestal, lin_defl=2.0)

    stl_shroud = CAD_DIR / "bell_shroud_housing.stl"
    stl_flange = CAD_DIR / "wrist_iso_flange.stl"
    m_shroud.export(str(stl_shroud))
    m_flange.export(str(stl_flange))

    # Multi-part printable 3MF (shroud + flange placed side-by-side on build plate Z=0)
    scene_3mf = trimesh.Scene()
    scene_3mf.add_geometry(m_shroud, node_name="bell_shroud_housing", geom_name="bell_shroud_housing")
    m_fl_shift = m_flange.copy()
    m_fl_shift.apply_translation([175.0, 0.0, 0.0])
    scene_3mf.add_geometry(m_fl_shift, node_name="wrist_iso_flange", geom_name="wrist_iso_flange")
    tmf_path = CAD_DIR / "paint31_bell_flange_printable.3mf"
    scene_3mf.export(str(tmf_path))

    report = {
        "schema_version": "cantus-cad-audit/2.0",
        "kernel": "OpenCASCADE OCP 8.0.1.1",
        "params_mm": PARAMS_MM,
        "step_ap242": {
            "file": step_path.name,
            "bytes": step_path.stat().st_size,
            "orig": orig_p,
            "readback": rb_p,
            "vol_drift_pct": round(vol_drift_pct, 6),
            "readback_ok": (rb_p["solids"] == 3 and vol_drift_pct < 0.01),
        },
        "parts": {
            "bell_shroud_housing": {
                "props": shape_props(shroud),
                "stl_bytes": stl_shroud.stat().st_size,
                "tris": int(len(m_shroud.faces)),
                "watertight": bool(m_shroud.is_watertight),
                "volume_cm3": round(float(m_shroud.volume) / 1000.0, 2),
                "mass_al7075_kg": round(float(m_shroud.volume) * 2.81e-6, 3),
            },
            "wrist_iso_flange": {
                "props": shape_props(flange),
                "stl_bytes": stl_flange.stat().st_size,
                "tris": int(len(m_flange.faces)),
                "watertight": bool(m_flange.is_watertight),
                "volume_cm3": round(float(m_flange.volume) / 1000.0, 2),
                "mass_al7075_kg": round(float(m_flange.volume) * 2.81e-6, 3),
            },
            "stiffened_pedestal_s355jr": {
                "props": shape_props(pedestal),
                "tris": int(len(m_pedestal.faces)),
                "watertight": bool(m_pedestal.is_watertight),
                "volume_cm3": round(float(m_pedestal.volume) / 1000.0, 2),
                "mass_steel_kg": round(float(m_pedestal.volume) * 7.85e-6, 2),
            },
        },
        "threemf": {"file": tmf_path.name, "bytes": tmf_path.stat().st_size},
    }
    (CAD_DIR / "cad_verification.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
    print(
        f"CAD_OK step_rb={report['step_ap242']['readback_ok']} solids={rb_p['solids']} drift={vol_drift_pct:.5f}% "
        f"shroud_wt={m_shroud.is_watertight} flange_wt={m_flange.is_watertight} ped_wt={m_pedestal.is_watertight}"
    )
    if not (report["step_ap242"]["readback_ok"] and m_shroud.is_watertight and m_flange.is_watertight and m_pedestal.is_watertight):
        raise SystemExit(1)


if __name__ == "__main__":
    main()
