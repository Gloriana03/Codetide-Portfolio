# Part 1 - Data Generation

## Objective

The purpose of Part 1 is to create a synthetic dataset containing 500 students and simulate their behaviour on an online learning platform.

## Libraries Used

The program uses:

- `NumPy` for generating random numerical data.
- `Pandas` for creating and managing the dataset as a DataFrame.
- `Pathlib` for creating the data folder and saving the CSV file.

## Project Settings

A random seed of `42` is used:

```python
np.random.seed(42)
```

This makes the generated dataset reproducible.

---

# Part 2 - Data Wrangling

## Objective

The purpose of Part 2 is to load the raw student dataset, clean missing and inconsistent values, transform the data, and save a cleaned dataset ready for analysis.

## Libraries Used

The program uses:

- `Pandas` for loading, cleaning, transforming, and saving the dataset.
- `Pathlib` for locating the CSV files inside the `data` folder.

## Loading the Raw Dataset

The `load_data()` function loads:

`data/students_raw.csv`

using:

```python
pd.read_csv(file_path)
```
---

# Part 3 - Data Analysis

## Key Notes

- Calculated mean, median, and standard deviation for:
  - `study_hours`
  - `quiz_participation`
- Study hours:
  - Mean: `12.923887`
  - Median: `13.3`
  - Standard deviation: `7.175940`
- Quiz participation:
  - Mean: `64.5`
  - Median: `65`
  - Standard deviation: `20.696077`
- Average engagement:
  - Not completed: `0.412141`
  - Completed: `0.648709`
- 138 students had engagement above `0.7`.
- Used `apply()` with a `lambda` function to create performance categories.
- Performance categories:
  - High: `266`
  - Medium: `159`
  - Low: `69`

---

# Part 4 - Data Visualisation

## Key Notes

Three visualisations were created using Matplotlib.

### Scatter Plot
- Shows the relationship between study hours and past performance.
- Course completion is shown using separate groups.
- Saved as `figures/study_vs_performance.png`.

### Histogram
- Shows the distribution of quiz participation.
- Saved as `figures/quiz_participation_histogram.png`.

### Bar Chart
- Compares average engagement between students who completed the course and those who did not.
- Completed students had higher average engagement.
- Saved as `figures/completion_engagement.png`.