// Sustainable Farming Academy: 6 lessons + MCQs + Eco Points (separate from coins/XP).
import { h } from './kit.js';
import { t } from '../../i18n/index.js';

export const ECO_LEVELS = [
  { min: 1001, key: 'sustainabilityChampion' },
  { min: 601, key: 'ecoChampion' },
  { min: 301, key: 'sustainable' },
  { min: 101, key: 'green' },
  { min: 0, key: 'beginner' },
];

export function getEcoLevel(points) {
  for (const lvl of ECO_LEVELS) {
    if (points >= lvl.min) return lvl.key;
  }
  return 'beginner';
}

const STORAGE_PTS = 'hh_eco_points';
const STORAGE_DONE = 'hh_learn_done';

let memPoints = 0;
let memDone = new Set();

export function getEcoPoints() {
  try {
    if (typeof globalThis.localStorage !== 'undefined') {
      const v = parseInt(globalThis.localStorage.getItem(STORAGE_PTS) || '0', 10);
      if (!Number.isNaN(v)) return v;
    }
  } catch { /* ignore */ }
  return memPoints;
}

export function addEcoPoints(pts) {
  const next = getEcoPoints() + pts;
  memPoints = next;
  try {
    if (typeof globalThis.localStorage !== 'undefined') {
      globalThis.localStorage.setItem(STORAGE_PTS, String(next));
    }
  } catch { /* ignore */ }
  return next;
}

function getDoneSet() {
  try {
    if (typeof globalThis.localStorage !== 'undefined') {
      const raw = globalThis.localStorage.getItem(STORAGE_DONE);
      if (raw) return new Set(JSON.parse(raw));
    }
  } catch { /* ignore */ }
  return memDone;
}

function markDone(id) {
  const s = getDoneSet();
  s.add(id);
  memDone = s;
  try {
    if (typeof globalThis.localStorage !== 'undefined') {
      globalThis.localStorage.setItem(STORAGE_DONE, JSON.stringify([...s]));
    }
  } catch { /* ignore */ }
}

export const LESSONS = [
  {
    id: 'water',
    title: 'Water Conservation',
    summary: 'Drip irrigation, mulching, and rainwater harvesting reduce evaporation and keep soil moist longer.',
    readMore: 'Watering early in the morning or late in the evening cuts evaporation loss by up to 30%. Pairing drip lines with organic mulch keeps root zones cool and prevents runoff.',
    videoUrl: 'https://www.youtube.com/results?search_query=sustainable+agriculture+water+conservation+drip+irrigation',
    questions: [
      { q: 'Which irrigation method wastes the least water?', opts: ['Flood irrigation', 'Drip irrigation', 'Midday overhead spray'], ans: 1 },
      { q: 'When is the best time to water crops to minimize evaporation?', opts: ['Noon', 'Early morning or evening', 'Afternoon'], ans: 1 },
      { q: 'What does organic mulch do for soil moisture?', opts: ['Increases runoff', 'Reduces evaporation', 'Dries out roots'], ans: 1 },
    ],
  },
  {
    id: 'soil',
    title: 'Soil Health',
    summary: 'Healthy soil teems with microbes. Minimize tillage, keep roots in the ground, and test pH regularly.',
    readMore: 'No-till or low-till farming protects fungal networks and earthworms that cycle nutrients naturally. Cover crops shield bare soil from wind and rain erosion between harvests.',
    videoUrl: 'https://www.youtube.com/results?search_query=soil+health+sustainable+agriculture+cover+crops',
    questions: [
      { q: 'Why is reduced tillage beneficial?', opts: ['Preserves soil structure & microbes', 'Increases erosion', 'Compacts the topsoil'], ans: 0 },
      { q: 'What do cover crops prevent during off-seasons?', opts: ['Photosynthesis', 'Soil erosion & nutrient leaching', 'Earthworm activity'], ans: 1 },
      { q: 'Which soil pH range suits most vegetable crops?', opts: ['2.0 – 3.5', '6.0 – 7.0', '9.0 – 10.5'], ans: 1 },
    ],
  },
  {
    id: 'organic',
    title: 'Organic Fertilizer',
    summary: 'Compost, green manure, and bio-fertilizers feed crops slowly while building long-term soil fertility.',
    readMore: 'Unlike synthetic fertilizers that can leach into groundwater, compost releases nutrients gradually as microbes break it down, improving both water retention and crop resilience.',
    videoUrl: 'https://www.youtube.com/results?search_query=organic+fertilizer+composting+sustainable+farming',
    questions: [
      { q: 'What is a key benefit of compost over synthetic fertilizer?', opts: ['Builds soil organic matter', 'Kills soil microbes', 'Causes instant salt buildup'], ans: 0 },
      { q: 'Which plants fix atmospheric nitrogen into the soil?', opts: ['Grains', 'Legumes (beans, clover)', 'Root tubers'], ans: 1 },
      { q: 'Over-applying synthetic nitrogen often leads to:', opts: ['Cleaner rivers', 'Nutrient runoff & algal blooms', 'Stronger roots'], ans: 1 },
    ],
  },
  {
    id: 'rotation',
    title: 'Crop Rotation',
    summary: 'Alternating crop families (grains, roots, legumes, vegetables) breaks pest cycles and balances nutrients.',
    readMore: 'Rotating heavy nitrogen feeders like grains with nitrogen-fixing legumes (beans, clover) restores soil fertility naturally and starves host-specific pests.',
    videoUrl: 'https://www.youtube.com/results?search_query=crop+rotation+sustainable+agriculture+explained',
    questions: [
      { q: 'Why avoid planting the same crop family on a plot repeatedly?', opts: ['It depletes specific nutrients & builds pests', 'It makes harvest too fast', 'It increases rainfall'], ans: 0 },
      { q: 'A good rotation after a heavy nitrogen-feeding grain is:', opts: ['Another grain', 'A nitrogen-fixing legume', 'Fallow concrete'], ans: 1 },
      { q: 'Crop rotation helps break:', opts: ['Soil-borne pest & disease cycles', 'Sunlight', 'Irrigation pipes'], ans: 0 },
    ],
  },
  {
    id: 'waste',
    title: 'Waste Management',
    summary: 'Turn crop residues, weeds, and kitchen scraps into nutrient-rich compost instead of burning or dumping.',
    readMore: 'Balancing green nitrogen-rich scraps with brown carbon-rich dry leaves creates aerobic compost in weeks, eliminating methane emissions and returning organic matter to the field.',
    videoUrl: 'https://www.youtube.com/results?search_query=farm+waste+management+composting+sustainable+agriculture',
    questions: [
      { q: 'What is the best use for pulled weeds and crop residues?', opts: ['Burning them', 'Composting them', 'Dumping in waterways'], ans: 1 },
      { q: 'A balanced compost pile needs:', opts: ['Only plastic', 'Greens (nitrogen) + Browns (carbon)', 'Only rocks'], ans: 1 },
      { q: 'Composting farm waste reduces:', opts: ['Methane emissions from landfills', 'Soil fertility', 'Crop yields'], ans: 0 },
    ],
  },
  {
    id: 'pest',
    title: 'Integrated Pest Management',
    summary: 'IPM combines beneficial insects (ladybugs, bees), resistant varieties, and targeted action—chemical sprays last.',
    readMore: 'IPM monitors pest thresholds before acting: encouraging natural predators like ladybugs and lacewings keeps aphid populations in check without harming pollinators.',
    videoUrl: 'https://www.youtube.com/results?search_query=integrated+pest+management+sustainable+agriculture',
    questions: [
      { q: 'In IPM, what is the first line of defense?', opts: ['Broad-spectrum pesticides', 'Prevention, diversity & beneficial insects', 'Ignoring the field'], ans: 1 },
      { q: 'Ladybugs are helpful in a farm because they:', opts: ['Eat aphids and soft-bodied pests', 'Eat crop roots', 'Block sunlight'], ans: 0 },
      { q: 'Why use chemical pesticides only as a last resort?', opts: ['They can harm pollinators like bees', 'They are free', 'They increase biodiversity'], ans: 0 },
    ],
  },
];

export const learnPanel = {
  get title() { return t('learn.title'); },
  icon: 'journal',
  size: 'side',
  topics: [],

  mount(body) {
    let activeLesson = null;
    let qIndex = 0;
    let feedback = '';

    const draw = () => {
      body.replaceChildren();
      const pts = getEcoPoints();
      const lvlKey = getEcoLevel(pts);
      const done = getDoneSet();

      const topBar = h('div', { style: 'display:flex;justify-content:space-between;align-items:center;padding:10px 12px;background:var(--pn-card, #FFFDF5);border:1px solid rgba(139,90,43,0.22);border-radius:10px;margin-bottom:12px;' },
        h('strong', { style: 'color:#2e7d32;' }, t('learn.ecoPoints', { points: pts })),
        h('span', { style: 'font-size:0.9em;font-weight:600;' }, t('learn.levelLabel', { level: t(`learn.levels.${lvlKey}`) })),
      );
      body.appendChild(topBar);

      if (!activeLesson) {
        const list = h('div', { style: 'display:flex;flex-direction:column;gap:8px;' });
        for (const lesson of LESSONS) {
          const isDone = done.has(lesson.id);
          list.appendChild(
            h('div', { style: 'padding:10px 12px;background:rgba(139,90,43,0.07);border:1px solid rgba(139,90,43,0.2);border-radius:8px;display:flex;justify-content:space-between;align-items:center;gap:8px;' },
              h('div', {},
                h('div', { style: 'font-weight:700;' }, lesson.title),
                h('div', { style: 'font-size:0.82em;opacity:0.75;' }, isDone ? `✓ ${t('learn.completed')}` : '3 questions · +50/+20 pts'),
              ),
              h('button', {
                type: 'button',
                class: 'btn pn-sm',
                on: { click: () => { activeLesson = lesson; qIndex = 0; feedback = ''; draw(); } },
              }, 'Open'),
            ),
          );
        }
        body.appendChild(list);
        return;
      }

      const lesson = activeLesson;
      const q = lesson.questions[qIndex];
      const backBtn = h('button', {
        type: 'button',
        class: 'btn pn-sm pn-ghost',
        style: 'margin-bottom:10px;',
        on: { click: () => { activeLesson = null; feedback = ''; draw(); } },
      }, '← Back');
      body.appendChild(backBtn);

      body.appendChild(h('h3', { style: 'margin:4px 0 6px;' }, lesson.title));
      body.appendChild(h('p', { style: 'font-size:0.9em;opacity:0.9;margin-bottom:8px;' }, lesson.summary));
      body.appendChild(
        h('div', { style: 'background:var(--pn-card, #FFFDF5);border:1px solid rgba(139,90,43,0.2);border-radius:10px;padding:10px 12px;margin-bottom:10px;font-size:0.88em;' },
          h('strong', { style: 'display:block;margin-bottom:4px;' }, 'Read More'),
          h('p', { style: 'margin:0 0 8px;' }, lesson.readMore),
          h('a', {
            href: lesson.videoUrl,
            target: '_blank',
            rel: 'noopener noreferrer',
            class: 'btn pn-sm pn-ghost',
            style: 'display:inline-block;text-decoration:none;',
          }, '▶ Watch on YouTube'),
        ),
      );

      if (!done.has(lesson.id)) {
        body.appendChild(h('button', {
          type: 'button',
          class: 'btn pn-sm',
          style: 'margin-bottom:12px;',
          on: {
            click: () => {
              markDone(lesson.id);
              addEcoPoints(50);
              feedback = t('learn.correct', { pts: 50 });
              draw();
            },
          },
        }, t('learn.completeLesson')));
      }

      const quizBox = h('div', { style: 'padding:12px;background:rgba(139,90,43,0.08);border:1px solid rgba(139,90,43,0.22);border-radius:10px;' });
      quizBox.appendChild(h('div', { style: 'font-weight:700;margin-bottom:8px;' }, `Q${qIndex + 1}/${lesson.questions.length}: ${q.q}`));

      q.opts.forEach((opt, idx) => {
        quizBox.appendChild(h('button', {
          type: 'button',
          class: 'btn pn-sm pn-ghost',
          style: 'display:block;width:100%;text-align:left;margin-bottom:6px;',
          on: {
            click: () => {
              if (idx === q.ans) {
                const qKey = `${lesson.id}:q${qIndex}`;
                if (!done.has(qKey)) {
                  markDone(qKey);
                  addEcoPoints(20);
                  feedback = t('learn.correct', { pts: 20 });
                } else {
                  feedback = 'Correct! (Already claimed)';
                }
              } else {
                feedback = t('learn.wrong');
              }
              draw();
            },
          },
        }, opt));
      });

      if (feedback) {
        quizBox.appendChild(h('div', { style: 'margin-top:8px;font-size:0.9em;font-weight:600;' }, feedback));
      }

      if (qIndex < lesson.questions.length - 1) {
        quizBox.appendChild(h('button', {
          type: 'button',
          class: 'btn pn-sm',
          style: 'margin-top:8px;',
          on: { click: () => { qIndex += 1; feedback = ''; draw(); } },
        }, t('learn.nextQuestion')));
      }

      body.appendChild(quizBox);
    };

    draw();
    return { update: () => draw(), destroy: () => {} };
  },
};
