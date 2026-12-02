# Progress — Gamified Platform for Sustainable Agriculture

## Completed Features
1. **Sustainability Score** (`shared/rules/sustainability.js`, `public/js/ui/panels/sustainability.js`, `public/js/i18n/en/sustainability.js`)
2. **Crop Rotation Tracking** (`shared/rules/sustainability.js`, `shared/rules/actions/farming.js`)
3. **Learning Modules & Quizzes** (`public/js/ui/panels/learn.js`, `public/js/i18n/en/sustainability.js`)
4. **ML Crop Recommendation** (`ml/train.py`, `ml/main.py`, `ml/requirements.txt`, `ml/README.md`, `public/js/ui/panels/crop-ml.js`)
5. **Simple Leaderboard** (`public/js/ui/panels/leaderboard.js`)
6. **Panel & i18n Registration** (`public/js/ui/panels/index.js`, `public/js/i18n/catalogs.js`)

## Verification
- `npm install`: passed
- `npm start`: boots cleanly on `http://localhost:3300`
- `node --test test\ui-panels.model.test.js`: 11/11 passed
- Sustainability Score math & zero-farm edge case: verified via `node -e`

## Known Gaps
- Python ML service (`ml/train.py`, `uvicorn main:app --port 8000`) needs to be run in a local terminal with Python installed.
