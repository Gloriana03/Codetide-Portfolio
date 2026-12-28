# Customer Churn Classification

This project explores customer churn using telecommunications customer data.

I created this project as a refresher after spending some time away from machine learning. The aim was to revisit the main stages of a supervised learning workflow while also going a little further than the basic examples I had previously worked with.

The notebook is also intended to be something I can return to in the future if I need to refresh my understanding of areas such as data preparation, classification, preprocessing pipelines and model evaluation.

## Project Goal

The main objective is to use customer demographics, location, service usage and account information to investigate customer churn and build a classification model that can identify customers who may be at greater risk of leaving.

Rather than starting with one already-prepared dataset, the source data is provided across several related tables. This gave me the opportunity to practise working through the data before reaching the modelling stage.

## Dataset

The project uses IBM's Telco Customer Churn sample data, containing information for 7,043 customers.

The data is split across five tables:

* Demographics
* Location
* Population
* Services
* Customer status

The raw IBM files are not stored in this repository. Instructions for obtaining and organising the data can be found in `data/README.md`.

## What I Worked Through

The project covers:

* Loading multiple datasets with pandas
* Inspecting dataset structure and data types
* Checking missing values and duplicate records
* Validating relationships between datasets
* Merging customer data safely
* Identifying the churn target
* Checking for target leakage
* Removing identifiers and constant features
* Reviewing redundant and high-cardinality features
* Splitting data into training and test sets
* Separating numerical and categorical features
* Using `ColumnTransformer` and `Pipeline`
* Numerical scaling and missing-value handling
* One-hot encoding categorical variables
* Building a baseline classifier
* Training a Logistic Regression model
* Evaluating accuracy, precision, recall and F1-score
* Using a confusion matrix to understand prediction errors
* Investigating unusually strong model performance

## Machine Learning Approach

The prediction target is `Churn Value`:

* `0` — customer did not churn
* `1` — customer churned

The dataset contains more non-churned customers than churned customers, so I did not rely on accuracy alone when evaluating the model.

Precision, recall and F1-score were also used to better understand how well the model identified customers who actually churned.

### Baseline Model

A simple majority-class classifier was used first.

It achieved around **73% accuracy**, but it predicted every customer as a non-churner. As a result, its precision, recall and F1-score for churn were all zero.

This was a useful reminder that a relatively high accuracy score does not always mean that a classification model is useful.

### Logistic Regression

The first Logistic Regression model produced approximately:

| Metric    | Result |
| --------- | -----: |
| Accuracy  |  96.0% |
| Precision |  95.4% |
| Recall    |  89.0% |
| F1-score  |  92.1% |

The result initially looked very strong, so I went back through the available features instead of immediately accepting the model performance.

## Model Validation

During further inspection, `Satisfaction Score` showed an unusually strong relationship with churn.

Customers with very low satisfaction scores were heavily associated with churn, while customers with high satisfaction scores were strongly associated with staying.

Because it was not completely clear whether this information would always be available before a customer made the decision to leave, I tested the model again without potentially problematic features.

The more conservative version produced approximately:

| Metric    | Result |
| --------- | -----: |
| Accuracy  |  84.8% |
| Precision |  73.5% |
| Recall    |  66.8% |
| F1-score  |  70.0% |

Although these results are lower, they provide a more realistic view of how the model performs without relying heavily on information that may be closely connected to the final churn outcome.

This was one of the most useful parts of the project for me because it reinforced that a high model score should still be questioned and understood.

## Preprocessing

Numerical and categorical features are handled separately.

Numerical features use:

* Median imputation
* Standard scaling

Categorical features use:

* Missing-value handling
* One-hot encoding

These transformations are combined using scikit-learn's `ColumnTransformer` and `Pipeline`, allowing preprocessing and model training to be kept within one workflow.

## Repository Structure

```text
customer-churn-classification/
├── data/
│   ├── raw/
│   ├── processed/
│   └── README.md
├── notebooks/
│   └── customer_churn_analysis.ipynb
├── src/
│   └── model.py
├── tests/
│   └── test_model.py
├── .gitignore
├── README.md
└── requirements.txt
```

## Technologies Used

* Python
* pandas
* NumPy
* scikit-learn
* Matplotlib
* Jupyter Notebook
* openpyxl

## What I Took From This Project

This project mainly served as a practical refresh of supervised machine learning.

It helped me revisit the full process rather than focusing only on training a model:

```text
Data
↓
Inspection
↓
Cleaning
↓
Data Integration
↓
Feature Assessment
↓
Preprocessing
↓
Training
↓
Evaluation
↓
Model Validation
```

It also gave me a reference project that I can return to when I need to remind myself why certain steps are used, particularly around preprocessing pipelines, classification metrics, data leakage and evaluating model results.

There are several ways this project could be extended in the future, but the current version is intentionally focused on rebuilding and strengthening the core machine learning workflow.
