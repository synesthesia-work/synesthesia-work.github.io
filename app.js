const translations = {
  "zh-Hans": {
    "welcome": "Synesthesia 会嗅嗅你的文字，将其放入香水瓶中，让它们交织成艺术。",
    "slogan": "Synesthesia\n文字通感实验",
    "tagline": "文字通感实验",
    "citrus": "柑橘调",
    "floral": "花香调",
    "wood": "木质与苔藓",
    "animal": "皮革与动物气息",
    "meta": "Synesthesia 文字通感实验。Synesthesia 会嗅嗅这些字，将其放入香水瓶中。",
    "drink": "茶与饮品",
    "whiteFloral": "白花调",
    "spice": "香辛料",
    "material": "实物与材质",
    "fruit": "蔬菜与果实",
    "green": "绿叶与草本",
    "resin": "树脂与香脂",
    "gourmand": "美食"
  },
  "zh-Hant": {
    "welcome": "Synesthesia 會嗅嗅你的文字，將其放入香水瓶中，讓它們交織成藝術。",
    "slogan": "Synesthesia\n文字通感實驗",
    "tagline": "文字通感實驗",
    "citrus": "柑橘調",
    "floral": "花香調",
    "wood": "木質與苔蘚",
    "animal": "皮革與動物氣息",
    "meta": "Synesthesia 文字通感實驗。Synesthesia 會嗅嗅這些字，將其放入香水瓶中。",
    "drink": "茶與飲品",
    "whiteFloral": "白花調",
    "spice": "香辛料",
    "material": "實物與材質",
    "fruit": "蔬菜與果實",
    "green": "綠葉與草本",
    "resin": "樹脂與香脂",
    "gourmand": "美食"
  },
  "en": {
    "welcome": "Synesthesia takes a sniff of your words and puts them in a perfume bottle, weaving them into art.",
    "slogan": "Synesthesia\nAn experiment in words and senses.",
    "tagline": "An experiment in words and senses.",
    "citrus": "Citrus",
    "floral": "Floral",
    "wood": "Woods & Mosses",
    "animal": "Leather & Animalic",
    "meta": "Synesthesia. An experiment in words and senses. Synesthesia takes a sniff of your words and puts them in a perfume bottle, weaving them into art.",
    "drink": "Tea & Drinks",
    "whiteFloral": "White floral",
    "spice": "Spices",
    "material": "Objects & Materials",
    "fruit": "Vegetables & Fruits",
    "green": "Greens & Herbs",
    "resin": "Resins & Balsams",
    "gourmand": "Gourmand"
  }
};

function resolveLanguage(value) {
  if (!value) return null;
  if (value === 'en' || value.toLowerCase().startsWith('en-')) return 'en';
  if (/^zh(?:-|$)/i.test(value)) {
    return /hant|tw|hk|mo/i.test(value) ? 'zh-Hant' : 'zh-Hans';
  }
  return null;
}

const languagePicker = document.querySelector('#language');
const carousel = document.querySelector('#examples');
const appearanceButton = document.querySelector('#appearance');
const examplePanel = document.querySelector('article');
const dots = [...document.querySelectorAll('[data-slide]')];
// Preload the five local native textures before a carousel transition needs them.
examples.forEach(example => {
  for (const source of Object.values(example.copy).flatMap(copy => [copy.artwork, copy.lightArtwork])) {
    const image = new Image(); image.src = source;
  }
});
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
let currentSlide = 0;
let language;
let transitionLayers = [];
let transitionAnimations = [];
let rotationTimer;

function animateBottleChange() {
  transitionAnimations.forEach(animation => animation.cancel());
  transitionLayers.forEach(layer => layer.remove());
  transitionAnimations = [];
  transitionLayers = [];
  const bottle = document.querySelector('#bottle');
  const appearance = getComputedStyle(bottle);
  // Crossfade only scent and halo layers. Glass, outlines, and cap stay mounted.
  for (const selector of ['.scent-field', '.bottle-halo']) {
    const incoming = bottle.querySelector(selector);
    const outgoing = incoming.cloneNode(true);
    outgoing.setAttribute('aria-hidden', 'true');
    outgoing.style.pointerEvents = 'none';
    for (const property of ['--scent-1', '--scent-2', '--scent-3', '--scent-4', '--glow-stops', '--artwork']) {
      outgoing.style.setProperty(property, appearance.getPropertyValue(property));
    }
    if (selector === '.scent-field') {
      outgoing.style.transform = getComputedStyle(incoming).transform;
      outgoing.style.animation = 'none';
    }
    // Place both halo layers behind the glass, and both scent layers behind
    // the liquid highlight, retaining their original compositing order.
    incoming.after(outgoing);
    transitionLayers.push(outgoing);
    const opacity = getComputedStyle(incoming).opacity;
    const timing = { duration: 650, easing: 'ease-in-out' };
    transitionAnimations.push(incoming.animate([{ opacity: 0 }, { opacity }], timing));
    const fade = outgoing.animate([{ opacity }, { opacity: 0 }], timing);
    transitionAnimations.push(fade);
    fade.finished.then(() => outgoing.remove()).catch(() => outgoing.remove());
  }
}

function populateExample(panel, example) {
  const content = example.copy[language];
  const copy = translations[language];
  panel.querySelector('[data-example="expression"]').textContent = content.expression;
  panel.querySelector('[data-example="interpretation"]').textContent = content.interpretation;

  const list = panel.querySelector('ul');
  list.replaceChildren(...example.copy[language].portions.map((portion, index) => {
    const note = scentNotes[portion.note];
    const row = document.createElement('li');
    row.style.setProperty('--note-light', (note.lightP3 || note.light));
    row.style.setProperty('--note-dark', (note.darkP3 || note.dark));
    const swatch = document.createElement('i');
    swatch.setAttribute('aria-hidden', 'true');
    const label = document.createElement('span');
    label.append(note.names[language]);
    const family = document.createElement('small');
    family.textContent = copy[note.family];
    label.append(family);
    const percentage = document.createElement('data');
    percentage.value = portion.percentage;
    percentage.textContent = `${portion.percentage}%`;
    row.append(swatch, label, percentage);
    return row;
  }));

  const source = panel.querySelector("cite");
  source.textContent = content.source || "";
  source.hidden = !content.source;
}

// Reserve the tallest example at the current width, keeping pagination still.
function sizeExamples() {
  const width = examplePanel.getBoundingClientRect().width;
  if (!width) return;
  const probe = examplePanel.cloneNode(true);
  probe.inert = true;
  probe.setAttribute('aria-hidden', 'true');
  Object.assign(probe.style, {
    position: 'absolute', visibility: 'hidden', pointerEvents: 'none',
    width: `${width}px`, minHeight: '0', top: '0', left: '0'
  });
  carousel.append(probe);
  let height = 0;
  for (const example of examples) {
    populateExample(probe, example);
    height = Math.max(height, probe.getBoundingClientRect().height);
  }
  probe.remove();
  carousel.style.setProperty('--example-height', `${Math.ceil(height)}px`);
}

function renderExample(announce = false, animate = false) {
  if (animate && !motionPreference.matches) {
    animateBottleChange();
    examplePanel.getAnimations().forEach(animation => animation.cancel());
    examplePanel.animate([{ opacity: .35 }, { opacity: 1 }], { duration: 320, easing: 'ease-out' });
  }
  const example = examples[currentSlide];
  const content = example.copy[language];
  carousel.style.setProperty('--artwork-dark', `url("${content.artwork}")`);
  carousel.style.setProperty('--artwork-light', `url("${content.lightArtwork}")`);
  populateExample(examplePanel, example);
  example.copy[language].portions.forEach((portion, index) => {
    const note = scentNotes[portion.note];
    carousel.style.setProperty(`--scent-${index + 1}-light`, note.lightP3 || note.light);
    carousel.style.setProperty(`--scent-${index + 1}-dark`, note.darkP3 || note.dark);
  });

  // Match the native glow's weighted angular palette and wraparound seam.
  const portions = example.copy[language].portions;
  const lastWeight = portions.at(-1).percentage;
  const firstWeight = portions[0].percentage;
  const seam = `color-mix(in srgb, var(--scent-${portions.length}) ${firstWeight / (lastWeight + firstWeight) * 100}%, var(--scent-1))`;
  const stops = [seam];
  let position = 0;
  portions.forEach((portion, index) => {
    stops.push(`var(--scent-${index + 1}) ${position + portion.percentage * .15}% ${position + portion.percentage * .85}%`);
    position += portion.percentage;
  });
  stops.push(seam);
  carousel.style.setProperty('--glow-stops', stops.join(', '));

  dots.forEach((dot, index) => {
    if (index === currentSlide) dot.setAttribute('aria-current', 'true');
    else dot.removeAttribute('aria-current');
  });
  if (announce) {
    document.querySelector('#slide-announcement').textContent = `Example ${currentSlide + 1} of ${examples.length}`;
  }
}

function setLanguage(nextLanguage) {
  language = nextLanguage;
  const copy = translations[language];
  document.documentElement.lang = language;
  document.querySelectorAll('[data-i18n]').forEach(element => {
    element.textContent = copy[element.dataset.i18n];
  });
  languagePicker.value = language;
  document.title = 'Synesthesia';
  document.querySelector('meta[name="description"]').content = copy.meta;
  document.querySelector('#slide-announcement').textContent = '';
  renderExample();
  sizeExamples();
  syncAppearance();
  scheduleRotation();
}

function syncAppearance() {
  const dark = document.documentElement.dataset.theme === 'dark';
  appearanceButton.setAttribute('aria-pressed', String(dark));
}
appearanceButton.addEventListener('click', () => {
  setAppearance(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
});
document.addEventListener('appearancechange', syncAppearance);

function goToSlide(index) {
  const nextSlide = (index + examples.length) % examples.length;
  if (nextSlide === currentSlide) return;
  currentSlide = nextSlide;
  renderExample(true, true);
  scheduleRotation();
}

// Allow time to read, and pause while people interact with the example.
function scheduleRotation() {
  clearTimeout(rotationTimer);
  if (motionPreference.matches || document.hidden || carousel.matches(':hover')
    || carousel.contains(document.activeElement)) return;
  rotationTimer = setTimeout(() => {
    currentSlide = (currentSlide + 1) % examples.length;
    renderExample(false, true);
    scheduleRotation();
  }, 12000);
}
carousel.addEventListener('mouseenter', () => clearTimeout(rotationTimer));
carousel.addEventListener('mouseleave', scheduleRotation);
carousel.addEventListener('focusin', () => clearTimeout(rotationTimer));
carousel.addEventListener('focusout', () => queueMicrotask(scheduleRotation));
document.addEventListener('visibilitychange', scheduleRotation);

dots.forEach(dot => dot.addEventListener('click', () => goToSlide(Number(dot.dataset.slide))));
carousel.addEventListener('keydown', event => {
  const actions = { ArrowLeft: currentSlide - 1, ArrowRight: currentSlide + 1, Home: 0, End: examples.length - 1 };
  if (!(event.key in actions)) return;
  event.preventDefault();
  goToSlide(actions[event.key]);
});
motionPreference.addEventListener('change', event => {
  if (event.matches) {
    transitionAnimations.forEach(animation => animation.cancel());
    transitionLayers.forEach(layer => layer.remove());
    examplePanel.getAnimations().forEach(animation => animation.cancel());
  }
  scheduleRotation();
});

const bottleStage = document.querySelector('#bottle-stage');
let pointerStart;
bottleStage.addEventListener('pointerdown', event => {
  if (event.isPrimary && event.button === 0) pointerStart = { x: event.clientX, y: event.clientY };
});
bottleStage.addEventListener('pointerup', event => {
  if (!pointerStart) return;
  const dx = event.clientX - pointerStart.x;
  const dy = event.clientY - pointerStart.y;
  pointerStart = null;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) goToSlide(currentSlide + (dx < 0 ? 1 : -1));
});
bottleStage.addEventListener('pointercancel', () => { pointerStart = null; });

// Explicit shared links can select a language. Otherwise follow the browser's
// preferred supported language on every new visit, rather than stored state.
const requestedLanguage = new URLSearchParams(location.search).get('lang');
setLanguage(resolveLanguage(requestedLanguage)
  || (navigator.languages || [navigator.language]).map(resolveLanguage).find(Boolean) || 'en');
languagePicker.addEventListener('change', () => {
  setLanguage(languagePicker.value);
  const url = new URL(location.href);
  url.searchParams.set('lang', language);
  history.replaceState(null, '', url);
});

let exampleWidth;
new ResizeObserver(([entry]) => {
  if (entry.contentRect.width === exampleWidth) return;
  exampleWidth = entry.contentRect.width;
  sizeExamples();
}).observe(examplePanel);
document.fonts.ready.then(sizeExamples);
