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
