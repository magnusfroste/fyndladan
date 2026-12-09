# Fyndlådan – koncept

**Mål (en sak):** barnet ska kunna läsa ett arkeologiskt fynd som en historisk källa – känna igen det, tidsbestämma det och säga vad det berättar om livet i Norden 800–1500.

**Målgrupp:** historia åk 4–6 (9–11 år). Fungerar från åk 4; texten är kort och frågan läses upp.

**Kärnmekanik (touch först):** ett fynd ritas i mitten, en fråga och tre kort. Ett tryck = ett svar. Rätt svar ger en stjärna (första försöket) och en förklaring som läses upp. Ett fel svar ger en ledtråd och barnet provar igen – stjärnan kommer bara när första svaret är rätt; efter två fel pulserar rätt kort och förklaringen visas och läses upp. "Nästa" får egen rad under korten.

**Session:** 15 fynd i tre nivåer – Fyndet (vad är det?), Tiden (vilken period?) och Berättelsen (vad säger fyndet?). Cirka 4–6 minuter.

**Belöning barnet kan berätta om:** "Jag hittade en silverskatt med arabiska mynt – den visar att vikingarna handlade ända bort mot Irak."

**Vad barnet lär:** arkeologiska fynd som källa; vikingatid, tidig och sen medeltid; kristnande, kungamakt, Hansan och pilgrimsfärder som kulturmöten.

**Lgr22 (historia åk 4–6), ordagrant:**
1. "Nordens kulturmöten med andra delar av världen genom vikingars resor och medeltidens handelssystem."
2. "Statsbildning och kristendomens etablerande i Norden samt konsekvenser av dessa förändringar."
3. "Vad historiska källor är, till exempel arkeologiska fynd, texter, muntliga berättelser och digitalt material, och hur de kan användas för att ge kunskaper om det förflutna."

**Varför iPad:** allt ritas i SVG i en enda skärm, tre kort med minst 72 px höjd, ingen scroll, ingen inloggning, röst som mp3 (omni) med text kvar på skärmen när ljudet är av.

## Testplan (mätbart)
- 1024×768, 768×1024, 390×844, 1440×900: `scrollHeight-innerHeight == 0` och `scrollWidth-innerWidth == 0` efter start.
- Hela sessionen spelas med `Input.dispatchTouchEvent`: 15 uppgifter, stjärnor räknas, förklaring visas, nivå- och slutskärm fungerar.
- Varje synlig knapp ≥ 72 px hög (44 px absolut golv).
- `grep -c speechSynthesis` = 0; varje replik appen säger finns som mp3 och faktiskt begärs (`performance.getEntriesByType('resource')`).
- Kotten-hörnet tomt i start-, spel- och slutskeende.
- Fakta kontrollerade mot Historiska museet och Skolverkets kursplan; källor angivna i appen.

## Validering (go/no-go)
Delegeringsverktyget finns inte i den här cron-sessionen, så valideringen gjordes som en hård egen granskning mot de tre frågorna:
(a) **Spelar ett barn frivilligt 5 minuter?** Ja – fyndet är en gåta, tre kort är snabba att trycka, och varje svar ger en ny berättelse. Risken är att nivå 2 (tre tidsperioder) känns torr; därför bär förklaringen alltid en konkret detalj (Gjermundbu, Sigtuna 995, landslagen 1350).
(b) **Träffar det ett verkligt kunskapskrav?** Ja – tre centrala innehållspunkter i HI.4-6, och mekaniken är just "använd fyndet som källa", inte årtalsquiz.
(c) **Teknisk risk?** Låg – statisk app, SVG i kod, inga tredjepartsresurser förutom kotten.js, röst via förgenererade mp3.
**Beslut: GO.**
