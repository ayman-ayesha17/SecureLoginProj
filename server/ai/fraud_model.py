import pandas as pd
from sklearn.ensemble import IsolationForest
import joblib

# Sample training data (login behavior)
data = {
    "failed_attempts": [0,1,2,3,5,7,0,1,6,8],
    "login_frequency": [1,2,2,3,6,8,1,2,7,9],
    "new_ip": [0,0,0,1,1,1,0,0,1,1]
}

df = pd.DataFrame(data)

# Train anomaly detection model
model = IsolationForest(contamination=0.3, random_state=42)
model.fit(df)

# Save model
joblib.dump(model, "model.pkl")

print("✅ AI Fraud Model Trained & Saved")
