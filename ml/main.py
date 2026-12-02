import os
import joblib
import pandas as pd
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

MODEL_PATH = os.path.join(os.path.dirname(__file__), "model.joblib")
FEATURES = ["N", "P", "K", "temperature", "humidity", "ph", "rainfall"]

app = FastAPI(title="Harvest Hollow Crop Recommender")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

model = joblib.load(MODEL_PATH) if os.path.exists(MODEL_PATH) else None


class CropInput(BaseModel):
    N: float
    P: float
    K: float
    temperature: float
    humidity: float
    ph: float
    rainfall: float


@app.get("/health")
def health():
    return {"status": "ok", "model_loaded": model is not None}


@app.post("/recommend")
def recommend(data: CropInput):
    if model is None:
        raise HTTPException(status_code=503, detail="Model not trained. Run train.py first.")
    df = pd.DataFrame([[getattr(data, f) for f in FEATURES]], columns=FEATURES)
    probs = model.predict_proba(df)[0]
    best_idx = int(probs.argmax())
    return {
        "crop": str(model.classes_[best_idx]),
        "confidence": round(float(probs[best_idx]), 4),
    }
