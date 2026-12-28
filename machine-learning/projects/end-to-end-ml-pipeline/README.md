# End-to-End Machine Learning Pipeline

This project builds a complete machine learning workflow using the Adult Income dataset and scikit-learn.

The aim was to move beyond training a model inside a notebook and instead build a reproducible workflow covering data retrieval, validation, preprocessing, model training, evaluation, model persistence and prediction on new data.

I created the project as a final machine learning refresher and as a reference for how the different stages of a practical ML workflow fit together.

## Project Goal

The objective is to predict whether an individual's annual income belongs to one of two classes:

- `<=50K`
- `>50K`

The project focuses on the complete machine learning workflow rather than model optimisation alone.

## Dataset

The Adult Income dataset is retrieved directly from OpenML using scikit-learn.

The original dataset contains:

- 48,842 records
- 14 predictor features
- 1 binary target variable

The target distribution is moderately imbalanced:

- `<=50K`: 76.07%
- `>50K`: 23.93%

## Feature Preparation

Several variables were excluded before model development:

- `fnlwgt`
- `race`
- `sex`
- `native-country`
- `education`

`fnlwgt` is a Census sampling weight rather than a direct personal predictor.

Sensitive demographic variables were excluded from this portfolio model.

`education` was removed because `education-num` already provides a numerical representation of educational attainment.

The final modelling dataset contains nine predictor features.

## Missing Data

Missing values were present within:

- `occupation`
- `workclass`

Rather than manually filling these values before training, missing-value handling was included inside the preprocessing pipeline.

This allows the same process to be applied consistently to training data and future unseen records.

## Preprocessing Pipeline

Numerical features are processed using:

- Median imputation
- Standardisation

Categorical features are processed using:

- Constant missing-value imputation
- One-hot encoding
- Unknown category handling

A `ColumnTransformer` combines the numerical and categorical preprocessing stages into one reusable transformation.

The original nine predictor columns are transformed into 42 model-ready features.

## Train/Test Split

The dataset was divided using an 80/20 train/test split.

Stratification was used to preserve the original class proportions.

The resulting datasets contain:

- 39,073 training records
- 9,769 test records

Both retain approximately:

- 76.07% `<=50K`
- 23.93% `>50K`

## Baseline Model

A majority-class `DummyClassifier` was used as a reference point.

| Metric | Result |
| --- | ---: |
| Accuracy | 76.07% |
| Precision | 0.00% |
| Recall | 0.00% |
| F1 Score | 0.00% |

Although the baseline achieves 76% accuracy, it predicts every record as the majority `<=50K` class and fails to identify any higher-income records.

This demonstrates why accuracy alone is not sufficient for this classification problem.

## Logistic Regression Pipeline

Logistic Regression was combined directly with the preprocessing transformer to create one end-to-end scikit-learn pipeline.

The final test results were:

| Metric | Result |
| --- | ---: |
| Accuracy | 85.32% |
| Precision | 74.20% |
| Recall | 59.28% |
| F1 Score | 65.91% |

The model improves considerably over the majority-class baseline while successfully identifying records from both income classes.

## Confusion Matrix

The final confusion matrix was:

```text
[[6949  482]
 [ 952 1386]]