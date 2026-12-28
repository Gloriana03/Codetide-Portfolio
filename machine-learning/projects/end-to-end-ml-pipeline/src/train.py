from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline

from src.preprocess import build_preprocessor


def build_classification_pipeline(X):
    """Create the complete preprocessing and Logistic Regression pipeline."""

    preprocessor = build_preprocessor(X)

    pipeline = Pipeline(
        steps=[
            (
                "preprocessor",
                preprocessor
            ),
            (
                "classifier",
                LogisticRegression(
                    max_iter=1000,
                    random_state=42
                )
            )
        ]
    )

    return pipeline