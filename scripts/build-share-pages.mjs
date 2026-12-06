import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve, join } from 'node:path';

// Run after Jekyll: node scripts/build-share-pages.mjs _site
const output = resolve(process.argv[2] || '_site');
const html = await readFile(join(output, 'index.html'), 'utf8');
const script = await readFile(join(output, 'app.js'), 'utf8');
const translationSource = script.match(/^const translations = (\{[\s\S]*?\n\});/);
if (!translationSource) throw new Error('Cannot find the translations object in app.js');
const translations = JSON.parse(translationSource[1]);
const origin = html.match(/<link rel="canonical" href="([^"]+)">/)[1];

for (const [language, copy] of Object.entries(translations)) {
  const url = new URL(`${language}/`, origin).href;
  const page = html
    .replace('<html lang="en">', `<html lang="${language}">`)
    .replace('href="/privacy/en.html"', `href="/privacy/${language}.html"`)
    .replace('data-i18n="privacy">Privacy Policy', `data-i18n="privacy">${copy.privacy}`)
    .replace('src="/assets/app-store-en.svg"', `src="/assets/app-store-${language}.svg"`)
    .replace('alt="Download on the App Store"', `alt="${copy.download}"`)
    .replaceAll(translations.en.meta, copy.meta)
    .replaceAll(translations.en.shareImageAlt, copy.shareImageAlt)
    .replace('property="og:locale" content="en_US"', `property="og:locale" content="${copy.locale}"`)
    .replace(`rel="canonical" href="${origin}"`, `rel="canonical" href="${url}"`)
    .replace(`property="og:url" content="${origin}"`, `property="og:url" content="${url}"`)
    .replace(' lang="en" selected>', ' lang="en">')
    .replace(`value="${language}" lang="${language}"`, `value="${language}" lang="${language}" selected`);
  await mkdir(join(output, language), { recursive: true });
  await writeFile(join(output, language, 'index.html'), page);
}
