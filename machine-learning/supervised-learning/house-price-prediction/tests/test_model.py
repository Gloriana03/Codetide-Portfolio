import unittest

import pandas as pd
from sklearn.linear_model import Ridge
from sklearn.pipeline import Pipeline

from src.model import build_ridge_pipeline


class TestRidgePipeline(unittest.TestCase):

    def test_pipeline_is_created(self):
        sample_data = pd.DataFrame({
            "OverallQual": [5, 7],
            "GrLivArea": [1200, 1800],
            "Neighborhood": ["NAmes", "CollgCr"]
        })

        model = build_ridge_pipeline(sample_data)

        self.assertIsInstance(model, Pipeline)

        self.assertIn(
            "preprocessor",
            model.named_steps
        )

        self.assertIn(
            "regressor",
            model.named_steps
        )

        self.assertIsInstance(
            model.named_steps["regressor"],
            Ridge
        )


if __name__ == "__main__":
    unittest.main()