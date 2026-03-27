import joblib
import numpy as np
import os

# Correct path to ML folder
BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(__file__)))

model_path = os.path.join(BASE_DIR, "ML", "kmeans_model.pkl")
scaler_path = os.path.join(BASE_DIR, "ML", "scaler.pkl")

model = joblib.load(model_path)
scaler = joblib.load(scaler_path)

def predict_cluster(user):
    data = np.array([[ 
        user["skills_count"],
        user["projects"],
        user["coding_hours"],
        user["learning_hours"],
        user["certificates"],
        user["github_commits"],
        user["login_frequency"]
    ]])
    
    scaled = scaler.transform(data)
    cluster = model.predict(scaled)

    return {"cluster": int(cluster[0])}