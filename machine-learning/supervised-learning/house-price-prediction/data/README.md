# Data

This project uses the Ames Housing dataset, retrieved from OpenML through scikit-learn.

The dataset contains 1,460 residential properties and 80 original predictor variables describing areas such as property size, quality, location, age, rooms, garage facilities and sale conditions.

## Loading the dataset

The dataset is retrieved directly in the notebook using:

```python
from sklearn.datasets import fetch_openml

housing = fetch_openml(
    name="house_prices",
    as_frame=True
)