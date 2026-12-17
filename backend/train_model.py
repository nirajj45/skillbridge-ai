import os
import numpy as np
import pandas as pd
import joblib
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor, RandomForestClassifier
from sklearn.metrics import r2_score, mean_absolute_error, accuracy_score

def generate_and_train(base_dir: str = None):
    if base_dir is None:
        base_dir = os.path.dirname(os.path.abspath(__file__))

    np.random.seed(42)
    n_samples = 1200

    attendance_pct = np.clip(np.random.normal(82.0, 11.5, n_samples), 45.0, 100.0)
    study_hours_weekly = np.clip(np.random.normal(16.0, 6.0, n_samples), 2.0, 40.0)
    previous_cgpa = np.clip(np.random.normal(7.6, 1.05, n_samples), 4.5, 9.95)
    assignment_completion_pct = np.clip(np.random.normal(85.0, 13.0, n_samples), 30.0, 100.0)
    coding_practice_hours = np.clip(np.random.normal(8.0, 4.5, n_samples), 0.0, 28.0)
    extracurricular_score = np.clip(np.random.normal(6.5, 2.0, n_samples), 1.0, 10.0)

    # Realistic academic performance generation with interaction terms
    interaction_boost = 0.00018 * (attendance_pct * study_hours_weekly)
    predicted_cgpa = (
        0.46 * previous_cgpa
        + 0.017 * attendance_pct
        + 0.028 * study_hours_weekly
        + 0.012 * assignment_completion_pct
        + 0.021 * coding_practice_hours
        + 0.015 * extracurricular_score
        + interaction_boost
        + np.random.normal(0, 0.20, n_samples)
    )
    predicted_cgpa = np.round(np.clip(predicted_cgpa, 4.0, 10.0), 2)

    def assign_risk(row):
        if row["predicted_cgpa"] < 6.6 or row["attendance_pct"] < 65.0:
            return "High"
        elif row["predicted_cgpa"] < 7.85 or row["attendance_pct"] < 75.0:
            return "Moderate"
        return "Low"

    df = pd.DataFrame({
        "attendance_pct": np.round(attendance_pct, 1),
        "study_hours_weekly": np.round(study_hours_weekly, 1),
        "previous_cgpa": np.round(previous_cgpa, 2),
        "assignment_completion_pct": np.round(assignment_completion_pct, 1),
        "coding_practice_hours": np.round(coding_practice_hours, 1),
        "extracurricular_score": np.round(extracurricular_score, 1),
        "predicted_cgpa": predicted_cgpa,
    })
    df["risk_level"] = df.apply(assign_risk, axis=1)

    models_dir = os.path.join(base_dir, "models")
    os.makedirs(models_dir, exist_ok=True)

    csv_path = os.path.join(models_dir, "student_performance.csv")
    df.to_csv(csv_path, index=False)

    feature_cols = [
        "attendance_pct",
        "study_hours_weekly",
        "previous_cgpa",
        "assignment_completion_pct",
        "coding_practice_hours",
        "extracurricular_score",
    ]
    X = df[feature_cols]
    y_reg = df["predicted_cgpa"]
    y_cls = df["risk_level"]

    X_train, X_test, y_reg_train, y_reg_test, y_cls_train, y_cls_test = train_test_split(
        X, y_reg, y_cls, test_size=0.2, random_state=42
    )

    reg_model = RandomForestRegressor(n_estimators=150, max_depth=12, random_state=42)
    reg_model.fit(X_train, y_reg_train)
    reg_preds = reg_model.predict(X_test)
    r2 = r2_score(y_reg_test, reg_preds)
    mae = mean_absolute_error(y_reg_test, reg_preds)

    cls_model = RandomForestClassifier(n_estimators=150, max_depth=12, random_state=42)
    cls_model.fit(X_train, y_cls_train)
    cls_preds = cls_model.predict(X_test)
    acc = accuracy_score(y_cls_test, cls_preds)

    importances = dict(zip(feature_cols, np.round(reg_model.feature_importances_, 4).tolist()))

    artifact = {
        "regressor": reg_model,
        "classifier": cls_model,
        "feature_cols": feature_cols,
        "feature_importances": importances,
        "metrics": {
            "r2_score": round(float(r2), 4),
            "mae": round(float(mae), 4),
            "accuracy": round(float(acc), 4),
            "dataset_rows": len(df),
        },
    }
    joblib_path = os.path.join(models_dir, "student_predictor.joblib")
    joblib.dump(artifact, joblib_path)
    print(f"Trained Random Forest Pipeline | R2={r2:.4f} | MAE={mae:.4f} | Accuracy={acc:.4f}")
    return artifact

if __name__ == "__main__":
    generate_and_train()
