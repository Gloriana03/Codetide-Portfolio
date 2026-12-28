# Dataset Information

## Dataset Source

This project uses the public training dataset from the PhysioNet/Computing in Cardiology Challenge 2019: Early Prediction of Sepsis from Clinical Data.

**Official dataset:** https://physionet.org/content/challenge-2019/1.0.0/

**Dataset version:** 1.0.0

## Dataset Characteristics

- Training Set A: 20,336 patients
- Training Set B: 20,000 patients
- Total patients: 40,336
- Total hourly observations: 1,552,210
- Positive-labelled observations: 27,916 (1.80%)
- Negative-labelled observations: 1,524,294 (98.20%)
- Patients containing positive labels: 2,932

Each patient file contains hourly clinical measurements and a binary `SepsisLabel`.

## Directory Structure

    data/
    ├── raw/
    │   ├── training_setA/
    │   └── training_setB/
    ├── processed/
    └── README.md

- **raw/:** Original downloaded patient files.
- **processed/:** Generated patient partitions and preprocessed datasets.

Raw and processed datasets are retained locally and excluded from version control.

## Dataset Download

Download Training Set A and Training Set B from the official PhysioNet website and extract them into `data/raw/`.

Alternatively, use the AWS CLI from the main project directory:

    aws s3 sync --no-sign-request s3://physionet-open/challenge-2019/1.0.0/training/ data/raw/

The original patient filenames should remain unchanged.

## Selected Features

| Feature | Description | Missing Values |
|---|---|---:|
| HR | Heart rate | 9.88% |
| Temp | Temperature | 66.16% |
| O2Sat | Oxygen saturation | 13.06% |
| SBP | Systolic blood pressure | 14.58% |
| Resp | Respiration rate | 15.35% |
| WBC | White blood cell count | 93.59% |
| Lactate | Lactate concentration | 97.33% |

**Experiment 1:** HR, Temp, O2Sat, SBP and Resp.

**Experiment 2:** Experiment 1 features with the addition of WBC and Lactate.

**Target variable:** `SepsisLabel`

- `0`: Negative-labelled hourly observation.
- `1`: Positive-labelled hourly observation.

`PatientID` and `ICULOS` are retained for patient identification, chronological ordering and analysis but are not used as predictive features.

## Patient Splitting and Preprocessing

A stratified patient-level 70:15:15 split is used with random seed `42`.

| Partition | Patients | Hourly Observations |
|---|---:|---:|
| Training | 28,235 | 1,086,436 |
| Validation | 6,050 | 231,472 |
| Test | 6,051 | 234,302 |

Preprocessing includes:

- Patient-level stratification.
- Chronological ordering.
- Zero patient overlap between partitions.
- Training-only median imputation.
- Training-only standardisation.
- Separate preprocessing parameters for both feature sets.

The same patient partitions are used across all experiments.

## Notebook Execution Order

Run the following notebooks in numerical order:

| Notebook | Purpose |
|---|---|
| `01_dataset_audit.ipynb` | Dataset verification, exploration and missingness |
| `02_patient_split_preprocessing.ipynb` | Patient splitting and preprocessing |
| `03_threshold_baseline.ipynb` | INEWS-informed threshold baseline |
| `04_logistic_regression.ipynb` | Logistic Regression experiments |
| `05_random_forest.ipynb` | Random Forest experiments |
| `06_mlp.ipynb` | Multi-Layer Perceptron experiments |
| `07_controlled_experiments.ipynb` | Initial model and feature-set comparisons |
| `08_xgboost.ipynb` | XGBoost experiments and feature importance |
| `09_results_error_analysis.ipynb` | Final comparison, error analysis, reproducibility verification and bootstrap analysis |

Notebooks 01 and 02 prepare the data required by the subsequent notebooks.

Notebook 09 uses previously generated outputs and preprocessing parameters to complete the final evaluation.

## Data Leakage Prevention

- Patients appear in only one partition.
- Imputation and standardisation parameters are calculated from training data only.
- Hyperparameters and classification thresholds are selected using validation data.
- Patient identifiers are excluded from predictive features.

## Data Storage and Responsible Use

The following files are retained locally and excluded from version control:

- Raw patient datasets.
- Processed patient-level datasets.
- Individual prediction files.
- Individual clinical feature values.

The project uses de-identified clinical research data for academic purposes.

The evaluated models have not been clinically validated and are not intended for patient care or clinical decision-making.

## Dataset Limitations

- Substantial class imbalance.
- Extensive missing laboratory measurements.
- Reliance on median imputation.
- Limited clinical feature sets.
- Potential annotation ambiguity.
- No independent Irish healthcare dataset.

## Further Documentation

- [Main Project README](../README.md)
- [Experiment Log](../docs/experiment_log.md)
- [Report Notes](../docs/report_notes.md)
- [Reproducibility](../docs/reproducibility.md)
- [Methodology Decisions](../docs/methodology_decisions.md)

## Acknowledgements

The dataset was provided through the PhysioNet/Computing in Cardiology Challenge 2019.

This project was completed as part of the Machine Learning module within the MSc in Artificial Intelligence at the National College of Ireland.