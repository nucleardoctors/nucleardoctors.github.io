#!/usr/bin/env python3
"""Génère les flux RSS du portail (feed.xml en français, feed-en.xml en anglais).

Usage : python3 veille-mn/build_feed.py

La date d'une entrée est celle de son arrivée dans le flux, pas celle du document
ni le champ `added` : Slack ignore toute entrée plus ancienne que la dernière lue,
et une fiche peut être fusionnée sur main bien après son `added`. Chaque date est unique :
selon son support, l'app RSS de Slack refuse un flux valide qui contient des dates en double.
Ces dates sont conservées dans data/feed-dates.json, une clé par `id` + `added`.
Changer le `added` d'une fiche (nouvelle version du document) la republie donc ;
modifier son texte sans toucher à `added` la corrige sans la republier.
"""
import json
import re
from datetime import datetime, timedelta, timezone
from email.utils import format_datetime
from pathlib import Path
from urllib.parse import quote
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parent
SITE = 'https://nucleardoctors.github.io/veille-mn/'
MAX_ENTRIES = 50

FEEDS = {
    'fr': {
        'file': 'feed.xml',
        'title': 'TOOL GAËL – Veille en médecine nucléaire',
        'description': 'Nouvelles fiches du portail : guidelines, directives et documents de médecine nucléaire. '
                       'Résumés générés automatiquement, à valider avant toute application clinique.',
        'action': "Ce qu'il faut faire désormais :",
        'source': 'Ouvrir la source',
        'access': {'abstract': "Résumé basé sur l'abstract seul", 'title': 'Fiche basée sur le titre seul'},
    },
    'en': {
        'file': 'feed-en.xml',
        'title': 'TOOL GAËL – Nuclear medicine monitoring',
        'description': 'New portal entries: nuclear medicine guidelines, directives and documents. '
                       'Summaries are generated automatically and must be validated before any clinical use.',
        'action': 'What to do from now on:',
        'source': 'Open source',
        'access': {'abstract': 'Summary based on abstract only', 'title': 'Entry based on title only'},
    },
}


def text(value):
    """Échappe pour XML/HTML et retire les caractères de contrôle interdits en XML."""
    return escape(re.sub(r'[\x00-\x08\x0b\x0c\x0e-\x1f]', '', value), {'"': '&quot;'})


def guid(item):
    return f"{item['id']}@{item['added']}"


def update_dates(items, path):
    """Attribue une date de parution, unique, aux fiches encore absentes du flux."""
    dates = json.loads(path.read_text(encoding='utf-8'))
    new = [guid(i) for i in items if guid(i) not in dates]
    if new:
        # Une seconde d'écart entre les entrées, la première fiche du fichier étant la plus récente,
        # et toutes postérieures à la dernière entrée publiée.
        now = datetime.now(timezone.utc).replace(microsecond=0)
        last = max(map(datetime.fromisoformat, dates.values()))
        newest = max(now, last + timedelta(seconds=len(new)))
        for n, key in enumerate(new):
            dates[key] = (newest - timedelta(seconds=n)).isoformat()
        path.write_text(json.dumps(dates, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    return dates, len(new)


def entry(item, date, lang):
    c = FEEDS[lang]
    link = f"{SITE}?lang={lang}&fiche={quote(item['id'], safe='')}"
    html = [f"<p>{text(item['summary'][lang])}</p>",
            f"<p><strong>{c['action']}</strong> {text(item['action'][lang])}</p>"]
    if item['access'] in c['access']:
        html.append(f"<p><em>{c['access'][item['access']]}</em></p>")
    html.append(f"<p>{text(item['source'])}, {text(item['date'])} · "
                f"<a href=\"{text(item['url'])}\">{c['source']}</a></p>")
    return f"""  <item>
   <title>{text(item['title'][lang])}</title>
   <link>{text(link)}</link>
   <guid isPermaLink="false">{text(guid(item))}</guid>
   <pubDate>{format_datetime(date, usegmt=True)}</pubDate>
   <description>{escape(''.join(html))}</description>
  </item>"""


def build(entries, lang):
    c = FEEDS[lang]
    body = '\n'.join(entry(item, date, lang) for date, item in entries)
    # Date de la dernière entrée, et non l'heure du passage : sans nouveauté, le fichier ne change pas.
    built = format_datetime(entries[0][0], usegmt=True)
    return f"""<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
 <channel>
  <title>{text(c['title'])}</title>
  <link>{SITE}?lang={lang}</link>
  <description>{text(c['description'])}</description>
  <language>{lang}</language>
  <lastBuildDate>{built}</lastBuildDate>
  <atom:link href="{SITE}{c['file']}" rel="self" type="application/rss+xml"/>
{body}
 </channel>
</rss>
"""


def main():
    items = json.loads((ROOT / 'data/items.json').read_text(encoding='utf-8'))['items']
    dates, new = update_dates(items, ROOT / 'data/feed-dates.json')
    entries = [(datetime.fromisoformat(dates[guid(i)]).astimezone(timezone.utc), i) for i in items]
    entries.sort(key=lambda e: e[0], reverse=True)
    for lang, c in FEEDS.items():
        (ROOT / c['file']).write_text(build(entries[:MAX_ENTRIES], lang), encoding='utf-8')
    print(f'{new} nouvelle(s) entrée(s), {min(len(entries), MAX_ENTRIES)} dans chaque flux')


if __name__ == '__main__':
    main()
