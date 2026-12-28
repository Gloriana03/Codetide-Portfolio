import joblib


def load_pipeline(model_path):
    """Load a previously saved machine learning pipeline."""

    return joblib.load(model_path)


def predict_income(model, data):
    """Generate binary income predictions."""

    return model.predict(data)


def predict_income_probabilities(model, data):
    """Generate class probabilities for income predictions."""

    return model.predict_proba(data)