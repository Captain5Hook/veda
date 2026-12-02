# ML Crop Recommendation Service

FastAPI + scikit-learn Random Forest service for recommending crops from soil nutrients (N, P, K, pH) and weather (temperature, humidity, rainfall).

## Setup & Run

```bash
cd ml
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt

# Optional: place Kaggle's Crop_recommendation.csv in this folder
python train.py
uvicorn main:app --reload --port 8000
```

## Endpoint

`POST http://localhost:8000/recommend`

Request body:
```json
{
  "N": 90,
  "P": 42,
  "K": 43,
  "temperature": 20.8,
  "humidity": 82.0,
  "ph": 6.5,
  "rainfall": 202.9
}
```

Response:
```json
{
  "crop": "rice",
  "confidence": 0.99
}
```
