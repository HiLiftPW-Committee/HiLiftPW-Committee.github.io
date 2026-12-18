---
layout: default
permalink: /HLPW6/grids
title: HLPW6 Grids
nav: false
---

# Committee Grids for HLPW6
---
## Grid Families for Test Case 1

#### RANS
[R.1.TC1.01](https://aiaa-hlpw.org/HLPW6/grids_R1TC1_01)  HeldenMesh fixed grid family (Helden Series 03)

[R.1.TC1.02](https://aiaa-hlpw.org/HLPW6/grids_R1TC1_02)  HeldenMesh Adaptive grid family (Helden Series 04)

[R.1.TC1.03](https://aiaa-hlpw.org/HLPW6/grids_R1TC1_03)  Pointwise grid family (HexVoxel F1)

[R.1.TC1.04](https://aiaa-hlpw.org/HLPW6/grids_R1TC1_04)  Pointwise grid family (HexIsoTet F2)

#### RANS (Special Consideration)
[R.1.TC1NoBrk.01](https://aiaa-hlpw.org/HLPW6/grids_R1TC1NoSBrk) HeldenMesh fixed grid family for configuration with no slat brackets

#### High Order
[HO.1.TC1.01](https://aiaa-hlpw.org/HLPW6/grids_HO1TC1_01) Pointwise quadratic grid family (intended for RANS)

[HO.1.TC1.02](https://aiaa-hlpw.org/HLPW6/grids_HO1TC1_02) BSC All Tet Q2 grid (intended for WM-LES)

[HO.1.TC1.03](https://hlpw6.s3.us-east-1.amazonaws.com/grids/HighOrder/H.1.TC1.WRLES.01/CDS_PW_TC1_F1_WRLES_Lvl-B_Q2.cgns.zip) Pointwise Q2 grid (intended for WR-LES)

[HO.1.TC1.04](https://aiaa-hlpw.org/HLPW6/grids_HO1TC1_04) CENTAUR curved Q2 mesh, Unstructured

[HO.1.TC1.05](https://aiaa-hlpw.org/HLPW6/grids_HO1TC1_05) CENTAUR curved Q2 mesh, Quad-Dominant

#### HRLES
[H.1.TC1.01](https://aiaa-hlpw.org/HLPW6/grids_H1TC1_01) Embraer's HRLES grid family generated with ANSA

[H.1.TC1.02](https://aiaa-hlpw.org/HLPW6/grids_H1TC1_02) Cadence's HRLES grid family generated with ANSA

---

## Grid Families for Test Case 3
#### HRLES

[H.1.TC3.01](https://aiaa-hlpw.org/HLPW6/grids_H1TC3_01) Cadence's HRLES grid family generated with ANSA (Comparable to H.1.TC1.02 Level C)


---

## Naming Key
[Method].[Fixed/Adapt].[TestCase].[FamilyNumber]

* Method = R (RANS), W (WMLES), H (HRLES), or HO (HighOrder)
* Fixed/Adapt = 1 (Fixed Grid), 2 (Adapted Grid)
* TestCase = TC1, TC2, or TC3
* FamilyNumber = Unique family number assigned for tracking
