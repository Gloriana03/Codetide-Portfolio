# Data

This project uses the Adult Income dataset retrieved directly from OpenML through scikit-learn.

The dataset contains 48,842 records and includes demographic, employment, education and financial information.

The machine learning task is binary classification:

- `0` represents income of $50,000 or less
- `1` represents income above $50,000

Several features are excluded before model development:

- `fnlwgt`
- `race`
- `sex`
- `native-country`
- `education`

`fnlwgt` is excluded because it represents a Census sampling weight rather than a direct predictor.

Sensitive demographic attributes are excluded from this portfolio model, while `education` is removed because `education-num` already represents the same underlying information numerically.

The dataset is downloaded automatically from OpenML, so no raw dataset files are stored in the repository.

The `data/raw/` and `data/processed/` directories are retained for future use if local or transformed datasets are added later.