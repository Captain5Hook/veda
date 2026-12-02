// Eco Hub (3-line menu): Sustainability Score, Learn, Crop AI, and Eco Rank in one clean panel.
import { h } from './kit.js';
import { computeSustainability, SUSTAINABILITY_WEIGHTS } from '../../../../shared/rules/sustainability.js';
import { learnPanel } from './learn.js';
import { cropMlPanel } from './crop-ml.js';
import { leaderboardPanel } from './leaderboard.js';
import { t } from '../../i18n/index.js';

const CATEGORY_ORDER = ['water', 'soil', 'organic', 'rotation', 'waste', 'pest'];

function nativeBar(pct) {
  const p = Math.max(0, Math.min(1, pct / 100));
  return h('div', { class: 'pn-bar pn-go', style: `--p:${p};margin-top:4px;` },
    h('div', { class: 'pn-bar-fill' }),
    h('div', { class: 'pn-bar-label' }, `${pct}%`),
  );
}

function renderScoreBody(container, ctx) {
  const state = ctx.store.state;
  const res = computeSustainability(state);

  const header = h('div', {
    style: 'background:var(--pn-card, #FFFDF5);border:1px solid rgba(139,90,43,0.22);border-radius:12px;padding:12px;margin-bottom:12px;',
  },
    h('div', { style: 'display:flex;justify-content:space-between;align-items:baseline;margin-bottom:6px;' },
      h('strong', {}, t('sustainability.scoreLabel')),
      h('strong', { style: 'font-size:1.2em;' }, `${res.score} / 100`),
    ),
    nativeBar(res.score),
  );

  const list = h('div', { style: 'display:flex;flex-direction:column;gap:8px;' });
  for (const key of CATEGORY_ORDER) {
    const cat = res.categories[key];
    const weightPct = Math.round(SUSTAINABILITY_WEIGHTS[key] * 100);
    const detail = key === 'rotation'
      ? t('sustainability.rotationDetail', { events: cat.rotationEvents, crops: cat.distinctCrops })
      : t('sustainability.actionsCount', { count: cat.raw });

    list.appendChild(
      h('div', { style: 'background:var(--pn-card, #FFFDF5);border:1px solid rgba(139,90,43,0.18);padding:10px 12px;border-radius:10px;' },
        h('div', { style: 'display:flex;justify-content:space-between;font-size:0.92em;margin-bottom:4px;' },
          h('span', { style: 'font-weight:600;' }, `${t(`sustainability.cat.${key}`)} (${weightPct}%)`),
          h('strong', {}, `${cat.pct}%`),
        ),
        nativeBar(cat.pct),
        h('small', { style: 'display:block;margin-top:4px;opacity:0.75;' }, detail),
      ),
    );
  }

  container.replaceChildren(header, list);
}

export const sustainabilityPanel = {
  get title() { return `☰ ${t('sustainability.title')}`; },
  icon: 'wheat',
  size: 'side',
  dock: {
    get label() { return `☰ ${t('sustainability.dock')}`; },
    icon: 'wheat',
    order: 6.1,
    get hint() { return t('sustainability.dockHint'); },
  },
  topics: ['stats', 'objects', 'weeds'],

  mount(body, ctx) {
    let tab = 'score';
    let subInst = null;

    const tabs = [
      { id: 'score', label: t('sustainability.dock') },
      { id: 'learn', label: t('learn.dock') },
      { id: 'ml', label: t('ml.dock') },
      { id: 'rank', label: t('leaderboard.dock') },
    ];

    const nav = h('div', { style: 'display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:12px;' });
    const content = h('div', { style: 'width:100%;box-sizing:border-box;' });

    const draw = () => {
      nav.replaceChildren();
      for (const tb of tabs) {
        const active = tab === tb.id;
        nav.appendChild(
          h('button', {
            type: 'button',
            class: active ? 'btn pn-sm' : 'btn pn-sm pn-ghost',
            style: 'width:100%;padding:6px 4px;font-size:0.84rem;text-align:center;',
            on: {
              click: (e) => {
                e.preventDefault();
                e.stopPropagation();
                if (tab !== tb.id) {
                  subInst?.destroy?.();
                  subInst = null;
                  tab = tb.id;
                  draw();
                }
              },
            },
          }, tb.label),
        );
      }

      if (tab === 'score') {
        renderScoreBody(content, ctx);
      } else if (tab === 'learn') {
        if (!subInst) subInst = learnPanel.mount(content, ctx);
        else subInst.update?.();
      } else if (tab === 'ml') {
        if (!subInst) subInst = cropMlPanel.mount(content, ctx);
      } else if (tab === 'rank') {
        if (!subInst) subInst = leaderboardPanel.mount(content, ctx);
        else subInst.update?.();
      }
    };

    body.replaceChildren(nav, content);
    draw();
    return {
      update: () => {
        if (tab === 'score') renderScoreBody(content, ctx);
        else subInst?.update?.();
      },
      destroy: () => subInst?.destroy?.(),
    };
  },
};
