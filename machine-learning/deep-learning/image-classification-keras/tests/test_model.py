import unittest

from tensorflow import keras

from src.model import build_cnn_model


class TestCNNModel(unittest.TestCase):

    def test_model_is_created(self):
        model = build_cnn_model()

        self.assertIsInstance(
            model,
            keras.Model
        )

    def test_input_shape(self):
        model = build_cnn_model()

        self.assertEqual(
            model.input_shape,
            (None, 32, 32, 3)
        )

    def test_output_shape(self):
        model = build_cnn_model()

        self.assertEqual(
            model.output_shape,
            (None, 10)
        )


if __name__ == "__main__":
    unittest.main()