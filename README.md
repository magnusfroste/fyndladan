# Fyndlådan

Arkeologiska fynd från Norden 800–1500. Historia åk 4–6.
15 fynd i tre nivåer, alla scener ritade i kod (SVG), förinspelat ljud (omni),
ingen inloggning, inga länkar ut.

Live: https://fyndladan.shipholm.dev/

## Varför den finns

Katalogen hade ingen app i historia för åk 4–6, trots att ämnet har ett tydligt
centralt innehåll om Nordens kulturmöten, kristnandet och historiska källor.
Fyndlådan tränar just källanvändning: barnet möter ett fynd, tidsbestämmer det
och läser vad det berättar.

## Nivåer

1. **Fyndet** – runsten, arabiska silvermynt, kogg, kloster, våg med vikter.
2. **Tiden** – vikingatid 800–1050, tidig medeltid 1050–1300, sen medeltid 1300–1500.
3. **Berättelsen** – vad fyndet säger om kristnande, kungamakt, Hansan och pilgrimsfärder.

## Källor

Fakta är hämtade från Historiska museet och Skolverkets kursplan i historia för åk 4–6.
Röst: OmniVoice (CC BY-NC), förinspelad som mp3 i `public/ljud/`.

## Verktyg

- `verify.cjs` – kontrollerar uppgifter, mp3-täckning och att Lgr22-citaten är ordagranna.
- `mp3.py` – genererar rösten (kräver `SHIPHOLM_API_KEY`).
- `gor_ikon.py` – ikoner och og-bild.
