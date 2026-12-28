# PART 1: DATA GENERATION
# Student Learning Behaviour Analysis


#IMPORTING LIBRARIES
import numpy as np
import pandas as pd
from pathlib import Path

#PROJECT SETTINGS

np.random.seed(42)

NUM_STUDENTS = 500

# GENERATING STUDENT DATA

def generate_student_data():
    """Generate synthetic learning data for 500 students."""

    student_ids = [f"S{i:03d}" for i in range(1, NUM_STUDENTS + 1)]

    study_hours = np.round(
        np.random.uniform(1, 25, NUM_STUDENTS), 1
    )

    quiz_participation = np.random.randint(
        30, 101, NUM_STUDENTS
    )

    past_performance = np.random.randint(
        40, 101, NUM_STUDENTS
    )

    return (
        student_ids,
        study_hours,
        quiz_participation,
        past_performance
    )


# GENERATING COURSE COMPLETION STATUS

def generate_completion_status(
    study_hours,
    quiz_participation,
    past_performance
):
    """Generate course completion based partly on student behaviour."""

    score = (
        0.4 * (study_hours / 25)
        + 0.3 * (quiz_participation / 100)
        + 0.3 * (past_performance / 100)
    )

    noise = np.random.normal(0, 0.1, NUM_STUDENTS)

    return (score + noise) >= 0.55



#CREATING THE DATAFRAME

def create_dataframe():
    """Create the student dataset as a Pandas DataFrame."""

    student_ids, study_hours, quiz_participation, past_performance = (
        generate_student_data()
    )

    course_completed = generate_completion_status(
        study_hours,
        quiz_participation,
        past_performance
    )

    return pd.DataFrame({
        "student_id": student_ids,
        "study_hours": study_hours,
        "quiz_participation": quiz_participation,
        "past_performance": past_performance,
        "course_completed": course_completed
    })



# INTRODUCE MISSING AND INCONSISTENT VALUES

def introduce_data_issues(df):
    """Introduce missing and unrealistic values into the dataset."""

    # Missing values
    df.loc[
        np.random.choice(df.index, 10, replace=False),
        "study_hours"
    ] = np.nan

    df.loc[
        np.random.choice(df.index, 8, replace=False),
        "quiz_participation"
    ] = np.nan

    df.loc[
        np.random.choice(df.index, 6, replace=False),
        "past_performance"
    ] = np.nan

    # Unrealistic values
    df.loc[
        np.random.choice(df.index, 4, replace=False),
        "study_hours"
    ] = -5

    df.loc[
        np.random.choice(df.index, 4, replace=False),
        "quiz_participation"
    ] = 120

    df.loc[
        np.random.choice(df.index, 4, replace=False),
        "past_performance"
    ] = 110

    return df

#VALIDATING THE RAW DATASET

def validate_raw_data(df):
    """Display checks to confirm the dataset was generated correctly."""

    print("\n--- Dataset Validation ---")

    print(f"Rows: {len(df)}")
    print(f"Columns: {len(df.columns)}")
    print(f"Unique student IDs: {df['student_id'].nunique()}")

    print("\nMissing values:")
    print(df.isnull().sum())

    print("\nFirst five rows:")
    print(df.head())

    print("\nData types:")
    print(df.dtypes)




#SAVING THE RAW DATASET

def save_raw_data(df):
    """Save the raw synthetic dataset to CSV."""

    data_folder = Path("data")
    data_folder.mkdir(exist_ok=True)

    file_path = data_folder / "students_raw.csv"

    df.to_csv(file_path, index=False)

    print(f"\nRaw dataset saved to: {file_path}")

#RUNNING THE PROGRAM

def main():
    df = create_dataframe()

    df = introduce_data_issues(df)

    validate_raw_data(df)

    save_raw_data(df)


if __name__ == "__main__":
    main()


