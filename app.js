const translations = {
  "zh-Hans": {
    "locale": "zh_CN",
    "shareImageAlt": "空的玻璃香水瓶，周围环绕着彩色光晕。",
    "welcome": "Synesthesia 会嗅嗅你的文字，将其放入香水瓶中，让它们交织成艺术。",
    "tagline": "文字通感实验",
    "privacy": "隐私政策",
    "download": "在 App Store 下载",
    "floral": "花香",
    "wood": "木质与苔藓",
    "animal": "皮革与动物气息",
    "meta": "文字通感实验",
    "drink": "茶与饮品",
    "spice": "香辛料",
    "material": "实物与材质",
    "fruit": "蔬菜与果实",
    "green": "绿叶与草本",
    "resin": "树脂与香脂",
    "gourmand": "美食",
    "citrus": "柑橘",
    "whiteFloral": "白花"
  },
  "zh-Hant": {
    "locale": "zh_TW",
    "shareImageAlt": "空的玻璃香水瓶，周圍環繞著彩色光暈。",
    "welcome": "Synesthesia 會嗅嗅你的文字，將其放入香水瓶中，讓它們交織成藝術。",
    "tagline": "文字通感實驗",
    "privacy": "隱私權政策",
    "download": "在 App Store 下載",
    "floral": "花香",
    "wood": "木質與苔蘚",
    "animal": "皮革與動物氣息",
    "meta": "文字通感實驗",
    "drink": "茶與飲品",
    "spice": "香辛料",
    "material": "實物與材質",
    "fruit": "蔬菜與果實",
    "green": "綠葉與草本",
    "resin": "樹脂與香脂",
    "gourmand": "美食",
    "citrus": "柑橘",
    "whiteFloral": "白花"
  },
  "en": {
    "locale": "en_US",
    "shareImageAlt": "An empty glass perfume bottle surrounded by a spectrum of light.",
    "welcome": "Synesthesia takes a sniff of your words and puts them in a perfume bottle, weaving them into art.",
    "tagline": "An experiment in words and senses.",
    "privacy": "Privacy Policy",
    "download": "Download on the App Store",
    "floral": "Floral",
    "wood": "Woods & Mosses",
    "animal": "Leather & Animalic",
    "meta": "An experiment in words and senses.",
    "drink": "Tea & Drinks",
    "spice": "Spices",
    "material": "Objects & Materials",
    "fruit": "Vegetables & Fruits",
    "green": "Greens & Herbs",
    "resin": "Resins & Balsams",
    "gourmand": "Gourmand",
    "citrus": "Citrus",
    "whiteFloral": "White Floral"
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
const bottle = document.querySelector('#bottle');
const announcement = document.querySelector('#slide-announcement');
const dots = [...document.querySelectorAll('[data-slide]')];
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
let currentSlide = 0;
let language;
let transitionLayers = [];
let transitionAnimations = [];
let rotationTimer;
let renderVersion = 0;
let hasRenderedExample = false;
const artworkCache = new Map();

function loadArtwork(source) {
  if (!artworkCache.has(source)) {
    const image = new Image();
    const ready = new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        image.src = '';
        reject(new Error('Artwork image timed out'));
      }, 4000);
      image.src = new URL(source, `${location.origin}/`).href;
      image.decode().then(() => resolve(image), reject).finally(() => clearTimeout(timer));
    });
    artworkCache.set(source, ready);
    ready.catch(() => artworkCache.delete(source));
  }
  return artworkCache.get(source);
}

function fallbackArtwork(content, theme) {
  const colors = content.portions.map(portion => {
    const note = scentNotes[portion.note];
    return note[`${theme}P3`] || note[theme];
  });
  return `radial-gradient(ellipse at 20% 15%, ${colors[0]}, transparent 75%), linear-gradient(140deg, ${colors.join(', ')})`;
}

function animateBottleChange() {
  transitionAnimations.forEach(animation => animation.cancel());
  transitionLayers.forEach(layer => layer.remove());
  transitionAnimations = [];
  transitionLayers = [];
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
    fade.finished.then(() => outgoing.remove(), () => outgoing.remove());
  }
}

function populateExample(panel, example) {
  const content = example.copy[language];
  const copy = translations[language];
  panel.querySelector('blockquote p').textContent = content.expression;
  panel.querySelector(':scope > p').textContent = content.interpretation;

  const list = panel.querySelector('ul');
  list.replaceChildren(...content.portions.map(portion => {
    const note = scentNotes[portion.note];
    const row = document.createElement('li');
    row.style.setProperty('--note-light', note.lightP3 || note.light);
    row.style.setProperty('--note-dark', note.darkP3 || note.dark);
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

  const source = panel.querySelector('cite');
  source.textContent = content.source || '';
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

async function renderExample(announce = false, animate = false) {
  const version = ++renderVersion;
  const example = examples[currentSlide];
  const content = example.copy[language];
  const theme = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
  const source = theme === 'light' ? content.lightArtwork : content.artwork;
  let artwork = fallbackArtwork(content, theme);
  // First paint is immediate; later slides retain their complete old artwork
  // until the new image has decoded.
  if (hasRenderedExample) {
    try { artwork = `url("${(await loadArtwork(source)).src}")`; } catch { /* Keep the local palette if loading fails. */ }
    if (version !== renderVersion) return;
  }
  if (animate && !motionPreference.matches) {
    animateBottleChange();
    examplePanel.getAnimations().forEach(animation => animation.cancel());
    examplePanel.animate([{ opacity: .35 }, { opacity: 1 }], { duration: 320, easing: 'ease-out' });
  }
  carousel.style.setProperty('--artwork', artwork);
  populateExample(examplePanel, example);
  content.portions.forEach((portion, index) => {
    const note = scentNotes[portion.note];
    carousel.style.setProperty(`--scent-${index + 1}-light`, note.lightP3 || note.light);
    carousel.style.setProperty(`--scent-${index + 1}-dark`, note.darkP3 || note.dark);
  });

  // Match the native glow's weighted angular palette and wraparound seam.
  const portions = content.portions;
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
    announcement.textContent = `Example ${currentSlide + 1} of ${examples.length}`;
  }
  if (!hasRenderedExample) {
    hasRenderedExample = true;
    try {
      const ready = await loadArtwork(source);
      if (version !== renderVersion) return;
      carousel.style.setProperty('--artwork', `url("${ready.src}")`);
    } catch { /* The first-paint palette is also the offline fallback. */ }
  }
  if (version !== renderVersion) return;
  // Warm just the neighboring slides in the selected language and appearance.
  for (const offset of [1, -1]) {
    const neighbor = examples[(currentSlide + offset + examples.length) % examples.length].copy[language];
    loadArtwork(theme === 'light' ? neighbor.lightArtwork : neighbor.artwork).catch(() => {});
  }
}

function setLanguage(nextLanguage) {
  language = nextLanguage;
  const copy = translations[language];
  document.documentElement.lang = language;
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const text = copy[element.dataset.i18n];
    if (element.dataset.i18n === 'welcome') {
      const ending = text.match(/[^，,]+$/)[0].trim();
      const span = document.createElement('span');
      span.textContent = ending;
      element.replaceChildren(text.slice(0, -ending.length), span);
    } else {
      element.textContent = text;
    }
  });
  const downloadBadge = document.querySelector('#availability img');
  downloadBadge.src = `/assets/app-store-${language}.svg`;
  downloadBadge.alt = copy.download;
  document.querySelector('#privacy-policy').href = `/privacy/${language}.html`;
  languagePicker.value = language;
  document.querySelectorAll('meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]').forEach(meta => {
    meta.content = copy.meta;
  });
  document.querySelectorAll('meta[property="og:image:alt"], meta[name="twitter:image:alt"]').forEach(meta => {
    meta.content = copy.shareImageAlt;
  });
  document.querySelector('meta[property="og:locale"]').content = copy.locale;
  const url = new URL(location.href);
  url.pathname = `/${language}/`;
  url.searchParams.delete('lang');
  history.replaceState(null, '', url);
  const canonical = new URL(url.pathname, document.querySelector('link[hreflang="x-default"]').href).href;
  document.querySelector('link[rel="canonical"]').href = canonical;
  document.querySelector('meta[property="og:url"]').content = canonical;
  announcement.textContent = '';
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
document.addEventListener('appearancechange', () => {
  syncAppearance();
  renderExample(false, true);
});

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

// Legacy query links take priority over language paths and browser preferences.
function syncLanguage() {
  const requestedLanguage = new URLSearchParams(location.search).get('lang');
  setLanguage(resolveLanguage(requestedLanguage)
    || resolveLanguage(location.pathname.split('/')[1])
    || (navigator.languages || [navigator.language]).map(resolveLanguage).find(Boolean) || 'en');
}
syncLanguage();
window.addEventListener('languagechange', syncLanguage);
languagePicker.addEventListener('change', () => {
  setLanguage(languagePicker.value);
});

let exampleWidth;
new ResizeObserver(([entry]) => {
  if (entry.contentRect.width === exampleWidth) return;
  exampleWidth = entry.contentRect.width;
  sizeExamples();
}).observe(examplePanel);
document.fonts.ready.then(sizeExamples);
