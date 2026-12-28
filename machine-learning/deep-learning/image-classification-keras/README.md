# Image Classification with TensorFlow/Keras

This project explores image classification using the CIFAR-10 dataset and a Convolutional Neural Network built with TensorFlow/Keras.

I created the project as a practical deep-learning refresher after returning to machine learning study. The aim was to revisit the main image classification workflow without turning the project into a heavily optimised computer-vision system.

The notebook is also intended to remain as a reference that I can return to when revisiting TensorFlow, Keras or CNN concepts.

## Project Goal

The objective is to train a neural network that can classify small colour images into one of ten categories.

The CIFAR-10 classes are:

- airplane
- automobile
- bird
- cat
- deer
- dog
- frog
- horse
- ship
- truck

## Dataset

CIFAR-10 is loaded directly through TensorFlow/Keras.

The dataset contains:

- 50,000 training images
- 10,000 test images
- 10 image classes
- 32 × 32 RGB images

Each class contains the same number of training examples, so the dataset is balanced.

## What I Worked Through

The project covers:

- Loading CIFAR-10 through TensorFlow/Keras
- Inspecting image dimensions and labels
- Checking class distribution
- Previewing sample images
- Normalising image pixel values
- Preparing target labels
- Building a Convolutional Neural Network
- Using convolution and pooling layers
- Adding dropout for regularisation
- Training with validation data
- Monitoring training and validation accuracy
- Monitoring training and validation loss
- Identifying early signs of overfitting
- Evaluating performance on unseen test images
- Generating class predictions
- Comparing predicted and actual labels
- Inspecting misclassified images

## CNN Architecture

The model uses:

- Three convolutional layers for learning visual features
- Two max-pooling layers for reducing spatial dimensions
- A flattening layer
- A dense hidden layer
- Dropout for regularisation
- A final 10-unit softmax output layer

The ten outputs correspond to the ten CIFAR-10 image classes.

## Training

The model was trained for eight epochs using:

- Adam optimiser
- Sparse categorical cross-entropy loss
- Accuracy as the main metric
- Batch size of 64
- 20% of the training data reserved for validation
- Dropout with a rate of 0.3

Training and validation accuracy both reached approximately 67%.

The validation results remained relatively close to the training results, although validation loss began increasing slightly during the final epoch. This suggested that mild overfitting was beginning to appear.

## Test Evaluation

The final CNN was evaluated using the separate CIFAR-10 test set, which was not used during training or validation.

| Metric | Result |
| --- | ---: |
| Test Accuracy | 66.16% |
| Test Loss | 0.9893 |

The test accuracy is close to the final validation accuracy, suggesting that the model generalises reasonably consistently to unseen images.

## Prediction Analysis

The model correctly classified many unseen images, particularly examples from visually distinct classes.

Some incorrect predictions occurred between visually similar categories. Animal classes such as cats, dogs, deer and horses were sometimes confused with one another, while some ships and aeroplanes were also mixed up.

The low 32 × 32 resolution of CIFAR-10 makes some images difficult to distinguish, which contributes to these classification errors.

## Technologies Used

- Python
- TensorFlow
- Keras
- NumPy
- Matplotlib
- Jupyter Notebook

## Repository Structure

```text
image-classification-keras/
├── data/
│   ├── raw/
│   ├── processed/
│   └── README.md
├── notebooks/
│   └── image_classification_analysis.ipynb
├── src/
│   └── model.py
├── tests/
│   └── test_model.py
├── .gitignore
├── README.md
└── requirements.txt