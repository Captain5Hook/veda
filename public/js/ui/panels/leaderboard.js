// Simple Eco Leaderboard card using the game's league/fair ranking style (no database).
import { h } from './kit.js';
import { computeSustainability } from '../../../../shared/rules/sustainability.js';
import { getEcoPoints, getEcoLevel } from './learn.js';
import { t } from '../../i18n/index.js';

const NPC_FARMS = [
  { name: 'Willow Creek Farm', score: 82, points: 640 },
  { name: 'Sunbeam Meadow', score: 68, points: 420 },
  { name: 'Clover Ridge', score: 54, points: 250 },
  { name: 'Oakwood Patch', score: 38, points: 110 },
];

export const leaderboardPanel = {
  get title() { return t('leaderboard.title'); },
  icon: 'rainbow_rosette',
  size: 'side',
  topics: ['stats', 'objects', 'weeds'],

  mount(body, ctx) {
    const draw = () => {
      body.replaceChildren();
      const state = ctx.store.state;
      const { score } = computeSustainability(state);
      const points = getEcoPoints();
      const farmName = state?.farm?.name || t('leaderboard.you');

      const rows = [
        ...NPC_FARMS.map((f) => ({ ...f, isUs: false })),
        { name: `${farmName} (${t('leaderboard.you')})`, score, points, isUs: true },
      ].sort((a, b) => (b.score * 10 + b.points) - (a.score * 10 + a.points));

      const lvl = t(`learn.levels.${getEcoLevel(points)}`);
      body.appendChild(
        h('div', {
          style: 'background:var(--pn-card, #FFFDF5);border:1px solid rgba(139,90,43,0.22);border-radius:10px;padding:10px 12px;margin-bottom:12px;display:flex;justify-content:space-between;align-items:center;',
        },
          h('strong', {}, t('learn.levelLabel', { level: lvl })),
          h('strong', { style: 'color:#2e7d32;' }, `${points} pts`),
        ),
      );

      const table = h('div', { style: 'display:flex;flex-direction:column;gap:6px;' });
      rows.forEach((r, idx) => {
        const bg = r.isUs ? 'rgba(67,160,71,0.16)' : 'var(--pn-card, #FFFDF5)';
        const border = r.isUs ? '2px solid #43a047' : '1px solid rgba(139,90,43,0.18)';
        table.appendChild(
          h('div', { style: `display:flex;justify-content:space-between;align-items:center;padding:9px 12px;border-radius:10px;background:${bg};border:${border};` },
            h('div', { style: 'display:flex;align-items:center;gap:8px;' },
              h('strong', { style: 'width:24px;' }, `#${idx + 1}`),
              h('span', { style: r.isUs ? 'font-weight:700;' : '' }, r.name),
            ),
            h('div', { style: 'text-align:right;font-size:0.9em;' },
              h('div', { style: 'font-weight:700;' }, `${r.score}/100`),
              h('small', { style: 'opacity:0.75;' }, `${r.points} pts`),
            ),
          ),
        );
      });

      body.appendChild(table);
    };

    draw();
    return { update: () => draw(), destroy: () => {} };
  },
};
