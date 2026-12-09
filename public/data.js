/* Fyndlådan – arkeologiska fynd från Norden 800–1500. Historia åk 4–6.
 * Den enda sanningen för frågor, svar, förklaringar och röst.
 * Fakta: Historiska museet, Skolverkets kursplan historia 4–6. */
(function () {
  "use strict";

  var NIVAER = [
    { n: 1, titel: "Fyndet", intro: "Nivå ett. Fyndet. Arkeologerna har öppnat fyndlådan. Vad har de hittat?" },
    { n: 2, titel: "Tiden", intro: "Nivå två. Tiden. Titta på fyndet och välj rätt tid." },
    { n: 3, titel: "Berättelsen", intro: "Nivå tre. Vad kan fyndet berätta om livet förr?" }
  ];

  var U = [
    /* ---------- Nivå 1: vad är fyndet? ---------- */
    { niva: 1, ritning: "runsten",
      fraga: "Vad har arkeologerna grävt fram?",
      alt: ["En runsten", "En kvarnsten", "En gravhäll"], r: 0,
      forklaring: "En runsten restes ofta vid en väg eller en bro på 1000-talet. Tecknen kallas runor, och många stenar har ett kors." },

    { niva: 1, ritning: "silver",
      fraga: "Vad ligger i fyndlådan?",
      alt: ["Arabiska silvermynt", "Romerska guldmynt", "Svenska kopparmynt"], r: 0,
      forklaring: "Mynten är dirhamer, präglade i den islamiska världen. De kom hit med handel längs floder i öster, och på Gotland har man hittat tiotusentals." },

    { niva: 1, ritning: "kogg",
      fraga: "Vad är det här för fartyg?",
      alt: ["En kogg", "En fiskebåt", "En flotte"], r: 0,
      forklaring: "Koggen var Hansans breda fraktfartyg. Den lastade salt, sill och spannmål mellan städerna kring Östersjön och Nordsjön." },

    { niva: 1, ritning: "kloster",
      fraga: "Vilken byggnad har grävts fram?",
      alt: ["Ett kloster", "Ett kungaslott", "En marknadsplats"], r: 0,
      forklaring: "I klostret levde munkar eller nunnor. De bad, arbetade i trädgården och skrev av böcker för hand." },

    { niva: 1, ritning: "vag",
      fraga: "Vad är det här för redskap?",
      alt: ["En våg med vikter", "En smideshammare", "En kvarn"], r: 0,
      forklaring: "Med vågen vägdes silver. Under vikingatiden betalade man efter vikt, ofta med bitar av mynt och smycken." },

    /* ---------- Nivå 2: vilken tid? ---------- */
    { niva: 2, ritning: "langskepp",
      fraga: "Vilken tid är långskeppet från?",
      alt: ["Vikingatid 800–1050", "Tidig medeltid 1050–1300", "Sen medeltid 1300–1500"], r: 0,
      forklaring: "Långskeppet var smalt, snabbt och kunde gå på grunt vatten. Med det reste vikingarna till handelsplatser och på krigståg." },

    { niva: 2, ritning: "hjalm",
      fraga: "Vilken tid är hjälmen från?",
      alt: ["Vikingatid 800–1050", "Tidig medeltid 1050–1300", "Sen medeltid 1300–1500"], r: 0,
      forklaring: "Hjälmen med skydd runt ögonen bars av en krigare. Den enda nästan hela vikingahjälmen hittades på gården Gjermundbu i Norge." },

    { niva: 2, ritning: "kalk",
      fraga: "Vilken tid är kalken från?",
      alt: ["Vikingatid 800–1050", "Tidig medeltid 1050–1300", "Sen medeltid 1300–1500"], r: 1,
      forklaring: "Kalken av förgyllt silver användes vid mässan i kyrkan. Under 1100- och 1200-talen byggdes kyrkor av sten i nästan hela Norden." },

    { niva: 2, ritning: "handskrift",
      fraga: "Vilken tid är lagboken från?",
      alt: ["Vikingatid 800–1050", "Tidig medeltid 1050–1300", "Sen medeltid 1300–1500"], r: 2,
      forklaring: "Magnus Erikssons landslag skrevs på svenska omkring 1350. Den gällde i hela riket och ersatte landskapens egna lagar." },

    { niva: 2, ritning: "borg",
      fraga: "Vilken tid är borgen från?",
      alt: ["Vikingatid 800–1050", "Tidig medeltid 1050–1300", "Sen medeltid 1300–1500"], r: 2,
      forklaring: "Stenborgen med tjocka murar och torn byggdes under 1300-talet, när kungen och stormännen ville försvara sina områden." },

    /* ---------- Nivå 3: vad berättar fyndet? ---------- */
    { niva: 3, ritning: "runsten",
      fraga: "Vad berättar runstenen?",
      alt: ["Att familjen hade blivit kristen", "Att man hade slutat handla", "Att skriften ännu inte fanns"], r: 0,
      forklaring: "Korset och bönen på stenen visar att kristendomen hade nått familjen. Runorna visar att man kunde skriva." },

    { niva: 3, ritning: "silver",
      fraga: "Vad berättar silvermynten?",
      alt: ["Att Norden handlade långt österut", "Att Norden låg i Romarriket", "Att mynten präglades i Norden"], r: 0,
      forklaring: "Mynten präglades i den islamiska världen, bland annat i områden som i dag är Irak, Iran och Uzbekistan. De visar att handelsvägar band Norden till Asien." },

    { niva: 3, ritning: "mynt",
      fraga: "Vad berättar kungens mynt?",
      alt: ["Att kungen började prägla egna mynt", "Att kyrkan ägde all mark", "Att mynt inte användes i Norden"], r: 0,
      forklaring: "Olof Skötkonung lät prägla mynt i Sigtuna omkring år 995. Det visar en kungamakt som ville kontrollera handel och skatter." },

    { niva: 3, ritning: "hansakontor",
      fraga: "Vad berättar husen vid hamnen?",
      alt: ["Att tyska köpmän styrde mycket av handeln", "Att Norden slutade handla", "Att alla i staden var bönder"], r: 0,
      forklaring: "Hansan hade ett eget kontor i Bergen, och i Visby bodde och handlade många tyska köpmän. De förde varor mellan Östersjön och Västeuropa." },

    { niva: 3, ritning: "pilgrim",
      fraga: "Vad berättar pilgrimsmärket?",
      alt: ["Att människor reste långt för sin tro", "Att alla reste till Amerika", "Att resor var förbjudna"], r: 0,
      forklaring: "Pilgrimsmärken bars av dem som rest till heliga platser som Jerusalem, Rom eller Santiago de Compostela." }
  ];

  U.forEach(function (u, i) { u.nr = i + 1; });

  window.FYND = {
    NIVAER: NIVAER,
    UPPGIFTER: U,
    RATT: "Rätt!",
    FEL1: "Inte riktigt. Titta en gång till.",
    FEL2: "Titta, nu lyser rätt svar.",
    NIVA_KLAR: "Nivån är klar!",
    ALLA_KLARA: "Alla nivåer är klara!",
    SLUT_RAD: "Du är en riktig fyndletare."
  };
})();
