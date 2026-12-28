# PART 2: DATA WRANGLING
#Student Learning Behaviour Analysis

# IMPORTING LIBRARIES

import pandas as pd
import matplotlib.pyplot as plt 
from pathlib import Path


# LOADING THE RAW DATASET

def load_data():
    """Load the raw student dataset."""

    file_path = Path("data") / "students_raw.csv"

    df = pd.read_csv(file_path)

    print("Raw dataset loaded successfully.")

    return df

# HANDLING THE MISSING VALUES

def handle_missing_values(df):
    """Handle missing values using filling and dropping strategies."""

    # Fill missing study hours with the median
    study_median = df["study_hours"].median()
    df["study_hours"] = df["study_hours"].fillna(study_median)

    # Fill missing quiz participation with the mean
    quiz_mean = df["quiz_participation"].mean()
    df["quiz_participation"] = df["quiz_participation"].fillna(quiz_mean)

    # Drop rows where past performance is missing
    df = df.dropna(subset=["past_performance"])

    return df

# INCONSISTENT VALUES

def correct_inconsistencies(df):
    """Correct values that fall outside valid ranges."""

    # Study hours cannot be negative
    df["study_hours"] = df["study_hours"].clip(lower=0)

    # Percentage values must be between 0 and 100
    df["quiz_participation"] = df["quiz_participation"].clip(0, 100)

    df["past_performance"] = df["past_performance"].clip(0, 100)

    return df

# NORMALISING THE STUDY HOURS

def normalise_study_hours(df):
    """Normalise study hours to a range between 0 and 1."""

    minimum = df["study_hours"].min()
    maximum = df["study_hours"].max()

    df["study_hours_normalised"] = (
        (df["study_hours"] - minimum)
        / (maximum - minimum)
    )

    return df

#CREATING THE ENGAGENENT SCORE

def create_engagement_score(df):
    """Create an engagement score from study hours and quiz participation."""

    quiz_normalised = df["quiz_participation"] / 100

    df["engagement"] = (
        0.6 * df["study_hours_normalised"]
        + 0.4 * quiz_normalised
    )

    return df

# FORMATTING A CLEANED DATA

def format_data(df):
    """Convert percentage columns back to integer values."""

    df["quiz_participation"] = df["quiz_participation"].round().astype(int)
    df["past_performance"] = df["past_performance"].astype(int)

    return df

#VALIDATE THE CLEANED DATASET

def create_engagement_score(df):
    """Create an engagement score from study hours and quiz participation."""

    quiz_normalised = df["quiz_participation"] / 100

    df["engagement"] = (
        0.6 * df["study_hours_normalised"]
        + 0.4 * quiz_normalised
    )

    return df

def validate_clean_data(df):
    """Check that the cleaning and transformations worked."""

    print("\n--- Cleaned Dataset Validation ---")

    print(f"Rows after cleaning: {len(df)}")

    print("\nMissing values:")
    print(df.isnull().sum())

    print("\nStudy hours range:")
    print(df["study_hours"].min(), "to", df["study_hours"].max())

    print("\nQuiz participation range:")
    print(
        df["quiz_participation"].min(),
        "to",
        df["quiz_participation"].max()
    )

    print("\nPast performance range:")
    print(
        df["past_performance"].min(),
        "to",
        df["past_performance"].max()
    )

    print("\nNormalised study hours range:")
    print(
        df["study_hours_normalised"].min(),
        "to",
        df["study_hours_normalised"].max()
    )

    print("\nEngagement range:")
    print(
        df["engagement"].min(),
        "to",
        df["engagement"].max()
    )

    print("\nFirst five cleaned rows:")
    print(df.head())

# SAVING THE CLEANED DATASET
    
def save_clean_data(df):
    """Save the cleaned dataset to CSV."""

    file_path = Path("data") / "students_clean.csv"

    df.to_csv(file_path, index=False)

    print(f"\nCleaned dataset saved to: {file_path}")


# PART 3: DATA ANALYSIS
    
# CLASSIFYING STUDENT PERFORMANCE

def classify_performance(df):
    """Classify students as High, Medium or Low performance."""

    df["performance_category"] = df["past_performance"].apply(
        lambda score: "High" if score >= 70
        else "Medium" if score >= 50
        else "Low"
    )

    return df

# DESCRIPTIVE STATISTICS

def descriptive_statistics(df):
    """Calculate statistics for study hours and quiz participation."""

    print("\n--- Descriptive Statistics ---")

    statistics = df[
        ["study_hours", "quiz_participation"]
    ].agg(["mean", "median", "std"])

    print(statistics)

    return statistics

# GROUPING BY COURSE COMPLETION

def analyse_completion(df):
    """Compare average engagement by course completion status."""

    print("\n--- Average Engagement by Course Completion ---")

    completion_engagement = df.groupby(
        "course_completed"
    )["engagement"].mean()

    print(completion_engagement)

    return completion_engagement

# FILTERING HIGH-ENGAGEMENT STUDENTS

def filter_high_engagement(df):
    """Find students with engagement scores above 0.7."""

    high_engagement = df[df["engagement"] > 0.7]

    print("\n--- Students with Engagement Above 0.7 ---")
    print(f"Number of students: {len(high_engagement)}")

    print("\nFirst five high-engagement students:")
    print(
        high_engagement[
            ["student_id", "engagement", "course_completed"]
        ].head()
    )

    return high_engagement

# PERFORMANCE CATEGORY SUMMARY

def performance_summary(df):
    """Display the number of students in each performance category."""

    print("\n--- Performance Categories ---")

    category_counts = df["performance_category"].value_counts()

    print(category_counts)

    return category_counts

# PART 4: DATA VISUALISATION

def create_figures_folder():
    """Create the figures folder if it does not exist."""

    Path("figures").mkdir(exist_ok=True)

# SCATTER PLOT

def create_scatter_plot(df):
    """Create a scatter plot of study hours and past performance."""

    completed = df[df["course_completed"] == True]
    not_completed = df[df["course_completed"] == False]

    plt.figure(figsize=(8, 5))

    plt.scatter(
        completed["study_hours"],
        completed["past_performance"],
        label="Completed",
        alpha=0.7
    )

    plt.scatter(
        not_completed["study_hours"],
        not_completed["past_performance"],
        label="Not Completed",
        alpha=0.7
    )

    plt.title("Study Hours vs Past Performance")
    plt.xlabel("Study Hours per Week")
    plt.ylabel("Past Performance (%)")
    plt.legend()

    plt.tight_layout()
    plt.savefig("figures/study_vs_performance.png")
    plt.close()

    print("Scatter plot saved.")

# HISTOGRAM

def create_quiz_histogram(df):
    """Create a histogram of quiz participation."""

    plt.figure(figsize=(8, 5))

    plt.hist(
        df["quiz_participation"],
        bins=10,
        edgecolor="black"
    )

    plt.title("Distribution of Quiz Participation")
    plt.xlabel("Quiz Participation (%)")
    plt.ylabel("Number of Students")

    plt.tight_layout()
    plt.savefig("figures/quiz_participation_histogram.png")
    plt.close()

    print("Quiz participation histogram saved.")

    # BAR CHART

def create_engagement_bar_chart(df):
    """Compare average engagement by course completion."""

    average_engagement = df.groupby(
        "course_completed"
    )["engagement"].mean()

    labels = ["Not Completed", "Completed"]

    plt.figure(figsize=(7, 5))

    plt.bar(
        labels,
        average_engagement.values
    )

    plt.title("Average Engagement by Course Completion")
    plt.xlabel("Course Completion")
    plt.ylabel("Average Engagement Score")

    plt.tight_layout()
    plt.savefig("figures/completion_engagement.png")
    plt.close()

    print("Engagement bar chart saved.")

#RUNNING THE PROGRAM
    
def main():
    # Part 2 - Data Wrangling
    df = load_data()

    df = handle_missing_values(df)
    df = correct_inconsistencies(df)
    df = normalise_study_hours(df)
    df = create_engagement_score(df)
    df = format_data(df)

    validate_clean_data(df)
    save_clean_data(df)

    # Part 3 - Data Analysis
    df = classify_performance(df)

    descriptive_statistics(df)
    analyse_completion(df)
    filter_high_engagement(df)
    performance_summary(df)

    # Part 4 - Data Visualisation
    create_figures_folder()

    create_scatter_plot(df)
    create_quiz_histogram(df)
    create_engagement_bar_chart(df)


if __name__ == "__main__":
    main()