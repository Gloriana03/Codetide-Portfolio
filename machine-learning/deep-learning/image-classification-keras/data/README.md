# Data

This project uses the CIFAR-10 image dataset provided through TensorFlow/Keras.

The dataset is loaded directly in the notebook using:

```python
from tensorflow import keras

(X_train, y_train), (X_test, y_test) = (
    keras.datasets.cifar10.load_data()
)