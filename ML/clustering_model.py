import pandas as pd
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
import joblib

# Load dataset
df = pd.read_csv("user_dataset.csv")

# Scale data
scaler = StandardScaler()
scaled_data = scaler.fit_transform(df)

# Train model
kmeans = KMeans(n_clusters=3, random_state=42)
kmeans.fit(scaled_data)

# Save model
joblib.dump(kmeans, "kmeans_model.pkl")
joblib.dump(scaler, "scaler.pkl")

print("✅ Model trained and saved successfully!")