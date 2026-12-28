### Dataset Verification

The downloaded dataset was verified before preprocessing.

- Training Set A: 20,336 patient files
- Training Set B: 20,000 patient files
- Total: 40,336 patient files
- Total hourly observations: 1,552,210

### Patient Splitting

- Split level: patient  
- Training: 70%  
- Validation: 15%  
- Test: 15%  
- Random seed: `42`  
- Stratification variable: whether the patient contains at least one positive `SepsisLabel`  
- Train/Validation patient overlap: `0`  
- Train/Test patient overlap: `0`  
- Validation/Test patient overlap: `0`  

The same patient partitions are used for both feature-set experiments.


### Preprocessing

Missing values are handled using median imputation.

Separate imputers are fitted for Experiment 1 and Experiment 2 using training data only. The fitted imputers are then applied unchanged to validation and test data.

Standardisation is performed using `StandardScaler`.

Separate scalers are fitted for the two feature sets using the imputed training data only and are then applied unchanged to validation and test data.

The scaled feature sets are used for Logistic Regression and the Multi-Layer Perceptron.

Random Forest and XGBoost use the imputed but unscaled feature values.

### Threshold Baseline

The threshold baseline uses the five Experiment 1 features:

- `Resp`  
- `O2Sat`  
- `SBP`  
- `HR`  
- `Temp`  

Each feature is assigned a score using the selected INEWS Version 2 physiological ranges.

The five scores are summed to produce a partial INEWS-informed score.

The fixed classification rule is:

- Partial score `< 4` → `0`  
- Partial score `>= 4` → `1`  

Missing values are replaced using the Experiment 1 median values calculated from the training partition.

The scoring ranges and threshold were fixed before held-out test evaluation and were not modified in response to test performance.

### Logistic Regression

Logistic Regression is evaluated using both predefined feature sets.

Experiment 1 features:

- `HR`  
- `Temp`  
- `O2Sat`  
- `SBP`  
- `Resp`  

Experiment 2 features:

- `HR`  
- `Temp`  
- `O2Sat`  
- `SBP`  
- `Resp`  
- `WBC`  
- `Lactate`  

Both experiments use:

- `class_weight="balanced"`  
- `random_state=42`  
- `max_iter=1000`  
- training-derived median imputation  
- training-derived standardisation  

Candidate `C` values:

- `0.1`  
- `1.0`  
- `10.0`  

Hyperparameter selection is based on validation PR-AUC.

Experiment 1 selected:

- `C = 0.1`  
- Classification threshold = `0.627971`  

Experiment 2 selected:

- `C = 0.1`  
- Classification threshold = `0.635650`  

Classification thresholds are selected using maximum validation F1-score.

All hyperparameters and thresholds are fixed before held-out test evaluation.

Experiment 1 test inference time: approximately 0.0168 seconds.

Experiment 2 test inference time: approximately 0.0167 seconds.


### Random Forest

Random Forest is evaluated using both predefined feature sets.

Both experiments use:

- `n_estimators=100`  
- `class_weight="balanced"`  
- `random_state=42`  
- `n_jobs=-1`  
- training-derived median imputation  
- unscaled feature values  

Candidate maximum tree depths:

- `5`  
- `10`  
- `20`  

Hyperparameter selection is based on validation PR-AUC.

Experiment 1 selected:

- `max_depth = 5`  
- Classification threshold = `0.661994`  

Experiment 2 selected:

- `max_depth = 5`  
- Classification threshold = `0.649639`  

Classification thresholds are selected using maximum validation F1-score.

All model settings and classification thresholds are fixed before held-out test evaluation.

Experiment 1 training time: approximately 24.06 seconds.

Experiment 2 training time: approximately 22.63 seconds.

Experiment 1 test inference time: approximately 0.425 seconds.

Experiment 2 test inference time: approximately 0.315 seconds.

### Multi-Layer Perceptron

The Multi-Layer Perceptron is evaluated using both predefined feature sets.

Both experiments use:

- Activation: `relu`
- Solver: `adam`
- `alpha=0.0001`
- `batch_size=512`
- `learning_rate_init=0.001`
- `max_iter=50`
- `random_state=42`
- training-derived median imputation
- training-derived standardisation

Candidate hidden-layer architectures:

- `(32,)`
- `(64,)`

Architecture selection is based on validation PR-AUC.

Experiment 1 selected:

- Architecture: `(64,)`
- Classification threshold: `0.033863`

Experiment 2 selected:

- Architecture: `(64,)`
- Classification threshold: `0.044146`

Classification thresholds are selected using maximum validation F1-score.

All architectures, preprocessing parameters and classification thresholds are fixed before held-out test evaluation.

Experiment 1 training time: approximately 35.46 seconds.

Experiment 2 training time: approximately 35.46 seconds.

Experiment 1 test inference time: approximately 0.153 seconds.

Experiment 2 test inference time: approximately 0.113 seconds.

### Controlled Experiments

The controlled comparison uses the final results produced by:

- INEWS-informed threshold baseline
- Logistic Regression
- Random Forest
- Multi-Layer Perceptron

All systems use the same fixed patient-level train, validation and test partitions.

No model is retrained and no classification threshold is changed during the controlled comparison.

The following evaluation measures are compared:

- Precision
- Recall
- F1-score
- PR-AUC
- False positives
- False negatives
- Training time
- Test inference time

Experiment 1 uses:

- HR
- Temp
- O2Sat
- SBP
- Resp

Experiment 2 uses:

- HR
- Temp
- O2Sat
- SBP
- Resp
- WBC
- Lactate

Feature-set effects are calculated as:

Experiment 2 result - Experiment 1 result

Positive changes therefore indicate an increase in the metric after adding WBC and Lactate.

Validation-to-test stability is calculated using the absolute difference between validation and test values for precision, recall, F1-score and PR-AUC.

The initial controlled comparison in Notebook 07 contains the original three machine-learning algorithms and the threshold baseline.

XGBoost is evaluated separately in Notebook 08 using the same patient partitions and predefined feature sets.

All four machine-learning algorithms and the threshold baseline are incorporated into the final comparison in Notebook 09.


### XGBoost

XGBoost version 2.1.4 was used.

Both experiments use:

- `n_estimators=200`
- `learning_rate=0.05`
- `subsample=0.8`
- `colsample_bytree=0.8`
- `objective="binary:logistic"`
- `eval_metric="aucpr"`
- `tree_method="hist"`
- `random_state=42`
- `n_jobs=-1`
- training-derived median imputation
- training-derived `scale_pos_weight`

The `scale_pos_weight` parameter is calculated using the training partition only:

Training negative observations / Training positive observations

- Training negative observations: 1,066,876
- Training positive observations: 19,560
- Calculated `scale_pos_weight`: approximately 54.543763

The same weighting value is used for both feature-set experiments.

Candidate maximum tree depths:

- 3
- 5

Maximum depth was selected using validation PR-AUC.

Experiment 1 selected:

- Maximum depth: 3
- Classification threshold: 0.704142

Experiment 2 selected:

- Maximum depth: 3
- Classification threshold: 0.693539

Classification thresholds were selected using maximum validation F1-score.

The selected configurations were fixed before held-out test evaluation.

Experiment 1 training time: approximately 5.33 seconds.

Experiment 2 training time: approximately 6.08 seconds.

Experiment 1 test inference time: approximately 0.142 seconds.

Experiment 2 test inference time: approximately 0.116 seconds.

### Final Results and Error Analysis

The final analysis combines the outputs from:

- INEWS-informed threshold baseline
- Logistic Regression
- Random Forest
- Multi-Layer Perceptron
- XGBoost

The initial final comparison loads previously saved experiment outputs without retraining models or modifying hyperparameters and classification thresholds.

Selected configurations are subsequently fitted again for individual prediction verification and representative error analysis.

The final comparison includes:

- Precision
- Recall
- F1-score
- PR-AUC
- False positives
- False negatives
- False-positive rate
- False-negative rate
- Positive prediction rate
- Training time
- Test inference time

All models are evaluated using the same held-out test partition containing:

- 6,051 patients
- 234,302 hourly observations
- 4,194 sepsis-positive observations
- 230,108 sepsis-negative observations

Feature-set effects are calculated as:

Experiment 2 - Experiment 1

Experiment 1 contains:

- HR
- Temp
- O2Sat
- SBP
- Resp

Experiment 2 contains:

- HR
- Temp
- O2Sat
- SBP
- Resp
- WBC
- Lactate

False-positive rate is calculated as:

False Positives / Total Negative Observations

False-negative rate is calculated as:

False Negatives / Total Positive Observations

Positive prediction rate is calculated as:

Total Positive Predictions / Total Observations

Validation-to-test stability is measured using the absolute difference between validation and test values for:

- Precision
- Recall
- F1-score
- PR-AUC

The compact final report results table is saved as:

- `results/tables/final_report_results.csv`


### Evaluation Metric Calculation

Precision is calculated as:

True Positives / (True Positives + False Positives)

Recall is calculated as:

True Positives / (True Positives + False Negatives)

F1-score is calculated as the harmonic mean of precision and recall.

PR-AUC is calculated using:

- `precision_recall_curve()`
- `auc(recall, precision)`

The reported PR-AUC values use trapezoidal integration of the precision-recall curve rather than average precision.

Hyperparameter selection is based on validation PR-AUC calculated consistently across the machine-learning experiments.

Classification thresholds are selected using maximum validation F1-score and retained unchanged during held-out test evaluation.


### Individual Prediction Reproducibility

Five selected model configurations are fitted again in Notebook 09:

- Logistic Regression Experiment 2
- Random Forest Experiment 2
- Multi-Layer Perceptron Experiment 2
- XGBoost Experiment 1
- XGBoost Experiment 2

The regenerated configurations retain:

- Original patient-level training partition
- Original held-out test partition
- Original feature sets
- Training-derived median imputation parameters
- Training-derived standardisation parameters where applicable
- Original selected hyperparameters
- Original class imbalance handling
- Random seed 42
- Original classification thresholds

Classification thresholds are loaded from the previously saved experiment metrics.

No additional hyperparameter tuning or classification threshold selection is performed.

The regenerated predictions are evaluated against the original saved results.

Verification criteria:

- PR-AUC absolute tolerance: 0.000001
- F1-score absolute tolerance: 0.000001
- False-positive counts: exact agreement
- False-negative counts: exact agreement

All five regenerated configurations passed the verification check.

The verification results are saved as:

- `results/tables/prediction_reproducibility_check.csv`


### Individual Prediction Data

The individual prediction dataset retains:

- `PatientID`
- `ICULOS`
- `SepsisLabel`
- Original clinical measurements
- Model prediction scores
- Model classification decisions

Original clinical measurements are retained before median imputation to support the investigation of missing data.

Patient identifiers and chronological ordering are retained to support patient-level analysis.

Individual prediction data are saved locally as:

- `results/predictions/individual_test_predictions.csv`

Individual prediction files are excluded from version control.


### Representative Individual Error Analysis

Six error categories are investigated:

- Shared false negatives across the four expanded-feature models
- Shared false positives across the four expanded-feature models
- XGBoost Experiment 2 correct but MLP Experiment 2 incorrect on positive observations
- MLP Experiment 2 correct but XGBoost Experiment 2 incorrect on positive observations
- XGBoost Experiment 2 correctly identifying positive observations missed by Experiment 1
- XGBoost Experiment 2 incorrectly classifying negative observations correctly classified by Experiment 1

The selection procedure uses:

- Random seed: 42
- Maximum observations per category: 2
- Number of categories: 6
- Total selected observations: 12

Observations are randomly selected within each predefined category.

Repeated patient identifiers are excluded during case selection to obtain observations from different patients.

The selected observations are compared using:

- Actual SepsisLabel
- Original clinical measurements
- Missing clinical measurements
- Number of missing measurements
- Model prediction scores
- Model classification decisions

The error categories may overlap.

Selected observations illustrate differences in classification behaviour rather than providing a statistically representative sample of the entire test population.

Outputs:

- `results/tables/representative_error_group_counts.csv`
- `results/tables/representative_error_comparison.csv`
- `results/predictions/representative_feature_values.csv`

Individual clinical feature values are retained locally and excluded from version control.


### Missingness and Classification Error Analysis

Missingness is investigated using the original clinical measurements before median imputation.

The analysis focuses on XGBoost Experiment 2.

Observations are separated into four classification outcome groups:

- True positives
- True negatives
- False positives
- False negatives

WBC and Lactate missingness percentages are calculated separately for each outcome group.

Missingness percentage is calculated as:

(Number of Missing Values / Number of Observations in Outcome Group) * 100

This analysis investigates associations between laboratory measurement availability and classification behaviour.

Causal relationships are not established.

The results are saved as:

- `results/tables/missingness_error_comparison.csv`


### Patient-Level Bootstrap Configuration

Patient-level bootstrapping is used to estimate statistical uncertainty around the original held-out test performance.

Bootstrap settings:

- Test patients: 6,051
- Test observations: 234,302
- Sampling unit: patient
- Sampling method: sampling with replacement
- Bootstrap repetitions: 500
- Random seed: 42
- Model configurations: 5
- Total bootstrap results: 2,500
- Confidence level: 95%

The evaluated configurations are:

- Logistic Regression Experiment 2
- Random Forest Experiment 2
- Multi-Layer Perceptron Experiment 2
- XGBoost Experiment 1
- XGBoost Experiment 2

The bootstrap procedure uses NumPy's random number generator with seed 42.

Patient-level resampling is used because hourly observations belonging to the same patient are not independent.


### Patient-Level Bootstrap Procedure

For each bootstrap repetition:

1. Sample 6,051 patient identifiers with replacement.
2. Calculate how frequently each patient is selected.
3. Assign the corresponding patient sampling weight to all hourly observations belonging to that patient.
4. Retain the original SepsisLabel, prediction scores and classification decisions.
5. Calculate weighted true-positive, false-positive and false-negative counts.
6. Recalculate precision, recall and F1-score.
7. Recalculate the weighted precision-recall curve.
8. Calculate PR-AUC using trapezoidal integration.
9. Store the resulting evaluation metrics for each configuration.

The same sampled patients and sampling weights are used across all five configurations within each repetition.

Models are not retrained during bootstrapping.

Classification thresholds remain unchanged.

All 500 repetitions were completed successfully.


### Bootstrap Confidence Interval Calculation

The bootstrap distributions are used to calculate:

- Original test estimate
- Bootstrap mean
- Bootstrap standard deviation
- Lower 95% confidence interval
- Upper 95% confidence interval

The percentile confidence interval uses:

- Lower bound: 2.5th percentile
- Upper bound: 97.5th percentile

Confidence intervals are calculated separately for:

- Precision
- Recall
- F1-score
- PR-AUC

Five configurations and four evaluation metrics produce 20 confidence interval results.

The bootstrap results and confidence intervals are saved as:

- `results/metrics/bootstrap_results.csv`
- `results/tables/bootstrap_confidence_intervals.csv`

The PR-AUC confidence interval figure is saved as:

- `results/figures/bootstrap_pr_auc_confidence_intervals.png`


### Paired Bootstrap Comparison

Paired bootstrap comparisons investigate differences in PR-AUC between selected configurations.

XGBoost Experiment 2 is compared against:

- MLP Experiment 2
- Random Forest Experiment 2
- XGBoost Experiment 1

The bootstrap results are aligned using the repetition number.

For each repetition, the PR-AUC difference is calculated as:

XGBoost Experiment 2 PR-AUC - Comparison Model PR-AUC

The following values are calculated for each comparison:

- Original PR-AUC difference
- Mean bootstrap difference
- Lower 95% confidence interval
- Upper 95% confidence interval
- Whether the confidence interval contains zero

Confidence intervals are calculated using the 2.5th and 97.5th percentiles of the paired differences.

A positive confidence interval excluding zero provides exploratory evidence favouring XGBoost Experiment 2.

A confidence interval containing zero indicates insufficient evidence to establish a clear PR-AUC difference.

The comparisons were introduced after the original model evaluation.

No multiple-comparison adjustment is performed.

Results are saved as:

- `results/tables/paired_pr_auc_comparison.csv`


### Reproducibility Limitations

- Repeated-seed model training experiments were not performed.
- Bootstrap confidence intervals estimate patient sampling uncertainty conditional on the fitted models.
- Bootstrap confidence intervals do not capture variability from repeated model training.
- External validation using independent hospital data was not performed.
- Computational timing measurements depend on the local hardware and system workload.
- Exact computational timings may differ between repeated executions.
- Representative error analysis depends on the specified random seed and error selection criteria.
- Individual clinical explanations could not be independently verified.
- The paired statistical comparisons are exploratory rather than confirmatory.


### Final Analysis Outputs

Final comparison tables:

- `results/tables/final_model_comparison.csv`
- `results/tables/final_best_models_by_metric.csv`
- `results/tables/final_feature_set_effects.csv`
- `results/tables/final_error_analysis.csv`
- `results/tables/final_computational_efficiency.csv`
- `results/tables/final_validation_test_stability.csv`
- `results/tables/final_report_results.csv`

Additional analysis tables:

- `results/tables/prediction_reproducibility_check.csv`
- `results/tables/representative_error_group_counts.csv`
- `results/tables/representative_error_comparison.csv`
- `results/tables/missingness_error_comparison.csv`
- `results/tables/bootstrap_confidence_intervals.csv`
- `results/tables/paired_pr_auc_comparison.csv`

Statistical evaluation results:

- `results/metrics/bootstrap_results.csv`

Figures:

- `results/figures/final_pr_auc_comparison.png`
- `results/figures/final_f1_comparison.png`
- `results/figures/final_error_comparison.png`
- `results/figures/final_precision_recall_tradeoff.png`
- `results/figures/bootstrap_pr_auc_confidence_intervals.png`

Local individual prediction files:

- `results/predictions/individual_test_predictions.csv`
- `results/predictions/representative_feature_values.csv`


### Data Storage and Version Control

Raw datasets, processed patient-level datasets and individual prediction files are retained locally.

These files are excluded from version control.

The repository retains the experimental notebooks, documentation and appropriate aggregate evaluation outputs.

Notebook outputs containing individual patient identifiers or clinical records should be reviewed and cleared before public publication.

The original dataset must be obtained separately before reproducing the experiments.


### Final Notebook Execution Order

The notebooks should be executed in the following order:

1. `01_dataset_audit.ipynb`
2. `02_patient_split_preprocessing.ipynb`
3. `03_threshold_baseline.ipynb`
4. `04_logistic_regression.ipynb`
5. `05_random_forest.ipynb`
6. `06_mlp.ipynb`
7. `07_controlled_experiments.ipynb`
8. `08_xgboost.ipynb`
9. `09_results_error_analysis.ipynb`

Notebook 09 depends on the saved outputs and preprocessing parameters generated during the preceding notebooks.

The patient-level bootstrap analysis is performed after individual prediction regeneration and successful prediction reproducibility verification.