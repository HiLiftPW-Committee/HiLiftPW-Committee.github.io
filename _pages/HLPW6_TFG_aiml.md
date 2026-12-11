---
layout: default
permalink: /HLPW6/TFG_AIML/
title: HLPW6 Artificial Intelligence & Machine Learning TFG
nav: false
---

# HLPW6 AI/ML Technical Focus Group

Test Case 4 uses [HiLiftAeroML](https://huggingface.co/datasets/nvidia/HiLiftAeroML) to compare surrogate predictions on the NASA Common Research Model high-lift configuration.

- [TC4 evaluator and pilot guide](https://github.com/High-Lift-Prediction-Workshop/HLPW6-TC4/blob/tc4-pilot/docs/PARTICIPANT_GUIDE.md)
- [TC4 results dashboard]({{ '/HLPW6/TFG_AIML/results/' | relative_url }})

## Submission tracks

| Track | Required native predictions | Maximum score |
|---|---|---:|
| Surface only | Surface pressure and wall shear | 60 / 100 |
| Surface and volume | Surface pressure and wall shear, volume pressure and velocity | 100 / 100 |

Use the pinned case list for your declared split. Workshop comparisons group results by track and evaluation contract. The evaluator integrates forces and moments from the surface fields.

## Pilot

The pilot checks the participant workflow and the scoring release. Invited teams start with one real case and then run a complete 36-case single-angle split once the organisers provide the validated scoring support. The recommended common comparison for the workshop is the 360-case `full` split.

Send the evaluator ZIP and its SHA-256 sidecar to the workshop contact through the private link agreed for the pilot. The public dashboard displays approved results. Public workshop intake is closed during the pilot.
