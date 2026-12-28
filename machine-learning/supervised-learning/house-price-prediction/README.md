# House Price Prediction

This project explores house price prediction using the Ames Housing dataset.

I created this project as part of refreshing my understanding of machine learning, with this project specifically focusing on regression. It builds on the general ML workflow I revisited in my Customer Churn Classification project while introducing regression-specific concepts and evaluation methods.

The notebook is also intended to act as a reference that I can return to in the future when revisiting regression, preprocessing or model evaluation.

## Project Goal

The objective is to use property characteristics to predict residential sale prices.

The project works through the main stages of a regression workflow, from understanding and preparing the housing data through to comparing regression models and evaluating prediction errors.

## Dataset

The project uses the Ames Housing dataset, retrieved directly from OpenML using scikit-learn.

The dataset contains:

- 1,460 residential properties
- 80 original predictor variables
- `SalePrice` as the regression target

The features describe areas including property size, location, construction, quality, rooms, garages, basements and sale conditions.

The dataset can be retrieved automatically when the notebook is run, so the raw CSV is not required in the repository.

## What I Worked Through

The project covers:

- Loading data from OpenML
- Working with numerical and categorical property features
- Inspecting data types
- Identifying missing values
- Understanding structural missing values
- Checking duplicate records
- Exploring the `SalePrice` target
- Identifying coded categorical variables
- Removing non-predictive identifiers
- Creating training and test sets
- Numerical imputation and standardisation
- Categorical missing-value handling
- One-hot encoding
- Using `ColumnTransformer`
- Building reusable scikit-learn pipelines
- Creating a regression baseline
- Training Linear Regression
- Evaluating MAE, RMSE and R²
- Inspecting actual versus predicted prices
- Reviewing extreme prediction errors
- Using Ridge Regression to improve model stability

## Models

### Median Baseline

The baseline predicts the median training sale price for every property.

This provides a simple reference point before using the property features for prediction.

### Linear Regression

Linear Regression substantially improved on the baseline and reduced the average prediction error.

However, inspection of the model predictions revealed some unusually large errors, including unrealistic predictions for certain properties.

### Ridge Regression

Ridge Regression was introduced as a regularised version of Linear Regression.

The regularisation helped produce more stable predictions and gave the strongest overall performance.

## Results

| Model | MAE | RMSE | R² |
| --- | ---: | ---: | ---: |
| Median Baseline | $59,568 | $88,667 | -0.02 |
| Linear Regression | $21,515 | $70,490 | 0.35 |
| Ridge Regression | $19,196 | $29,866 | 0.88 |

Ridge Regression produced the best results, with an average absolute prediction error of approximately $19,200 and an R² of 0.88.

## Evaluation Metrics

Three regression metrics are used:

- **MAE** measures the average absolute difference between predicted and actual prices.
- **RMSE** also measures prediction error but penalises large mistakes more strongly.
- **R²** measures how much of the variation in sale prices is explained by the model.

Using multiple metrics helped show that Linear Regression contained some large prediction errors even though its MAE was considerably better than the baseline.

## Preprocessing

Numerical features use:

- Median imputation
- Standard scaling

Categorical features use:

- Explicit missing-value handling
- One-hot encoding

The preprocessing steps and regression models are combined using scikit-learn pipelines.

## Repository Structure

```text
house-price-prediction/
├── data/
│   ├── raw/
│   ├── processed/
│   └── README.md
├── notebooks/
│   └── house_price_analysis.ipynb
├── src/
│   └── model.py
├── tests/
│   └── test_model.py
├── .gitignore
├── README.md
└── requirements.txt