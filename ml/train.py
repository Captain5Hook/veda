import os
import joblib
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score

FEATURES = ["N", "P", "K", "temperature", "humidity", "ph", "rainfall"]
CSV_PATH = os.path.join(os.path.dirname(__file__), "Crop_recommendation.csv")
MODEL_PATH = os.path.join(os.path.dirname(__file__), "model.joblib")


def load_or_generate_data():
    if os.path.exists(CSV_PATH):
        print(f"Loading dataset from {CSV_PATH}")
        return pd.read_csv(CSV_PATH)

    print("Crop_recommendation.csv not found; generating synthetic training data...")
    rng = np.random.default_rng(42)
    profiles = {
        "rice": (80, 48, 40, 23, 82, 6.4, 236),
        "maize": (78, 48, 20, 22, 65, 6.2, 85),
        "chickpea": (40, 68, 80, 19, 17, 7.3, 80),
        "wheat": (95, 45, 40, 18, 60, 6.5, 90),
        "cotton": (118, 46, 20, 24, 80, 6.9, 80),
        "coffee": (101, 29, 30, 25, 59, 6.8, 158),
    }
    rows = []
    for label, means in profiles.items():
        for _ in range(100):
            sample = [max(0.0, float(m + rng.normal(0, max(1.0, m * 0.08)))) for m in means]
            rows.append([*sample, label])
    return pd.DataFrame(rows, columns=[*FEATURES, "label"])


def main():
    df = load_or_generate_data()
    X = df[FEATURES]
    y = df["label"]

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )

    clf = RandomForestClassifier(n_estimators=100, random_state=42)
    clf.fit(X_train, y_train)

    y_pred = clf.predict(X_test)
    acc = accuracy_score(y_test, y_pred)
    prec = precision_score(y_test, y_pred, average="weighted", zero_division=0)
    rec = recall_score(y_test, y_pred, average="weighted", zero_division=0)
    f1 = f1_score(y_test, y_pred, average="weighted", zero_division=0)

    print(f"Accuracy : {acc:.4f}")
    print(f"Precision: {prec:.4f}")
    print(f"Recall   : {rec:.4f}")
    print(f"F1 Score : {f1:.4f}")

    joblib.dump(clf, MODEL_PATH)
    print(f"Saved model to {MODEL_PATH}")


if __name__ == "__main__":
    main()
