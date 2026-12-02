// Sustainability Score & Crop Rotation Tracking (derived from farm.stats & crop classes; no save-state changes).
import { cropOf } from '../content/index.js';

export const SUSTAINABILITY_WEIGHTS = Object.freeze({
  water: 0.20,
  soil: 0.20,
  organic: 0.15,
  rotation: 0.15,
  waste: 0.15,
  pest: 0.15,
});

const clamp01 = (v) => Math.max(0, Math.min(1, v));

// In-memory (+ optional localStorage) crop rotation tracker per plot
const lastPlotClass = new Map();
let rotationEvents = 0;

function loadRotationFromStorage() {
  try {
    if (typeof globalThis.localStorage !== 'undefined') {
      const raw = globalThis.localStorage.getItem('hh_rotation_events');
      if (raw) rotationEvents = Math.max(0, parseInt(raw, 10) || 0);
    }
  } catch { /* ignore */ }
}
loadRotationFromStorage();

export function recordPlotPlant(plotId, cropId) {
  if (!plotId || !cropId) return false;
  const crop = cropOf(cropId);
  const classes = Array.isArray(crop?.classes) ? crop.classes : [];
  if (classes.length === 0) return false;

  const prev = lastPlotClass.get(plotId);
  lastPlotClass.set(plotId, classes);
  if (prev && prev.length > 0) {
    const sameClass = classes.some((c) => prev.includes(c));
    if (!sameClass) {
      rotationEvents += 1;
      try {
        if (typeof globalThis.localStorage !== 'undefined') {
          globalThis.localStorage.setItem('hh_rotation_events', String(rotationEvents));
        }
      } catch { /* ignore */ }
      return true;
    }
  }
  return false;
}

export function getRotationEvents() {
  return rotationEvents;
}

export function resetRotationTracker() {
  lastPlotClass.clear();
  rotationEvents = 0;
}

/**
 * Compute Sustainability Score (0-100) and per-category breakdown from existing farm.stats.
 * Formula: SS = (sum(w_i * A_i) / sum(w_i)) * 100
 */
export function computeSustainability(state) {
  const stats = state?.farm?.stats ?? {};
  const weedsPulled = state?.farm?.weeds?.n ?? 0;

  const watered = stats.watered ?? 0;
  const composted = stats.composted ?? 0;
  const compostMade = stats.compostMade ?? 0;
  const fertilized = stats.fertilized ?? 0;
  const debrisCleared = stats.debrisCleared ?? 0;
  const cropsHarvested = stats.cropsHarvested ?? 0;
  const freshHarvests = stats.freshHarvests ?? 0;

  let distinctCrops = 0;
  for (const [k, v] of Object.entries(stats)) {
    if (k.startsWith('harvest.') && v > 0) distinctCrops += 1;
  }

  const A = {
    water: clamp01(watered / 50),
    soil: clamp01((composted + fertilized) / 30),
    organic: clamp01((compostMade + composted) / 30),
    rotation: clamp01((distinctCrops / 6) * 0.6 + (rotationEvents / 10) * 0.4),
    waste: clamp01((debrisCleared + weedsPulled + compostMade) / 25),
    pest: clamp01((cropsHarvested + freshHarvests) / 50),
  };

  let weightedSum = 0;
  let weightTotal = 0;
  for (const [k, w] of Object.entries(SUSTAINABILITY_WEIGHTS)) {
    weightedSum += w * A[k];
    weightTotal += w;
  }

  const score = Math.round((weightedSum / weightTotal) * 100);

  return {
    score,
    categories: {
      water: { weight: SUSTAINABILITY_WEIGHTS.water, value: A.water, pct: Math.round(A.water * 100), raw: watered },
      soil: { weight: SUSTAINABILITY_WEIGHTS.soil, value: A.soil, pct: Math.round(A.soil * 100), raw: composted + fertilized },
      organic: { weight: SUSTAINABILITY_WEIGHTS.organic, value: A.organic, pct: Math.round(A.organic * 100), raw: compostMade + composted },
      rotation: { weight: SUSTAINABILITY_WEIGHTS.rotation, value: A.rotation, pct: Math.round(A.rotation * 100), distinctCrops, rotationEvents },
      waste: { weight: SUSTAINABILITY_WEIGHTS.waste, value: A.waste, pct: Math.round(A.waste * 100), raw: debrisCleared + weedsPulled + compostMade },
      pest: { weight: SUSTAINABILITY_WEIGHTS.pest, value: A.pest, pct: Math.round(A.pest * 100), raw: cropsHarvested + freshHarvests },
    },
  };
}
