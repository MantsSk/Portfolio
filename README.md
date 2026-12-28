# Portfelio svetainė

Statinė svetainė: lietuviška `index.html` ir angliška `en/index.html`. Nieko diegti nereikia, atidarykite `index.html` naršyklėje.

## Ką keisti

- **Tekstai ir kontaktai:** failas `build.py` (viršuje `EMAIL`, `PHONE`, `SITE_URL`). Pakeitę paleiskite `python3 build.py`.
- **Spalvos:** `assets/site.css` pirmosios eilutės. Svetainė sąmoningai visada šviesi.
- **Nauja svetainė ar programa:** `build.py`, sąrašas `web` abiejose kalbose. Pridėkite eilutę `("raktas", "Pavadinimas", "Aprašymas", "nuoroda", "Mygtuko tekstas")` ir dvi nuotraukas: `assets/img/raktas.webp` (kompiuteryje, 1600×1000) ir `raktas-m.webp` (telefone, 600×1299). Ji pati atsiras slideshow. Jei telefono vaizdo nėra, įrašykite raktą į `NO_PHONE` ir pridėkite antrą ekraną `raktas-2.webp` (1000×625).
- **Žaidimai:** sąrašas `games`. Eilutės gale yra vaizdų užrašai, nuotraukos vadinasi `rush-0.webp`, `rush-1.webp` ir t. t. (1600×900).
- **Pirmo ekrano koliažas:** `PILE` failo `build.py` viršuje. Kiekviena nuotrauka veda prie savo darbo.
- „Dodgeball Rush“ kadrai yra iš `DodgeballRush_StoreMedia_2026-12-28`.

## Testai

```sh
npm install && npx playwright install chromium
npm test
```

## Paskelbimas

Svetainė statinė, tinka bet kuris serveris. „GitHub Pages“: repozitorijos **Settings → Pages**, šaka `main`, aplankas `/ (root)`.
Jei adresas pasikeis, įrašykite naują į `SITE_URL` (`build.py`) ir paleiskite `python3 build.py`, kad veiktų nuorodų peržiūros.

Šriftai Geist ir Geist Mono platinami pagal SIL Open Font License (`assets/fonts/`).
