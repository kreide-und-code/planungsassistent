// Gemeinsame Prüfregeln für Lehrpläne und Methoden.
// Läuft im Browser (window.PA.validierung) und in Node (require) – ohne Abhängigkeiten.
(function (root) {
  "use strict";

  var ENUM = {
    aviva: ["ankommen", "vorwissen", "informieren", "verarbeiten", "auswerten"],
    zielebenen: ["wissen", "verstaendnis", "anwendung", "analyse", "synthese", "beurteilung"],
    sozialformen: ["einzelarbeit", "partnerarbeit", "gruppenarbeit", "plenum"],
    geraete: ["keine", "optional", "notwendig"],
    vorbereitung: ["gering", "mittel", "hoch"],
    sprachanforderung: ["niedrig", "mittel", "hoch"],
    umfang: ["baustein", "muster", "auflockerung", "hilfsmethode"]
  };

  function istText(x) { return typeof x === "string" && x.trim() !== ""; }
  function istListe(x) { return Array.isArray(x); }

  // Sucht rekursiv nach «ß» in allen Textwerten.
  function findeEszett(obj, pfad, fehler) {
    if (typeof obj === "string") {
      if (obj.indexOf("ß") !== -1) fehler.push(pfad + ": enthält «ß» (Schweizer Rechtschreibung: «ss»)");
    } else if (Array.isArray(obj)) {
      obj.forEach(function (v, i) { findeEszett(v, pfad + "[" + i + "]", fehler); });
    } else if (obj && typeof obj === "object") {
      Object.keys(obj).forEach(function (k) { findeEszett(obj[k], pfad + "." + k, fehler); });
    }
  }

  // Prüft einen Lehrplan. Gibt { fehler: [], warnungen: [] } zurück.
  // Fehlermeldungen sind für Lehrpersonen verständlich formuliert.
  function pruefeLehrplan(lp) {
    var fehler = [], warnungen = [];
    if (!lp || typeof lp !== "object" || Array.isArray(lp)) {
      return { fehler: ["Die Datei enthält keinen Lehrplan (erwartet wird ein Objekt mit geschweiften Klammern { ... })."], warnungen: [] };
    }
    ["id", "titel"].forEach(function (f) {
      if (!istText(lp[f])) fehler.push("Pflichtfeld «" + f + "» fehlt oder ist leer.");
    });
    if (lp.id && !/^[a-z0-9-]+$/.test(lp.id)) fehler.push("«id» darf nur Kleinbuchstaben, Ziffern und Bindestriche enthalten (z. B. «abzh-k3-2025»).");
    ["schule", "niveau", "quelle"].forEach(function (f) {
      if (!istText(lp[f])) warnungen.push("Feld «" + f + "» ist leer.");
    });
    if (!istListe(lp.themen) || lp.themen.length === 0) {
      fehler.push("Der Lehrplan enthält keine Themen (Feld «themen» muss eine Liste mit mindestens einem Thema sein).");
      return { fehler: fehler, warnungen: warnungen };
    }
    var themenIds = {}, nummern = {};
    lp.themen.forEach(function (t, ti) {
      var wo = "Thema " + (ti + 1) + (t && t.titel ? " («" + t.titel + "»)" : "");
      if (!t || typeof t !== "object") { fehler.push(wo + ": ist kein gültiges Thema."); return; }
      if (!istText(t.id)) fehler.push(wo + ": «id» fehlt.");
      else if (themenIds[t.id]) fehler.push(wo + ": Die id «" + t.id + "» kommt mehrfach vor.");
      else themenIds[t.id] = true;
      if (!istText(t.titel)) fehler.push(wo + ": «titel» fehlt.");
      if (t.lektionen !== undefined && (typeof t.lektionen !== "number" || t.lektionen <= 0)) fehler.push(wo + ": «lektionen» muss eine positive Zahl sein.");
      if (!istListe(t.unterthemen) || t.unterthemen.length === 0) { fehler.push(wo + ": keine Unterthemen vorhanden."); }
      var alle = (t.unterthemen || []).map(function (u) { return { u: u, wahl: false }; })
        .concat((t.wahlteil || []).map(function (u) { return { u: u, wahl: true }; }));
      if (t.wahlteil !== undefined && !istListe(t.wahlteil)) fehler.push(wo + ": «wahlteil» muss eine Liste sein.");
      alle.forEach(function (e, ui) {
        var u = e.u, wo2 = wo + ", " + (e.wahl ? "Wahlteil" : "Unterthema") + " «" + ((u && u.titel) || (ui + 1)) + "»";
        if (!u || typeof u !== "object") { fehler.push(wo2 + ": ungültig."); return; }
        if (!istText(u.titel)) fehler.push(wo2 + ": «titel» fehlt.");
        if (!istListe(u.lernziele) || u.lernziele.length === 0) { fehler.push(wo2 + ": keine Lernziele."); return; }
        u.lernziele.forEach(function (z, zi) {
          if (!z || typeof z !== "object") { fehler.push(wo2 + ", Lernziel " + (zi + 1) + ": muss die Form { nr: \"…\", text: \"…\" } haben."); return; }
          if (!istText(z.text)) fehler.push(wo2 + ", Lernziel " + (zi + 1) + ": «text» fehlt.");
          if (!istText(z.nr)) fehler.push(wo2 + ", Lernziel " + (zi + 1) + ": «nr» fehlt.");
          else if (nummern[z.nr]) {
            var m = "Lernziel-Nummer «" + z.nr + "» kommt mehrfach vor (" + nummern[z.nr] + " und " + wo2 + ").";
            if (z.hinweis) warnungen.push(m + " Bekannt: " + z.hinweis); else fehler.push(m);
          } else nummern[z.nr] = wo2;
        });
        ["schluesselbegriffe", "verknuepfung_ges_suk"].forEach(function (f) {
          if (u[f] !== undefined && !istListe(u[f])) fehler.push(wo2 + ": «" + f + "» muss eine Liste sein.");
        });
      });
    });
    findeEszett(lp, "Lehrplan", warnungen);
    return { fehler: fehler, warnungen: warnungen };
  }

  // Prüft den Methodenkatalog (Liste).
  function pruefeMethoden(liste) {
    var fehler = [], warnungen = [];
    if (!istListe(liste)) return { fehler: ["Methodenkatalog ist keine Liste."], warnungen: [] };
    var ids = {};
    liste.forEach(function (m, i) {
      var wo = "Methode " + (i + 1) + (m && m.id ? " («" + m.id + "»)" : "");
      if (!m || typeof m !== "object") { fehler.push(wo + ": ungültig."); return; }
      ["id", "name", "kurzbeschreibung", "umfang", "gruppengroesse", "raum", "geraete", "vorbereitung", "sprachanforderung", "eignet_sich_fuer", "stolpersteine"].forEach(function (f) {
        if (!istText(m[f])) fehler.push(wo + ": Feld «" + f + "» fehlt oder ist leer.");
      });
      if (m.id) { if (ids[m.id]) fehler.push(wo + ": id doppelt."); ids[m.id] = true; }
      ["aliase", "ablauf", "aviva", "zielebenen", "sozialformen", "quellen", "geschaetzt"].forEach(function (f) {
        if (!istListe(m[f])) fehler.push(wo + ": Feld «" + f + "» muss eine Liste sein.");
      });
      ["aviva", "zielebenen", "sozialformen"].forEach(function (f) {
        (m[f] || []).forEach(function (v) { if (ENUM[f].indexOf(v) === -1) fehler.push(wo + ": ungültiger Wert «" + v + "» in «" + f + "»."); });
      });
      ["geraete", "vorbereitung", "sprachanforderung", "umfang"].forEach(function (f) {
        if (m[f] && ENUM[f].indexOf(m[f]) === -1) fehler.push(wo + ": ungültiger Wert «" + m[f] + "» in «" + f + "».");
      });
      if (istListe(m.ablauf) && m.ablauf.length === 0) fehler.push(wo + ": «ablauf» ist leer.");
      if (istListe(m.sozialformen) && m.sozialformen.length === 0) fehler.push(wo + ": keine Sozialform.");
      var istVorschlagbar = m.umfang === "baustein" || m.umfang === "muster";
      if (istVorschlagbar && istListe(m.aviva) && m.aviva.length === 0) fehler.push(wo + ": Baustein/Muster ohne AVIVA-Phase.");
      if (istVorschlagbar && istListe(m.zielebenen) && m.zielebenen.length === 0 && (m.aviva || []).some(function (p) { return p !== "ankommen" && p !== "auswerten"; }))
        warnungen.push(wo + ": keine Zielebene angegeben.");
      if (typeof m.dauer_min !== "number" || typeof m.dauer_max !== "number") fehler.push(wo + ": dauer_min/dauer_max müssen Zahlen sein.");
      else if (m.dauer_min <= 0 || m.dauer_min > m.dauer_max) fehler.push(wo + ": dauer_min muss > 0 und ≤ dauer_max sein.");
      if (typeof m.braucht_bewegung !== "boolean") fehler.push(wo + ": «braucht_bewegung» muss true oder false sein.");
      if (m.umfang === "muster" && !(typeof m.min_lektionen === "number" && m.min_lektionen >= 1)) fehler.push(wo + ": Muster braucht «min_lektionen» (Zahl ≥ 1).");
      if (istListe(m.quellen)) {
        if (m.quellen.length === 0) fehler.push(wo + ": keine Quelle.");
        m.quellen.forEach(function (q) { if (!q || !istText(q.werk) || !istText(String(q.seite || ""))) fehler.push(wo + ": Quelle braucht «werk» und «seite»."); });
      }
      if (m.geprueft !== false && m.geprueft !== true) fehler.push(wo + ": «geprueft» muss true oder false sein.");
    });
    findeEszett(liste, "Methoden", warnungen);
    return { fehler: fehler, warnungen: warnungen };
  }

  var api = { ENUM: ENUM, pruefeLehrplan: pruefeLehrplan, pruefeMethoden: pruefeMethoden };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else { root.PA = root.PA || {}; root.PA.validierung = api; }
})(typeof window !== "undefined" ? window : this);
