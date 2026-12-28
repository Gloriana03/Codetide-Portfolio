import unittest

import pandas as pd
from sklearn.pipeline import Pipeline

from src.model import build_logistic_pipeline


class TestModelPipeline(unittest.TestCase):

    def test_pipeline_is_created(self):
        sample_data = pd.DataFrame({
            "Age": [25, 45],
            "Contract": ["Month-to-Month", "One Year"]
        })

        model = build_logistic_pipeline(sample_data)

        self.assertIsInstance(model, Pipeline)
        self.assertIn("preprocessor", model.named_steps)
        self.assertIn("classifier", model.named_steps)


if __name__ == "__main__":
    unittest.main()