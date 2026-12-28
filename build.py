#!/usr/bin/env python3
"""Builds index.html and en/index.html. Edit texts here, then run: python3 build.py"""
from html import escape as e
from math import asin, cos, pi, sin, sqrt
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).parent

# ---- Contact details: change them here, both languages follow. Empty values are left out.
NAME = "Mantas Skara"
EMAIL = "mantas.skara@gmail.com"
PHONE = ""
SITE_URL = "https://mantssk.github.io/Portfolio/"  # the public address with a slash at the end; used for link previews

STEAM = "https://store.steampowered.com/app/4850830"
STUDIO = "https://mantssk.github.io/nesteddreams-studio/"

# web and games: (key, name, text, link, link label, captions). One caption per picture: assets/img/KEY-1.webp, KEY-2.webp...
# Each web picture has a phone version KEY-1m.webp, except for the keys in NO_PHONE.
NO_PHONE = {"cut"}
# Pictures piled up in the first screen, bottom to top. Each one leads to its project.
PILE = ["aid-1", "rush-3", "len-1", "nd-1m"]
T = {
    "lt": dict(
        title="Mantas Skara: kuriu svetaines ir žaidimus", desc="Programuotojas iš Lietuvos. Kuriu svetaines, programas ir žaidimus. Pažiūrėkite, ką esu padaręs.",
        nav=[("#darbai", "Svetainės"), ("#zaidimai", "Žaidimai"), ("#moku", "Ką moku"), ("#kontaktai", "Kontaktai")], other=("en/", "en", "English"), skip="Pereiti prie darbų",
        h1="Kuriu svetaines ir žaidimus.",
        lead="Esu Mantas Skara, programuotojas iš Lietuvos. Kuriu svetaines, programas ir žaidimus, taip pat sutvarkau tai, kas jau padaryta, bet veikia prastai.",
        cta="Parašyti man", see="Pažiūrėti darbus",
        work="Svetainės ir programos", on_phone="Kaip tai atrodo telefone",
        web=[("aid", "AIDemija", "Mokymosi svetainė, kurioje žmonės išmoksta naudotis „ChatGPT“, „Claude“ ir „Python“. Joje yra pamokos, paskyros ir mokėjimai. Ruošiu paleidimui.", "", "", ["Pradžios puslapis", "Kursų sąrašas", "Pamoka"]),
             ("len", "Kalėdų lenktynės", "Viktorina visai šeimai. Kiekvienas žaidžia savo telefonu, o atsakyti galima ir balsu.", "", "", ["Lenktynių trasa", "Veikėjo pasirinkimas", "Teisingas atsakymas"]),
             ("nd", "Nested Dreams", "Mano žaidimų studijos svetainė.", STUDIO, "Atidaryti svetainę", ["Žaidimo pristatymas", "„Unity“ įrankio pristatymas"]),
             ("rec", "Receptura", "Įmetate receptą, susidėliojate savaitės meniu, o pirkinių sąrašas susidaro pats.", "", "", ["Pirkinių sąrašas", "Savaitės meniu", "Receptai"]),
             ("cut", "TinyCutOpus", "Vaizdo įrašų redaktorius kompiuteriui, kuris pats sukuria subtitrus.", "", "", ["Subtitro redagavimas", "Subtitrų stiliai"])],
        play="Žaidimai",
        games=[("rush", "Dodgeball Rush", "Kvadrato žaidimas su „Unity“, kurį vienu ekranu gali žaisti iki keturių draugų. „Steam“ pasirodys 2027 m. vasario 2 d.", STEAM, "Žiūrėti „Steam“", ["Rungtynės salėje su Lietuvos vėliava", "Kamuolys lekia paplūdimio aikštelėje", "Žaidėjai mėto kamuolius mokyklos kieme", "Žaidėjas pagauna kamuolį", "Keturi žaidėjai viename ekrane", "Metimas oranžerijoje"]),
               ("crowd", "Stadium Crowd", "„Unity“ įrankis, kuris pripildo tribūnas gyvų žiūrovų. Ruošiu „Asset Store“ parduotuvei.", "", "", ["Tribūnos po įvarčio", "Pilnas stadionas per rungtynes", "Dviejų komandų sirgaliai", "Telefonų švieselės tamsoje", "Piešinys iš kortelių"])],
        prev="Ankstesnis vaizdas", next="Kitas vaizdas",
        can="Ką moku",
        skills=[("Svetainės ir programos", "Nuo vieno puslapio iki sistemos su paskyromis ir mokėjimais. Dažniausiai su „Python“, „Django“ ir „JavaScript“."),
                ("Žaidimai ir 3D", "Darbas su „Unity“ ir C#: nuo pirmo bandymo iki „Steam“ puslapio."),
                ("Taisymas ir testavimas", "Randu, kas neveikia, sutvarkau ir patikrinu automatiniais testais."),
                ("Dirbtinis intelektas", "Pritaikau jį ten, kur jis sutaupo laiko.")],
        contact="Kuo galiu padėti?", contact_p="Trumpai papasakokite, ko reikia. Jei jau turite svetainę, atsiųskite jos nuorodą. Jei susipažinome „Facebook“, galite tiesiog parašyti ten.",
        subject="Dėl darbo", body="Sveiki,\n\nKo reikia: \nSvetainė, jei jau yra: \nIki kada reikėtų: \n",
        mail="Rašyti laišką", copy="Kopijuoti adresą", copied="Nukopijuota", copy_no="Pažymėkite ir nukopijuokite"),
    "en": dict(
        title="Mantas Skara: I make websites and games", desc="A programmer in Lithuania. I build websites, apps and games. Have a look at what I’ve made.",
        nav=[("#darbai", "Websites"), ("#zaidimai", "Games"), ("#moku", "What I do"), ("#kontaktai", "Contact")], other=("../", "lt", "Lietuviškai"), skip="Skip to the work",
        h1="I make websites and games.",
        lead="I’m Mantas Skara, a programmer in Lithuania. I build websites, apps and games, and I fix ones that aren’t working well.",
        cta="Write to me", see="See my work",
        work="Websites and apps", on_phone="How it looks on a phone",
        web=[("aid", "AIDemija", "A learning site where people in Lithuania learn to use ChatGPT, Claude and Python. It has lessons, accounts and payments. Getting it ready to launch.", "", "", ["Home page", "List of courses", "A lesson"]),
             ("len", "Christmas Race", "A quiz for the whole family. Everyone plays on their own phone and can answer out loud, too.", "", "", ["The race track", "Choosing a character", "A correct answer"]),
             ("nd", "Nested Dreams", "The site of my game studio.", STUDIO, "Open the site", ["The game", "The Unity tool"]),
             ("rec", "Receptura", "Drop in a recipe, plan the week’s meals, and the shopping list writes itself.", "", "", ["Shopping list", "Weekly menu", "Recipes"]),
             ("cut", "TinyCutOpus", "A desktop video editor that writes the subtitles for you.", "", "", ["Editing a subtitle", "Subtitle styles"])],
        play="Games",
        games=[("rush", "Dodgeball Rush", "A dodgeball game made in Unity, for up to four friends on one screen. Coming to Steam on 2 February 2027.", STEAM, "View on Steam", ["A match in a gym with the Lithuanian flag", "A ball flying across a beach court", "Players throwing balls in a schoolyard", "A player catching the ball", "Four players on one screen", "A throw in the greenhouse"]),
               ("crowd", "Stadium Crowd", "A Unity tool that fills the stands with lively spectators. Getting it ready for the Asset Store.", "", "", ["The stands after a goal", "A full stadium during a match", "Fans of two teams", "Phone lights in the dark", "A picture made of cards"])],
        prev="Previous picture", next="Next picture",
        can="What I do",
        skills=[("Websites and apps", "From a single page to a system with accounts and payments. Mostly with Python, Django and JavaScript."),
                ("Games and 3D", "Unity and C#, from the first prototype to the Steam page."),
                ("Fixing and testing", "I find what’s broken, fix it and check it with automated tests."),
                ("AI", "I use it where it saves time.")],
        contact="How can I help?", contact_p="Tell me briefly what you need. If you already have a site, send me the link. If we met on Facebook, just message me there.",
        subject="About a project", body="Hello,\n\nWhat I need: \nMy site, if there is one: \nNeeded by: \n",
        mail="Write an email", copy="Copy the address", copied="Copied", copy_no="Select and copy it"),
}


def ball():
    """The dodgeball behind the pile of pictures: grip dots spread over a sphere."""
    dots = ""
    for i in range(420):
        y = 1 - 2 * (i + .5) / 420
        a, r = i * pi * (3 - sqrt(5)), sqrt(1 - y * y)
        x, z = r * cos(a), r * sin(a)
        if z > .12:
            d = sqrt(x * x + y * y)
            turn = 0 if d < .001 else (90 - asin(x / d) * 180 / pi) * (1 if y > 0 else -1)
            dots += f'<ellipse cx="{200 + 176 * x:.1f}" cy="{200 + 176 * y:.1f}" rx="{8.2 * z:.1f}" ry="8.2" transform="rotate({turn:.0f} {200 + 176 * x:.1f} {200 + 176 * y:.1f})"/>'
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><circle cx="200" cy="200" r="186" fill="#ff6b4a" stroke="#1c1210" stroke-width="12"/><g fill="#e2492a">{dots}</g></svg>'


ARROW = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="%s"/></svg>'


def show(t, kind, key, name, captions, img, eager=False, thumbs=False):
    """A slideshow of one project. On phones the web projects use their phone screenshots."""
    files = [(f"{key}-{i}", c) for i, c in enumerate(captions, 1 if kind == "web" else 0)]
    phones = kind == "web" and key not in NO_PHONE
    slides = ""
    for i, (f, c) in enumerate(files):
        pic = f'<img src="{img}/{f}.webp" {size(f)} alt="{e(name)}: {e(c)}"{"" if eager and not i else " loading=lazy"}>'
        if phones:
            pic = f'<picture><source media="(max-width:700px)" srcset="{img}/{f}m.webp" {size(f + "m")}>{pic}</picture>'
        slides += f'<li data-c="{e(c)}">{pic}</li>'
    if phones:
        slides += f'<li class="phones" data-c="{e(t["on_phone"])}">' + "".join(f'<img src="{img}/{f}m.webp" {size(f + "m")} alt="{e(name)}: {e(x)}" loading="lazy">' for f, x in files) + "</li>"
    small = "".join(f'<button aria-label="{e(c)}"{"" if i else " aria-current=true"}><img src="{img}/{f}.webp" {size(f)} alt="" loading="lazy"></button>' for i, (f, c) in enumerate(files)) if thumbs else ""
    return f"""<div class="show {kind}{'' if phones or kind != 'web' else ' wide'}" role="group" aria-roledescription="carousel" aria-label="{e(name)}"><div class="stage"><ul class="track" tabindex="0">{slides}</ul></div>
<div class="bar"><p class="now" aria-live="polite"></p><div class="arrows"><button class="prev" aria-label="{e(t['prev'])}">{ARROW % 'M15 5l-7 7 7 7'}</button><button class="next" aria-label="{e(t['next'])}">{ARROW % 'M9 5l7 7-7 7'}</button></div></div>{f'<div class="thumbs">{small}</div>' if thumbs else ''}</div>"""


def item(t, kind, project, img, eager=False):
    key, name, text, link, label, captions = project
    go = f'<a class="btn" href="{link}">{e(label)}</a>' if link else ""
    return f'<article class="item" id="{key}">{show(t, kind, key, name, captions, img, eager)}<div class="about"><h3>{e(name)}</h3><p>{e(text)}</p>{go}</div></article>\n'


def index(lang):
    t, up = T[lang], "" if lang == "lt" else "../"
    home = "" if lang == "lt" else "en/"
    img = f"{up}assets/img"
    rush = t["games"][0]
    names = {p[0]: p[1] for p in t["web"] + t["games"]}
    pile = "".join(f'<a href="#{f.split("-")[0]}" class="p{i}"><img src="{img}/{f}.webp" {size(f)} alt="{e(names[f.split("-")[0]])}"></a>' for i, f in enumerate(PILE, 1))
    mailto = e(f"mailto:{EMAIL}?subject={quote(t['subject'])}&body={quote(t['body'])}")
    og = f'<meta property="og:image" content="{SITE_URL}assets/img/og-{lang}.png"><meta property="og:url" content="{SITE_URL}{home}"><link rel="canonical" href="{SITE_URL}{home}">' if SITE_URL else ""
    lang_link = f'<a class="lang" href="{t["other"][0]}index.html" lang="{t["other"][1]}" hreflang="{t["other"][1]}">{t["other"][2]}</a>'
    return f"""<!DOCTYPE html>
<html lang="{lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(t['title'])}</title><meta name="description" content="{e(t['desc'])}">
<meta property="og:title" content="{e(t['title'])}"><meta property="og:description" content="{e(t['desc'])}"><meta property="og:type" content="website">{og}
<link rel="alternate" hreflang="{t['other'][1]}" href="{t['other'][0]}index.html"><link rel="icon" href="{up}assets/icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="{up}assets/base.css"><link rel="stylesheet" href="{up}assets/site.css"><script>document.documentElement.className = "js"</script></head><body>
<a class="skip" href="#darbai">{e(t['skip'])}</a>
<header class="hero"><nav><a class="me" href="#">{e(NAME)}</a>{''.join(f'<a href="{h}">{e(x)}</a>' for h, x in t['nav'])}{lang_link}</nav>
<div class="first"><div class="say"><h1>{e(t['h1'])}</h1><p>{e(t['lead'])}</p><div class="act"><a class="btn" href="#kontaktai">{e(t['cta'])}</a><a class="btn line" href="#darbai">{e(t['see'])}</a></div></div>
<div class="pile"><img class="ball" src="{img}/ball.svg" width="400" height="400" alt="">{pile}</div></div></header>
<main><section class="band" id="darbai"><div class="in"><h2>{e(t['work'])}</h2>{''.join(item(t, "web", p, img, not i) for i, p in enumerate(t['web']))}</div></section>
<section class="band games" id="zaidimai"><div class="in"><h2>{e(t['play'])}</h2><article class="rush" id="rush">{show(t, "game", "rush", rush[1], rush[5], img, thumbs=True)}<div class="card"><h3>{e(rush[1])}</h3><p>{e(rush[2])}</p><a class="btn" href="{rush[3]}">{e(rush[4])}</a></div></article>
{''.join(item(t, "game", p, img) for p in t['games'][1:])}</div></section>
<section class="band" id="moku"><div class="in"><h2>{e(t['can'])}</h2><ul class="can">{''.join(f'<li><h3>{e(a)}</h3><p>{e(b)}</p></li>' for a, b in t['skills'])}</ul></div></section></main>
<footer class="band foot" id="kontaktai"><div class="in"><div><h2>{e(t['contact'])}</h2><p>{e(t['contact_p'])}</p></div><div class="reach"><a class="mail" href="{mailto}">{e(EMAIL)}</a>{f'<a class="mail" href="tel:{e(PHONE)}">{e(PHONE)}</a>' if PHONE else ''}<div class="act"><a class="btn" href="{mailto}">{e(t['mail'])}</a><button class="btn line" id="copy" data-mail="{e(EMAIL)}" data-ok="{e(t['copied'])}" data-no="{e(t['copy_no'])}">{e(t['copy'])}</button></div></div></div></footer>
<script src="{up}assets/site.js"></script></body></html>
"""


# Pixel sizes of the pictures, so the page does not jump while they load.
def size(name):
    return 'width="%d" height="%d"' % ((600, 1299) if name.endswith("m") else (1600, 900) if name.startswith(("rush", "crowd")) else (1600, 1000))


if __name__ == "__main__":
    out = {"index.html": index("lt"), "en/index.html": index("en"), "assets/img/ball.svg": ball()}
    for path, text in out.items():
        (ROOT / path).write_text(text, encoding="utf-8")
    print("built:", ", ".join(out))
