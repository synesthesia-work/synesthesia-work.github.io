#!/usr/bin/env python3
"""Export the app's bundled policy as static, script-free multilingual web pages."""
import argparse
import html
import json
import re
from functools import partial
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('source', type=Path, help='Path to the app’s PrivacyPolicy.json')
parser.add_argument('--output', type=Path, default=ROOT / 'privacy')
args = parser.parse_args()
OUTPUT = args.output
LABELS = {'en': 'English', 'zh-Hans': '简体中文', 'zh-Hant': '繁體中文'}
POLICIES = json.loads(args.source.read_text())
CSS = '''
:root { color-scheme: light dark; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
body { max-width: 44rem; margin: auto; padding: 2rem 1.25rem 4rem; line-height: 1.75; overflow-wrap: anywhere; }
nav { display: flex; flex-wrap: wrap; gap: 1rem; margin-bottom: 2rem; }
a { color: light-dark(#0057b8, #8cc3ff); text-underline-offset: .2em; }
h1 { font-size: 2rem; line-height: 1.3; } h2 { font-size: 1.2rem; margin-top: 2rem; line-height: 1.4; }
.date { color: light-dark(#595959, #b8b8b8); } p { margin: .8rem 0; }
'''
def web_escape(text, *, language, quote=True):
    # Web prose uses explicit spacing; the native app keeps its original text.
    if language.startswith('zh'):
        text = re.sub(r'([\u3400-\u9fff\uf900-\ufaff])([A-Za-z0-9])', r'\1 \2', text)
        text = re.sub(r'([A-Za-z0-9])([\u3400-\u9fff\uf900-\ufaff])', r'\1 \2', text)
    return html.escape(text, quote=quote)


def web_body(text, *, language):
    escaped = web_escape(text, language=language)
    return escaped.replace('i@synesthesia.work', '<a href="mailto:i@synesthesia.work">i@synesthesia.work</a>')


OUTPUT.mkdir(parents=True, exist_ok=True)
for language, policy in POLICIES.items():
    esc = partial(web_escape, language=language)
    links = ' '.join(f'<a href="{code}.html" lang="{code}" hreflang="{code}"'
                     f'{" aria-current=\"page\"" if code == language else ""}>{label}</a>'
                     for code, label in LABELS.items())
    sections = '\n'.join(f'<section><h2>{esc(s["title"])}</h2><p>{web_body(s["body"], language=language)}</p></section>'
                         for s in policy['sections'])
    document = f'''<!doctype html>
<html lang="{language}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="{esc(policy['introduction'], quote=True)}">
<title>{esc(policy['title'])} | Synesthesia</title><style>{CSS}</style></head>
<body><nav aria-label="Language">{links}</nav><main>
<h1>{esc(policy['title'])}</h1>
<p class="date">{esc(policy['updated'])}</p><p>{esc(policy['introduction'])}</p>
{sections}
</main></body></html>
'''
    (OUTPUT / f'{language}.html').write_text(document)
# The default URL serves the complete English policy, without a redirect or JavaScript.
(OUTPUT / 'index.html').write_text((OUTPUT / 'en.html').read_text())
print(f'Exported {len(POLICIES)} languages to {OUTPUT}')
