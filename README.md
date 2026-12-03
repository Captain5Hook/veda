# Harvest Hollow — Sustainable Agriculture Platform

## How to Run

### 1. Game Server
```sh
npm install
npm start
```
Open **http://localhost:3300** in your browser and click **☰ Eco Score** on the bottom-right dock.

### 2. ML Crop Recommendation Service
```sh
cd ml
pip install -r requirements.txt
python train.py
uvicorn main:app --reload --port 8000
```

## Crop AI Test Cases

| Preset | N | P | K | Temp (°C) | Humidity (%) | pH | Rainfall (mm) | Expected Crop |
|---|---|---|---|---|---|---|---|---|
| **Monsoon (Rice)** | 90 | 42 | 43 | 21 | 82 | 6.5 | 203 | `rice` |
| **Winter (Wheat)** | 95 | 45 | 40 | 18 | 60 | 6.5 | 90 | `wheat` |
| **Dryland (Chickpea)** | 40 | 68 | 80 | 19 | 17 | 7.3 | 80 | `chickpea` |
| **Warm (Cotton)** | 118 | 46 | 20 | 24 | 80 | 6.9 | 80 | `cotton` |
| **Highland (Coffee)** | 101 | 29 | 30 | 25 | 59 | 6.8 | 158 | `coffee` |
