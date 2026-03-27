import csv, os, time

LOG_FILE = "logs/training_data.csv"
os.makedirs("logs", exist_ok=True)

def log_sample(features, prediction):
    file_exists = os.path.isfile(LOG_FILE)

    with open(LOG_FILE, "a", newline="") as f:
        writer = csv.writer(f)

        if not file_exists:
            writer.writerow(["time","cpu","memory","prediction"])

        writer.writerow([
            int(time.time()),
            features["cpu_usage"],
            features["memory_usage"],
            prediction
        ])