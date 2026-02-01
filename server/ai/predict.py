from flask import Flask, request, jsonify
import joblib
import pandas as pd

app = Flask(__name__)
model = joblib.load("model.pkl")

@app.route("/predict", methods=["POST"])
def predict():
    data = request.json

    df = pd.DataFrame([{
        "failed_attempts": data["failed_attempts"],
        "login_frequency": data["login_frequency"],
        "new_ip": data["new_ip"]
    }])

    prediction = model.predict(df)[0]

    risk = "HIGH" if prediction == -1 else "LOW"

    return jsonify({
        "risk": risk,
        "prediction": int(prediction)
    })

if __name__ == "__main__":
    app.run(port=5000)
