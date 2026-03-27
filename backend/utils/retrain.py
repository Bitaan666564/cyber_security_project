import pandas as pd
from sklearn.ensemble import RandomForestClassifier
import joblib, os

MODEL_PATH = "models/malware_model.pkl"
DATA_PATH = "logs/training_data.csv"

def retrain():
    if not os.path.exists(DATA_PATH):
        return

    df = pd.read_csv(DATA_PATH)

    if len(df) < 20:
        return

    X = df[["cpu","memory"]]
    y = df["prediction"]

    model = RandomForestClassifier()
    model.fit(X, y)

    os.makedirs("models", exist_ok=True)
    joblib.dump(model, MODEL_PATH)

    print("✅ Model Retrained")