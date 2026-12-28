# Data

This project uses the IBM Telco Customer Churn dataset, which is provided across several related source files.

The main source tables used are:

- Customer demographics
- Customer location
- Population information
- Customer services and account information
- Customer churn status

These datasets are loaded separately, inspected, and then merged using shared identifiers such as `Customer ID` and `Zip Code`.

The final modelling dataset is created from the combined customer-level information, while variables that would introduce target leakage or do not provide useful predictive information are excluded before training.

Raw source files are stored locally in:

```text
data/raw/