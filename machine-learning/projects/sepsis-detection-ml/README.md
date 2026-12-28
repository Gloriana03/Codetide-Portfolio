# Machine Learning for Sepsis Detection

## Project Overview

This project investigates the effectiveness of machine-learning algorithms in classifying hourly observations according to the SepsisLabel in the PhysioNet 2019 dataset.

The study compares an INEWS-informed threshold baseline with four machine-learning algorithms to investigate whether adding white blood cell count (WBC) and lactate improves classification performance compared with using five core vital signs.

The project was developed as part of the MSc in Artificial Intelligence at the National College of Ireland (NCI).

## Research Question

How effectively can Logistic Regression, Random Forest, Multi-Layer Perceptron and XGBoost classify hourly observations according to the SepsisLabel in the PhysioNet 2019 dataset, and does adding white blood cell count and lactate improve performance compared with using five core vital signs?

## Research Objectives

- Explore the characteristics, class distribution and missingness of the PhysioNet 2019 dataset.
- Implement a reproducible patient-level preprocessing pipeline.
- Develop an INEWS-informed threshold baseline.
- Train and evaluate four machine-learning algorithms.
- Investigate the effect of adding laboratory measurements.
- Compare classification performance and computational efficiency.
- Examine representative classification errors.
- Investigate statistical uncertainty using patient-level bootstrapping.
- Discuss limitations and potential applications within Irish healthcare.

## Dataset

The project uses the public training dataset from the PhysioNet/Computing in Cardiology Challenge 2019.

Dataset source:

https://physionet.org/content/challenge-2019/1.0.0/

### Dataset Characteristics

| Characteristic | Value |
|---|---:|
| Training Set A patients | 20,336 |
| Training Set B patients | 20,000 |
| Total patients | 40,336 |
| Total hourly observations | 1,552,210 |
| Positive-labelled observations | 27,916 |
| Negative-labelled observations | 1,524,294 |
| Positive observation prevalence | 1.80% |
| Patients containing positive labels | 2,932 |

The substantial class imbalance makes precision, recall, F1-score and PR-AUC particularly important evaluation measures.

### Missing Clinical Measurements

| Feature | Missing Values |
|---|---:|
| HR | 9.88% |
| Temp | 66.16% |
| O2Sat | 13.06% |
| SBP | 14.58% |
| Resp | 15.35% |
| WBC | 93.59% |
| Lactate | 97.33% |

The high missingness of laboratory measurements is an important consideration when interpreting the experimental results.

## Experimental Design

### Experiment 1 - Core Vital Signs

- Heart rate (HR)
- Temperature (Temp)
- Oxygen saturation (O2Sat)
- Systolic blood pressure (SBP)
- Respiration rate (Resp)

### Experiment 2 - Expanded Clinical Features

- Heart rate (HR)
- Temperature (Temp)
- Oxygen saturation (O2Sat)
- Systolic blood pressure (SBP)
- Respiration rate (Resp)
- White blood cell count (WBC)
- Lactate

Both experiments use the same patient partitions and evaluation procedures to support a controlled feature-set comparison.

## Methodology

### Patient-Level Splitting

A stratified patient-level split is used to prevent observations belonging to the same patient from appearing across different partitions.

| Partition | Proportion | Patients | Hourly Observations |
|---|---:|---:|---:|
| Training | 70% | 28,235 | 1,086,436 |
| Validation | 15% | 6,050 | 231,472 |
| Test | 15% | 6,051 | 234,302 |

- Random seed: 42
- Patient overlap between partitions: 0
- Chronological ordering retained using ICULOS
- Stratification based on whether a patient contains at least one positive SepsisLabel

### Preprocessing

- Training-derived median imputation.
- Training-derived feature standardisation.
- Separate preprocessing parameters for each feature set.
- Scaled features for Logistic Regression and MLP.
- Unscaled features for Random Forest and XGBoost.
- Identical fitted preprocessing parameters applied to validation and test data.

### Model Selection

- Hyperparameters selected using validation PR-AUC.
- Classification thresholds selected using maximum validation F1-score.
- Selected configurations fixed before their respective test evaluations.
- PR-AUC calculated using trapezoidal integration of the precision-recall curve.

## Models Evaluated

### INEWS-Informed Threshold Baseline

A non-machine-learning reference system based on five physiological measurements and a fixed partial scoring threshold.

The baseline is informed by INEWS Version 2 but does not reproduce the complete clinical scoring framework.

### Logistic Regression

A linear classification model used as a relatively simple and computationally efficient machine-learning approach.

- Regularisation parameter: C = 0.1
- Class weighting: balanced

### Random Forest

An ensemble learning algorithm that combines multiple decision trees.

- Number of trees: 100
- Maximum depth: 5
- Class weighting: balanced

### Multi-Layer Perceptron

A feedforward neural-network classifier.

- Hidden layers: one
- Hidden neurons: 64
- Activation function: ReLU
- Optimiser: Adam

### XGBoost

A gradient-boosted decision-tree algorithm added following feedback on the original research proposal.

- Number of estimators: 200
- Maximum depth: 3
- Learning rate: 0.05
- Class weighting: training-derived scale_pos_weight

## Evaluation Metrics

Primary evaluation metrics:

- Precision
- Recall
- F1-score
- PR-AUC

Additional evaluation measures:

- False positives
- False negatives
- False-positive rate
- False-negative rate
- Positive prediction rate
- Training time
- Test inference time
- Validation-to-test stability
- Patient-level bootstrap confidence intervals

## Final Test Results

| Model | Experiment | Precision | Recall | F1-score | PR-AUC |
|---|---|---:|---:|---:|---:|
| Threshold Baseline | 1 | 0.0324 | 0.3367 | 0.0591 | 0.0302 |
| Logistic Regression | 1 | 0.0440 | 0.1700 | 0.0699 | 0.0323 |
| Logistic Regression | 2 | 0.0480 | 0.1650 | 0.0744 | 0.0336 |
| Random Forest | 1 | 0.0565 | 0.1459 | 0.0814 | 0.0373 |
| Random Forest | 2 | 0.0585 | 0.1497 | 0.0841 | 0.0390 |
| MLP | 1 | 0.0457 | 0.2279 | 0.0762 | 0.0373 |
| MLP | 2 | 0.0649 | 0.1159 | 0.0832 | 0.0391 |
| XGBoost | 1 | 0.0598 | 0.1316 | 0.0822 | 0.0384 |
| XGBoost | 2 | 0.0625 | 0.1664 | 0.0909 | 0.0421 |

### Best Configuration by Metric

| Metric | Configuration | Result |
|---|---|---:|
| Precision | MLP Experiment 2 | 0.064887 |
| Recall | Threshold Baseline | 0.336671 |
| F1-score | XGBoost Experiment 2 | 0.090921 |
| PR-AUC | XGBoost Experiment 2 | 0.042107 |

No single configuration achieved the strongest performance across every evaluation measure.

### PR-AUC Comparison

![Final PR-AUC Comparison](results/figures/final_pr_auc_comparison.png)

### F1-score Comparison

![Final F1-score Comparison](results/figures/final_f1_comparison.png)

## Feature-Set Comparison

The following table shows the change in performance after adding WBC and lactate to the five core vital signs.

| Model | Precision Change | Recall Change | F1 Change | PR-AUC Change |
|---|---:|---:|---:|---:|
| Logistic Regression | +0.0040 | -0.0050 | +0.0045 | +0.0013 |
| Random Forest | +0.0020 | +0.0038 | +0.0027 | +0.0017 |
| MLP | +0.0192 | -0.1121 | +0.0070 | +0.0018 |
| XGBoost | +0.0028 | +0.0348 | +0.0087 | +0.0037 |

Adding laboratory measurements improved F1-score and PR-AUC across all four machine-learning algorithms.

XGBoost demonstrated the largest improvement in F1-score and PR-AUC.

However, the effects on recall and classification errors differed between algorithms.

## Error Analysis

The final evaluation includes both aggregate and representative individual error analysis.

The four expanded-feature machine-learning models shared:

- 3,177 false negatives.
- 3,262 false positives.

Twelve observations from different patients were examined across six predefined error categories.

The analysis compared:

- Original clinical measurements.
- Missing clinical measurements.
- Actual SepsisLabel values.
- Model prediction scores.
- Model classification decisions.

Missingness analysis also examined the relationship between laboratory measurement availability and classification outcomes.

The findings identify possible factors associated with classification underperformance but do not establish clinical causation.

![Final Error Comparison](results/figures/final_error_comparison.png)

## Statistical Analysis

Patient-level bootstrap resampling was used to estimate uncertainty around held-out test performance.

### Bootstrap Configuration

- Test patients: 6,051
- Bootstrap repetitions: 500
- Random seed: 42
- Evaluated configurations: 5
- Total bootstrap results: 2,500
- Confidence level: 95%

Patient-level resampling was selected because hourly observations belonging to the same patient are not independent.

### PR-AUC Confidence Intervals

| Configuration | PR-AUC | 95% Confidence Interval |
|---|---:|---|
| Logistic Regression Exp 2 | 0.033640 | [0.029009, 0.039814] |
| Random Forest Exp 2 | 0.039041 | [0.033352, 0.046181] |
| MLP Exp 2 | 0.039099 | [0.034104, 0.045570] |
| XGBoost Exp 1 | 0.038429 | [0.033197, 0.045115] |
| XGBoost Exp 2 | 0.042107 | [0.036542, 0.048788] |

![Bootstrap PR-AUC Confidence Intervals](results/figures/bootstrap_pr_auc_confidence_intervals.png)

### Paired Bootstrap Comparisons

| Comparison | PR-AUC Difference | 95% Confidence Interval |
|---|---:|---|
| XGBoost Exp 2 vs MLP Exp 2 | +0.003008 | [-0.000040, 0.006013] |
| XGBoost Exp 2 vs Random Forest Exp 2 | +0.003066 | [0.000474, 0.005545] |
| XGBoost Exp 2 vs XGBoost Exp 1 | +0.003678 | [0.002006, 0.005851] |

The paired comparisons provide exploratory statistical evidence supporting the addition of laboratory measurements to XGBoost.

The PR-AUC advantage over MLP Experiment 2 remains statistically uncertain.

These comparisons were introduced after the original evaluation and were not adjusted for multiple comparisons.

## Reproducibility

Five previously selected configurations were fitted again to regenerate individual predictions.

All five configurations reproduced their original evaluation results within the specified verification criteria.

Verification included:

- PR-AUC agreement.
- F1-score agreement.
- Exact false-positive counts.
- Exact false-negative counts.

The original patient partitions, preprocessing parameters, hyperparameters, random seeds and classification thresholds were retained.

Further implementation details are available in the reproducibility documentation.

## Project Structure

    sepsis-detection-ml/
    ├── data/
    │   ├── raw/
    │   ├── processed/
    │   └── README.md
    ├── docs/
    │   ├── experiment_log.md
    │   ├── report_notes.md
    │   ├── reproducibility.md
    │   └── methodology_decisions.md
    ├── notebooks/
    │   ├── 01_dataset_audit.ipynb
    │   ├── 02_patient_split_preprocessing.ipynb
    │   ├── 03_threshold_baseline.ipynb
    │   ├── 04_logistic_regression.ipynb
    │   ├── 05_random_forest.ipynb
    │   ├── 06_mlp.ipynb
    │   ├── 07_controlled_experiments.ipynb
    │   ├── 08_xgboost.ipynb
    │   └── 09_results_error_analysis.ipynb
    ├── results/
    │   ├── figures/
    │   ├── metrics/
    │   ├── predictions/
    │   └── tables/
    ├── requirements.txt
    ├── .gitignore
    └── README.md

Raw datasets, processed patient-level datasets and individual prediction files are excluded from version control.

## Notebook Guide

| Notebook | Description |
|---|---|
| 01 - Dataset Audit | Dataset verification, exploration, class distribution and missingness |
| 02 - Patient Split and Preprocessing | Patient-level splitting, median imputation and standardisation |
| 03 - Threshold Baseline | INEWS-informed partial scoring baseline |
| 04 - Logistic Regression | Logistic Regression training and evaluation |
| 05 - Random Forest | Random Forest training and evaluation |
| 06 - MLP | Neural-network training and evaluation |
| 07 - Controlled Experiments | Initial controlled comparison of machine-learning algorithms |
| 08 - XGBoost | Additional gradient-boosted classification experiments |
| 09 - Results and Error Analysis | Final comparisons, individual errors, reproducibility verification and statistical analysis |

## Documentation

- [Experiment Log](docs/experiment_log.md) - Experimental configurations, results and findings.
- [Report Notes](docs/report_notes.md) - Research findings, interpretations and limitations.
- [Reproducibility](docs/reproducibility.md) - Experimental settings and reproduction procedures.
- [Methodology Decisions](docs/methodology_decisions.md) - Methodological decisions and their justifications.
- [Dataset Instructions](data/README.md) - Dataset acquisition and storage information.

## Technologies Used

- Python
- NumPy
- pandas
- scikit-learn
- XGBoost
- Matplotlib
- SciPy
- Jupyter Notebook
- VS Code
- Git and GitHub

## Installation

### 1. Create a Virtual Environment

    python3 -m venv .venv

### 2. Activate the Virtual Environment

macOS or Linux:

    source .venv/bin/activate

Windows PowerShell:

    .venv\Scripts\Activate.ps1

### 3. Install Dependencies

    python -m pip install -r requirements.txt

### 4. Register the Jupyter Kernel

    python -m ipykernel install --user --name sepsis-detection-ml --display-name "Python (Sepsis Detection ML)"

Select the registered kernel when opening the notebooks.

### macOS XGBoost Dependency

XGBoost may require the OpenMP runtime on macOS.

If required, install it using Homebrew:

    brew install libomp

## Dataset Setup

The PhysioNet 2019 dataset must be downloaded separately.

Follow the instructions provided in:

[data/README.md](data/README.md)

Store the original dataset in the data/raw directory before executing the notebooks.

## Running the Project

1. Install the required Python dependencies.
2. Download and organise the PhysioNet 2019 dataset.
3. Select the project Python environment in VS Code or Jupyter.
4. Execute the notebooks in numerical order from 01 to 09.
5. Review the generated figures, tables and evaluation metrics.

Notebook 09 depends on the saved outputs and preprocessing parameters generated during the preceding notebooks.

The patient-level bootstrap analysis is performed after individual prediction regeneration and successful reproducibility verification.

## Key Findings

- XGBoost Experiment 2 achieved the highest F1-score and PR-AUC.
- MLP Experiment 2 achieved the highest precision.
- The INEWS-informed threshold baseline achieved the highest recall.
- Adding WBC and lactate improved F1-score and PR-AUC across all four machine-learning algorithms.
- Random Forest demonstrated improvements across all four primary evaluation metrics after adding laboratory measurements.
- Logistic Regression achieved the shortest recorded training and inference times.
- Paired bootstrap comparisons provided exploratory evidence supporting the expanded XGBoost feature set.
- All five regenerated configurations passed the prediction reproducibility verification.
- Low absolute precision and high false-negative rates limit potential clinical application.

## Limitations

- Substantial class imbalance.
- Extensive missing laboratory measurements.
- Reliance on median imputation.
- Limited clinical feature sets.
- Absence of explicit temporal modelling.
- Limited hyperparameter search.
- Differences in class imbalance handling between algorithms.
- Uncalibrated prediction scores.
- Exploratory statistical comparisons.
- No repeated-seed training evaluation.
- No formal demographic fairness evaluation.
- No external clinical validation.
- No evaluation using independent Irish healthcare data.

## Ethics and Responsible Use

This project uses an existing de-identified clinical research dataset.

The evaluated models are intended for academic research and experimental evaluation only.

The INEWS-informed baseline is a partial implementation and must not be interpreted as a complete clinical INEWS score.

The models have not been clinically validated and should not be used for patient diagnosis, clinical decision-making or patient care.

Hourly classification results should not be interpreted directly as patient-level diagnostic performance or prospective clinical alert effectiveness.

Raw patient data and individual prediction files are retained locally and excluded from version control.

## Future Work

- Alternative missing-data strategies.
- Missingness indicators.
- Temporal feature engineering.
- Alternative class imbalance techniques.
- Probability calibration.
- Repeated-seed training experiments.
- Demographic and institutional fairness evaluation.
- Patient-level and event-level evaluation.
- External validation using appropriately authorised Irish healthcare data.
- Prospective clinical validation.

## Conclusion

The project provides a controlled and reproducible comparison of four machine-learning algorithms and an INEWS-informed threshold baseline for hourly SepsisLabel classification.

The findings suggest that adding laboratory measurements can improve classification performance, particularly for XGBoost.

However, substantial missingness, low absolute precision, high false-negative rates and the absence of external validation limit the practical clinical conclusions that can be drawn.

Further research and clinical validation are required before considering potential applications within Irish healthcare.

## Acknowledgements

This project was developed as part of the Machine Learning module within the MSc in Artificial Intelligence programme at the National College of Ireland.

The research uses publicly available data from the PhysioNet/Computing in Cardiology Challenge 2019.