## Dataset Characteristics

The complete PhysioNet 2019 public training dataset used in this study contains 40,336 patients and 1,552,210 hourly observations.

Of these observations, 27,916 (1.80%) are labelled as sepsis-positive and 1,524,294 (98.20%) as sepsis-negative. At the patient level, 2,932 patients (7.27%) contain at least one positive `SepsisLabel`.

The substantial class imbalance is an important characteristic of the classification task and supports the use of precision, recall, F1-score and PR-AUC rather than relying on accuracy alone.

### Missing Clinical Measurements

Missingness differed considerably across the selected variables. Heart rate had the greatest availability, with 9.88% missing values, while temperature was missing in 66.16% of hourly observations.

The laboratory measurements were particularly sparse. WBC was missing in 93.59% of observations and lactate in 97.33%, meaning that recorded values were available in only approximately 6.41% and 2.67% of hourly observations respectively.

This is an important limitation when interpreting Experiment 2. Any performance improvement from adding laboratory measurements must be considered alongside their limited availability.


### Patient Splitting and Preprocessing

The 40,336 patients were divided into training, validation and test partitions using a stratified patient-level 70:15:15 split with random seed `42`.

The training partition contains 28,235 patients, the validation partition contains 6,050 patients and the test partition contains 6,051 patients. Approximately 7.27% of patients in each partition contain at least one positive `SepsisLabel`.

Patient overlap between all partitions was zero, preventing observations belonging to the same patient from appearing in both model-development and evaluation data.

Chronological ordering according to `ICULOS` was preserved for all patients.

Median imputation was fitted using training data only and successfully removed all missing values from both feature sets.

Standardisation was then fitted using the imputed training data. The scaled training features had means approximately equal to `0` and standard deviations equal to `1`.

The same fitted preprocessing parameters are applied unchanged to validation and test data to reduce the risk of data leakage.


### Threshold Baseline - Validation

The INEWS-informed partial threshold baseline achieved 33.66% recall but only 3.20% precision on the validation partition.

Of 4,162 positive-labelled observations, 1,401 were correctly identified while 2,761 were missed. The baseline also produced 42,353 false-positive predictions.

The F1-score was 0.0585 and PR-AUC was 0.0298. The results demonstrate a trade-off between identifying positive observations and generating a high number of unnecessary alerts. This will provide a reference for evaluating whether the machine-learning models achieve a better balance.

### Threshold Baseline - Test Results

The fixed INEWS-informed partial threshold baseline achieved 33.67% recall and 3.24% precision on the held-out test partition.

Of 4,194 positive-labelled observations, 1,412 were correctly identified while 2,782 were missed. The baseline also produced 42,148 false-positive predictions.

The F1-score was 0.0591 and PR-AUC was 0.0302. These results are very similar to the validation results, showing that the baseline produced consistent performance across both evaluation partitions.

The large number of false positives highlights the risk of unnecessary alerts, while the false negatives show that many sepsis-positive observations were still missed. These results will be used as a reference when comparing the machine-learning models.

### Logistic Regression - Feature-Set Comparison

Logistic Regression was evaluated using the same patient partitions under two feature sets.

On the held-out test set, the five-vital-sign model achieved 4.40% precision, 17.00% recall, an F1-score of 0.0699 and PR-AUC of 0.0323.

Adding WBC and lactate increased precision to 4.80%, F1-score to 0.0744 and PR-AUC to 0.0336. Recall decreased slightly to 16.50%.

The expanded feature set reduced false positives from 15,495 to 13,717, while false negatives increased slightly from 3,481 to 3,502.

The results therefore suggest a modest benefit from the additional laboratory measurements rather than a substantial improvement in discrimination. This finding should be interpreted cautiously because WBC and lactate were missing in 93.59% and 97.33% of hourly observations respectively and therefore relied heavily on training-derived median imputation.

Compared with the INEWS-informed baseline, Logistic Regression produced substantially fewer false-positive predictions but also identified a smaller proportion of sepsis-positive observations.

### Random Forest - Feature-Set Comparison

Random Forest achieved stronger precision, F1-score and PR-AUC than Logistic Regression, while producing fewer false-positive predictions.

On the held-out test set, Experiment 1 achieved 5.65% precision, 14.59% recall, an F1-score of 0.0814 and PR-AUC of 0.0373.

Adding WBC and lactate increased precision to 5.85%, recall to 14.97%, F1-score to 0.0841 and PR-AUC to 0.0390.

False positives decreased from 10,224 to 10,114 and false negatives decreased from 3,582 to 3,566.

The expanded feature set therefore produced a small but consistent improvement. However, the improvement should be considered alongside the high missingness of WBC and lactate and the reliance on median imputation.

Compared with Logistic Regression, Random Forest generated substantially fewer false-positive predictions and achieved higher F1-score and PR-AUC, although Logistic Regression achieved higher recall.

### Multi-Layer Perceptron Results

The MLP selected a single hidden layer containing 64 neurons for both experiments.

On the held-out test set, Experiment 1 achieved 4.57% precision, 22.79% recall, an F1-score of 0.0762 and PR-AUC of 0.0373.

Experiment 2 achieved 6.49% precision, 11.59% recall, an F1-score of 0.0832 and PR-AUC of 0.0391.

Experiment 1 produced 19,956 false positives and 3,238 false negatives.

Experiment 2 produced 7,004 false positives and 3,708 false negatives.

Experiment 2 therefore generated substantially fewer unnecessary positive predictions but missed more positive-labelled observations.

The difference between the two experiments demonstrates an important precision-recall trade-off that should be considered when comparing the models in the final analysis.

### XGBoost Results

XGBoost Experiment 1 achieved 5.98% precision, 13.16% recall, an F1-score of 0.0822 and PR-AUC of 0.0384 on the held-out test set.

Adding WBC and Lactate increased precision to 6.25%, recall to 16.64%, F1-score to 0.0909 and PR-AUC to 0.0421.

Experiment 2 reduced false negatives from 3,642 to 3,496 but increased false positives from 8,680 to 10,462.

The expanded feature set therefore improved XGBoost's overall classification performance while increasing the number of incorrect positive predictions.

XGBoost Experiment 2 produced the strongest F1-score and PR-AUC across all evaluated configurations.

### XGBoost Feature Importance

The Experiment 2 XGBoost model assigned the highest feature importance to HR.

The remaining feature importance order was Resp, Lactate, Temp, SBP, WBC and O2Sat.

Lactate had relatively high importance despite the large amount of missing data observed during the dataset audit.

The feature importance values describe the fitted model's behaviour and should not be interpreted as causal clinical relationships.

### Final Model Comparison

The final comparison included nine configurations across the INEWS-informed threshold baseline, Logistic Regression, Random Forest, Multi-Layer Perceptron and XGBoost.

All configurations were evaluated using the same held-out patient partition.

Main results:

- Highest precision: MLP Experiment 2 at 0.064887.
- Highest recall: Threshold Baseline at 0.336671.
- Highest F1-score: XGBoost Experiment 2 at 0.090921.
- Highest PR-AUC: XGBoost Experiment 2 at 0.042107.

No single configuration performed best across every evaluation measure.

XGBoost Experiment 2 achieved the strongest performance according to F1-score and PR-AUC.

However, its precision of 6.25% and recall of 16.64% remained low.

The results demonstrate the difficulty of classifying hourly sepsis observations using a limited set of clinical measurements and a highly imbalanced dataset.


### Effect of Adding WBC and Lactate

Adding WBC and Lactate improved precision, F1-score and PR-AUC across all four machine-learning algorithms.

Logistic Regression:

- F1-score increased by 0.004501.
- PR-AUC increased by 0.001301.
- False positives decreased by 1,778.
- Recall decreased slightly.

Random Forest:

- F1-score increased by 0.002655.
- PR-AUC increased by 0.001713.
- Precision and recall both improved.
- False positives decreased by 110.
- False negatives decreased by 16.

Multi-Layer Perceptron:

- F1-score increased by 0.007034.
- PR-AUC increased by 0.001800.
- False positives decreased by 12,952.
- False negatives increased by 470.
- Recall decreased by approximately 11.21 percentage points.

XGBoost:

- F1-score increased by 0.008692.
- PR-AUC increased by 0.003678.
- Recall increased by approximately 3.48 percentage points.
- False positives increased by 1,782.
- False negatives decreased by 146.

XGBoost showed the largest improvement in F1-score and PR-AUC after adding the laboratory measurements.

Random Forest demonstrated the most consistent improvement because all four performance metrics improved while both classification error counts decreased.

The results suggest that additional laboratory measurements provide predictive value, although the benefit depends on the learning algorithm and evaluation measure.


### Aggregate Error Analysis

Threshold baseline:

- False positives: 42,148.
- False negatives: 2,782.
- False-positive rate: 18.32%.
- False-negative rate: 66.33%.

MLP Experiment 2:

- False positives: 7,004.
- False negatives: 3,708.
- False-positive rate: 3.04%.
- False-negative rate: 88.41%.

XGBoost Experiment 2:

- False positives: 10,462.
- False negatives: 3,496.
- False-positive rate: 4.55%.
- False-negative rate: 83.36%.

The threshold baseline identified the largest proportion of positive observations but generated substantially more incorrect positive predictions.

MLP Experiment 2 produced the fewest false positives but missed the largest proportion of positive observations.

XGBoost Experiment 2 achieved the highest F1-score and PR-AUC, but still missed more than 83% of positive observations.

These findings are particularly important in a healthcare context because missed positive observations and excessive false alerts may both have undesirable consequences.

Hourly classification errors should not be interpreted directly as missed individual patients or actual clinical alerts.


### Representative Individual Error Analysis

The four expanded-feature machine-learning models shared:

- 3,177 false negatives.
- 3,262 false positives.

Approximately 75.75% of positive test observations were missed by all four expanded-feature models.

Additional error categories:

- XGBoost correct but MLP missed: 273 observations.
- MLP correct but XGBoost missed: 61 observations.
- XGBoost recovered after adding laboratory measurements: 175 observations.
- New XGBoost false positives after adding laboratory measurements: 2,498 observations.

Twelve observations from different patients were selected across six error categories.

The original clinical measurements, missing values, prediction scores and classification decisions were examined.

The error categories may overlap.


### Representative Cases for the Final Report

Case 01:

- Actual SepsisLabel: 1.
- All five examined configurations predicted 0.
- HR: 106.
- SBP: 91.
- O2Sat: 99.
- Resp: 20.
- Temperature, WBC and Lactate were missing.
- Incomplete clinical information may have contributed to underperformance.

Case 03:

- Actual SepsisLabel: 0.
- All five configurations predicted 1.
- HR: 146.
- Temperature: 38.8.
- WBC and Lactate were missing.
- Abnormal vital signs may resemble patterns associated with positive sepsis observations.
- These measurements are not specific to sepsis.

Case 05:

- Actual SepsisLabel: 1.
- All five vital signs were missing.
- WBC: 18.1.
- Lactate: 1.6.
- XGBoost Experiment 1 score: 0.4444.
- XGBoost Experiment 2 score: 0.7904.
- Only XGBoost Experiment 2 correctly classified the observation.
- Illustrates the potential value of laboratory information when vital signs are unavailable.

Case 10:

- Actual SepsisLabel: 1.
- All five vital signs were missing.
- WBC: 38.2.
- Lactate: 3.0.
- XGBoost Experiment 1 score: 0.4444.
- XGBoost Experiment 2 score: 0.7973.
- XGBoost Experiment 2 correctly classified the observation.
- Provides another example of a recovered positive observation.

Case 11:

- Actual SepsisLabel: 0.
- HR: 129.5.
- WBC: 19.2.
- XGBoost Experiment 1 score: 0.6880.
- XGBoost Experiment 2 score: 0.7767.
- XGBoost Experiment 1 correctly classified the observation.
- XGBoost Experiment 2 incorrectly classified the observation.
- Illustrates a potential disadvantage of adding laboratory measurements.

The selected cases provide examples of model behaviour rather than definitive clinical explanations.

Prediction scores were not calibrated as clinical risk probabilities.

Potential label ambiguity and alternative clinical explanations could not be independently investigated.


### Missingness and Classification Underperformance

XGBoost Experiment 2 missingness results:

| Outcome | WBC Missing | Lactate Missing |
|---|---:|---:|
| True positive | 83.24% | 72.06% |
| True negative | 94.01% | 98.31% |
| False positive | 85.82% | 79.22% |
| False negative | 93.28% | 96.57% |

Laboratory measurements were more frequently missing among false negatives than true positives.

Laboratory measurements were also more frequently available among false positives than true negatives.

These findings suggest that laboratory measurement availability is associated with classification behaviour.

Possible explanations:

- Loss of predictive information through missing measurements.
- Limitations of median imputation.
- Differences in clinical measurement practices.
- Differences in patient severity.
- Potentially informative missingness.

The analysis cannot establish whether missing laboratory measurements directly caused the classification errors.


### Validation-to-Test Generalisation

Validation and held-out test performance remained broadly consistent.

All configurations produced slightly higher F1-score and PR-AUC on the test partition than on the validation partition.

The threshold baseline showed almost identical validation and test performance.

MLP Experiment 1 showed the largest absolute recall difference of 0.017469.

MLP Experiment 2 showed the largest absolute F1-score difference of 0.009494.

XGBoost Experiment 2 showed the largest absolute PR-AUC difference of 0.004837.

These results provide evidence of internal generalisation to previously unseen patients from the same dataset.

They do not establish generalisation to other hospitals, healthcare populations or Irish healthcare settings.


### Computational Efficiency

Recorded training and batch inference times:

| Configuration | Training (s) | Test Inference (s) |
|---|---:|---:|
| Logistic Regression Exp 1 | 1.0853 | 0.0168 |
| Logistic Regression Exp 2 | 1.0331 | 0.0167 |
| Random Forest Exp 1 | 24.0563 | 0.4249 |
| Random Forest Exp 2 | 22.6332 | 0.3147 |
| MLP Exp 1 | 35.4610 | 0.1528 |
| MLP Exp 2 | 35.4588 | 0.1126 |
| XGBoost Exp 1 | 5.3277 | 0.1422 |
| XGBoost Exp 2 | 6.0796 | 0.1163 |

Logistic Regression achieved the shortest recorded training and inference times.

XGBoost Experiment 2 achieved the highest F1-score and PR-AUC while requiring substantially less training time than the selected Random Forest and MLP configurations.

Inference times refer to batch prediction on 234,302 held-out observations.

Training times represent fitting the selected configurations rather than the complete hyperparameter search.

Timing measurements depend on the hardware, implementation, model settings and system workload.

Clinical deployment latency, memory consumption and production scalability were not formally evaluated.


### Patient-Level Bootstrap Confidence Intervals

Statistical uncertainty was evaluated using:

- 6,051 held-out patients.
- 500 bootstrap repetitions.
- Random seed 42.
- Five model configurations.
- 95% percentile confidence intervals.

Patient-level resampling was used because hourly observations from the same patient are not independent.

PR-AUC results:

| Configuration | PR-AUC | 95% CI Lower | 95% CI Upper |
|---|---:|---:|---:|
| Logistic Regression Exp 2 | 0.033640 | 0.029009 | 0.039814 |
| Random Forest Exp 2 | 0.039041 | 0.033352 | 0.046181 |
| MLP Exp 2 | 0.039099 | 0.034104 | 0.045570 |
| XGBoost Exp 1 | 0.038429 | 0.033197 | 0.045115 |
| XGBoost Exp 2 | 0.042107 | 0.036542 | 0.048788 |

XGBoost Experiment 2 confidence intervals:

- Precision: 0.062545 [0.054547, 0.071125].
- Recall: 0.166428 [0.145749, 0.188000].
- F1-score: 0.090921 [0.079577, 0.102823].
- PR-AUC: 0.042107 [0.036542, 0.048788].

The confidence intervals quantify uncertainty associated with the held-out patient sample.

They do not measure variability associated with different training seeds or external patient populations.


### Paired Bootstrap Statistical Comparisons

Paired comparisons used identical sampled patients across configurations.

| Comparison | PR-AUC Difference | 95% Confidence Interval |
|---|---:|---|
| XGBoost Exp 2 vs MLP Exp 2 | +0.003008 | [-0.000040, 0.006013] |
| XGBoost Exp 2 vs Random Forest Exp 2 | +0.003066 | [0.000474, 0.005545] |
| XGBoost Exp 2 vs XGBoost Exp 1 | +0.003678 | [0.002006, 0.005851] |

Interpretation:

- The comparison against MLP Experiment 2 includes zero.
- There is insufficient evidence to establish a clear PR-AUC advantage over MLP Experiment 2.
- The comparison against Random Forest Experiment 2 excludes zero.
- The comparison between XGBoost Experiment 2 and Experiment 1 excludes zero.
- The findings provide exploratory statistical evidence supporting the addition of WBC and Lactate to XGBoost.

The paired comparisons were introduced after the original model evaluation.

No multiple-comparison adjustment was performed.

The results should therefore be interpreted as exploratory rather than confirmatory statistical evidence.


### Prediction Reproducibility

Five previously selected configurations were fitted again:

- Logistic Regression Experiment 2.
- Random Forest Experiment 2.
- MLP Experiment 2.
- XGBoost Experiment 1.
- XGBoost Experiment 2.

All five configurations reproduced the original PR-AUC, F1-score and classification error counts within the specified verification criteria.

The original patient partitions, preprocessing parameters, hyperparameters, random seeds and classification thresholds were retained.

No additional hyperparameter tuning or threshold selection was performed.

This supports the reproducibility of the reported experiments.


### Changes from the Original Research Proposal

The original proposal included:

- INEWS-informed threshold baseline.
- Logistic Regression.
- Random Forest.
- Multi-Layer Perceptron.

XGBoost was added following lecturer feedback requesting an additional algorithm supported by recent research.

The justification was based on the 2025 study by Yang et al. investigating XGBoost for sepsis prediction using non-invasive vital signs.

The present study does not reproduce the methodology of Yang et al.

XGBoost was evaluated using the existing controlled experimental design.

Representative individual error analysis and patient-level bootstrap confidence intervals were added to strengthen the final evaluation.

The core research objectives, patient partitions and predefined feature sets remained unchanged.

The research question should be updated to explicitly include XGBoost as the fourth machine-learning algorithm.


### Limitations and Threats to Validity

Dataset limitations:

- Approximately 1.80% of hourly observations were positive.
- WBC missingness: approximately 93.59%.
- Lactate missingness: approximately 97.33%.
- Temperature missingness: approximately 66.16%.
- Limited number of clinical variables.
- Potential differences in clinical measurement practices.
- Possible annotation ambiguity.

Methodological limitations:

- Median imputation may obscure meaningful clinical variation.
- Missingness indicators were not included in the primary experiments.
- Individual hourly observations were classified without explicit temporal modelling.
- Hyperparameter searches were intentionally limited.
- Class imbalance handling differed between algorithms.
- Prediction probabilities were not clinically calibrated.
- Representative error analysis examined a small selection of observations.
- Statistical comparisons were exploratory.
- Repeated-seed training variability was not evaluated.

Generalisation limitations:

- Only internal held-out patient validation was performed.
- External hospital validation was not performed.
- Irish healthcare data were not evaluated.
- Formal demographic fairness evaluation was not performed.

Clinical limitations:

- All configurations achieved relatively low precision.
- False-negative rates remained high.
- Positive predictions were frequently incorrect.
- The models were not evaluated as prospective clinical alerting systems.
- Clinical effectiveness and patient outcomes were not assessed.


### Ethics and Responsible Use

The project uses an existing de-identified clinical research dataset.

Raw patient data and individual prediction files are retained locally and excluded from version control.

The models are intended for academic research and experimental evaluation.

Potential risks include:

- Missed positive observations.
- Excessive false alerts.
- Alert fatigue.
- Potential demographic and institutional bias.
- Overreliance on unvalidated model predictions.

Clinical judgement remains necessary.

The evaluated models should not be considered suitable for clinical deployment without further development, external validation and appropriate clinical oversight.


### Future Work

Potential directions for future investigation:

- Evaluate temporal features derived from previous hourly observations.
- Investigate alternative missing-data strategies.
- Evaluate missingness indicators.
- Investigate alternative class imbalance techniques.
- Perform probability calibration.
- Evaluate thresholds reflecting clinical error costs.
- Conduct repeated-seed training experiments.
- Examine demographic and institutional performance differences.
- Investigate patient-level and event-level evaluation.
- Evaluate generalisation using appropriately authorised Irish healthcare data.
- Conduct prospective clinical validation before considering deployment.


### Final Research Conclusion

All four machine-learning algorithms identified patterns associated with the SepsisLabel.

Adding WBC and Lactate improved F1-score and PR-AUC across all four machine-learning algorithms.

XGBoost Experiment 2 achieved the highest observed F1-score and PR-AUC.

Paired bootstrap analysis provided exploratory evidence supporting the addition of laboratory measurements to XGBoost.

Its PR-AUC advantage over MLP Experiment 2 remained statistically uncertain.

Representative error analysis demonstrated shared weaknesses across algorithms and highlighted possible associations between missing clinical measurements and classification underperformance.

The study provides a controlled and reproducible comparison of relatively simple machine-learning approaches using a limited set of clinical measurements.

However, low precision, high false-negative rates and the absence of external clinical validation prevent conclusions about clinical effectiveness in Irish healthcare.


### Figures and Tables for the Final Report

Priority tables:

- Dataset and patient partition summary.
- Selected model configurations.
- Final model performance comparison.
- Feature-set effects.
- Paired bootstrap statistical comparisons.
- Selected representative error cases.

Priority figures:

- Dataset feature missingness.
- Final PR-AUC comparison.
- PR-AUC bootstrap confidence intervals.
- Final classification error comparison.

Optional figure:

- XGBoost Experiment 2 feature importance.

The final selection should respect the seven-page IEEE report limit and avoid duplicating information unnecessarily.