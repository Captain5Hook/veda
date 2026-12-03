// ML Crop Recommendation panel: calls Python FastAPI /recommend service.
import { h } from './kit.js';
import { t } from '../../i18n/index.js';

const DEFAULT_URL = '/api/recommend';

const FIELDS = [
  { key: 'N', def: 90, step: '1' },
  { key: 'P', def: 42, step: '1' },
  { key: 'K', def: 43, step: '1' },
  { key: 'temperature', def: 20.8, step: '0.1' },
  { key: 'humidity', def: 82.0, step: '0.1' },
  { key: 'ph', def: 6.5, step: '0.1' },
  { key: 'rainfall', def: 202.9, step: '0.1' },
];

const PRESETS = [
  { label: 'Monsoon (Rice)', vals: { N: 90, P: 42, K: 43, temperature: 21, humidity: 82, ph: 6.5, rainfall: 203 } },
  { label: 'Winter (Wheat)', vals: { N: 95, P: 45, K: 40, temperature: 18, humidity: 60, ph: 6.5, rainfall: 90 } },
  { label: 'Dryland (Chickpea)', vals: { N: 40, P: 68, K: 80, temperature: 19, humidity: 17, ph: 7.3, rainfall: 80 } },
  { label: 'Warm (Cotton)', vals: { N: 118, P: 46, K: 20, temperature: 24, humidity: 80, ph: 6.9, rainfall: 80 } },
  { label: 'Highland (Coffee)', vals: { N: 101, P: 29, K: 30, temperature: 25, humidity: 59, ph: 6.8, rainfall: 158 } },
];

export const cropMlPanel = {
  get title() { return t('ml.title'); },
  icon: 'sunflower',
  size: 'side',
  topics: [],

  mount(body) {
    const values = Object.fromEntries(FIELDS.map((f) => [f.key, f.def]));
    const inputs = {};
    let statusText = '';
    let isError = false;

    const presetBar = h('div', { style: 'display:flex;flex-wrap:wrap;gap:5px;margin-bottom:10px;' },
      ...PRESETS.map((p) => h('button', {
        type: 'button',
        class: 'btn pn-xs pn-ghost',
        on: {
          click: () => {
            for (const [k, v] of Object.entries(p.vals)) {
              values[k] = v;
              if (inputs[k]) inputs[k].value = String(v);
            }
          },
        },
      }, p.label)),
    );

    const form = h('form', {
      style: 'display:flex;flex-direction:column;gap:8px;background:var(--pn-card, #FFFDF5);border:1px solid rgba(139,90,43,0.22);border-radius:12px;padding:12px;',
      on: {
        submit: async (e) => {
          e.preventDefault();
          e.stopPropagation();
          statusText = t('ml.loading');
          isError = false;
          renderStatus();
          try {
            const res = await fetch(DEFAULT_URL, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(values),
            });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const data = await res.json();
            const conf = Math.round((data.confidence ?? 0) * 100);
            statusText = t('ml.result', { crop: data.crop, confidence: conf });
            isError = false;
          } catch {
            statusText = t('ml.offline');
            isError = true;
          }
          renderStatus();
        },
      },
    });

    for (const f of FIELDS) {
      const input = h('input', {
        type: 'number',
        step: f.step,
        value: String(values[f.key]),
        style: 'width:100px;padding:5px 8px;border-radius:6px;border:1px solid rgba(139,90,43,0.35);background:#fff;color:#3d2b1f;font-weight:600;text-align:right;box-sizing:border-box;',
        on: {
          input: (ev) => { values[f.key] = parseFloat(ev.target.value) || 0; },
        },
      });
      inputs[f.key] = input;
      form.appendChild(
        h('label', { style: 'display:flex;justify-content:space-between;align-items:center;font-size:0.92em;font-weight:600;' },
          h('span', {}, t(`ml.fields.${f.key}`)),
          input,
        ),
      );
    }

    form.appendChild(h('button', { type: 'submit', class: 'btn pn-sm', style: 'margin-top:8px;width:100%;' }, t('ml.submit')));

    const statusBox = h('div', { style: 'margin-top:12px;padding:10px 12px;border-radius:10px;font-size:0.9em;font-weight:600;display:none;' });
    function renderStatus() {
      if (!statusText) {
        statusBox.style.display = 'none';
        return;
      }
      statusBox.style.display = 'block';
      statusBox.style.background = isError ? 'rgba(198,40,40,0.12)' : 'rgba(46,125,50,0.15)';
      statusBox.style.border = isError ? '1px solid rgba(198,40,40,0.35)' : '1px solid rgba(46,125,50,0.35)';
      statusBox.style.color = isError ? '#b71c1c' : '#1b5e20';
      statusBox.textContent = statusText;
    }

    body.replaceChildren(presetBar, form, statusBox);
    return { update: () => {}, destroy: () => {} };
  },
};
