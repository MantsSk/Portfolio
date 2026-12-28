# Portfelio svetainė

Statinė svetainė: lietuviška `index.html` ir angliška `en/index.html`. Nieko diegti nereikia, atidarykite `index.html` naršyklėje.

## Ką keisti

- **Tekstai ir kontaktai:** failas `build.py` (viršuje `EMAIL`, `PHONE`, `SITE_URL`). Pakeitę paleiskite `python3 build.py`.
- **Spalvos:** `assets/site.css` pirmosios eilutės. Svetainė sąmoningai visada šviesi.
- **Darbų sąrašas:** `build.py`, sąrašai `web` ir `games` abiejose kalbose. Kiekvieno darbo gale yra jo vaizdų užrašai: kiek užrašų, tiek vaizdų.
- **Pirmo ekrano koliažas:** `PILE` failo `build.py` viršuje. Kiekviena nuotrauka veda prie savo darbo.
- **Nuotraukos:** `assets/img/`. Svetainių ir programų vaizdai vadinasi `aid-1.webp` (1600×1000) ir `aid-1m.webp` (tas pats ekranas telefone, 600×1299), žaidimų – `rush-0.webp` (1600×900). Jei darbas neturi telefono vaizdų, įrašykite jį į `NO_PHONE`.
  „Dodgeball Rush“ kadrai yra iš `DodgeballRush_StoreMedia_2026-12-28`.

## Testai

```sh
npm install && npx playwright install chromium
npm test
```

## Paskelbimas

Svetainė statinė, tinka bet kuris serveris. „GitHub Pages“: repozitorijos **Settings → Pages**, šaka `main`, aplankas `/ (root)`.
Jei adresas pasikeis, įrašykite naują į `SITE_URL` (`build.py`) ir paleiskite `python3 build.py`, kad veiktų nuorodų peržiūros.

Šriftai Geist ir Geist Mono platinami pagal SIL Open Font License (`assets/fonts/`).
