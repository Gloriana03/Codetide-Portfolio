### Dataset Audit Results

- Training Set A patients: 20,336
- Training Set B patients: 20,000
- Total patients: 40,336
- Total hourly observations: 1,552,210
- Sepsis-positive hourly observations: 27,916 (1.80%)
- Sepsis-negative hourly observations: 1,524,294 (98.20%)
- Patients with at least one positive `SepsisLabel`: 2,932 (7.27%)
- Patients with no positive `SepsisLabel`: 37,404 (92.73%)

The hourly classification task is strongly imbalanced. Precision, recall, F1-score and PR-AUC will therefore be prioritised over accuracy during model evaluation.


### Selected Feature Missingness

- `HR`: 9.88%
- `O2Sat`: 13.06%
- `SBP`: 14.58%
- `Resp`: 15.35%
- `Temp`: 66.16%
- `WBC`: 93.59%
- `Lactate`: 97.33%

The two laboratory measurements are substantially more sparse than the core vital signs. This will be considered when comparing the two feature sets.

## Patient-Level Split and Preprocessing

- Patient-level split: 70% training, 15% validation, 15% test
- Random seed: `42`
- Stratified using patient-level `SepsisLabel` status
- All observations from the same patient remain in one partition
- The same patient partitions are used for both feature-set experiments
- Patient overlap is checked explicitly

The split is performed at the patient level to prevent leakage and to maintain representation of sepsis-positive patients across all three partitions.

### Patient Split Results

- Training patients: 28,235
- Validation patients: 6,050
- Test patients: 6,051
- Training sepsis-positive patients: 2,052 (7.27%)
- Validation sepsis-positive patients: 440 (7.27%)
- Test sepsis-positive patients: 440 (7.27%)
- Training hourly observations: 1,086,436
- Validation hourly observations: 231,472
- Test hourly observations: 234,302
- Training sepsis-positive observations: 19,560 (1.80%)
- Validation sepsis-positive observations: 4,162 (1.80%)
- Test sepsis-positive observations: 4,194 (1.79%)

The class distribution remains very similar across all three partitions, indicating that stratification worked as intended.

### Patient Overlap Check

- Train/Validation overlap: `0`
- Train/Test overlap: `0`
- Validation/Test overlap: `0`

Zero overlap confirms that patient leakage was successfully avoided.


### Preprocessing Results

- Training hourly observations: 1,086,436  
- Validation hourly observations: 231,472  
- Test hourly observations: 234,302  
- Training chronology preserved: `True`  
- Validation chronology preserved: `True`  
- Test chronology preserved: `True`  
- Experiment 1 training missing values after imputation: `0`  
- Experiment 1 validation missing values after imputation: `0`  
- Experiment 1 test missing values after imputation: `0`  
- Experiment 2 training missing values after imputation: `0`  
- Experiment 2 validation missing values after imputation: `0`  
- Experiment 2 test missing values after imputation: `0`

Median imputation successfully removed all missing feature values in both experiments. Imputation values were calculated using the training partition only and applied unchanged to validation and test data.


### Feature Scaling Verification

- Experiment 1 training means: approximately `0`  
- Experiment 1 training standard deviations: `1`  
- Experiment 2 training means: approximately `0`  
- Experiment 2 training standard deviations: `1`  
- Training labels: 1,086,436  
- Validation labels: 231,472  
- Test labels: 234,302  

Standardisation was successfully applied to both feature sets. Scaling parameters were calculated using training data only and then applied unchanged to validation and test data.


### Threshold Baseline Validation Results

- Classification threshold: partial INEWS-informed score `>= 4`
- Precision: 0.0320
- Recall: 0.3366
- F1-score: 0.0585
- PR-AUC: 0.0298
- True negatives: 184,957
- False positives: 42,353
- False negatives: 2,761
- True positives: 1,401

Test performance was very similar to validation performance. The baseline identified approximately one-third of sepsis-positive hourly observations but generated a large number of false-positive predictions.

The fixed threshold was applied without modification after validation, preserving the held-out test set for final evaluation.



### Logistic Regression Experiment 1 - Validation

- Selected `C`: 0.1  
- Selected classification threshold: 0.628  
- Precision: 0.0437  
- Recall: 0.1689  
- F1-score: 0.0694  
- PR-AUC: 0.0309  
- True negatives: 211,915  
- False positives: 15,395  
- False negatives: 3,459  
- True positives: 703  

All tested `C` values produced the same validation PR-AUC of approximately 0.0309. `C = 0.1` was retained and the probability threshold of 0.628 was selected using validation F1-score.

Compared with the threshold baseline, Logistic Regression produced fewer false positives and slightly improved precision, F1-score and PR-AUC, but recall was lower.

### Logistic Regression Experiment 2 - Validation

- Selected `C`: 0.1  
- Selected classification threshold: 0.636  
- Precision: 0.0458  
- Recall: 0.1593  
- F1-score: 0.0712  
- PR-AUC: 0.0315  
- False positives: 13,804  
- False negatives: 3,499  

Experiment 2 produced slightly higher precision, F1-score and PR-AUC than Experiment 1, while recall decreased slightly. Adding WBC and lactate also reduced the number of false-positive predictions.


### Logistic Regression - Test Results

- Experiment 1 precision: 0.0440  
- Experiment 1 recall: 0.1700  
- Experiment 1 F1-score: 0.0699  
- Experiment 1 PR-AUC: 0.0323  
- Experiment 1 false positives: 15,495  
- Experiment 1 false negatives: 3,481  

- Experiment 2 precision: 0.0480  
- Experiment 2 recall: 0.1650  
- Experiment 2 F1-score: 0.0744  
- Experiment 2 PR-AUC: 0.0336  
- Experiment 2 false positives: 13,717  
- Experiment 2 false negatives: 3,502  

Experiment 2 produced a modest improvement in precision, F1-score and PR-AUC while slightly reducing recall. The additional WBC and lactate measurements reduced false-positive predictions by 1,778 compared with Experiment 1, although false negatives increased by 21.

The validation and test results showed similar patterns, suggesting consistent Logistic Regression behaviour across the two evaluation partitions.

### Random Forest - Validation Results

- Experiment 1 selected `max_depth`: 5  
- Experiment 1 classification threshold: 0.662  
- Experiment 1 precision: 0.0544  
- Experiment 1 recall: 0.1408  
- Experiment 1 F1-score: 0.0785  
- Experiment 1 PR-AUC: 0.0347  
- Experiment 1 false positives: 10,189  
- Experiment 1 false negatives: 3,576  

- Experiment 2 selected `max_depth`: 5  
- Experiment 2 classification threshold: 0.650  
- Experiment 2 precision: 0.0561  
- Experiment 2 recall: 0.1444  
- Experiment 2 F1-score: 0.0809  
- Experiment 2 PR-AUC: 0.0359  
- Experiment 2 false positives: 10,104  
- Experiment 2 false negatives: 3,561  

Experiment 2 produced slightly higher precision, recall, F1-score and PR-AUC than Experiment 1. It also produced fewer false-positive and false-negative predictions.


### Random Forest - Test Results

- Experiment 1 precision: 0.0565  
- Experiment 1 recall: 0.1459  
- Experiment 1 F1-score: 0.0814  
- Experiment 1 PR-AUC: 0.0373  
- Experiment 1 false positives: 10,224  
- Experiment 1 false negatives: 3,582  

- Experiment 2 precision: 0.0585  
- Experiment 2 recall: 0.1497  
- Experiment 2 F1-score: 0.0841  
- Experiment 2 PR-AUC: 0.0390  
- Experiment 2 false positives: 10,114  
- Experiment 2 false negatives: 3,566  

Experiment 2 showed a modest improvement across all main test metrics. Validation and test performance followed similar patterns, suggesting consistent Random Forest behaviour across both evaluation partitions.

### Multi-Layer Perceptron - Validation Results

- Experiment 1 selected architecture: `(64,)`
- Experiment 1 classification threshold: 0.0339
- Experiment 1 precision: 0.0434
- Experiment 1 recall: 0.2105
- Experiment 1 F1-score: 0.0720
- Experiment 1 PR-AUC: 0.0343
- Experiment 1 false positives: 19,293
- Experiment 1 false negatives: 3,286

- Experiment 2 selected architecture: `(64,)`
- Experiment 2 classification threshold: 0.0441
- Experiment 2 precision: 0.0580
- Experiment 2 recall: 0.1009
- Experiment 2 F1-score: 0.0737
- Experiment 2 PR-AUC: 0.0350
- Experiment 2 false positives: 6,816
- Experiment 2 false negatives: 3,742

Experiment 2 increased precision and reduced false-positive predictions substantially, but recall decreased. F1-score and PR-AUC improved slightly.


### Multi-Layer Perceptron - Test Results

- Experiment 1 precision: 0.0457
- Experiment 1 recall: 0.2279
- Experiment 1 F1-score: 0.0762
- Experiment 1 PR-AUC: 0.0373
- Experiment 1 false positives: 19,956
- Experiment 1 false negatives: 3,238

- Experiment 2 precision: 0.0649
- Experiment 2 recall: 0.1159
- Experiment 2 F1-score: 0.0832
- Experiment 2 PR-AUC: 0.0391
- Experiment 2 false positives: 7,004
- Experiment 2 false negatives: 3,708

Experiment 2 produced higher precision, F1-score and PR-AUC and reduced false-positive predictions by 12,952. However, recall decreased substantially and false negatives increased by 470.

Validation and test results showed similar behaviour, with the expanded feature set favouring precision over recall.

### Controlled Experiment Results

Seven completed systems were compared using the same held-out test patients.

The strongest result for each main metric was:

- Highest precision: MLP Experiment 2 at 0.0649
- Highest recall: Threshold Baseline at 0.3367
- Highest F1-score: Random Forest Experiment 2 at 0.0841
- Highest PR-AUC: MLP Experiment 2 at 0.0391

The threshold baseline achieved substantially higher recall than the machine-learning models, but produced 42,148 false-positive predictions.

Random Forest Experiment 2 achieved the strongest F1-score and provided a relatively balanced precision-recall trade-off.

MLP Experiment 2 achieved the highest precision and PR-AUC, but recall was lower than MLP Experiment 1.


### Feature-Set Effects

Adding WBC and Lactate improved F1-score and PR-AUC for Logistic Regression, Random Forest and MLP.

Logistic Regression changes:

- Precision change: +0.0040
- Recall change: -0.0050
- F1-score change: +0.0045
- PR-AUC change: +0.0013
- False-positive change: -1,778
- False-negative change: +21

Random Forest changes:

- Precision change: +0.0020
- Recall change: +0.0038
- F1-score change: +0.0027
- PR-AUC change: +0.0017
- False-positive change: -110
- False-negative change: -16

MLP changes:

- Precision change: +0.0192
- Recall change: -0.1121
- F1-score change: +0.0070
- PR-AUC change: +0.0018
- False-positive change: -12,952
- False-negative change: +470

Random Forest showed the most consistent benefit from the additional laboratory features because precision, recall, F1-score and PR-AUC all improved while both false positives and false negatives decreased.

The MLP showed the strongest trade-off. Adding the laboratory features greatly reduced false positives but also reduced recall and increased false negatives.


### Validation-to-Test Stability

Validation and test results were generally similar across the evaluated systems.

The threshold baseline showed almost identical validation and test performance.

Logistic Regression and Random Forest showed small changes between validation and test results.

MLP Experiment 1 showed a larger recall change of approximately 0.0175.

MLP Experiment 2 showed the largest changes, with an absolute recall difference of approximately 0.0150 and an F1-score difference of approximately 0.0095.

Overall, the validation and test results showed similar performance patterns, suggesting that the selected model configurations remained reasonably stable on held-out patients.
These comparisons provide the main evidence for answering the research question. An additional XGBoost experiment will next be evaluated using the same patient partitions, feature sets and evaluation methodology before the final results and error analysis.


### XGBoost - Validation Results

- Experiment 1 selected maximum depth: 3
- Experiment 1 classification threshold: 0.7041
- Experiment 1 precision: 0.0589
- Experiment 1 recall: 0.1297
- Experiment 1 F1-score: 0.0810
- Experiment 1 PR-AUC: 0.0357
- Experiment 1 false positives: 8,624
- Experiment 1 false negatives: 3,622

- Experiment 2 selected maximum depth: 3
- Experiment 2 classification threshold: 0.6935
- Experiment 2 precision: 0.0571
- Experiment 2 recall: 0.1531
- Experiment 2 F1-score: 0.0832
- Experiment 2 PR-AUC: 0.0373
- Experiment 2 false positives: 10,511
- Experiment 2 false negatives: 3,525

Experiment 2 achieved higher recall, F1-score and PR-AUC during validation, although precision decreased slightly and false positives increased.


### XGBoost - Test Results

- Experiment 1 precision: 0.0598
- Experiment 1 recall: 0.1361
- Experiment 1 F1-score: 0.0822
- Experiment 1 PR-AUC: 0.0384
- Experiment 1 false positives: 8,680
- Experiment 1 false negatives: 3,642

- Experiment 2 precision: 0.0625
- Experiment 2 recall: 0.1664
- Experiment 2 F1-score: 0.0909
- Experiment 2 PR-AUC: 0.0421
- Experiment 2 false positives: 10,462
- Experiment 2 false negatives: 3,496

Adding WBC and Lactate improved precision, recall, F1-score and PR-AUC on the held-out test set.

False negatives decreased by 146, although false positives increased by 1,782.

XGBoost Experiment 2 achieved the strongest F1-score and PR-AUC observed across the evaluated models so far.

### Final Results and Error Analysis

The final comparison included:

- INEWS-informed threshold baseline
- Logistic Regression
- Random Forest
- Multi-Layer Perceptron
- XGBoost

The strongest system for each primary test metric was:

- Highest precision: MLP Experiment 2 at 0.0649
- Highest recall: Threshold Baseline at 0.3367
- Highest F1-score: XGBoost Experiment 2 at 0.0909
- Highest PR-AUC: XGBoost Experiment 2 at 0.0421

No single system achieved the strongest result across all evaluation measures.

The threshold baseline achieved the highest recall but generated 42,148 false positives.

MLP Experiment 2 achieved the highest precision and the lowest false-positive rate among the machine-learning experiments.

XGBoost Experiment 2 achieved the strongest F1-score and PR-AUC.


### Final Feature-Set Effects

Adding WBC and Lactate increased F1-score and PR-AUC for all four machine-learning algorithms.

Logistic Regression changes:

- Precision change: +0.0040
- Recall change: -0.0050
- F1-score change: +0.0045
- PR-AUC change: +0.0013
- False-positive change: -1,778
- False-negative change: +21

Random Forest changes:

- Precision change: +0.0020
- Recall change: +0.0038
- F1-score change: +0.0027
- PR-AUC change: +0.0017
- False-positive change: -110
- False-negative change: -16

MLP changes:

- Precision change: +0.0192
- Recall change: -0.1121
- F1-score change: +0.0070
- PR-AUC change: +0.0018
- False-positive change: -12,952
- False-negative change: +470

XGBoost changes:

- Precision change: +0.0028
- Recall change: +0.0348
- F1-score change: +0.0087
- PR-AUC change: +0.0037
- False-positive change: +1,782
- False-negative change: -146

XGBoost showed the largest improvement in F1-score and PR-AUC after adding the laboratory measurements.

Random Forest showed the most consistent improvement in terms of both performance measures and error counts.


### Final Aggregate Error Analysis

The threshold baseline had the lowest false-negative rate at approximately 66.33%, but the highest false-positive rate at approximately 18.32%.

MLP Experiment 2 had the lowest false-positive rate at approximately 3.04%, but the highest false-negative rate at approximately 88.41%.

XGBoost Experiment 2 had a false-positive rate of approximately 4.55% and a false-negative rate of approximately 83.36%.

The results demonstrate a clear trade-off between identifying more positive observations and limiting false alerts.


### Final Computational Efficiency

Recorded training times:

- Logistic Regression Experiment 1: 1.0853 seconds
- Logistic Regression Experiment 2: 1.0331 seconds
- Random Forest Experiment 1: 24.0563 seconds
- Random Forest Experiment 2: 22.6332 seconds
- MLP Experiment 1: 35.4610 seconds
- MLP Experiment 2: 35.4588 seconds
- XGBoost Experiment 1: 5.3277 seconds
- XGBoost Experiment 2: 6.0796 seconds

Recorded test inference times:

- Logistic Regression Experiment 1: 0.0168 seconds
- Logistic Regression Experiment 2: 0.0167 seconds
- Random Forest Experiment 1: 0.4249 seconds
- Random Forest Experiment 2: 0.3147 seconds
- MLP Experiment 1: 0.1528 seconds
- MLP Experiment 2: 0.1126 seconds
- XGBoost Experiment 1: 0.1422 seconds
- XGBoost Experiment 2: 0.1163 seconds

Logistic Regression achieved the shortest recorded training and inference times.

XGBoost achieved stronger F1-score and PR-AUC than Random Forest and MLP while requiring less training time in the recorded experiments.

Training times represent the fitting time of the selected configurations rather than the total hyperparameter search time.

Timing measurements depend on the local hardware, model settings and system workload.


### Final Validation-to-Test Stability

Validation and test performance remained broadly similar across the evaluated systems.

The threshold baseline showed almost identical validation and test results.

Logistic Regression, Random Forest and XGBoost Experiment 1 showed relatively small metric changes.

MLP Experiment 1 showed the largest absolute recall change of approximately 0.0175.

MLP Experiment 2 showed an absolute recall change of approximately 0.0150 and the largest F1-score change of approximately 0.0095.

XGBoost Experiment 2 showed an absolute recall change of approximately 0.0134 and an F1-score change of approximately 0.0077.

Overall, the selected configurations demonstrated broadly consistent performance on the held-out test patients.

These findings provide evidence of internal generalisation but do not establish external generalisation.


### Prediction Reproducibility Verification

Five previously selected configurations were fitted again using the original training partition, preprocessing parameters, hyperparameters and classification thresholds.

- Logistic Regression Experiment 2: Match
- Random Forest Experiment 2: Match
- MLP Experiment 2: Match
- XGBoost Experiment 1: Match
- XGBoost Experiment 2: Match

All five configurations reproduced the original PR-AUC, F1-score and classification error counts within the specified verification criteria.

No additional hyperparameter or classification threshold selection was performed.


### Representative Individual Error Analysis

Six error categories were examined:

- Shared false negatives: 3,177
- Shared false positives: 3,262
- XGBoost correct but MLP missed: 273
- MLP correct but XGBoost missed: 61
- XGBoost correct after adding laboratory features: 175
- XGBoost false positive after adding laboratory features: 2,498

The shared error categories refer to the four expanded-feature machine-learning models.

Approximately 75.75% of positive test observations were missed by all four expanded-feature models.

Twelve observations from different patients were selected across the six categories using random seed 42.

The original clinical measurements, missing values, prediction scores and classification decisions were compared.

Selected observations included:

- Case 01: Shared false negative with three missing measurements.
- Case 02: Shared false negative with four missing measurements.
- Case 03: Shared false positive with elevated heart rate and temperature.
- Case 05: Correct XGBoost Experiment 2 prediction despite all five vital signs being missing.
- Case 10: Correct XGBoost Experiment 2 prediction with available WBC and Lactate measurements but missing vital signs.
- Case 11: Additional false-positive prediction after adding laboratory measurements to XGBoost.

The selected observations illustrate differences in model behaviour associated with incomplete measurements, additional laboratory information and abnormal vital signs.

The analysis cannot establish definitive clinical causes for individual classification errors.

The error categories may overlap and their counts should not be added together.


### Missingness and Classification Errors

Missing laboratory measurements were examined across the classification outcomes of XGBoost Experiment 2.

WBC missingness:

- True positives: 83.24%
- True negatives: 94.01%
- False positives: 85.82%
- False negatives: 93.28%

Lactate missingness:

- True positives: 72.06%
- True negatives: 98.31%
- False positives: 79.22%
- False negatives: 96.57%

Laboratory measurements were more frequently missing among false negatives than true positives.

Laboratory measurements were also more frequently available among false positives than true negatives.

These findings suggest an association between laboratory measurement availability and classification behaviour.

However, missingness may also reflect clinical measurement practices and patient severity.

Causal relationships cannot be established from this analysis.


### Patient-Level Bootstrap Confidence Intervals

Patient-level bootstrapping was performed to estimate statistical uncertainty around held-out test performance.

Bootstrap configuration:

- Test patients: 6,051
- Test observations: 234,302
- Bootstrap repetitions: 500
- Random seed: 42
- Model configurations: 5
- Total bootstrap results: 2,500
- Confidence level: 95%

Patients were sampled with replacement while retaining their associated hourly observations.

Confidence intervals were calculated for precision, recall, F1-score and PR-AUC using the 2.5th and 97.5th percentiles of the bootstrap distributions.

PR-AUC estimates and 95% confidence intervals:

- Logistic Regression Experiment 2: 0.033640 [0.029009, 0.039814]
- Random Forest Experiment 2: 0.039041 [0.033352, 0.046181]
- MLP Experiment 2: 0.039099 [0.034104, 0.045570]
- XGBoost Experiment 1: 0.038429 [0.033197, 0.045115]
- XGBoost Experiment 2: 0.042107 [0.036542, 0.048788]

XGBoost Experiment 2 confidence intervals:

- Precision: 0.062545 [0.054547, 0.071125]
- Recall: 0.166428 [0.145749, 0.188000]
- F1-score: 0.090921 [0.079577, 0.102823]
- PR-AUC: 0.042107 [0.036542, 0.048788]

The confidence intervals demonstrate uncertainty around the original test performance estimates.


### Paired Bootstrap Comparison

Paired comparisons were performed using the same sampled patients across model configurations during each bootstrap repetition.

XGBoost Experiment 2 versus MLP Experiment 2:

- Original PR-AUC difference: +0.003008
- Mean bootstrap difference: +0.002914
- 95% confidence interval: [-0.000040, 0.006013]
- Contains zero: True

The confidence interval includes zero, providing insufficient evidence to establish a clear PR-AUC advantage over MLP Experiment 2.

XGBoost Experiment 2 versus Random Forest Experiment 2:

- Original PR-AUC difference: +0.003066
- Mean bootstrap difference: +0.003021
- 95% confidence interval: [0.000474, 0.005545]
- Contains zero: False

The positive confidence interval provides exploratory evidence favouring XGBoost Experiment 2.

XGBoost Experiment 2 versus XGBoost Experiment 1:

- Original PR-AUC difference: +0.003678
- Mean bootstrap difference: +0.003610
- 95% confidence interval: [0.002006, 0.005851]
- Contains zero: False

The positive confidence interval provides exploratory evidence that adding WBC and Lactate improved XGBoost's PR-AUC.

The paired comparisons were introduced after the original model evaluation and were not adjusted for multiple comparisons.


### Final Experimental Limitations

- The dataset contains substantial class imbalance.
- WBC and Lactate have particularly high missingness rates.
- Median imputation may reduce potentially useful clinical information.
- Representative error analysis examined only a small selection of observations.
- Clinical causes of individual errors could not be established.
- Prediction scores were not calibrated as clinical risk probabilities.
- Bootstrap confidence intervals estimate held-out patient sampling uncertainty.
- Repeated-seed training variability was not evaluated.
- Demographic fairness was not formally evaluated.
- Potential annotation errors were not independently verified.
- External validation using Irish healthcare data was not performed.
- The low precision and high false-negative rates limit potential clinical application.


### Final Experimental Conclusion

XGBoost Experiment 2 achieved the highest F1-score and PR-AUC among the evaluated configurations.

Adding WBC and Lactate improved F1-score and PR-AUC across all four machine-learning algorithms, although the effects on recall and classification errors differed.

Paired bootstrap comparisons provided exploratory statistical evidence supporting the addition of laboratory measurements to XGBoost.

However, its PR-AUC advantage over MLP Experiment 2 remained statistically uncertain.

Representative error analysis and missingness comparisons highlighted potential factors associated with classification underperformance.

All five regenerated configurations passed the prediction reproducibility verification.

The completed experiments provide evidence that machine-learning algorithms can identify patterns associated with the SepsisLabel, but their performance remains insufficient to support clinical deployment.

The experimental findings will inform the final IEEE report, including its discussion, limitations, responsible-use considerations and future-work recommendations.
