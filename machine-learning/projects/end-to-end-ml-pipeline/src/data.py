import pandas as pd

from sklearn.datasets import fetch_openml


EXCLUDED_FEATURES = [
    "fnlwgt",
    "race",
    "sex",
    "native-country",
    "education"
]


def load_adult_income():
    """Load and prepare the Adult Income dataset from OpenML."""

    adult = fetch_openml(
        name="adult",
        version=2,
        as_frame=True
    )

    X = adult.data.copy()
    y = adult.target.copy()

    data = X.copy()
    data["income"] = y

    data["income"] = (
        data["income"] == ">50K"
    ).astype(int)

    data = data.drop(
        columns=EXCLUDED_FEATURES
    )

    data["education-num"] = pd.to_numeric(
        data["education-num"]
    )

    X_clean = data.drop(
        columns="income"
    )

    y_clean = data["income"]

    return X_clean, y_clean