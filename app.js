(() => {
  'use strict';

  const STRINGS = {
    en: {
      mode_flux: 'Flux',
      mode_mj: 'Midjourney',
      subject_heading: 'Subject',
      subject_placeholder: 'e.g. a fox in a neon alley',
      style_heading: 'Style',
      lighting_heading: 'Lighting',
      camera_heading: 'Camera',
      colors_heading: 'Colors',
      mood_heading: 'Mood',
      preview_heading: 'Preview',
      build_btn: 'Build perfect prompt',
      randomize_btn: 'Randomize',
      copy_btn: 'Copy',
      copied_btn: 'Copied!',
      clear_btn: 'Clear',
      tips_heading: 'Tips & Tricks — preset templates',
      footer: 'Built offline. No tracking. No dependencies.',
    },
    no: {
      mode_flux: 'Flux',
      mode_mj: 'Midjourney',
      subject_heading: 'Motiv',
      subject_placeholder: 'f.eks. en rev i en neon-bakgate',
      style_heading: 'Stil',
      lighting_heading: 'Lyssetting',
      camera_heading: 'Kamera',
      colors_heading: 'Farger',
      mood_heading: 'Stemning',
      preview_heading: 'Forhåndsvisning',
      build_btn: 'Bygg perfekt prompt',
      randomize_btn: 'Tilfeldig',
      copy_btn: 'Kopier',
      copied_btn: 'Kopiert!',
      clear_btn: 'Tøm',
      tips_heading: 'Tips & triks — ferdige maler',
      footer: 'Bygget offline. Ingen sporing. Ingen avhengigheter.',
    },
  };

  // value = English token written into prompts; en/no = UI labels per language
  const CHIPS = {
    style: [
      { value: 'cinematic',       en: 'cinematic',       no: 'kinematisk' },
      { value: 'photorealistic',  en: 'photorealistic',  no: 'fotorealistisk' },
      { value: 'anime',           en: 'anime',           no: 'anime' },
      { value: 'watercolor',      en: 'watercolor',      no: 'akvarell' },
      { value: 'oil painting',    en: 'oil painting',    no: 'oljemaleri' },
      { value: '3D render',       en: '3D render',       no: '3D-render' },
      { value: 'cyberpunk',       en: 'cyberpunk',       no: 'cyberpunk' },
      { value: 'fantasy art',     en: 'fantasy art',     no: 'fantasykunst' },
      { value: 'minimalist',      en: 'minimalist',      no: 'minimalistisk' },
      { value: 'vaporwave',       en: 'vaporwave',       no: 'vaporwave' },
    ],
    lighting: [
      { value: 'golden hour',     en: 'golden hour',     no: 'gylden time' },
      { value: 'soft daylight',   en: 'soft daylight',   no: 'mykt dagslys' },
      { value: 'studio lighting', en: 'studio lighting', no: 'studiolys' },
      { value: 'neon glow',       en: 'neon glow',       no: 'neonglød' },
      { value: 'moonlight',       en: 'moonlight',       no: 'måneskinn' },
      { value: 'rim light',       en: 'rim light',       no: 'kantlys' },
      { value: 'volumetric fog',  en: 'volumetric fog',  no: 'volumetrisk tåke' },
      { value: 'candlelight',     en: 'candlelight',     no: 'stearinlys' },
      { value: 'overcast',        en: 'overcast',        no: 'overskyet' },
    ],
    camera: [
      { value: '35mm lens',       en: '35mm lens',       no: '35mm-objektiv' },
      { value: '85mm portrait lens', en: '85mm portrait lens', no: '85mm portrettobjektiv' },
      { value: 'wide-angle 24mm', en: 'wide-angle 24mm', no: 'vidvinkel 24mm' },
      { value: 'macro lens',      en: 'macro lens',      no: 'makroobjektiv' },
      { value: 'drone aerial',    en: 'drone aerial',    no: 'drone fra luften' },
      { value: 'shallow depth of field', en: 'shallow depth of field', no: 'grunn dybdeskarphet' },
      { value: 'long exposure',   en: 'long exposure',   no: 'lang eksponering' },
      { value: 'low angle',       en: 'low angle',       no: 'froskeperspektiv' },
      { value: 'top-down view',   en: 'top-down view',   no: 'sett ovenfra' },
    ],
    colors: [
      { value: 'warm earth tones',  en: 'warm earth tones',  no: 'varme jordtoner' },
      { value: 'cool blue',         en: 'cool blue',         no: 'kjølig blå' },
      { value: 'pastel',            en: 'pastel',            no: 'pastell' },
      { value: 'monochrome',        en: 'monochrome',        no: 'monokrom' },
      { value: 'vibrant neon',      en: 'vibrant neon',      no: 'levende neon' },
      { value: 'muted desaturated', en: 'muted desaturated', no: 'dempet og avmettet' },
      { value: 'high contrast',     en: 'high contrast',     no: 'høy kontrast' },
      { value: 'sepia',             en: 'sepia',             no: 'sepia' },
      { value: 'teal and orange',   en: 'teal and orange',   no: 'turkis og oransje' },
    ],
    mood: [
      { value: 'serene',     en: 'serene',     no: 'fredfull' },
      { value: 'mysterious', en: 'mysterious', no: 'mystisk' },
      { value: 'epic',       en: 'epic',       no: 'episk' },
      { value: 'melancholic',en: 'melancholic',no: 'melankolsk' },
      { value: 'dreamy',     en: 'dreamy',     no: 'drømmende' },
      { value: 'gritty',     en: 'gritty',     no: 'røff' },
      { value: 'whimsical',  en: 'whimsical',  no: 'lekent' },
      { value: 'tense',      en: 'tense',      no: 'spent' },
      { value: 'nostalgic',  en: 'nostalgic',  no: 'nostalgisk' },
    ],
  };

  const CATEGORIES = ['style', 'lighting', 'camera', 'colors', 'mood'];

  const TEMPLATES = [
    {
      label_en: 'Cinematic portrait',
      label_no: 'Kinematisk portrett',
      mode: 'flux',
      subject: 'a weathered fisherman at dawn',
      picks: {
        style: ['cinematic', 'photorealistic'],
        lighting: ['golden hour', 'rim light'],
        camera: ['85mm portrait lens', 'shallow depth of field'],
        colors: ['warm earth tones'],
        mood: ['melancholic'],
      },
    },
    {
      label_en: 'Cyberpunk alley',
      label_no: 'Cyberpunk-bakgate',
      mode: 'mj',
      subject: 'a lone hacker walking through a rainy alley',
      picks: {
        style: ['cyberpunk', 'cinematic'],
        lighting: ['neon glow', 'volumetric fog'],
        camera: ['wide-angle 24mm'],
        colors: ['vibrant neon', 'teal and orange'],
        mood: ['mysterious', 'tense'],
      },
    },
    {
      label_en: 'Watercolor landscape',
      label_no: 'Akvarell-landskap',
      mode: 'flux',
      subject: 'a quiet Norwegian fjord at dusk',
      picks: {
        style: ['watercolor'],
        lighting: ['soft daylight'],
        camera: ['drone aerial'],
        colors: ['pastel', 'cool blue'],
        mood: ['serene', 'dreamy'],
      },
    },
    {
      label_en: 'Epic fantasy hero',
      label_no: 'Episk fantasy-helt',
      mode: 'mj',
      subject: 'a knight standing on a cliff overlooking a dragon',
      picks: {
        style: ['fantasy art', 'oil painting'],
        lighting: ['moonlight', 'rim light'],
        camera: ['low angle'],
        colors: ['high contrast'],
        mood: ['epic'],
      },
    },
    {
      label_en: 'Minimalist product',
      label_no: 'Minimalistisk produkt',
      mode: 'flux',
      subject: 'a ceramic coffee mug on a stone slab',
      picks: {
        style: ['minimalist', 'photorealistic'],
        lighting: ['studio lighting'],
        camera: ['macro lens'],
        colors: ['monochrome'],
        mood: ['serene'],
      },
    },
  ];

  const LS_LANG = 'grokxhat.lang';
  const LS_MODE = 'grokxhat.mode';

  const state = {
    mode: 'flux',
    lang: 'en',
    subject: '',
    selected: {
      style: new Set(),
      lighting: new Set(),
      camera: new Set(),
      colors: new Set(),
      mood: new Set(),
    },
  };

  /* ---------- DOM helpers ---------- */

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------- i18n ---------- */

  function applyI18n() {
    const dict = STRINGS[state.lang];
    document.documentElement.lang = state.lang;
    $$('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    $$('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key]) el.setAttribute('placeholder', dict[key]);
    });
    renderChips();
    renderTemplates();
  }

  /* ---------- Render: chips ---------- */

  function renderChips() {
    CATEGORIES.forEach((cat) => {
      const container = $(`.chips[data-category="${cat}"]`);
      if (!container) return;
      container.innerHTML = '';
      CHIPS[cat].forEach((chip) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chip';
        btn.textContent = chip[state.lang];
        btn.dataset.value = chip.value;
        if (state.selected[cat].has(chip.value)) btn.classList.add('is-selected');
        btn.addEventListener('click', () => {
          if (state.selected[cat].has(chip.value)) {
            state.selected[cat].delete(chip.value);
            btn.classList.remove('is-selected');
          } else {
            state.selected[cat].add(chip.value);
            btn.classList.add('is-selected');
          }
          updatePreview();
        });
        container.appendChild(btn);
      });
    });
  }

  /* ---------- Render: templates ---------- */

  function renderTemplates() {
    const wrap = $('#templates');
    if (!wrap) return;
    wrap.innerHTML = '';
    TEMPLATES.forEach((tpl, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'template-btn';
      btn.textContent = state.lang === 'no' ? tpl.label_no : tpl.label_en;
      btn.addEventListener('click', () => loadTemplate(idx));
      wrap.appendChild(btn);
    });
  }

  /* ---------- Prompt building ---------- */

  function joined(cat) {
    return Array.from(state.selected[cat]).join(', ');
  }

  function buildPrompt() {
    const subject = state.subject.trim();

    if (state.mode === 'mj') {
      const allChips = CATEGORIES.flatMap((c) => Array.from(state.selected[c]));
      const head = subject || allChips.shift() || '';
      const parts = [head, ...allChips].filter(Boolean);
      if (!parts.length) return '';
      return `${parts.join(', ')} --ar 16:9 --v 6`;
    }

    // Flux: natural sentence, skipping empty pieces
    const segs = [];
    if (subject) segs.push(`A ${subject}`);
    const style = joined('style');
    const lighting = joined('lighting');
    const camera = joined('camera');
    const colors = joined('colors');
    const mood = joined('mood');
    if (style)    segs.push(style);
    if (lighting) segs.push(lighting);
    if (camera)   segs.push(`shot with ${camera}`);
    if (colors)   segs.push(`${colors} palette`);
    if (mood)     segs.push(`${mood} mood`);
    if (!segs.length) return '';
    return segs.join(', ') + '.';
  }

  function updatePreview() {
    $('#preview').value = buildPrompt();
  }

  /* ---------- Actions ---------- */

  function randomize() {
    CATEGORIES.forEach((cat) => {
      state.selected[cat].clear();
      const pool = CHIPS[cat].slice();
      const n = 1 + Math.floor(Math.random() * 2); // 1 or 2
      for (let i = 0; i < n && pool.length; i++) {
        const idx = Math.floor(Math.random() * pool.length);
        state.selected[cat].add(pool.splice(idx, 1)[0].value);
      }
    });
    renderChips();
    updatePreview();
  }

  function clearAll() {
    state.subject = '';
    $('#subject').value = '';
    CATEGORIES.forEach((cat) => state.selected[cat].clear());
    renderChips();
    updatePreview();
  }

  async function copyPrompt() {
    const text = $('#preview').value;
    if (!text) return;
    const btn = $('#copy');
    const original = STRINGS[state.lang].copy_btn;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // fallback for older browsers / non-secure contexts
      const ta = $('#preview');
      ta.removeAttribute('readonly');
      ta.select();
      try { document.execCommand('copy'); } catch {}
      ta.setAttribute('readonly', '');
      window.getSelection()?.removeAllRanges();
    }
    btn.textContent = STRINGS[state.lang].copied_btn;
    btn.classList.add('is-copied');
    setTimeout(() => {
      btn.textContent = original;
      btn.classList.remove('is-copied');
    }, 1200);
  }

  function loadTemplate(idx) {
    const tpl = TEMPLATES[idx];
    if (!tpl) return;
    setMode(tpl.mode);
    state.subject = tpl.subject;
    $('#subject').value = tpl.subject;
    CATEGORIES.forEach((cat) => {
      state.selected[cat] = new Set(tpl.picks[cat] || []);
    });
    renderChips();
    updatePreview();
  }

  /* ---------- Mode & language ---------- */

  function setMode(mode) {
    state.mode = mode === 'mj' ? 'mj' : 'flux';
    try { localStorage.setItem(LS_MODE, state.mode); } catch {}
    $$('.pill[data-mode]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.mode === state.mode);
    });
    updatePreview();
  }

  function setLang(lang) {
    state.lang = lang === 'no' ? 'no' : 'en';
    try { localStorage.setItem(LS_LANG, state.lang); } catch {}
    $$('.pill[data-lang]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.lang === state.lang);
    });
    applyI18n();
    updatePreview();
  }

  /* ---------- Init ---------- */

  function detectLang() {
    try {
      const saved = localStorage.getItem(LS_LANG);
      if (saved === 'en' || saved === 'no') return saved;
    } catch {}
    return (navigator.language || 'en').toLowerCase().startsWith('no') ? 'no' : 'en';
  }

  function detectMode() {
    try {
      const saved = localStorage.getItem(LS_MODE);
      if (saved === 'flux' || saved === 'mj') return saved;
    } catch {}
    return 'flux';
  }

  function init() {
    state.lang = detectLang();
    state.mode = detectMode();

    // Wire mode/lang toggles
    $$('.pill[data-mode]').forEach((b) => {
      b.addEventListener('click', () => setMode(b.dataset.mode));
    });
    $$('.pill[data-lang]').forEach((b) => {
      b.addEventListener('click', () => setLang(b.dataset.lang));
    });

    // Subject input
    $('#subject').addEventListener('input', (e) => {
      state.subject = e.target.value;
      updatePreview();
    });

    // Action buttons
    $('#build').addEventListener('click', updatePreview);
    $('#randomize').addEventListener('click', randomize);
    $('#copy').addEventListener('click', copyPrompt);
    $('#clear').addEventListener('click', clearAll);

    // Reflect initial active states
    $$('.pill[data-mode]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.mode === state.mode);
    });
    $$('.pill[data-lang]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.lang === state.lang);
    });

    applyI18n();
    updatePreview();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
