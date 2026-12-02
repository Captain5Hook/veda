// ML Crop Recommendation panel: calls Python FastAPI /recommend service.
import { h } from './kit.js';
import { t } from '../../i18n/index.js';

const DEFAULT_URL = 'http://localhost:8000/recommend';

const FIELDS = [
  { key: 'N', def: 90, step: '1' },
  { key: 'P', def: 42, step: '1' },
  { key: 'K', def: 43, step: '1' },
  { key: 'temperature', def: 20.8, step: '0.1' },
  { key: 'humidity', def: 82.0, step: '0.1' },
  { key: 'ph', def: 6.5, step: '0.1' },
  { key: 'rainfall', def: 202.9, step: '0.1' },
];

export const cropMlPanel = {
  get title() { return t('ml.title'); },
  icon: 'sunflower',
  size: 'side',
  topics: [],

  mount(body) {
    const values = Object.fromEntries(FIELDS.map((f) => [f.key, f.def]));
    let statusText = '';
    let isError = false;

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

    body.replaceChildren(form, statusBox);
    return { update: () => {}, destroy: () => {} };
  },
};
