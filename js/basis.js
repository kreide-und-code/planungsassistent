// Basisfunktionen: Speicher, DOM-Helfer, Download, Datei lesen.
// Alles im Namensraum window.PA (keine ES-Module, damit es unter file:// läuft).
(function () {
  "use strict";
  var PA = window.PA = window.PA || {};

  var PREFIX = "pa.v1.";
  PA.speicher = {
    lesen: function (schluessel, standard) {
      try {
        var roh = window.localStorage.getItem(PREFIX + schluessel);
        return roh === null ? standard : JSON.parse(roh);
      } catch (e) { return standard; }
    },
    schreiben: function (schluessel, wert) {
      try { window.localStorage.setItem(PREFIX + schluessel, JSON.stringify(wert)); return true; }
      catch (e) { PA.meldung("Speichern im Browser ist nicht möglich (Speicher voll oder deaktiviert).", "fehler"); return false; }
    },
    entfernen: function (schluessel) { try { window.localStorage.removeItem(PREFIX + schluessel); } catch (e) { /* egal */ } }
  };

  // Element erzeugen: PA.el("button", {class: "x", onclick: fn}, ["Text", kindElement])
  PA.el = function (tag, attrs, kinder) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k.indexOf("on") === 0 && typeof v === "function") e.addEventListener(k.slice(2), v);
      else if (k === "class") e.className = v;
      else if (k === "text") e.textContent = v;
      else if (k === "value") e.value = v;
      else if (k === "checked" || k === "selected" || k === "disabled") e[k] = !!v;
      else e.setAttribute(k, v === true ? "" : String(v));
    });
    (kinder || []).forEach(function (k) {
      if (k === null || k === undefined || k === false) return;
      e.appendChild(typeof k === "string" || typeof k === "number" ? document.createTextNode(String(k)) : k);
    });
    return e;
  };

  // Info-Symbol mit Hinweis beim Darüberfahren oder per Tastatur (Fokus); für Screenreader per aria-describedby.
  PA.infoTipp = function (text, label) {
    var id = PA.id("tipp");
    var tipp = PA.el("span", { class: "info-text", role: "tooltip", id: id, text: text });
    var knopf = PA.el("button", { type: "button", class: "info-knopf", "aria-label": label || "Info", "aria-describedby": id, text: "i" });
    var box = PA.el("span", { class: "info-tipp" }, [knopf, tipp]);
    // Hinweis so platzieren, dass er immer ganz im Fenster bleibt
    function platzieren() {
      var r = knopf.getBoundingClientRect(), breite = Math.min(352, window.innerWidth - 16);
      tipp.style.width = breite + "px";
      tipp.style.left = Math.max(8, Math.min(r.left + r.width / 2 - breite / 2, window.innerWidth - breite - 8)) + "px";
      tipp.style.top = (r.bottom + 6) + "px";
    }
    box.addEventListener("mouseenter", platzieren);
    knopf.addEventListener("focus", platzieren);
    // Esc blendet den Hinweis aus (WCAG 1.4.13)
    box.addEventListener("keydown", function (e) { if (e.key === "Escape") { box.classList.add("zu"); } });
    box.addEventListener("mouseleave", function () { box.classList.remove("zu"); });
    knopf.addEventListener("blur", function () { box.classList.remove("zu"); });
    return box;
  };

  PA.leeren = function (e) { while (e.firstChild) e.removeChild(e.firstChild); return e; };

  PA.id = function (praefix) {
    return (praefix || "id") + "-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7);
  };

  PA.kopie = function (o) { return JSON.parse(JSON.stringify(o)); };

  // Datei zum Herunterladen anbieten (funktioniert unter file://).
  PA.herunterladen = function (dateiname, inhalt, typ) {
    var blob = new Blob([inhalt], { type: (typ || "text/plain") + ";charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = PA.el("a", { href: url, download: dateiname });
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  };

  // Datei auswählen lassen und als Text lesen.
  PA.dateiWaehlen = function (accept, callback) {
    var input = PA.el("input", { type: "file", accept: accept || ".json,application/json" });
    input.addEventListener("change", function () {
      var f = input.files && input.files[0];
      if (!f) return;
      var r = new FileReader();
      r.onload = function () { callback(String(r.result), f.name); };
      r.onerror = function () { PA.meldung("Die Datei konnte nicht gelesen werden.", "fehler"); };
      r.readAsText(f, "utf-8");
    });
    input.click();
  };

  // Text in die Zwischenablage (mit Rückfall für file:// ohne Clipboard-API).
  // Mit «knopf» zeigt der Knopf selbst kurz «✓ Kopiert».
  // knopf (optional): zeigt kurz «✓ Kopiert»; fertig (optional): wird nach erfolgreichem Kopieren aufgerufen
  PA.kopieren = function (text, knopf, fertig) {
    function erfolg() {
      if (fertig) fertig();
      if (knopf) {
        if (!knopf.dataset.text) knopf.dataset.text = knopf.textContent;
        knopf.textContent = "✓ Kopiert"; knopf.classList.add("kopiert");
        clearTimeout(knopf._t); knopf._t = setTimeout(function () { knopf.textContent = knopf.dataset.text; knopf.classList.remove("kopiert"); }, 2000);
      }
      PA.meldung("In die Zwischenablage kopiert.", "ok");
    }
    function rueckfall() {
      var ta = PA.el("textarea", { style: "position:fixed;left:-9999px;top:0" });
      ta.value = text; document.body.appendChild(ta); ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      if (ok) erfolg(); else PA.meldung("Kopieren nicht möglich. Text markieren und mit Ctrl+C kopieren.", "fehler");
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(erfolg, rueckfall);
    else rueckfall();
  };

  // Kurzer Prüfwert eines Textes (merkt sich, ob ein kopierter Text noch aktuell ist)
  PA.pruefwert = function (text) {
    var h = 5381, s = String(text || "");
    for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
    return s.length + ":" + (h >>> 0).toString(36);
  };

  // Kurze Statusmeldung (aria-live). Optional mit Aktion, z. B. { text: "Rückgängig", fn: … }.
  PA.meldung = function (text, art, aktion) {
    var box = document.getElementById("meldung");
    if (!box) { if (art === "fehler") window.alert(text); return; }
    PA.leeren(box);
    box.appendChild(document.createTextNode(text));
    if (aktion) {
      box.appendChild(PA.el("button", { type: "button", class: "sekundaer klein meldung-aktion", onclick: function () { box.hidden = true; aktion.fn(); }, text: aktion.text }));
    }
    box.className = "meldung " + (art || "info");
    box.hidden = false;
    clearTimeout(PA._meldungTimer);
    PA._meldungTimer = setTimeout(function () { box.hidden = true; }, aktion ? 9000 : 5000);
  };

  // Eigene Rückfrage im App-Design statt window.confirm.
  // optionen: { titel, text, knoepfe: [{ wert, text, art: "haupt"|"gefahr"|"sekundaer" }] }
  // Ruft fertig(wert) auf; bei Abbruch (Esc, «Abbrechen») fertig(null).
  PA.frage = function (optionen, fertig) {
    var dlg = document.getElementById("dialog-frage");
    if (!dlg) { dlg = PA.el("dialog", { id: "dialog-frage", class: "frage", "aria-labelledby": "frage-titel", "aria-describedby": "frage-text" }); document.body.appendChild(dlg); }
    PA.leeren(dlg);
    var vorher = document.activeElement, ergebnis = null;
    var knoepfe = (optionen.knoepfe || [{ wert: true, text: "OK", art: "haupt" }]).concat([{ wert: null, text: optionen.abbrechen || "Abbrechen", art: "sekundaer" }]);
    var leiste = PA.el("div", { class: "knopfleiste frage-knoepfe" }, knoepfe.map(function (k) {
      return PA.el("button", { type: "button", class: k.art === "gefahr" ? "gefahr-voll" : k.art === "sekundaer" ? "sekundaer" : null,
        onclick: function () { ergebnis = k.wert; dlg.close(); }, text: k.text });
    }));
    dlg.appendChild(PA.el("div", { class: "dialog-inhalt" }, [
      PA.el("h2", { id: "frage-titel", text: optionen.titel || "Bitte bestätigen" }),
      PA.el("p", { id: "frage-text", text: optionen.text || "" }),
      leiste
    ]));
    dlg.onclose = function () { if (vorher && document.body.contains(vorher)) vorher.focus(); if (fertig) fertig(ergebnis); };
    dlg.showModal();
    // Bei gefährlichen Aktionen liegt der Fokus auf «Abbrechen»
    (knoepfe.some(function (k) { return k.art === "gefahr"; }) ? leiste.lastChild : leiste.firstChild).focus();
  };
  // Kurzform: Ja/Nein-Frage mit einem Hauptknopf
  PA.bestaetigen = function (titel, text, okText, fertig, gefahr) {
    PA.frage({ titel: titel, text: text, knoepfe: [{ wert: true, text: okText, art: gefahr ? "gefahr" : "haupt" }] }, function (w) { if (w) fertig(); });
  };

  // Menü hinter einem «⋯»-Knopf. eintraege: [{ text, fn, gefahr, deaktiviert }]
  PA.menue = function (label, eintraege) {
    var knopf = PA.el("button", { type: "button", class: "sekundaer klein menue-knopf", "aria-haspopup": "menu", "aria-expanded": "false", "aria-label": label, title: label, text: "⋯" });
    var liste = PA.el("div", { class: "menue-liste", role: "menu", hidden: true });
    var box = PA.el("span", { class: "menue" }, [knopf, liste]);
    function zu(fokus) {
      liste.hidden = true; knopf.setAttribute("aria-expanded", "false");
      document.removeEventListener("mousedown", aussen, true);
      if (PA._offenesMenue === zu) PA._offenesMenue = null;
      if (fokus) knopf.focus();
    }
    function aussen(e) { if (!box.contains(e.target)) zu(false); }
    eintraege.filter(Boolean).forEach(function (e) {
      liste.appendChild(PA.el("button", { type: "button", role: "menuitem", class: "menue-eintrag" + (e.gefahr ? " gefahr-text" : ""), disabled: !!e.deaktiviert,
        onclick: function () { zu(false); e.fn(); }, text: e.text }));
    });
    knopf.addEventListener("click", function () {
      if (!liste.hidden) { zu(false); return; }
      var r = knopf.getBoundingClientRect();
      liste.hidden = false; knopf.setAttribute("aria-expanded", "true");
      var breite = liste.offsetWidth, hoehe = liste.offsetHeight;
      // Unten zu wenig Platz (z. B. über der Aktionsleiste): nach oben öffnen
      liste.style.top = (r.bottom + hoehe + 80 > window.innerHeight && r.top > hoehe + 8 ? r.top - hoehe - 4 : r.bottom + 4) + "px";
      liste.style.left = Math.max(8, Math.min(r.left, window.innerWidth - breite - 8)) + "px";
      document.addEventListener("mousedown", aussen, true);
      if (PA._offenesMenue) PA._offenesMenue(false);
      PA._offenesMenue = zu;
      var erster = liste.querySelector("button:not([disabled])"); if (erster) erster.focus();
    });
    liste.addEventListener("keydown", function (e) {
      var alle = [].slice.call(liste.querySelectorAll("button:not([disabled])")), i = alle.indexOf(document.activeElement);
      if (e.key === "Escape") { e.preventDefault(); zu(true); }
      else if (e.key === "ArrowDown") { e.preventDefault(); alle[(i + 1) % alle.length].focus(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); alle[(i - 1 + alle.length) % alle.length].focus(); }
      else if (e.key === "Tab") zu(false);
    });
    return box;
  };
  // Ein offenes Menü schliesst sich beim Scrollen (einmaliger, globaler Listener)
  window.addEventListener("scroll", function (e) {
    if (PA._offenesMenue && !(e.target && e.target.classList && e.target.classList.contains("menue-liste"))) PA._offenesMenue(false);
  }, true);

  PA.datumHeute = function () {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  };

  PA.PHASEN = [
    { id: "ankommen", name: "Ankommen", anteil: 5 },
    { id: "vorwissen", name: "Vorwissen aktivieren", anteil: 10 },
    { id: "informieren", name: "Informieren", anteil: 25 },
    { id: "verarbeiten", name: "Verarbeiten", anteil: 40 },
    // mindestens: Untergrenze in Minuten (gilt ab einem Budget von 40 Min., z. B. einer 45-Minuten-Lektion)
    { id: "auswerten", name: "Auswerten", anteil: 20, mindestens: 10 }
  ];
  PA.phasenName = function (id) {
    for (var i = 0; i < PA.PHASEN.length; i++) if (PA.PHASEN[i].id === id) return PA.PHASEN[i].name;
    return id;
  };
  PA.SOZIAL = { einzelarbeit: "Einzelarbeit", partnerarbeit: "Partnerarbeit", gruppenarbeit: "Gruppenarbeit", plenum: "Plenum" };
  // Zielebenen = Taxonomiestufen nach Bloom (K1–K6), Namen wie in den Kursunterlagen «Taxonomiestufen nach BLOOM».
  PA.ZIELEBENEN = ["wissen", "verstaendnis", "anwendung", "analyse", "synthese", "beurteilung"];
  PA.ZIELEBENEN_NAME = { wissen: "Wissen (K1)", verstaendnis: "Verständnis (K2)", anwendung: "Anwendung (K3)",
    analyse: "Analyse (K4)", synthese: "Synthese (K5)", beurteilung: "Beurteilung (K6)" };
  // Ältere Planungen und Sequenzen (vier Ebenen) weiterhin lesbar
  var EBENE_ALT = { verstehen: "verstaendnis", anwenden: "anwendung", beurteilen: "beurteilung" };
  PA.ebeneNorm = function (e) { return EBENE_ALT[e] || e || ""; };
  PA.ebeneName = function (e) { e = PA.ebeneNorm(e); return PA.ZIELEBENEN_NAME[e] || e; };
  PA.gross = function (s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; };
})();
