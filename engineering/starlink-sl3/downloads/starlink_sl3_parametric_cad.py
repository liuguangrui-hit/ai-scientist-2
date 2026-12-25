"""
Starlink SL-3 Parametric CAD Master Source (Cantus Engineering SOP v1.1)
Kernel: OpenCASCADE B-Rep (via Gmsh OCC / CadQuery compatible parameter table)
All key dimensions are locked to manifest.yaml & sim/cases.yaml (Redline G19).
"""

PARAMS = {
    # Enclosure & Radome (mm)
    "dish_width_x": 470.0,
    "dish_depth_z": 393.21,
    "corner_radius": 36.0,
    "bezel_height": 17.4,
    "bezel_rim_width": 25.0,
    "radome_thickness_opt": 1.45,       # Meep FDTD optimized (er=2.35, IL <= 0.324 dB)
    "epdm_groove_width": 3.20,          # 2.50 mm EPDM cord -> 22.0% IP67 squeeze
    "epdm_groove_depth": 1.95,
    # Backplate & Thermal Stack (mm)
    "backplate_thickness": 7.4,
    "thermal_fin_height": 3.5,          # CalculiX thermal upgraded (1.45x finned area, eps=0.88)
    "spreader_thickness": 3.5,          # Upgraded from 2.4 mm ADC12 -> 3.5 mm 6063-T5
    # FEA-Reinforced Kickstand (6061-T6, mm)
    "stand_height": 112.0,
    "pedestal_w": 57.0,
    "pedestal_d": 58.0,
    "pedestal_h": 13.0,
    "cheek_thickness": 7.5,             # Upgraded from 5.3 mm -> 7.5 mm (25 m/s FEA SF=13.03)
    "cheek_depth": 31.0,                # Shifted +5 mm aft for BVH 0-clash swing
    "cheek_spacing_half": 18.0,
    "base_gusset_height": 24.0,
    "trunnion_pin_dia": 16.0,           # 17-4PH hardened pin
    "trunnion_bore_dia": 16.50,         # +0.25 mm/side H8 running clearance
    "trunnion_clevis_offset": 18.0,     # J = D/2 + 18.0 mm (BVH KQA-01 0-clash verified)
    "anchor_bolt_hole_dia": 8.5,        # 4x M8 A4-80 stainless
    # Waterproof RJ45 Port Seat (mm)
    "m20_gland_bore_dia": 20.3,
    "cable_strain_bore_dia": 16.6,
    "port_oring_depth": 1.80,
}

if __name__ == "__main__":
    print("Starlink SL-3 Parametric CAD Parameters (SOP v1.1):", len(PARAMS), "locked dimensions.")
    for k, v in PARAMS.items():
        print(f"  {k:26s} = {v} mm")
