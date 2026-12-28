# Methodology Decisions

## 02 November 2026 - Handling Missing Laboratory Measurements

**Decision**: The primary experiments use median imputation for missing values, with imputation statistics calculated from the training data only.

Missingness indicators are not included in the primary feature-set comparison.

**Rationale**: `WBC` is missing in 93.59% of hourly observations and `Lactate` is missing in 97.33%. Removing observations with missing laboratory measurements would discard most of the dataset and could substantially alter the patient population being studied.

The primary research question focuses on whether adding WBC and Lactate measurements improves performance. Including missingness indicators in the main experiment could make it difficult to distinguish the predictive contribution of laboratory values from patterns in clinical measurement availability.

Sensitivity analysis: Missingness indicators were considered but were not evaluated in the completed experiments.

Instead, the final error analysis in Notebook 09 investigates the relationship between laboratory measurement availability and classification outcomes using XGBoost Experiment 2.

This analysis identifies associations but does not establish causal relationships.

Evaluating missingness indicators remains a potential direction for future work.

Impact on proposal: This remains consistent with the original proposal, which stated that missingness indicators may be included rather than requiring their implementation.


## 05 November 2026 - Stratified Patient-Level Data Split

**Decision:** The dataset is divided into 70% training, 15% validation and 15% test partitions at the patient level.

Patient-level sepsis status is defined as whether a patient contains at least one positive `SepsisLabel`. This status is used for stratification.

**Rationale:** Multiple hourly observations belong to the same patient. Splitting individual observations could place records from the same patient in both training and evaluation data, resulting in data leakage.

Stratification helps maintain representation of sepsis-positive patients across the training, validation and test partitions despite the strong class imbalance.

**Random seed:** `42`

**Final patient partitions:**

- Training: 28,235 patients
- Validation: 6,050 patients
- Test: 6,051 patients

**Leakage check:**

- Training and validation patient overlap: 0
- Training and test patient overlap: 0
- Validation and test patient overlap: 0

Chronological ordering according to `ICULOS` is preserved within each patient.

**Impact on proposal:** This implements the proposed 70:15:15 patient-level split and supports a consistent comparison between both feature-set experiments.


## 14 November 2026 - INEWS-Informed Threshold Baseline

**Decision:** A partial INEWS-informed score is used as the non-machine-learning baseline.

The baseline uses five measurements from Experiment 1:

- `Resp`
- `O2Sat`
- `SBP`
- `HR`
- `Temp`

Each measurement is scored using the selected INEWS Version 2 physiological ranges.

The five scores are added to create a partial score. An observation is classified as sepsis-positive when the partial score is greater than or equal to `4`.

**Rationale:** The threshold of 4 was informed by the INEWS Version 2 observation chart. However, the PhysioNet feature set used in this experiment does not reproduce all seven INEWS components.

The baseline therefore provides an INEWS-informed reference rather than a complete implementation of the clinical framework.

**Missing values:** Missing vital signs are replaced using median values calculated from the training partition only.

**Test-set rule:** The scoring ranges and threshold were fixed before test evaluation and were not adjusted in response to test results.

**Limitation:** Supplemental oxygen and ACVPU/CNS response are not included. The partial score must not be interpreted as a complete clinical INEWS score or used for patient care.

**Impact on proposal:** Implements the proposed non-machine-learning reference system for comparing classification performance.


## 18 November 2026 - Logistic Regression Experiment 1 Hyperparameter

**Decision:** `C = 0.1` was selected for Experiment 1 Logistic Regression.

**Candidates tested:**

- `0.1`
- `1.0`
- `10.0`

**Selection metric:** Validation PR-AUC.

All three candidate values produced a validation PR-AUC of approximately `0.030931`. The predefined maximum-PR-AUC selection procedure returned `C = 0.1`.

Because larger values did not meaningfully improve validation performance, the more strongly regularised model was retained.

The selected hyperparameter was fixed before held-out test evaluation.


## 19 November 2026 - Logistic Regression Experiment 1 Threshold

**Decision:** A classification threshold of `0.627971` was selected for Experiment 1 Logistic Regression.

**Selection set:** Validation partition.

**Selection metric:** F1-score.

The threshold producing the highest validation F1-score was selected. The resulting validation F1-score was approximately `0.0694`.

The selected threshold was fixed before held-out test evaluation and was not modified using test results.


## 19 November 2026 - Logistic Regression Class Imbalance Handling

**Decision:** Logistic Regression uses `class_weight="balanced"` in both feature-set experiments.

**Rationale:** Only approximately 1.80% of hourly observations have a positive `SepsisLabel`. Without class weighting, the model may be strongly influenced by the majority negative class.

Balanced class weights automatically assign greater weight to the minority class during model training.

The same class-weighting strategy is used in both experiments to maintain a consistent comparison.

**Impact on proposal:** This supports the proposal's stated attention to class imbalance while retaining the planned Logistic Regression model.


## 19 November 2026 - Logistic Regression Experiment 2 Configuration

**Decision:** Experiment 2 Logistic Regression uses `C = 0.1` and a classification threshold of `0.635650`.

**Selection procedure:** The regularisation parameter was selected using validation PR-AUC and the classification threshold was selected using validation F1-score.

The configuration was fixed before held-out test evaluation.

**Feature set:**

- `HR`
- `Temp`
- `O2Sat`
- `SBP`
- `Resp`
- `WBC`
- `Lactate`

The same class-weighting strategy, preprocessing procedure and patient partitions used in Experiment 1 were retained to support a controlled feature-set comparison.

Separate training-derived imputation and standardisation parameters were fitted for the expanded feature set.


## 19 November 2026 - Random Forest Configuration

**Decision:** Random Forest uses 100 trees, balanced class weights and a fixed random seed of `42`.

**Candidate maximum tree depths:**

- `5`
- `10`
- `20`

The candidate maximum tree depths were compared separately for both feature-set experiments.

**Hyperparameter selection:** Validation PR-AUC.

**Threshold selection:** Validation F1-score.

**Selected maximum tree depth:**

- Experiment 1: `5`
- Experiment 2: `5`

**Selected classification thresholds:**

- Experiment 1: `0.661994`
- Experiment 2: `0.649639`

**Preprocessing:** Random Forest uses median-imputed but unscaled feature values because tree-based models do not require feature standardisation.

**Class imbalance:** `class_weight="balanced"` is used because only approximately 1.80% of hourly observations are sepsis-positive.

The same patient partitions, imputation procedure and evaluation metrics are retained across both experiments.

Selected configurations were fixed before held-out test evaluation.


## 19 November 2026 - Multi-Layer Perceptron Selected Configurations

**Decision:** A single hidden layer containing 64 neurons was selected for both MLP feature-set experiments.

**Candidate architectures:**

- `(32,)`
- `(64,)`

**Selection metric:** Validation PR-AUC.

**Selected classification thresholds:**

- Experiment 1: `0.033863`
- Experiment 2: `0.044146`

Classification thresholds were selected using validation F1-score.

**Class imbalance handling:** Explicit class weighting was not applied to the MLP because of compatibility limitations with the implementation used.

The same class imbalance handling strategy was retained across both MLP experiments to maintain a consistent feature-set comparison.

The selected architectures and thresholds were fixed before held-out test evaluation.

**Preprocessing:** The same preprocessing procedure, patient partitions and evaluation measures were retained across both experiments.

Separate training-derived imputation and standardisation parameters were fitted for each feature set.

**Limitation:** Differences in class imbalance handling between the evaluated algorithms may influence their comparative performance.


## 20 November 2026 - XGBoost Selected Configurations

**Decision:** Maximum tree depth 3 was selected for both XGBoost feature-set experiments.

**Candidate maximum depths:**

- `3`
- `5`

**Selection metric:** Validation PR-AUC.

**Selected classification thresholds:**

- Experiment 1: `0.704142`
- Experiment 2: `0.693539`

Classification thresholds were selected using validation F1-score.

**Class imbalance handling:** Class imbalance was addressed using `scale_pos_weight` calculated from the training labels only.

The weighting parameter was calculated as:

Training negative observations / Training positive observations

- Training negative observations: 1,066,876
- Training positive observations: 19,560
- Calculated weight: approximately 54.543763

The same weighting value was used across both feature-set experiments.

**Preprocessing:** XGBoost used imputed but unscaled features because tree-based models do not require feature standardisation.

All selected configurations were fixed before their respective held-out test evaluations.


## Addition of XGBoost to the Original Proposal

**Decision:** XGBoost was added as a fourth machine-learning algorithm alongside Logistic Regression, Random Forest and Multi-Layer Perceptron.

**Rationale:** Lecturer feedback requested an additional algorithm supported by recent research.

XGBoost was selected because of its relevance to clinical classification research, ability to model nonlinear relationships and support for class imbalance handling.

The algorithm provides an additional tree-based approach for comparison with Random Forest, Logistic Regression and the Multi-Layer Perceptron.

**Experimental controls:**

- Same patient-level training, validation and test partitions.
- Same two predefined feature sets.
- Same training-derived median imputation procedure.
- Same primary evaluation metrics.
- Hyperparameter selection using validation PR-AUC.
- Classification threshold selection using validation F1-score.

**Methodological consideration:** The existing test results from the original three machine-learning algorithms were already available when XGBoost was introduced.

However, XGBoost's hyperparameters and classification thresholds were selected using validation data rather than test performance.

The XGBoost extension should therefore be distinguished from the originally proposed experiments.

**Impact on proposal:** The research question is extended to include XGBoost as an additional algorithm. The original research objectives, dataset and controlled feature-set comparison remain unchanged.


## 28 November 2026 - Final Controlled Model Comparison

**Decision:** Combine the original three machine-learning algorithms, XGBoost and the INEWS-informed threshold baseline into a single final evaluation.

**Rationale:** A consolidated comparison is required to identify performance differences across all evaluated systems and determine the effect of adding laboratory measurements.

**Final configurations:**

- Threshold baseline using Experiment 1 features.
- Logistic Regression Experiment 1.
- Logistic Regression Experiment 2.
- Random Forest Experiment 1.
- Random Forest Experiment 2.
- Multi-Layer Perceptron Experiment 1.
- Multi-Layer Perceptron Experiment 2.
- XGBoost Experiment 1.
- XGBoost Experiment 2.

**Primary evaluation measures:**

- Precision.
- Recall.
- F1-score.
- PR-AUC.

**Additional evaluation measures:**

- False positives.
- False negatives.
- False-positive rate.
- False-negative rate.
- Positive prediction rate.
- Training time.
- Test inference time.

No additional hyperparameter tuning or classification threshold selection was performed during the final comparison.

**Impact on proposal:** Extends the planned controlled comparison to include XGBoost and additional evaluation measures.


## 28 November 2026 - PR-AUC Calculation

**Decision:** Document the PR-AUC calculation used throughout the experiments.

PR-AUC is calculated using trapezoidal integration of the precision-recall curve.

**Implementation:**

- `precision_recall_curve()`
- `auc(recall, precision)`

**Rationale:** Precision-recall evaluation is particularly relevant because approximately 1.80% of hourly observations are labelled as sepsis-positive.

Accuracy alone could provide a misleading impression of model performance because of the dominant negative class.

The same reported PR-AUC calculation procedure is used across the evaluated configurations.

**Metric distinction:** The reported PR-AUC should not be confused with average precision, which uses a different calculation procedure.

**Impact on proposal:** Clarifies the implementation of the originally proposed evaluation metric.


## 28 November 2026 - Computational Efficiency Evaluation

**Decision:** Compare the recorded training and test inference times across all eight machine-learning configurations.

**Rationale:** Predictive performance is not the only consideration when evaluating the potential practicality of machine-learning approaches.

Computational requirements provide additional information about the relative efficiency of the selected algorithms.

**Training time:** Represents the fitting time of the selected configuration rather than the complete hyperparameter search.

**Test inference time:** Represents batch prediction on 234,302 held-out hourly observations.

**Limitations:**

- Timing measurements depend on the local hardware and system workload.
- Repeated computational timing experiments were not performed.
- Memory consumption was not formally evaluated.
- Real-time clinical inference latency was not evaluated.
- Production scalability was not evaluated.

**Impact on proposal:** Extends the experimental evaluation to include computational considerations alongside classification performance.


## 28 November 2026 - Prediction Reproducibility Verification

**Decision:** Fit five previously selected model configurations again to regenerate individual test predictions.

**Selected configurations:**

- Logistic Regression Experiment 2.
- Random Forest Experiment 2.
- Multi-Layer Perceptron Experiment 2.
- XGBoost Experiment 1.
- XGBoost Experiment 2.

**Rationale:** The original aggregate evaluation outputs did not contain all individual observation predictions required for representative error analysis and patient-level bootstrapping.

The original training partition, feature sets, preprocessing parameters, hyperparameters, random seeds and classification thresholds are retained.

**Verification criteria:**

- PR-AUC absolute tolerance of 0.000001.
- F1-score absolute tolerance of 0.000001.
- Exact agreement in false-positive counts.
- Exact agreement in false-negative counts.

**Verification outcome:** All five regenerated configurations passed the verification check.

No additional hyperparameter tuning or classification threshold selection was performed.

**Impact on proposal:** Extends the evaluation procedure without changing the original selected model configurations.


## 28 November 2026 - Representative Individual Error Analysis

**Decision:** Examine selected individual observations across six predefined error categories.

**Error categories:**

- Shared false negatives across the four expanded-feature models.
- Shared false positives across the four expanded-feature models.
- Positive observations correctly classified by XGBoost Experiment 2 but missed by MLP Experiment 2.
- Positive observations correctly classified by MLP Experiment 2 but missed by XGBoost Experiment 2.
- Positive observations correctly classified by XGBoost Experiment 2 but missed by Experiment 1.
- Negative observations incorrectly classified by XGBoost Experiment 2 but correctly classified by Experiment 1.

**Selection procedure:**

- Random seed: 42.
- Maximum observations per category: 2.
- Total selected observations: 12.
- Repeated patient identifiers excluded from case selection.

**Rationale:** Aggregate performance metrics describe overall model behaviour but do not explain how individual classification errors differ between configurations.

The selected observations allow comparison of original clinical measurements, missing values, prediction scores and classification decisions.

**Limitations:**

- The selected observations are illustrative rather than statistically representative.
- The error categories may overlap.
- Definitive clinical causes of classification errors cannot be established.
- Potential annotation errors cannot be independently verified.
- Prediction scores are not calibrated clinical risk probabilities.

**Impact on proposal:** Extends the originally proposed false-positive and false-negative analysis to include individual observation comparisons.


## 28 November 2026 - Missingness and Classification Underperformance

**Decision:** Compare WBC and Lactate missingness across the classification outcomes of XGBoost Experiment 2.

**Classification outcome groups:**

- True positives.
- True negatives.
- False positives.
- False negatives.

**Rationale:** The dataset audit identified substantial missingness in the laboratory measurements. This may influence the effectiveness of the expanded feature set.

Missingness is evaluated using the original clinical measurements before median imputation.

XGBoost Experiment 2 was selected because it achieved the highest observed F1-score and PR-AUC.

**Limitations:** Differences in laboratory availability may reflect clinical measurement practices, patient severity or other factors.

The analysis identifies associations rather than causal relationships.

The effect of adding laboratory features cannot be attributed exclusively to individual laboratory measurements because the models were fitted separately. Threshold-dependent classification results were also affected by the different selected thresholds.

**Impact on proposal:** Provides an additional investigation of missing data and classification underperformance without introducing new predictive features.


## 28 November 2026 - Patient-Level Bootstrap Confidence Intervals

**Decision:** Use patient-level bootstrap resampling to estimate statistical uncertainty around held-out test performance.

**Bootstrap settings:**

- Sampling unit: patient.
- Test patients: 6,051.
- Sampling method: sampling with replacement.
- Bootstrap repetitions: 500.
- Random seed: 42.
- Model configurations: 5.
- Total bootstrap results: 2,500.
- Confidence level: 95%.

**Rationale:** Hourly observations belonging to the same patient are not independent.

Resampling individual hourly observations independently could fail to account for within-patient dependence.

Patient-level resampling retains the grouped structure of the original observations.

**Evaluation metrics:**

- Precision.
- Recall.
- F1-score.
- PR-AUC.

**Confidence interval calculation:** The 2.5th and 97.5th percentiles of the bootstrap distributions are used to calculate the confidence intervals.

Models are not retrained during bootstrap resampling.

The original classification thresholds remain unchanged.

**Limitations:** The confidence intervals estimate patient sampling uncertainty conditional on the fitted models.

They do not measure variability associated with different training seeds, alternative patient partitions or external healthcare populations.

**Impact on proposal:** Extends the evaluation to account for statistical uncertainty around the reported performance estimates.


## 28 November 2026 - Paired Bootstrap Comparisons

**Decision:** Perform paired bootstrap comparisons of PR-AUC between selected model configurations.

**Comparisons:**

- XGBoost Experiment 2 versus MLP Experiment 2.
- XGBoost Experiment 2 versus Random Forest Experiment 2.
- XGBoost Experiment 2 versus XGBoost Experiment 1.

**Rationale:** Differences between individual performance estimates do not establish whether the observed improvements are supported by the patient-level sampling analysis.

The same sampled patients are used across all configurations during each bootstrap repetition.

Paired PR-AUC differences are calculated within each repetition.

The 2.5th and 97.5th percentiles of the paired differences provide the corresponding 95% confidence intervals.

**Interpretation:** A confidence interval containing zero indicates insufficient evidence to establish a clear performance difference.

A positive confidence interval excluding zero provides exploratory evidence favouring XGBoost Experiment 2 under the specified comparison procedure.

**Limitations:**

- Comparisons were selected after the original model evaluation.
- The comparisons are exploratory rather than confirmatory.
- No multiple-comparison adjustment was performed.
- Statistical differences do not establish clinical effectiveness.

**Impact on proposal:** Strengthens the interpretation of observed performance differences, particularly the contribution of additional laboratory measurements to XGBoost.


## 28 November 2026 - Generalisation and External Validation

**Decision:** Evaluate internal generalisation using the held-out patient partition and validation-to-test performance comparisons.

**Rationale:** Patient-level splitting allows the models to be evaluated on patients not encountered during training.

Validation-to-test differences provide an additional indication of performance consistency within the dataset.

Patient-level bootstrap confidence intervals provide further information about uncertainty in held-out test performance.

**External validation:** External validation was not performed because an appropriate independent Irish clinical dataset was not available within the scope of the project.

**Limitations:**

- Internal evaluation does not establish external generalisation.
- Differences between healthcare institutions were not formally evaluated.
- Formal demographic fairness evaluation was not performed.
- Repeated-seed training variability was not evaluated.
- Prospective clinical validation was not performed.

**Impact on proposal:** The potential application to Irish healthcare remains a research discussion rather than an experimentally validated conclusion.


## 28 November 2026 - Responsible Use and Clinical Interpretation

**Decision:** Restrict the interpretation of the evaluated models to academic research and experimental hourly classification.

**Rationale:** Although the models identify patterns associated with the SepsisLabel, their absolute precision and recall remain low.

The target represents hourly dataset labels rather than an independently established clinical diagnosis.

**Clinical evaluation limitations:**

The study does not directly evaluate:

- Patient-level clinical diagnosis.
- Early detection lead time.
- Clinical alert effectiveness.
- Patient outcomes.

The INEWS-informed baseline represents a partial scoring implementation rather than the complete clinical framework.

**Responsible use:** The evaluated systems should not be used for clinical decision-making or patient care.

**Data handling:** Raw patient data, processed patient-level datasets and individual prediction files are retained locally and excluded from version control.

Notebook outputs containing individual patient identifiers or clinical records must also be reviewed before public publication.

**Impact on proposal:** Maintains the original objective of investigating the potential contribution of machine learning to sepsis detection without claiming clinical readiness.


## Final Methodological Summary

**Original experimental design:**

The completed methodology retains the central experimental design established in the original research proposal:

- PhysioNet 2019 dataset.
- Stratified patient-level 70:15:15 split.
- Fixed random seed of 42.
- Training-only preprocessing.
- Two predefined feature sets.
- INEWS-informed threshold baseline.
- Logistic Regression.
- Random Forest.
- Multi-Layer Perceptron.
- Validation-based model selection.
- Validation-based classification threshold selection.
- Held-out patient evaluation.
- Precision, recall, F1-score and PR-AUC.

**Methodological extensions:**

- Addition of XGBoost.
- Computational efficiency comparisons.
- Representative individual error analysis.
- Missingness and classification outcome analysis.
- Prediction reproducibility verification.
- Patient-level bootstrap confidence intervals.
- Paired bootstrap statistical comparisons.

These additions strengthen the evaluation and critical interpretation of the experimental findings without changing the original patient partitions or predefined feature sets.

The XGBoost extension and additional statistical comparisons should be distinguished from the originally planned experiments.

**Future methodological investigations:**

- Alternative missing-data strategies.
- Missingness indicators.
- Temporal feature engineering.
- Alternative class imbalance techniques.
- Probability calibration.
- Repeated-seed training experiments.
- Demographic fairness evaluation.
- Patient-level and event-level evaluation.
- External validation using Irish healthcare data.
- Prospective clinical validation.