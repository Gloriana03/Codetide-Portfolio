import unittest

import pandas as pd
from sklearn.pipeline import Pipeline

from src.train import build_classification_pipeline


class TestClassificationPipeline(unittest.TestCase):

    def setUp(self):
        self.sample_data = pd.DataFrame([
            {
                "age": 25,
                "workclass": "Private",
                "education-num": 10,
                "marital-status": "Never-married",
                "occupation": "Sales",
                "relationship": "Not-in-family",
                "capital-gain": 0,
                "capital-loss": 0,
                "hours-per-week": 35
            },
            {
                "age": 45,
                "workclass": "Private",
                "education-num": 14,
                "marital-status": "Married-civ-spouse",
                "occupation": "Exec-managerial",
                "relationship": "Husband",
                "capital-gain": 5000,
                "capital-loss": 0,
                "hours-per-week": 50
            }
        ])

    def test_pipeline_is_created(self):
        pipeline = build_classification_pipeline(
            self.sample_data
        )

        self.assertIsInstance(
            pipeline,
            Pipeline
        )

    def test_pipeline_contains_expected_steps(self):
        pipeline = build_classification_pipeline(
            self.sample_data
        )

        self.assertIn(
            "preprocessor",
            pipeline.named_steps
        )

        self.assertIn(
            "classifier",
            pipeline.named_steps
        )

    def test_pipeline_can_fit_and_predict(self):
        pipeline = build_classification_pipeline(
            self.sample_data
        )

        target = [0, 1]

        pipeline.fit(
            self.sample_data,
            target
        )

        predictions = pipeline.predict(
            self.sample_data
        )

        self.assertEqual(
            len(predictions),
            2
        )


if __name__ == "__main__":
    unittest.main()