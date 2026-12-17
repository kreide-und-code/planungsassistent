// Regelbasierte Methodenvorschläge – deterministisch, ohne Zufall und ohne KI.
// Alle Funktionen sind «rein» (keine Seiteneffekte) und damit nachvollziehbar und testbar.
(function () {
  "use strict";
  var PA = window.PA = window.PA || {};
  var EBENEN = ["wissen", "verstaendnis", "anwendung", "analyse", "synthese", "beurteilung"];   // Bloom K1–K6, wie PA.ZIELEBENEN
  var SPRACHE = { niedrig: 1, mittel: 2, hoch: 3 };
  var NIVEAU = { A2: 1, B1: 2, B2: 3 };

  // Zielebene aus Lernzieltexten ableiten: höchstes gefundenes Verb.
  function zielebene(texte) {
    var verben = window.VERBEN || {};
    var best = -1, treffer = [];
    (texte || []).forEach(function (t) {
      var s = " " + String(t || "").toLowerCase().replace(/[.,;:!?()«»"/]/g, " ").replace(/\s+/g, " ") + " ";
      EBENEN.forEach(function (eb, i) {
        (verben[eb] || []).forEach(function (v) {
          if (s.indexOf(" " + v.toLowerCase() + " ") !== -1) {
            treffer.push(v);
            if (i > best) best = i;
          }
        });
      });
    });
    return best < 0
      ? { ebene: "verstaendnis", erkannt: false, verben: [] }
      : { ebene: EBENEN[best], erkannt: true, verben: treffer };
  }

  function sozialText(m) { return m.sozialformen.map(function (s) { return PA.SOZIAL ? PA.SOZIAL[s] : s; }).join(", "); }

  // Erste AVIVA-Phase einer Methode (in der Reihenfolge des Modells).
  function erstePhase(m) {
    for (var i = 0; i < PA.PHASEN.length; i++) if (m.aviva.indexOf(PA.PHASEN[i].id) !== -1) return PA.PHASEN[i].id;
    return null;
  }

  // Verfügbare Zeit für eine Methode in einer Phase (budgets: Minuten je Phase).
  function verfuegbar(m, phase, budgets) {
    if (m.deckt_mehrere_phasen) {
      return m.aviva.reduce(function (s, p) { return s + (Number(budgets[p]) || 0); }, 0);
    }
    return Number(budgets[phase]) || 0;
  }

  // Passungsstufe aus der Punktzahl. «basis» = Punkte, die eine gut passende Methode erreicht
  // (6 mit Zielebenen-Regel, 3 ohne – z. B. bei «Ankommen»).
  function stufe(punkte, basis) {
    basis = basis === undefined ? 6 : basis;
    if (punkte >= basis) return { id: "sehr-gut", text: "passt sehr gut" };
    if (punkte >= basis - 2.5) return { id: "gut", text: "passt gut" };
    return { id: "bedingt", text: "passt bedingt" };
  }

  // Bewertet eine Methode für eine Phase.
  // kontext: { profil, budgets | verfuegbarFn(m), gesamtMin, lektionsdauer, zielebenen: [],
  //            gewaehlteSozialformen: [], gewaehlteMethoden: [] }
  // Ergebnis: { m, ausgeschlossen, grund, punkte, teile: [{text, punkte}], gruende: [], stufe, verfuegbar }
  function bewerte(m, phase, k) {
    var p = k.profil || {};
    var verf = k.verfuegbarFn ? k.verfuegbarFn(m) : verfuegbar(m, phase, k.budgets || {});
    var r = { m: m, ausgeschlossen: false, grund: "", punkte: 0, teile: [], gruende: [], verfuegbar: verf };
    function aus(g) { r.ausgeschlossen = true; r.grund = g; return r; }
    function regel(text, punkte) { r.teile.push({ text: text, punkte: punkte }); r.punkte += punkte; r.gruende.push(text); }

    if (m.umfang !== "baustein" && m.umfang !== "muster") return aus("keine Unterrichtsmethode (Hilfsmethode/Auflockerung)");
    if (m.aviva.indexOf(phase) === -1) return aus("passt nicht zur Phase");
    if (m.deckt_mehrere_phasen && erstePhase(m) !== phase) return aus("deckt mehrere Phasen ab und wird bei «" + PA.phasenName(erstePhase(m)) + "» vorgeschlagen");
    if (m.dauer_min > verf) return aus("braucht mindestens " + m.dauer_min + " Min., verfügbar " + verf + " Min.");
    if (m.geraete === "notwendig" && p.geraete === "keine") return aus("braucht Geräte der Lernenden");
    if (m.braucht_bewegung && p.bewegung === false) return aus("braucht Platz für Bewegung");
    if (m.umfang === "muster") {
      var lekt = k.gesamtMin / (k.lektionsdauer || 45);
      if (lekt + 1e-9 < m.min_lektionen) return aus("Grossform ab " + m.min_lektionen + " Lektionen");
    }

    // Zielebene (nicht für «Ankommen»): passt zu einem der gewählten Lernziele?
    var ziele = (k.zielebenen || []).filter(function (z) { return EBENEN.indexOf(z) !== -1; });
    var zielRegel = phase !== "ankommen" && ziele.length > 0;
    if (zielRegel && m.zielebenen.length) {
      var genau = ziele.filter(function (z) { return m.zielebenen.indexOf(z) !== -1; });
      var nah = ziele.filter(function (z) { return m.zielebenen.some(function (x) { return Math.abs(EBENEN.indexOf(x) - EBENEN.indexOf(z)) === 1; }); });
      if (genau.length) regel("passt zur Zielebene «" + PA.ebeneName(genau[genau.length - 1]) + "»", 3);
      else if (nah.length) regel("nahe an der Zielebene «" + PA.ebeneName(nah[nah.length - 1]) + "»", 1);
    }
    // Sprache
    var niveau = p.sprachniveau || "B1";
    var diff = SPRACHE[m.sprachanforderung] - (NIVEAU[niveau] || 2);
    if (diff <= 0) regel("Sprachanforderung " + m.sprachanforderung + " passt zu " + niveau, 2);
    else if (diff === 1) regel("sprachlich etwas anspruchsvoll für " + niveau, -2);
    else regel("sprachlich anspruchsvoll für " + niveau, -4);
    // Dauer
    if (m.dauer_max <= verf) regel("passt gut ins Zeitbudget (" + m.dauer_min + "–" + m.dauer_max + " Min.)", 1);
    else regel("nur in der Kurzform (" + verf + " statt bis " + m.dauer_max + " Min.)", 0);
    // Abwechslung Sozialform
    var bisher = k.gewaehlteSozialformen || [];
    var neu = m.sozialformen.filter(function (s) { return bisher.indexOf(s) === -1; });
    if (bisher.length && neu.length) regel("bringt Abwechslung (" + neu.map(function (s) { return PA.SOZIAL[s]; }).join(", ") + ")", 1);
    // Wiederholung vermeiden
    if ((k.gewaehlteMethoden || []).indexOf(m.id) !== -1) regel("schon an anderer Stelle gewählt", -2);
    // Prüfstatus, Geräte
    if (m.geraete === "optional" && p.geraete && p.geraete !== "keine") regel("Geräte vorhanden (optional nutzbar)", 0.5);
    if (m.geraete === "notwendig" && p.geraete === "einige") regel("nur einige Lernende haben ein Gerät (Partnerarbeit nötig)", -1);
    r.stufe = stufe(r.punkte, zielRegel ? 6 : 3);
    return r;
  }

  // Vorschläge für eine Phase: sortiert nach Punkten, bei Gleichstand alphabetisch.
  function vorschlaege(phase, k, anzahl) {
    var ausgeschlossen = k.verworfen || [];
    var liste = (window.METHODEN || [])
      .filter(function (m) { return ausgeschlossen.indexOf(m.id) === -1; })
      .map(function (m) { return bewerte(m, phase, k); })
      .filter(function (r) { return !r.ausgeschlossen; });
    liste.sort(function (a, b) { return b.punkte - a.punkte || a.m.name.localeCompare(b.m.name, "de"); });
    return liste.slice(0, anzahl || 3);
  }

  // Ein Satz «warum passt das?» (nur Regeln mit Wirkung, höchstens drei)
  function begruendung(r) {
    var g = r.teile.filter(function (t) { return t.punkte !== 0 || /Kurzform/.test(t.text); }).slice(0, 3).map(function (t) { return t.text; });
    if (!g.length) return "Passt zur Phase.";
    var s = g.join(", ");
    return s.charAt(0).toUpperCase() + s.slice(1) + ".";
  }

  // Aufschlüsselung der Punkte, z. B. «Zielebene +3 · Sprache +2 = 5»
  function punkteText(r) {
    function zahl(x) { return (x > 0 ? "+" : x < 0 ? "−" : "±") + String(Math.abs(x)).replace(".", ","); }
    return r.teile.map(function (t) { return t.text + " " + zahl(t.punkte); }).join(" · ") + " = " + String(r.punkte).replace(".", ",") + " Punkte";
  }

  // Standardbudget in Minuten, auf 5 gerundet (halbe Werte abgerundet), Rest in «Verarbeiten».
  // Ab 40 Min. gilt die Untergrenze «mindestens» der Phase (Auswerten: 10 Min.).
  function standardBudget(gesamt) {
    var b = {}, summe = 0;
    PA.PHASEN.forEach(function (ph) {
      var min = Math.ceil(gesamt * ph.anteil / 100 / 5 - 0.5) * 5;
      if (gesamt >= 25 && min < 5) min = 5;
      if (ph.mindestens && gesamt >= 40 && min < ph.mindestens) min = ph.mindestens;
      b[ph.id] = min; summe += min;
    });
    b.verarbeiten += gesamt - summe;
    if (b.verarbeiten < 0) b.verarbeiten = 0;
    return b;
  }

  PA.empfehlung = {
    zielebene: zielebene, bewerte: bewerte, vorschlaege: vorschlaege, begruendung: begruendung, punkteText: punkteText,
    standardBudget: standardBudget, verfuegbar: verfuegbar, sozialText: sozialText, erstePhase: erstePhase, stufe: stufe
  };
})();
