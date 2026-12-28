from tensorflow import keras
from tensorflow.keras import layers


def build_cnn_model():
    """Create the CNN used for CIFAR-10 image classification."""

    model = keras.Sequential([
        layers.Input(shape=(32, 32, 3)),

        layers.Conv2D(
            32,
            (3, 3),
            activation="relu"
        ),
        layers.MaxPooling2D((2, 2)),

        layers.Conv2D(
            64,
            (3, 3),
            activation="relu"
        ),
        layers.MaxPooling2D((2, 2)),

        layers.Conv2D(
            64,
            (3, 3),
            activation="relu"
        ),

        layers.Flatten(),

        layers.Dense(
            64,
            activation="relu"
        ),

        layers.Dropout(0.3),

        layers.Dense(
            10,
            activation="softmax"
        )
    ])

    return model