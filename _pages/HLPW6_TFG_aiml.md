---
layout: default
permalink: /HLPW6/TFG_AIML
title: HLPW6 Artificial Intelligence & Machine Learning TFG
nav: false
---

# HLPW6 AI/ML Technical Focus Group

## Test Case 4 – HiLiftAeroML

**Submissions are open for the HLPW6 mini-workshop at AIAA SciTech on 13 January 2027.**
Please send your results as soon as possible and **no later than 7 January 2027** so we can check the plots and prepare the comparisons.

[Download HiLiftAeroML](https://huggingface.co/datasets/nvidia/HiLiftAeroML) · [Follow the submission guide](https://github.com/High-Lift-Prediction-Workshop/HLPW6-TC4/blob/main/docs/PARTICIPANT_QUICKSTART.md) · [Run the local dashboard](https://github.com/High-Lift-Prediction-Workshop/HLPW6-TC4/blob/main/dashboard/README.md)

### What to predict

We compare machine learning predictions with CFD results for the high-lift NASA Common Research Model (CRM-HL). Choose one of the [14 official splits](https://github.com/High-Lift-Prediction-Workshop/HLPW6-TC4/tree/main/contract/splits) that matches your training data. One model on one complete split is enough.

- **Surface only** – predict pressure and wall shear at every surface point.
- **Surface and volume** – also predict pressure and velocity at every valid volume point.

For example, the 4° split (`single_aoa_4`) has 36 test cases. You can check one case first, then score the full test set. The [evaluator](https://github.com/High-Lift-Prediction-Workshop/HLPW6-TC4) calculates forces, moments and profiles from your predictions.

### Required compute report

**Both prediction scopes require training and inference compute.** Follow the [compute guide and example](https://github.com/High-Lift-Prediction-Workshop/HLPW6-TC4/blob/main/docs/COMPUTE.md) before running your model. Record hardware, training hours and device-hours for each stage you performed. Label training estimates and identify any upstream training. Measure elapsed seconds and total device-seconds for inference over the entire test split, including both domains for a combined result. Record precision and whether preprocessing and mapping were included.

We report compute separately from the accuracy score. If you have already scored your predictions and have matching measurements, [update the tools and repackage your result](https://github.com/High-Lift-Prediction-Workshop/HLPW6-TC4/blob/main/docs/COMPUTE.md#already-have-results) without rescoring.

### How to submit

1. Follow the [TC4 quickstart](https://github.com/High-Lift-Prediction-Workshop/HLPW6-TC4/blob/main/docs/PARTICIPANT_QUICKSTART.md) to declare your entry, reuse or download the native CFD files, and install the scoring support.
2. Time inference with your model, export the predictions and score all test cases locally.
3. Run `hlpw6-aiml init-compute` on the scored directory, [complete and check `compute.json`](https://github.com/High-Lift-Prediction-Workshop/HLPW6-TC4/blob/main/docs/COMPUTE.md#add-the-record-after-scoring) and review the local report. Then [package the result and verify the ZIP and checksum](https://github.com/High-Lift-Prediction-Workshop/HLPW6-TC4/blob/main/docs/SUBMISSION.md).
4. Optionally, import `submission.zip` into the [local dashboard](https://github.com/High-Lift-Prediction-Workshop/HLPW6-TC4/blob/main/dashboard/README.md) to check your scores and compute metrics, then compare predicted profiles with CFD. Importing the ZIP keeps it on your computer.
5. **Email only `submission.zip` and `submission.zip.sha256`** directly to Neil Ashton at [neil@neilashton.co.uk](mailto:neil@neilashton.co.uk). The ZIP includes the compute report. Keep your model checkpoint, full fields and HTML report local.

The January deadline applies only to the SciTech mini-workshop. We will announce submission details for the full HLPW6 workshop at AIAA Aviation separately.
