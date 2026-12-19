# Paano gamitin

1. Buksan ang `README.md` at sagutan ang part na **1. Projects** (at iba pa, kung gusto mo).
2. Magbukas ng chat sa AI (dito, o bago).
3. Kopyahin ang **prompt** sa ibaba, tapos i-paste ang mga sagot mo sa dulo.
4. Kung bagong chat, i-attach din ang kasalukuyang `js/projects-data.js`.
5. I-save ang ibibigay na code bilang `js/projects-data.js`.
6. Ilagay ang screenshots sa `images/projects/<key>/`, tapos i-refresh ang browser.

## Prompt (kopyahin lahat)

```text
Tulungan mo akong punan ang js/projects-data.js ng portfolio ko gamit ang mga sagot ko sa ibaba.

Mga patakaran:
- Gamitin lang ang impormasyong ibinigay ko. Huwag mag-imbento ng features, numero, client, o tools.
- Kung may kulang o malabo, tanungin mo muna ako. Kung wala talaga, huwag isama ang field.
- Isulat sa simple at natural na English, first person, walang pambobola.
- Overview: 2 maikling talata. Features: bullet bawat isa. Highlights: 2 hanggang 3.
- Ibigay ang buong projects-data.js, handang i-paste. Isama ang mga dating entry na hindi ko binago.

Format ng bawat entry:

window.PROJECTS = {
  'key-ng-project': {
    client: { name: '', meta: '', logo: '' },
    thumb: '',
    visit: '',
    images: ['1.jpg', '2.jpg'],
    note: '',
    overview: ['', ''],
    features: [''],
    highlights: [''],
    builtWith: { 'Frontend': '', 'Backend & Infrastructure': '', 'AI': '', 'Integrations': '' }
  }
};

Ang key ay ang title ng project: maliliit na letra, "-" kapalit ng space at simbolo
(hal. "Which AI?" -> 'which-ai'). Dapat tugma ito sa title na nasa home page ko.

Kung bago ang project (wala pa sa home page), ibigay mo rin ang row na idadagdag
sa Projects section ng index.html.

ANG MGA SAGOT KO:
(i-paste dito)
```

## Kung may hindi gumana

| Problema | Tingnan |
|---|---|
| Walang lumalabas na detalye | Tugma ba ang key sa title? Nauuna ba ang `projects-data.js` sa `projects.js`? |
| Nawala lahat ng laman ng project pages | Baka may kulang na `,` `'` o `}`. Pindutin ang F12 at tingnan ang Console. |
| May apostrophe sa text (hal. `client's`) | Gumamit ng `"client's"` o `'client\'s'`. |
| Sirang image | Tugma ba ang folder at filename, pati `.jpg` o `.png`? |