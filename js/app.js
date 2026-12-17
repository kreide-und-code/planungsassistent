// Hauptlogik: Zustand, Stepper und die vier Schritte.
// 1 Klasse und Lernziele · 2 Vorschlag · 3 Verlaufsplan anpassen · 4 Prompts
(function () {
  "use strict";
  var PA = window.PA, el = PA.el;
  var E = PA.empfehlung;
  var VERSION = 2;

  // ---------------- Zustand ----------------
  // lernziele: [{ id, herkunft: "lehrplan"|"eigen", lzKey, lehrplanId, nr, original, text, ebeneManuell,
  //               themaId, themaTitel, lernfeld, ukey, unterthemaTitel, wahl }]
  // ablauf:    [{ id, phase, phasen: [], minuten, methodeId, methodeName, teile, sozial, kurz, notiz, begruendung, quelleText }]
  function neuerZustand() {
    return {
      version: VERSION, schritt: 1, modus: "lehrplan",
      themaId: "", unterthemaKey: "", lernziele: [], eigenTitel: "", verweisKey: "", schluessel: "", schluesselManuell: false,
      dauerWert: 3, dauerEinheit: "lektionen", schwerpunkt: "", datum: "", beginn: "", pausen: "",
      ablauf: [], ablaufFuer: "", vorlageArt: "lektion", herkunft: "", verworfen: {}, hinweise: "",
      material: PA.prompts.standardMaterial(), literaturImPrompt: true
    };
  }
  // KI-Werkzeug (Claude Code oder KI-Chat): eigene Einstellung, bleibt auch bei «Neue Planung» erhalten
  function kiWerkzeug() { return PA.speicher.lesen("kiWerkzeug", "code") === "chat" ? "chat" : "code"; }
  function setzeKiWerkzeug(w) { PA.speicher.schreiben("kiWerkzeug", w); }
  // Ablageordner für Vorschläge aus Weg B (Claude Code): eigene Einstellung wie das KI-Werkzeug, nicht Teil der Planung
  function vorschlagOrdner() { return PA.vorschlag.ordnerBereinigen(PA.speicher.lesen("vorschlagOrdner", "")); }
  // Auswahl als Kacheln; prefix trennt die Felder in Schritt 1 (Lehrplan) und Schritt 2 (Weg B)
  function kiWerkzeugWahl(prefix, beiWechsel) {
    function option(wert, titel, text) {
      var aktiv = kiWerkzeug() === wert;
      return el("label", { class: "inline vorlage-option" + (aktiv ? " aktiv" : "") }, [
        el("input", { type: "radio", name: prefix + "-werkzeug", id: prefix + "-" + wert, value: wert, checked: aktiv, onchange: function () { setzeKiWerkzeug(wert); beiWechsel(); fokus(prefix + "-" + wert); } }),
        el("span", {}, [el("strong", { text: titel }), el("br"), el("span", { class: "hilfe", text: text })])
      ]);
    }
    return el("fieldset", { class: "vorlagen werkzeug-wahl" }, [el("legend", { text: "KI-Werkzeug" }),
      option("code", "Claude Code", "Liest die Dateien direkt im Ordner und speichert das Ergebnis als Datei."),
      option("chat", "KI-Chat (z. B. ChatGPT, Gemini, Copilot)", "Dateien im Chat hochladen; das Ergebnis kommt als Text (JSON) zurück und wird hier eingefügt.")
    ]);
  }
  var wegOffen = { wahl: "" };            // gewählter Weg in Schritt 2 (nur für die laufende Sitzung)
  var promptKnoepfe = [];                 // Kopier-Knöpfe in Schritt 4 (werden bei Prompt-Änderungen nachgeführt)
  var offeneLektion = 1;                // aufgeklappte Lektion in Schritt 3 (immer nur eine)
  var Z = PA.speicher.lesen("aktuell", null);
  if (!Z || Z.version !== VERSION) Z = neuerZustand();
  function sichern() {
    var ok = PA.speicher.schreiben("aktuell", Z);
    aktualisiereStepper();
    var s = document.getElementById("speicherstatus"), zeit = document.getElementById("speicherzeit"), d = new Date();
    if (s && zeit && ok !== false) { zeit.textContent = d.getHours() + ":" + String(d.getMinutes()).padStart(2, "0"); s.hidden = false; }
    neuKnopfZeigen();
  }
  // «Neue Planung» im Kopf nur zeigen, wenn schon etwas geplant ist
  function planungLeer() { return !Z.lernziele.length && !Z.ablauf.length && !Z.themaId && !Z.eigenTitel && !Z.schwerpunkt; }
  function neuKnopfZeigen() { var k = document.getElementById("btn-neue-planung"); if (k) k.hidden = planungLeer(); }
  function neuePlanung() {
    PA.bestaetigen("Neue Planung beginnen?", "Die aktuelle Planung wird geleert. Nicht als Sequenz gespeicherte Änderungen gehen verloren. Profile, gespeicherte Sequenzen und Lehrpläne bleiben.", "Neue Planung", function () {
      Z = neuerZustand(); wegOffen.wahl = ""; offeneLektion = 1; sichern(); zeigeSchritt(1, true);
    }, true);
  }

  // ---------------- Progressive Disclosure: Schritte freischalten ----------------
  // Fehlende Angaben mit Ziel: fehltFuer() liefert die Texte, fehlendeAngaben() zusätzlich Schritt und Feld
  function fehlendeAngaben(n) {
    var f = [];
    if (n >= 2) {
      if (!PA.profile.aktuell()) f.push({ text: "ein Klassenprofil", schritt: 1, ziel: zielProfil });
      if (!Z.lernziele.some(function (z) { return z.text.trim(); })) f.push({ text: "mindestens ein Lernziel", schritt: 1, ziel: zielLernziel });
    }
    if (n >= 3 && !f.length && !Z.ablauf.length) f.push({ text: "einen Vorschlag für die Verlaufsplanung (Schritt 2)", schritt: 2, ziel: function () { return document.getElementById("weg-a"); } });
    return f;
  }
  function fehltFuer(n) { return fehlendeAngaben(n).map(function (x) { return x.text; }); }
  function zielProfil() { return document.querySelector("#bereich-profil select, #bereich-profil button:not(.info-knopf)"); }
  function zielLernziel() {
    // leeres eigenes Lernziel → dessen Feld; sonst Thema/Unterthema wählen; sonst erstes Lernziel zum Ankreuzen
    var leer = Z.lernziele.filter(function (z) { return !z.text.trim(); })[0];
    if (leer && document.getElementById("lz-" + leer.id)) return document.getElementById("lz-" + leer.id);
    if (Z.modus === "lehrplan" && !Z.themaId) return document.getElementById("thema-wahl");
    if (Z.modus === "lehrplan" && !Z.unterthemaKey) return document.getElementById("unterthema-wahl");
    return document.querySelector("#lz-bereich input, #lz-bereich textarea, #lz-bereich button");
  }
  // Zum fehlenden Feld springen: Schritt öffnen, scrollen, fokussieren, kurz hervorheben
  function zuFehlendem(a) {
    if (Z.schritt !== a.schritt) zeigeSchritt(a.schritt, false);
    var e = a.ziel();
    if (!e) return;
    var block = e.closest(".feld, .lz-wahl, .knopfleiste, .profil-zeile, .karte") || e;
    block.scrollIntoView({ block: "center", behavior: "smooth" });
    if (!/^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(e.tagName)) e.setAttribute("tabindex", "-1");
    e.focus({ preventScroll: true });
    block.classList.add("feld-ziel");
    setTimeout(function () { block.classList.remove("feld-ziel"); }, 1600);
  }
  // Eckdaten aus Schritt 1 für die Kontextzeile; nur vorhandene Angaben
  function eckdatenSchritt1() {
    var teile = [], p = profil();
    if (p && p.name) teile.push(p.name);
    teile.push(Z.dauerEinheit === "lektionen" ? Z.dauerWert + (Number(Z.dauerWert) === 1 ? " Lektion" : " Lektionen") : Z.dauerWert + " Minuten");
    if (Z.modus === "lehrplan" && Z.themaId) teile.push(Z.themaId);
    else if (Z.modus === "eigen" && Z.eigenTitel.trim()) teile.push(Z.eigenTitel.trim());
    var n = Z.lernziele.filter(function (z) { return z.text.trim(); }).length;
    teile.push(n + (n === 1 ? " Lernziel" : " Lernziele"));
    return teile;
  }
  function anpassenLink() {
    return el("button", { type: "button", class: "link-knopf", onclick: function () { zeigeSchritt(1, true); }, text: "Anpassen" });
  }
  function bereit(n) { return !fehltFuer(n).length; }
  function erledigt(n) {
    if (n === 1) return bereit(2);
    if (n === 2) return bereit(3);
    if (n === 3) return bereit(3) && ablaufSumme() === gesamtMin();
    return false;
  }
  function aktualisiereStepper() {
    [1, 2, 3, 4].forEach(function (n) {
      var b = document.querySelector('.stepper button[data-schritt="' + n + '"]');
      if (!b) return;
      var f = fehltFuer(n);
      if (f.length) { b.setAttribute("aria-disabled", "true"); b.title = "Noch nicht möglich – zuerst " + f.join(" und ") + "."; }
      else { b.removeAttribute("aria-disabled"); b.title = ""; }
      b.classList.toggle("erledigt", erledigt(n));
      // Status auch für Screenreader (nicht nur über die Farbe)
      var sr = b.querySelector(".sr-only");
      if (!sr) { sr = document.createElement("span"); sr.className = "sr-only"; b.appendChild(sr); }
      sr.textContent = f.length ? " (noch gesperrt)" : erledigt(n) ? " (abgeschlossen)" : " (offen)";
    });
    // Kontextzeile in den Schritten 2–4: Angaben aus Schritt 1
    document.querySelectorAll(".kontextzeile").forEach(function (k) {
      PA.leeren(k);
      if (!bereit(2)) return;
      k.appendChild(document.createTextNode(eckdatenSchritt1().join(" · ") + " · "));
      k.appendChild(anpassenLink());
    });
    var weiter = document.getElementById("btn-weiter"), hinweis = document.getElementById("weiter-hinweis");
    if (!weiter || !hinweis) return;
    // Fehlende Angaben als Links, die zum Feld springen
    var fa = fehlendeAngaben(Math.min(4, (Z.schritt || 1) + 1));
    PA.leeren(hinweis);
    if (fa.length) {
      hinweis.appendChild(document.createTextNode("Für den nächsten Schritt fehlt noch "));
      fa.forEach(function (a, i) {
        if (i) hinweis.appendChild(document.createTextNode(" und "));
        hinweis.appendChild(el("button", { type: "button", class: "link-knopf", onclick: function () { zuFehlendem(a); }, text: a.text }));
      });
      hinweis.appendChild(document.createTextNode("."));
    }
  }

  // ---------------- Abgeleitete Werte ----------------
  function profil() { return PA.profile.aktuell(); }
  function lehrplan() { return PA.profile.lehrplanVon(profil()); }
  function lektionsdauer() { var p = profil(); return (p && p.lektionsdauer) || 45; }
  function gesamtMin() {
    var w = Number(Z.dauerWert) || 0;
    return Z.dauerEinheit === "lektionen" ? w * lektionsdauer() : w;
  }
  function anzahlLektionen() { return Math.max(1, Math.ceil(gesamtMin() / lektionsdauer())); }

  // Uhrzeiten (optional): Beginn «13:00», Pausen nach den Lektionen «5, 15»
  function pausenListe() { return String(Z.pausen || "").split(/[,;\s]+/).filter(Boolean).map(Number).filter(function (n) { return n >= 0 && !isNaN(n); }); }
  function beginnMin() { var m = /^(\d{1,2})[:.](\d{2})$/.exec(String(Z.beginn || "").trim()); return m ? Number(m[1]) * 60 + Number(m[2]) : null; }
  function uhrText(min) { var h = Math.floor(min / 60) % 24, m = min % 60; return (h < 10 ? "0" : "") + h + "." + (m < 10 ? "0" : "") + m; }
  // Unterrichtsminute -> Uhrzeit; «ende» = Endzeitpunkt (gehört zur vorherigen Lektion)
  function uhr(min, ende) {
    var b = beginnMin();
    if (b === null) return "";
    var ld = lektionsdauer(), p = pausenListe();
    var lek = Math.floor((ende ? Math.max(0, min - 1) : min) / ld), plus = 0;
    for (var i = 0; i < lek; i++) plus += p[i] || 0;
    return uhrText(b + min + plus);
  }
  function pauseNach(lektion) { return pausenListe()[lektion - 1] || 0; }
  function thema() { return PA.lehrplaene.thema(lehrplan(), Z.themaId); }
  function unterthema() { return PA.lehrplaene.unterthema(thema(), Z.unterthemaKey); }
  function methode(id) {
    var l = window.METHODEN || [];
    for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i];
    return null;
  }
  function phasenIndex(id) { for (var i = 0; i < PA.PHASEN.length; i++) if (PA.PHASEN[i].id === id) return i; return -1; }

  // Lernziele
  function ebeneVon(z) { return PA.ebeneNorm(z.ebeneManuell) || E.zielebene([z.text]).ebene; }
  function zielebenen() {
    var s = [];
    Z.lernziele.forEach(function (z) { if (!z.text.trim()) return; var e = ebeneVon(z); if (s.indexOf(e) === -1) s.push(e); });
    return s;
  }
  function lzHinzufuegenAusLehrplan(lzKey) {
    var lp = lehrplan(), z = PA.lehrplaene.lernzielNachKey(lp, lzKey);
    if (!z) return;
    var t = PA.lehrplaene.thema(lp, z.themaId);
    Z.lernziele.push({
      id: PA.id("lz"), herkunft: "lehrplan", lzKey: lzKey, lehrplanId: lp.id, nr: z.nr, original: z.text, text: z.text, ebeneManuell: "",
      themaId: z.themaId, themaTitel: z.themaTitel, lernfeld: t ? t.lernfeld : "", ukey: lzKey.split("|")[1], unterthemaTitel: z.unterthema, wahl: z.wahl
    });
  }
  function lzEigenHinzufuegen() {
    Z.lernziele.push({ id: PA.id("lz"), herkunft: "eigen", lzKey: "", lehrplanId: "", nr: "", original: "", text: "", ebeneManuell: "" });
  }

  // ---------------- Ablauf aus Bausteinen ----------------
  function neuerBlock(phase, minuten) {
    return { id: PA.id("b"), phase: phase, phasen: [phase], minuten: minuten, methodeId: null, methodeName: "", teile: null, sozial: null, kurz: null, notiz: "", begruendung: "", quelleText: "" };
  }
  // Bausteine, die über eine Lektionsgrenze laufen, an der Grenze teilen.
  function anGrenzenTeilen(bloecke) {
    var ld = lektionsdauer(), res = [], start = 0;
    bloecke.forEach(function (b) {
      var rest = b.minuten;
      while (rest > 0) {
        var bisGrenze = ld - (start % ld);
        var teil = Math.min(rest, bisGrenze);
        res.push(neuerBlock(b.phase, teil));
        start += teil; rest -= teil;
      }
    });
    return res;
  }
  function vorlage(art) {
    var g = gesamtMin(), ld = lektionsdauer(), bloecke = [];
    function zyklus(dauer) {
      var b = E.standardBudget(dauer);
      PA.PHASEN.forEach(function (ph) { if (b[ph.id] > 0) bloecke.push(neuerBlock(ph.id, b[ph.id])); });
    }
    if (art === "ganz") zyklus(g);
    else if (art === "schlaufen") bloecke = lernschlaufen(g, ld);
    else for (var s = 0; s < g; s += ld) zyklus(Math.min(ld, g - s));
    return anGrenzenTeilen(bloecke);
  }
  // Lernschlaufen: Ankommen und Vorwissen nur zu Beginn (Ankommen auch nach einer Pause), danach pro Lektion
  // eine oder mehrere Schlaufen Informieren – Verarbeiten – kurze Zwischenauswertung, am Schluss ein längeres Auswerten.
  // Eine Schlaufe pro rund 40 Min. freier Zeit; keine Schlaufe überschreitet eine Lektionsgrenze.
  function lernschlaufen(g, ld) {
    function r5(x) { return Math.ceil(x / 5 - 0.5) * 5; }
    var res = [], n = Math.ceil(g / ld);
    var vorwissen = Math.min(15, Math.max(5, r5(g * 0.1)));
    var schluss = Math.max(10, r5(g * 0.1));
    function schlaufe(dauer, zwischen) {
      if (dauer < 15) { res.push(neuerBlock("verarbeiten", dauer)); return; }
      var az = zwischen ? 5 : 0, inf = Math.max(5, r5(dauer * 0.35)), ver = dauer - inf - az;
      if (ver < 5) { az = 0; ver = dauer - inf; }
      res.push(neuerBlock("informieren", inf), neuerBlock("verarbeiten", ver));
      if (az) res.push(neuerBlock("auswerten", az));
    }
    for (var l = 1; l <= n; l++) {
      var laenge = Math.min(ld, g - (l - 1) * ld), frei = laenge;
      if (l === 1) { res.push(neuerBlock("ankommen", 5), neuerBlock("vorwissen", vorwissen)); frei -= 5 + vorwissen; }
      else if (pauseNach(l - 1) > 0) { res.push(neuerBlock("ankommen", 5)); frei -= 5; }
      var letzte = l === n;
      if (letzte) frei -= schluss;
      if (frei > 0) {
        var anzahl = Math.max(1, Math.round(frei / 40)), rest = frei;
        for (var k = 1; k <= anzahl; k++) {
          var teil = k === anzahl ? rest : r5(frei / anzahl);
          rest -= teil;
          schlaufe(teil, !(letzte && k === anzahl));
        }
      }
      if (letzte) res.push(neuerBlock("auswerten", schluss + Math.min(0, frei)));
    }
    return res.filter(function (b) { return b.minuten > 0; });
  }
  function signatur() { return gesamtMin() + "|" + lektionsdauer(); }
  // Stand der Lernziele beim Vorschlag (Text und Zielebene), um spätere Änderungen in Schritt 3 anzuzeigen
  function lzSignatur() { return Z.lernziele.filter(function (z) { return z.text.trim(); }).map(function (z) { return z.text.trim() + "§" + ebeneVon(z); }).sort().join("¦"); }
  function ablaufSumme() { return Z.ablauf.reduce(function (s, b) { return s + (Number(b.minuten) || 0); }, 0); }
  function blockName(b) { return b.phasen.map(PA.phasenName).join(" + "); }
  // Farbverlauf über die Phasen einer Methode, die mehrere Phasen abdeckt (Anteile nach Minuten).
  // a, e: Ausschnitt in Minuten ab Beginn der Zeile (Zeitstrahl, wenn die Zeile über eine Lektionsgrenze läuft).
  function phasenVerlauf(b, richtung, hell, a, e) {
    var summe = b.teile.reduce(function (s, t) { return s + t.minuten; }, 0) || 1;
    var f = (Number(b.minuten) || 0) / summe, pos = 0, stops = [];
    a = a || 0; e = e === undefined ? Number(b.minuten) || 0 : e;
    var laenge = e - a || 1;
    b.teile.forEach(function (t) {
      var s = Math.max(pos, a), en = Math.min(pos + t.minuten * f, e);
      if (en > s) stops.push("var(--ph-" + (hell ? "hell-" : "") + t.phase + ") " + ((s - a) / laenge * 100).toFixed(1) + "% " + ((en - a) / laenge * 100).toFixed(1) + "%");
      pos += t.minuten * f;
    });
    return "linear-gradient(" + richtung + ", " + stops.join(", ") + ")";
  }

  // Zeiten und Lektionen je Baustein
  function zeiten() {
    var ld = lektionsdauer(), start = 0;
    return Z.ablauf.map(function (b) {
      var min = Number(b.minuten) || 0;
      var r = { start: start, ende: start + min, lektion: Math.floor(start / ld) + 1, lektionEnde: Math.floor(Math.max(start, start + min - 1) / ld) + 1 };
      start += min;
      return r;
    });
  }

  // Folgende freie Bausteine, die eine Verbundmethode mit abdecken kann
  function folgende(i, m) {
    var res = [], letzte = phasenIndex(Z.ablauf[i].phase);
    for (var j = i + 1; j < Z.ablauf.length; j++) {
      var b = Z.ablauf[j], pi = phasenIndex(b.phase);
      if (b.methodeId || b.methodeName || b.teile || m.aviva.indexOf(b.phase) === -1 || pi <= letzte) break;
      res.push(b); letzte = pi;
    }
    return res;
  }
  function verfuegbarFn(i) {
    return function (m) {
      var b = Z.ablauf[i];
      if (!m.deckt_mehrere_phasen || b.teile) return Number(b.minuten) || 0;
      return folgende(i, m).reduce(function (s, x) { return s + (Number(x.minuten) || 0); }, Number(b.minuten) || 0);
    };
  }
  function andereAuswahl(i) {
    var s = [], ids = [];
    Z.ablauf.forEach(function (b, j) {
      var m = j !== i && methode(b.methodeId);
      if (!m) return;
      if (ids.indexOf(m.id) === -1) ids.push(m.id);
      m.sozialformen.forEach(function (x) { if (s.indexOf(x) === -1) s.push(x); });
    });
    return { sozial: s, ids: ids };
  }
  function kontextEmpfehlung(i) {
    var andere = andereAuswahl(i), b = Z.ablauf[i];
    return {
      profil: profil() || {}, verfuegbarFn: verfuegbarFn(i), gesamtMin: gesamtMin(), lektionsdauer: lektionsdauer(),
      zielebenen: zielebenen(), gewaehlteSozialformen: andere.sozial, gewaehlteMethoden: andere.ids, verworfen: Z.verworfen[b.id] || []
    };
  }

  function aufheben(i) {
    var b = Z.ablauf[i];
    b.methodeId = null; b.methodeName = ""; b.sozial = null; b.kurz = null; b.begruendung = ""; b.quelleText = "";
    if (b.teile) {
      var summe = b.teile.reduce(function (s, t) { return s + t.minuten; }, 0);
      var neu = b.teile.map(function (t, k) { var x = neuerBlock(t.phase, t.minuten); if (k === 0) { x.id = b.id; x.notiz = b.notiz; } return x; });
      neu[neu.length - 1].minuten = Math.max(0, neu[neu.length - 1].minuten + (b.minuten - summe));
      Z.ablauf.splice.apply(Z.ablauf, [i, 1].concat(neu));
    }
  }
  function waehle(i, id) {
    var m = methode(id);
    if (!m) return;
    if (Z.ablauf[i].teile) aufheben(i);
    var b = Z.ablauf[i];
    if (m.deckt_mehrere_phasen && m.aviva.indexOf(b.phase) !== -1) {
      var mit = folgende(i, m);
      if (mit.length) {
        b.teile = [{ phase: b.phase, minuten: Number(b.minuten) || 0 }].concat(mit.map(function (x) { return { phase: x.phase, minuten: Number(x.minuten) || 0 }; }));
        b.phasen = b.teile.map(function (t) { return t.phase; });
        b.minuten = b.teile.reduce(function (s, t) { return s + t.minuten; }, 0);
        Z.ablauf.splice(i + 1, mit.length);
      }
    }
    b.methodeId = id; b.methodeName = ""; b.sozial = null; b.kurz = null; b.begruendung = ""; b.quelleText = "";
    sichern();
  }

  // Automatischer Vorschlag: Vorlage anlegen und pro Baustein die bestbewertete Methode wählen.
  function autoVorschlag(art) {
    Z.vorlageArt = art; Z.ablauf = vorlage(art); Z.ablaufFuer = signatur(); Z.lernzieleFuer = lzSignatur(); Z.verworfen = {}; Z.herkunft = "katalog";
    for (var i = 0; i < Z.ablauf.length; i++) {
      var b = Z.ablauf[i];
      if (b.methodeId) continue;
      var r = E.vorschlaege(b.phase, kontextEmpfehlung(i), 1)[0];
      if (r) { waehle(i, r.m.id); Z.ablauf[i].begruendung = E.begruendung(r); }
    }
    sichern();
  }

  // Vorschlag einer KI (Claude Code oder KI-Chat) übernehmen
  function herkunftText() {
    if (Z.herkunft === "literatur") return Z.herkunftKi === "chat" ? "mit KI-Chat" : "mit Claude Code";
    return Z.herkunft === "katalog" ? "aus dem Methodenkatalog" : "ohne Vorschlag";
  }
  function vorschlagUebernehmen(r) {
    Z.herkunftKi = kiWerkzeug();
    Z.ablauf = r.zeilen.map(function (z) {
      var b = neuerBlock(z.phase, z.minuten);
      b.methodeId = z.methodeId; b.methodeName = z.methodeName; b.sozial = z.sozial; b.kurz = z.kurz;
      b.begruendung = z.begruendung; b.quelleText = z.quelleText;
      return b;
    });
    Z.ablaufFuer = signatur(); Z.lernzieleFuer = lzSignatur(); Z.verworfen = {}; Z.herkunft = "literatur";
    if (r.hinweise && !Z.hinweise) Z.hinweise = r.hinweise;
    sichern();
  }

  // Verlaufsplan-Zeilen
  function quellenText(m) { return m.quellen.map(function (q) { return q.werk + ", S. " + q.seite; }).join("; "); }
  function planZeilen() {
    var zt = zeiten();
    return Z.ablauf.map(function (b, i) {
      var m = methode(b.methodeId), t = zt[i];
      return {
        blockId: b.id, mid: m ? m.id : null, phase: blockName(b), phaseId: b.phasen[0], minuten: Number(b.minuten) || 0,
        start: t.start, ende: t.ende, zeit: t.start + "–" + t.ende + "'",
        uhrzeit: beginnMin() !== null ? uhr(t.start) + "–" + uhr(t.ende, true) : "",
        lektion: t.lektion === t.lektionEnde ? String(t.lektion) : t.lektion + "–" + t.lektionEnde,
        methode: m ? m.name : (b.methodeName || "(keine Methode gewählt)"),
        sozial: b.sozial !== null && b.sozial !== undefined ? b.sozial : (m ? E.sozialText(m) : ""),
        kurz: b.kurz !== null && b.kurz !== undefined ? b.kurz : (m ? m.ablauf.join(" ") : ""),
        notiz: b.notiz || "", begruendung: b.begruendung || "",
        quelle: b.quelleText || (m ? quellenText(m) : "")
      };
    });
  }

  function kontext() {
    var lp = lehrplan() || { titel: "(kein Lehrplan)" };
    var verweis = Z.modus === "eigen" && Z.verweisKey ? PA.lehrplaene.lernzielNachKey(lehrplan(), Z.verweisKey) : null;
    var bezug = [], gesehen = {};
    Z.lernziele.forEach(function (z) {
      if (z.herkunft !== "lehrplan") return;
      var key = z.themaId + "|" + z.ukey;
      if (gesehen[key]) return;
      gesehen[key] = true;
      var u = PA.lehrplaene.unterthema(PA.lehrplaene.thema(PA.lehrplaene.finde(z.lehrplanId), z.themaId), z.ukey);
      bezug.push({ themaId: z.themaId, themaTitel: z.themaTitel, lernfeld: z.lernfeld, unterthemaTitel: z.unterthemaTitel, wahl: z.wahl,
        schluesselbegriffe: (u && u.u.schluesselbegriffe) || [], verknuepfungSuk: (u && u.u.verknuepfung_ges_suk) || [] });
    });
    var lernziele = Z.lernziele.filter(function (z) { return z.text.trim(); }).map(function (z) { var x = PA.kopie(z); x.ebene = ebeneVon(z); return x; });
    return {
      profil: profil(), lehrplan: lp, modus: Z.modus, eigenTitel: Z.eigenTitel, verweis: verweis, lernziele: lernziele, bezug: bezug,
      schwerpunkt: Z.schwerpunkt, gesamtMin: gesamtMin(), lektionen: Z.dauerEinheit === "lektionen" ? Number(Z.dauerWert) : null,
      lektionsdauer: lektionsdauer(), plan: planZeilen(), hinweise: Z.hinweise, material: Z.material,
      datum: Z.datum ? Z.datum.split("-").reverse().map(function (x, i) { return i < 2 ? String(Number(x)) : x; }).join(".") : "", beginn: beginnMin() !== null ? uhr(0) : "", pausen: pausenListe().slice(0, Math.max(0, anzahlLektionen() - 1)),
      literatur: !!Z.literaturImPrompt, kiWerkzeug: kiWerkzeug(), vorschlagOrdner: vorschlagOrdner(), vorlageArt: Z.vorlageArt || "lektion",
      schluesselbegriffe: String(Z.schluessel || "").split(/\s*;\s*/).filter(Boolean), schluesselAngepasst: !!Z.schluesselManuell
    };
  }

  // ---------------- Stepper ----------------
  function zeigeSchritt(n, fokusSetzen) {
    if (!bereit(n)) { PA.meldung("Schritt " + n + " ist noch nicht möglich – zuerst " + fehltFuer(n).join(" und ") + ".", "info"); return; }
    Z.schritt = n; sichern();
    [1, 2, 3, 4].forEach(function (i) {
      document.getElementById("schritt-" + i).hidden = i !== n;
      var b = document.querySelector('.stepper button[data-schritt="' + i + '"]');
      if (i === n) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current");
    });
    // Speicherhinweis in die Titelzeile des aktuellen Schritts (ein Element, wird nur umgehängt)
    var st = document.getElementById("speicherstatus"), tz = document.querySelector("#schritt-" + n + " .titelzeile");
    if (st && tz && st.parentNode !== tz) tz.appendChild(st);
    document.getElementById("btn-zurueck").disabled = n === 1;
    document.getElementById("btn-weiter").hidden = n === 4;
    ({ 1: renderSchritt1, 2: renderSchritt2, 3: renderSchritt3, 4: renderSchritt4 })[n]();
    if (fokusSetzen) { fokus("titel-" + n); window.scrollTo(0, 0); }
  }
  function fokus(id) {
    var h = document.getElementById(id);
    if (!h) return;
    // Liegt das Ziel in einer zugeklappten Lektion (Schritt 3), diese Lektion öffnen
    var zeile = h.closest && h.closest("tr.zu");
    if (zeile) { offeneLektion = Number(zeile.getAttribute("data-lektion")) || 1; renderSchritt3(); h = document.getElementById(id); if (!h) return; }
    if (!/^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(h.tagName)) h.setAttribute("tabindex", "-1");
    h.focus();
  }

  // ---------------- Schritt 1 ----------------
  function renderSchritt1() {
    PA.profile.render(document.getElementById("bereich-profil"), function () { sichern(); renderDauer(); renderLehrplanBereich(); });
    renderDauer();
    renderLehrplanBereich();
  }

  // Dauer direkt unter dem Klassenprofil; optionale Angaben über eine Checkbox
  function renderDauer() {
    var c = PA.leeren(document.getElementById("bereich-dauer"));
    var k3 = el("div", { class: "karte" }, [el("h3", { text: "Dauer und Schwerpunkt" })]);
    var wert = el("input", { type: "number", id: "dauer-wert", min: 1, max: Z.dauerEinheit === "lektionen" ? 12 : 600, value: Z.dauerWert, onchange: function () { Z.dauerWert = Math.max(1, Number(wert.value) || 1); sichern(); } });
    var einheit = el("select", { id: "dauer-einheit", onchange: function () {
      Z.dauerEinheit = einheit.value;
      Z.dauerWert = einheit.value === "minuten" ? Number(Z.dauerWert) * lektionsdauer() : Math.max(1, Math.round(Number(Z.dauerWert) / lektionsdauer()));
      sichern(); renderDauer(); fokus("dauer-einheit");
    } }, [el("option", { value: "lektionen", selected: Z.dauerEinheit === "lektionen", text: "Lektionen" }), el("option", { value: "minuten", selected: Z.dauerEinheit === "minuten", text: "Minuten" })]);
    k3.appendChild(el("div", { class: "zeile eng" }, [
      el("div", {}, [el("label", { for: "dauer-wert", text: "Dauer" }), wert]),
      el("div", {}, [el("label", { for: "dauer-einheit", text: "Einheit" }), einheit])
    ]));
    var datum = el("input", { type: "date", id: "datum", value: Z.datum, onchange: function () { Z.datum = datum.value; sichern(); } });
    var beginn = el("input", { type: "time", id: "beginn", value: Z.beginn, onchange: function () { Z.beginn = beginn.value; sichern(); } });
    var pausen = el("input", { type: "text", id: "pausen", value: Z.pausen, placeholder: "z. B. 5, 15", "aria-describedby": "pausen-hilfe", onchange: function () { Z.pausen = pausen.value; sichern(); } });
    var sp = el("input", { type: "text", id: "schwerpunkt", value: Z.schwerpunkt, placeholder: "z. B. aktuelle Abstimmung, Bezug zum Betrieb", oninput: function () { Z.schwerpunkt = sp.value; sichern(); } });
    // Optionale Angaben über eine Checkbox ein- und ausblenden. Ausgeblendete Werte bleiben erhalten
    // und fliessen wie bisher in die Planung ein (kontext()).
    var an = Z.zusatzAngaben != null ? !!Z.zusatzAngaben : !!(Z.datum || Z.beginn || Z.pausen || Z.schwerpunkt);
    var felder = el("div", { id: "zusatz-felder", class: "zusatz-felder", hidden: !an });
    var check = el("input", { type: "checkbox", id: "zusatz-an", checked: an, "aria-controls": "zusatz-felder", "aria-expanded": an ? "true" : "false", onchange: function () {
      Z.zusatzAngaben = check.checked; felder.hidden = !check.checked;
      check.setAttribute("aria-expanded", check.checked ? "true" : "false"); sichern();
    } });
    var zusatzLabel = el("label", { class: "inline", for: "zusatz-an" }, [check, el("span", {}, ["Datum, Uhrzeit, Pausen und Schwerpunkt ", el("span", { class: "optional", text: "(optional)" })])]);
    k3.appendChild(el("div", { class: "zusatz" }, [zusatzLabel, felder]));
    [
      el("div", { class: "zeile" }, [
        el("div", {}, [el("label", { for: "datum", text: "Datum" }), datum]),
        el("div", {}, [el("label", { for: "beginn", text: "Beginn" }), beginn]),
        el("div", {}, [el("label", { for: "pausen", text: "Pausen nach den Lektionen (Min.)" }), pausen, el("p", { class: "hilfe", id: "pausen-hilfe", text: "Mit Komma getrennt, z. B. «5, 15»." })])
      ]),
      el("p", { class: "hilfe", text: "Mit Beginn und Pausen zeigt der Verlaufsplan Uhrzeiten (wie in einer Unterrichtsplanung üblich)." }),
      el("label", { for: "schwerpunkt", text: "Inhaltlicher Schwerpunkt" }), sp
    ].forEach(function (k) { felder.appendChild(k); });
    c.appendChild(k3);
  }

  // Lehrplan aus PDF über eine KI: Umwandlungsauftrag kopieren, Ergebnis einfügen oder als Datei laden
  var lehrplanImport = { offen: false, info: null };   // nur für die laufende Sitzung
  function nachLehrplanImport(lp, info) { lehrplanImport.offen = true; lehrplanImport.info = { titel: lp.titel, art: info.art, z: info.zusammenfassung, warnungen: info.warnungen }; renderLehrplanBereich(); }
  function lehrplanPdfImport() {
    var chat = kiWerkzeug() === "chat";
    var box = el("div", { class: "lehrplan-pdf" }, [el("h4", { text: "Aus PDF mit KI" }), kiWerkzeugWahl("lp", renderLehrplanBereich)]);
    box.appendChild(el("ol", {}, chat ? [
      el("li", { text: "Umwandlungsauftrag kopieren." }),
      el("li", { text: "Einen KI-Chat öffnen (z. B. ChatGPT), das PDF des Lehrplans hochladen und den Auftrag einfügen." }),
      el("li", { text: "Den Codeblock mit dem JSON kopieren, unten einfügen und «Importieren» wählen. Bei langen Lehrplänen antwortet die KI in Teilen («weiter»): jeden Teil einzeln importieren und «Themen ergänzen» wählen." })
    ] : [
      el("li", { text: "Umwandlungsauftrag kopieren." }),
      el("li", { text: "Das PDF in einen Ordner legen, Claude Code dort öffnen und den Auftrag einfügen." }),
      el("li", { text: "Claude Code speichert «lehrplan-<id>.json» im Ordner. Diese Datei mit «Datei laden» importieren." })
    ]));
    var auftrag = function () { return PA.lehrplaene.umwandlungsauftrag(kiWerkzeug()); };
    var ta = el("textarea", { id: "lp-auftrag", class: "prompt-text", readonly: true });
    ta.value = auftrag();
    box.appendChild(el("details", {}, [el("summary", { text: "Umwandlungsauftrag anzeigen (Prompt)" }), el("label", { for: "lp-auftrag", text: "Umwandlungsauftrag" }), ta]));
    var laden = el("button", { type: "button", class: "sekundaer", onclick: function () { PA.lehrplaene.importieren(nachLehrplanImport); }, text: "Datei laden (JSON)" });
    var json = el("textarea", { id: "lp-json", placeholder: "Hier das JSON aus dem Chat einfügen (Codeblock oder ganze Antwort)." });
    var imp = el("button", { type: "button", class: "sekundaer", onclick: function () {
      if (!json.value.trim()) { PA.meldung("Zuerst das JSON aus dem Chat einfügen.", "info"); json.focus(); return; }
      PA.lehrplaene.importText(json.value, "eingefügtem Text", function (lp, info) { json.value = ""; nachLehrplanImport(lp, info); });
    }, text: "Importieren" });
    var kk = kopierKnopf("lehrplan", function () { return ta.value; }, "Umwandlungsauftrag kopieren", null,
      function (kopiert) { (chat ? imp : laden).classList.toggle("sekundaer", !kopiert); });
    box.appendChild(el("div", { class: "knopfleiste" }, [kk.knopf, chat ? null : laden, kk.zeit]));
    var einfuegen = [el("label", { for: "lp-json", text: "Lehrplan aus dem Chat (JSON)" }), json, el("div", { class: "knopfleiste" }, [imp, chat ? laden : null])];
    box.appendChild(chat ? el("div", { class: "json-einfuegen" }, einfuegen)
      : el("details", { class: "json-einfuegen" }, [el("summary", { text: "Oder JSON als Text einfügen" })].concat(einfuegen)));
    return box;
  }
  // Kontrolle nach dem Import: Umfang, [PRÜFEN]-Stellen, Hinweise der KI
  function importErgebnis(info) {
    var z = info.z, liste = [];
    liste.push(z.themen + " Themen, " + z.lernziele + " Lernziele" + (z.lektionen ? ", zusammen " + z.lektionen + " Lektionen" : "") + (z.ohneLektionen ? " (bei " + z.ohneLektionen + " Themen ohne Lektionenzahl)" : "") + ".");
    if (z.pruefen) liste.push(z.pruefen + " Stelle(n) mit [PRÜFEN] – sie erscheinen so im Text, bis sie im JSON korrigiert und neu importiert sind.");
    z.hinweise.slice(0, 8).forEach(function (h) { liste.push("Hinweis der KI: " + h); });
    if (z.hinweise.length > 8) liste.push("… und " + (z.hinweise.length - 8) + " weitere Hinweise (Feld «hinweise_umwandlung»).");
    info.warnungen.slice(0, 3).forEach(function (w) { liste.push("Prüfung: " + w); });
    return el("div", { class: "hinweis" + (z.pruefen || z.hinweise.length ? " warn" : ""), role: "status" }, [
      el("strong", { text: "Lehrplan «" + info.titel + "» " + info.art + "." }),
      el("ul", {}, liste.map(function (x) { return el("li", { text: x }); })),
      el("p", { text: "Die KI kann sich verlesen: Nummern und Wortlaut einiger Lernziele stichprobenweise mit dem PDF vergleichen. Danach den Lehrplan im Klassenprofil auswählen." }),
      el("button", { type: "button", class: "sekundaer klein", onclick: function () { lehrplanImport.info = null; renderLehrplanBereich(); }, text: "Ausblenden" })
    ]);
  }

  function renderLehrplanBereich() {
    var c = PA.leeren(document.getElementById("bereich-lehrplan"));
    var lp = lehrplan(), p = profil();

    if (Z.schluessel === undefined) { Z.schluessel = ""; Z.schluesselManuell = false; schluesselAktualisieren(); }
    var k2 = el("div", { class: "karte formular-raster" }, [el("h3", { text: "Thema" })]);
    // Info-Symbol inline: nur zusammen mit dem letzten Wort des Titels umbrechen
    var lpTitel = lp ? lp.titel : "kein Lehrplan vorhanden", lpTrenn = lpTitel.lastIndexOf(" ");
    k2.appendChild(el("p", { class: "lehrplan-zeile" }, ["Lehrplan: ", el("strong", { text: lpTitel.slice(0, lpTrenn + 1) }),
      el("span", { class: "nowrap" }, [el("strong", { text: lpTitel.slice(lpTrenn + 1) }), " ",
        PA.infoTipp(p ? "Kommt aus dem Klassenprofil «" + p.name + "». Ändern: im Profil auf «Bearbeiten»." : "Standard, solange kein Klassenprofil angelegt ist. Der Lehrplan wird im Klassenprofil festgelegt.", "Herkunft des Lehrplans")])]));
    var importierte = PA.lehrplaene.alle().filter(function (x) { return PA.lehrplaene.istImportiert(x.id); });
    k2.appendChild(el("details", { open: lehrplanImport.offen, ontoggle: function () { lehrplanImport.offen = this.open; } }, [
      el("summary", { text: "Weitere Lehrpläne importieren oder entfernen" }),
      el("p", { class: "hilfe", text: "Ein öffentlicher Schullehrplan lässt sich als PDF über eine KI umwandeln oder direkt als JSON-Datei importieren (Vorlage: lehrplaene/vorlage.json, Anleitung: docs/neuen-lehrplan-erfassen.txt). Danach im Klassenprofil auswählen." }),
      lehrplanPdfImport(),
      lehrplanImport.info ? importErgebnis(lehrplanImport.info) : null,
      importierte.length ? el("ul", {}, importierte.map(function (x) {
        return el("li", {}, [x.titel + " ", el("button", { type: "button", class: "gefahr klein", onclick: function () {
          PA.bestaetigen("Lehrplan entfernen?", "Der importierte Lehrplan «" + x.titel + "» wird aus diesem Browser entfernt.", "Entfernen", function () {
            PA.lehrplaene.loeschen(x.id); renderSchritt1();
          }, true);
        }, text: "Entfernen" })]);
      })) : el("p", { class: "hilfe", text: "Noch keine Lehrpläne importiert." })
    ]));
    k2.appendChild(el("div", { id: "import-fehler", class: "hinweis fehler", hidden: true, tabindex: "-1" }));
    function modusWechsel(neu) {
      function wechseln() { Z.modus = neu; Z.lernziele = []; Z.schluesselManuell = false; schluesselAktualisieren(); sichern(); renderLehrplanBereich(); }
      if (!Z.lernziele.length) { wechseln(); return; }
      PA.frage({ titel: "Herkunft des Themas wechseln?", text: "Die bisherigen Lernziele dieser Planung werden dabei entfernt.", knoepfe: [{ wert: true, text: "Wechseln", art: "gefahr" }] },
        function (ja) { if (ja) wechseln(); else renderLehrplanBereich(); });
    }
    k2.appendChild(el("fieldset", {}, [el("legend", { text: "Woher kommt das Thema?" }),
      el("label", { class: "inline" }, [el("input", { type: "radio", name: "modus", value: "lehrplan", checked: Z.modus === "lehrplan", onchange: function () { modusWechsel("lehrplan"); } }), "Aus dem Lehrplan (Lernziele lassen sich anpassen und ergänzen)"]),
      el("label", { class: "inline" }, [el("input", { type: "radio", name: "modus", value: "eigen", checked: Z.modus === "eigen", onchange: function () { modusWechsel("eigen"); } }), "Eigenes Thema (nicht im Lehrplan)"])
    ]));
    // Nur bei «Eigenes Thema»: breit in der rechten Spalte auf Höhe der Auswahl, schmal direkt darunter
    if (Z.modus === "eigen") k2.appendChild(el("p", { class: "hinweis kontext", text: "In den Prompts wird klar gekennzeichnet, dass Thema und Lernziele nicht aus dem Lehrplan stammen." }));
    k2.appendChild(Z.modus === "lehrplan" ? themaAuswahl(lp) : eigenesThema(lp));
    k2.appendChild(schluesselFeld());
    c.appendChild(k2);

    // Eigener Block für die Lernziele
    var kL = el("div", { class: "karte formular-raster" }, [el("h3", { id: "lz-titel", text: "Lernziele" })]);
    kL.appendChild(el("div", { id: "lz-bereich" }));
    c.appendChild(kL);
    renderLzListe();
  }

  // Schlüsselbegriffe: aus dem Lehrplan vorgeschlagen, frei editierbar
  function schluesselVorschlag() {
    var liste = [];
    function dazu(u) { ((u && u.u.schluesselbegriffe) || []).forEach(function (s) { if (liste.indexOf(s) === -1) liste.push(s); }); }
    if (Z.modus !== "lehrplan") return "";
    // Unterthema gewählt: dessen Begriffe; nur Thema gewählt: Begriffe aller Unterthemen (ohne Wahlteil)
    if (unterthema()) dazu(unterthema());
    else PA.lehrplaene.unterthemen(thema()).forEach(function (u) { if (!u.wahl) dazu(u); });
    Z.lernziele.forEach(function (z) {
      if (z.herkunft === "lehrplan") dazu(PA.lehrplaene.unterthema(PA.lehrplaene.thema(PA.lehrplaene.finde(z.lehrplanId), z.themaId), z.ukey));
    });
    return liste.join("; ");
  }
  function schluesselAktualisieren() {
    if (Z.schluesselManuell) return;
    Z.schluessel = schluesselVorschlag();
    var ta = document.getElementById("schluessel");
    if (ta) { ta.value = Z.schluessel; hoehe(ta); }
  }
  function schluesselFeld() {
    var u = Z.modus === "lehrplan" ? unterthema() : null;
    // Sichtbarer Hilfetext unter dem Label (kein Platzhalter), mit dem Feld verknüpft
    var hilfeText = Z.modus === "lehrplan" && !thema() ? "Erscheinen automatisch, sobald ein Thema gewählt ist."
      : u && u.wahl ? "Der Lehrplan nennt für den Wahlteil keine Schlüsselbegriffe – bei Bedarf selbst ergänzen, mit Semikolon getrennt."
      : "Begriffe mit Semikolon trennen";
    var ta = el("textarea", { id: "schluessel", value: Z.schluessel || "", rows: 2, "aria-describedby": "schluessel-hilfe",
      oninput: function () { Z.schluessel = ta.value; Z.schluesselManuell = true; hoehe(ta); sichern(); } });
    setTimeout(function () { hoehe(ta); }, 0);
    return el("div", { class: "feld" }, [
      el("div", { class: "label-mit-info" }, [el("label", { for: "schluessel", text: "Schlüsselbegriffe" }),
        PA.infoTipp(Z.modus === "lehrplan"
          ? "Werden aus dem Lehrplan übernommen: zuerst alle Begriffe des Themas, nach der Wahl eines Unterthemas nur dessen Begriffe (plus Unterthemen der gewählten Lernziele). Frei änderbar; mit Semikolon trennen. Bei einem anderen Thema werden sie neu übernommen."
          : "Optional; mit Semikolon trennen.", "Woher kommen die Schlüsselbegriffe?")]),
      el("p", { class: "hilfe", id: "schluessel-hilfe", text: hilfeText }), ta,
      Z.modus === "lehrplan" && Z.schluesselManuell ? el("div", { class: "knopfleiste" }, [el("button", { type: "button", class: "sekundaer klein", onclick: function () {
        Z.schluesselManuell = false; schluesselAktualisieren(); sichern(); renderLehrplanBereich(); fokus("schluessel");
      }, text: "Wieder aus dem Lehrplan übernehmen" })]) : null
    ]);
  }

  function themaAuswahl(lp) {
    var box = el("div");
    if (!lp) { box.appendChild(el("p", { class: "hinweis warn", text: "Kein Lehrplan vorhanden." })); return box; }
    var tSel = el("select", { id: "thema-wahl", onchange: function () {
        var neu = tSel.value;
        function andereThemen(z) { return z.herkunft === "lehrplan" && z.themaId !== neu; }
        function wechseln(entfernen) {
          if (entfernen) Z.lernziele = Z.lernziele.filter(function (z) { return !andereThemen(z); });
          Z.themaId = neu; Z.unterthemaKey = ""; Z.schluesselManuell = false; schluesselAktualisieren(); sichern(); renderLehrplanBereich(); fokus("thema-wahl");
        }
        // Lernziele aus einem anderen Thema: nachfragen, ob sie in der Planung bleiben sollen
        var alte = Z.lernziele.filter(andereThemen);
        if (!neu || !alte.length) { wechseln(false); return; }
        PA.frage({ titel: "Bisherige Lernziele entfernen?",
          text: (alte.length === 1 ? "Aus einem anderen Thema ist 1 Lernziel" : "Aus anderen Themen sind " + alte.length + " Lernziele") + " gewählt (" +
            alte.map(function (z) { return z.wahl ? "Wahlteil " + z.themaId : z.nr; }).join(", ") + "). " + (alte.length === 1 ? "Soll es" : "Sollen sie") + " aus dieser Planung entfernt werden? Eigene Lernziele bleiben.",
          knoepfe: [{ wert: "entfernen", text: "Entfernen", art: "haupt" }, { wert: "behalten", text: "Behalten", art: "sekundaer" }]
        }, function (w) {
          if (!w) { tSel.value = Z.themaId || ""; return; }   // Abbrechen: beim bisherigen Thema bleiben
          wechseln(w === "entfernen");
        });
      } },
      [el("option", { value: "", text: "– Thema wählen –" })].concat(lp.themen.map(function (t) {
        return el("option", { value: t.id, selected: t.id === Z.themaId, text: t.id + " – " + t.titel + (t.lektionen ? " (" + t.lektionen + " L., " + (t.lernfeld || "") + ")" : "") });
      })));
    var fT = el("div", { class: "feld" }, [el("label", { for: "thema-wahl", text: "Thema" }), tSel]);
    box.appendChild(fT);
    var t = thema();
    if (!t) { fT.appendChild(el("p", { class: "hilfe", text: "Die Lehrperson wählt das Thema frei; kein Thema ist vorgegeben." })); return box; }
    if (t.leitidee) fT.appendChild(el("details", { class: "leitidee" }, [el("summary", { text: "Leitidee anzeigen" }), el("p", { text: t.leitidee })]));
    var uSel = el("select", { id: "unterthema-wahl", onchange: function () { Z.unterthemaKey = uSel.value; schluesselAktualisieren(); sichern(); renderLehrplanBereich(); fokus("unterthema-wahl"); } },
      [el("option", { value: "", text: "– Unterthema wählen –" })].concat(PA.lehrplaene.unterthemen(t).map(function (u) {
        return el("option", { value: u.key, selected: u.key === Z.unterthemaKey, text: (u.wahl ? "Wahlteil: " : "") + u.titel });
      })));
    box.appendChild(el("div", { class: "feld" }, [el("label", { for: "unterthema-wahl", text: "Unterthema (inkl. Wahlteil)" }), uSel]));
    return box;
  }

  // Lernziele des gewählten Unterthemas zum Ankreuzen; angekreuzte sind direkt an Ort und Stelle bearbeitbar
  function lzPraefix() { var t = thema(), u = unterthema(); return t && u ? t.id + "|" + u.key + "|" : null; }
  function lzAuswahl() {
    var t = thema(), u = unterthema();
    if (!t || !u) return el("p", { class: "hilfe", text: "Zuerst oben unter «Thema» Thema und Unterthema wählen – dann erscheinen hier die Lernziele des Lehrplans. Eigene Lernziele lassen sich jederzeit ergänzen." });
    var fs = el("fieldset", { class: "checkliste lz-checkliste" }, [el("legend", { text: "Lernziele im Lehrplan – ankreuzen, dann bei Bedarf anpassen" }),
      el("p", { class: "hilfe tipp", text: "Tipp: Lernziele aus mehreren Unterthemen sind möglich – einfach das Unterthema wechseln und weitere ankreuzen." })]);
    u.u.lernziele.forEach(function (z, i) {
      var key = t.id + "|" + u.key + "|" + i, cbId = "lzcb-" + i;
      var gewaehlt = Z.lernziele.filter(function (x) { return x.lzKey === key; })[0];
      var cb = el("input", { type: "checkbox", id: cbId, checked: !!gewaehlt, onchange: function () {
        if (cb.checked) lzHinzufuegenAusLehrplan(key);
        else Z.lernziele = Z.lernziele.filter(function (x) { return x.lzKey !== key; });
        schluesselAktualisieren(); sichern(); renderLzListe(); fokus(cbId);
      } });
      fs.appendChild(el("div", { class: "lz-wahl" + (gewaehlt ? " gewaehlt" : "") }, [
        el("label", { for: cbId }, [cb, el("span", {}, [el("span", { class: "nr-badge", text: u.wahl ? "Wahlteil" : z.nr }), z.text])]),
        gewaehlt ? lzEditor(gewaehlt) : null
      ]));
    });
    return fs;
  }
  // Bearbeitung eines Lernziels: Formulierung, Original wiederherstellen, Zielebene
  function lzEditor(z) {
    var id = "lz-" + z.id;
    function angepasst() { return z.herkunft === "lehrplan" && z.text.trim() !== z.original.trim(); }
    // Beim Tippen nur die betroffenen Teile nachführen (kein Neuaufbau, damit Fokus und Tab-Reihenfolge bleiben)
    function nachfuehren() {
      auto.textContent = "automatisch: " + PA.ebeneName(E.zielebene([z.text]).ebene);
      lab.textContent = z.herkunft === "lehrplan" ? "Formulierung für diese Sequenz" + (angepasst() ? " (angepasst)" : "") : "Formulierung";
      zurueck.hidden = !angepasst();
    }
    var ta = el("textarea", { id: id, value: z.text, rows: 2, placeholder: "Die Lernenden können … (mit einem Verb wie «erklären», «vergleichen»)",
      oninput: function () { z.text = ta.value; hoehe(ta); nachfuehren(); sichern(); } });
    setTimeout(function () { hoehe(ta); }, 0);
    var auto = el("option", { value: "" });
    var zSel = el("select", { id: id + "-ebene", onchange: function () { z.ebeneManuell = zSel.value; sichern(); } },
      [auto].concat(PA.ZIELEBENEN.map(function (e) { return el("option", { value: e, selected: PA.ebeneNorm(z.ebeneManuell) === e, text: PA.ebeneName(e) }); })));
    var lab = el("label", { for: id });
    var zurueck = el("button", { type: "button", class: "sekundaer klein", onclick: function () { z.text = z.original; ta.value = z.text; hoehe(ta); nachfuehren(); sichern(); ta.focus(); }, text: "Original wiederherstellen" });
    nachfuehren();
    return el("div", { class: "lz-editor" }, [lab, ta,
      el("div", { class: "lz-editor-fuss" }, [el("label", { for: id + "-ebene", text: "Zielebene" }), zSel, zurueck])
    ]);
  }

  function eigenesThema(lp) {
    var box = el("div");
    var ti = el("input", { type: "text", id: "eigen-titel", value: Z.eigenTitel, oninput: function () { Z.eigenTitel = ti.value; sichern(); } });
    box.appendChild(el("div", { class: "feld" }, [el("label", { for: "eigen-titel", text: "Titel des Themas" }), ti]));
    if (lp) {
      var gruppen = {};
      var vSel = el("select", { id: "eigen-verweis", onchange: function () { Z.verweisKey = vSel.value; sichern(); } }, [el("option", { value: "", text: "– kein Verweis –" })]);
      PA.lehrplaene.alleLernziele(lp).forEach(function (z) {
        if (!gruppen[z.themaId]) { gruppen[z.themaId] = el("optgroup", { label: z.themaId + " – " + z.themaTitel }); vSel.appendChild(gruppen[z.themaId]); }
        gruppen[z.themaId].appendChild(el("option", { value: z.key, selected: z.key === Z.verweisKey, text: (z.wahl ? "Wahlteil: " : z.nr + " ") + z.text }));
      });
      // Optionen sind ganze Lernziel-Texte (lang): Feld bleibt auf voller Spaltenbreite
      box.appendChild(el("div", { class: "feld" }, [el("label", { for: "eigen-verweis", text: "Verwandtes Lernziel im Lehrplan (optional)" }), vSel]));
    }
    return box;
  }

  function renderLzListe() {
    var c = document.getElementById("lz-bereich");
    if (!c) return;
    PA.leeren(c);
    if (Z.modus === "lehrplan") c.appendChild(lzAuswahl());
    // Lernziele, die nicht in der Checkliste oben stehen: aus anderen Unterthemen und eigene
    var praefix = Z.modus === "lehrplan" ? lzPraefix() : null;
    var weitere = Z.lernziele.filter(function (z) { return !(praefix && z.herkunft === "lehrplan" && z.lzKey.indexOf(praefix) === 0); });
    if (!Z.lernziele.length) c.appendChild(el("p", { class: "hilfe", text: Z.modus === "lehrplan" ? "Noch keine Lernziele gewählt. Oben ankreuzen oder ein eigenes ergänzen." : "Noch keine Lernziele. Mindestens eines hinzufügen." }));
    if (weitere.length) {
      if (Z.modus === "lehrplan") c.appendChild(el("h4", { text: "Weitere Lernziele dieser Sequenz" }));
      c.appendChild(el("ol", { class: "lz-liste" }, weitere.map(function (z) {
        var badge = z.herkunft === "eigen" ? el("span", { class: "herkunft eigen", text: "eigenes Lernziel" })
          : el("span", { class: "herkunft", text: (z.wahl ? "Wahlteil" : "Lehrplan " + z.nr) + " · " + z.unterthemaTitel });
        return el("li", {}, [
          el("div", { class: "lz-kopf" }, [badge,
            el("button", { type: "button", class: "gefahr klein", onclick: function () {
              Z.lernziele = Z.lernziele.filter(function (x) { return x !== z; }); schluesselAktualisieren(); sichern(); renderLzListe(); fokus("lz-titel");
            }, text: "Entfernen", "aria-label": "Lernziel entfernen" })]),
          lzEditor(z)
        ]);
      })));
    }
    c.appendChild(el("div", { class: "knopfleiste" }, [el("button", { type: "button", class: "sekundaer", onclick: function () {
      lzEigenHinzufuegen(); sichern(); renderLzListe(); fokus("lz-" + Z.lernziele[Z.lernziele.length - 1].id);
    }, text: Z.modus === "lehrplan" ? "Eigenes Lernziel ergänzen" : "Lernziel hinzufügen" })]));
  }

  // ---------------- Gemeinsame Bausteine der Methodenanzeige ----------------
  function stufeBadge(r) { return r && !r.ausgeschlossen ? el("span", { class: "stufe " + r.stufe.id, text: r.stufe.text, title: "Berechnet vom Planungsassistenten (" + String(r.punkte).replace(".", ",") + " Punkte). Erklärung: «Was bedeutet ‹passt sehr gut / gut / bedingt›?» über der Tabelle bzw. «Wie entstehen die Vorschläge?» in Schritt 2." }) : null; }
  function merkmale(m) {
    return el("ul", { class: "merkmale" }, [
      el("li", { text: m.dauer_min + "–" + m.dauer_max + " Min." }),
      el("li", { text: E.sozialText(m) }),
      el("li", { text: "Vorbereitung " + m.vorbereitung }),
      el("li", { text: quellenText(m) })
    ]);
  }
  function pruefHinweis(m) {
    var eigene = !m.quellen.some(function (q) { return /Römer|Bernet|Wiechmann/.test(q.werk); });
    return el("p", { class: "quellen-hinweis", text: eigene
      ? "Eigene Methode ohne Buchquelle – Ablauf vor dem Einsatz selbst durchdenken."
      : "Vor dem Einsatz mit der Quelle prüfen: " + quellenText(m) + ". Die Beschreibung hier ist eine eigene Kurzfassung" + (m.geschaetzt && m.geschaetzt.length ? "; geschätzt (nicht aus dem Buch): " + m.geschaetzt.join(", ") : "") + "." });
  }
  // Knopf «Details»: öffnet eine schliessbare Box mit allen Angaben zur Methode (r = Bewertung, optional)
  function details(m, r, hauptknopf) {
    return el("button", { type: "button", class: hauptknopf ? "klein" : "sekundaer klein", "aria-haspopup": "dialog", onclick: function () { zeigeDetails(m, r, this); }, text: "Details", "aria-label": "Details zu " + m.name });
  }
  function zeigeDetails(m, r, ausloeser) {
    var dlg = document.getElementById("dialog-details");
    PA.leeren(dlg);
    function abschnitt(titel, inhalt) { return inhalt ? el("section", { class: "details-abschnitt" }, [el("h3", { text: titel })].concat(inhalt)) : null; }
    var eckpunkte = [
      ["Gruppengrösse", m.gruppengroesse],
      ["Raum", m.raum + (m.braucht_bewegung ? " (braucht Platz für Bewegung)" : "")],
      ["Geräte", m.geraete],
      ["Sprachanforderung", m.sprachanforderung],
      ["Deckt mehrere Phasen ab", m.deckt_mehrere_phasen ? "ja: " + m.aviva.map(PA.phasenName).join(", ") : "nein (" + m.aviva.map(PA.phasenName).join(", ") + ")"]
    ];
    if (m.umfang === "muster") eckpunkte.push(["Grossform", "ab " + m.min_lektionen + " Lektion(en)"]);
    var schliessen = el("button", { type: "button", class: "sekundaer klein", onclick: function () { dlg.close(); }, text: "Schliessen" });
    dlg.appendChild(el("div", { class: "dialog-inhalt" }, [
      el("div", { class: "dialog-kopf" }, [el("h2", { id: "dialog-details-titel", text: m.name }), schliessen]),
      abschnitt("Wie berechnet", r && !r.ausgeschlossen ? [el("p", {}, [stufeBadge(r)]), el("p", { class: "punkte", text: E.punkteText(r) })]
        : r && r.ausgeschlossen ? [el("p", { class: "hinweis warn", text: "Passt nach den Regeln nicht: " + r.grund + "." })] : null),
      abschnitt("Eckpunkte", [el("dl", { class: "eckpunkte" }, [].concat.apply([], eckpunkte.map(function (e) { return [el("dt", { text: e[0] }), el("dd", { text: e[1] })]; })))]),
      abschnitt("Beschreibung der Methode", [el("p", { text: m.kurzbeschreibung }), el("ol", {}, m.ablauf.map(function (s) { return el("li", { text: s }); }))]),
      abschnitt("Eignet sich für", [el("p", { text: m.eignet_sich_fuer })]),
      abschnitt("Stolpersteine", [el("p", { text: m.stolpersteine })]),
      abschnitt("Quelle", [el("p", { text: quellenText(m) })]),
      pruefHinweis(m)
    ]));
    dlg.onclose = function () { if (ausloeser && document.body.contains(ausloeser)) ausloeser.focus(); };
    dlg.showModal();
    schliessen.focus();
  }
  function regelnKarte(titel, zusatz) {
    var p = profil();
    return el("details", { class: "karte" }, [
      el("summary", { text: titel || "Wie entstehen die Vorschläge aus dem Katalog? (Punkte und Passung)" }),
      zusatz ? el("p", { class: "quellen-hinweis", text: zusatz }) : null,
      el("p", { text: "Die Angaben «passt sehr gut», «passt gut» und «passt bedingt» berechnet der Planungsassistent selbst – nicht ein Buch und nicht eine KI. Sie sind keine Qualitätsnote für die Methode, sondern sagen, wie gut die Methode nach festen Regeln zu dieser Zeile passt: zu den gewählten Lernzielen, zum Klassenprofil und zur verfügbaren Zeit. Die Rechnung steht bei jeder Methode unter «Details». Bei Methoden ohne Katalogeintrag (z. B. aus dem Ordner) gibt es keine Passung." }),
      el("p", { text: "Stufen: ab 6 Punkten «passt sehr gut», ab 3,5 Punkten «passt gut», darunter «passt bedingt». Wo die Zielebene nicht zählt (bei «Ankommen» oder ohne Lernziel), gelten 3 bzw. 0,5 Punkte. Beispiel: Zielebene passt +3, Sprache passt +2, Zeit passt +1 = 6 Punkte = «passt sehr gut»." }),
      el("p", { text: "Die Regeln:" }),
      el("ul", {}, [
        el("li", { text: "Ausgeschlossen: Methode passt nicht zur Phase; Mindestdauer grösser als die verfügbare Zeit; Geräte nötig, aber Profil «keine Geräte»; Bewegung nötig, aber kein Platz; Grossform länger als die Sequenz." }),
        el("li", { text: "+3: passt zur Zielebene eines Lernziels (aktuell: " + (zielebenen().map(PA.ebeneName).join(", ") || "keine") + "); +1 bei Nachbarebene." }),
        el("li", { text: "+2: Sprachanforderung passt zum Sprachniveau (" + ((p && p.sprachniveau) || "B1") + "); −2 bzw. −4, wenn sie darüber liegt." }),
        el("li", { text: "+1: Höchstdauer passt in die Zeit der Zeile. +1: bringt eine Sozialform, die sonst noch fehlt. −2: schon an anderer Stelle gewählt." }),
        el("li", { text: "+0,5: Geräte optional nutzbar und vorhanden; −1: Geräte nötig, aber nur einige vorhanden. Gleichstand: alphabetisch. Kein Zufall, keine KI." }),
        el("li", { text: "Methoden über mehrere Phasen (z. B. Gruppenpuzzle) werden nur in ihrer ersten Phase vorgeschlagen und übernehmen die direkt folgenden freien Phasen samt Zeit." })
      ])
    ]);
  }

  // ---------------- Schritt 2: Vorschlag ----------------
  function renderSchritt2() {
    var c = PA.leeren(document.getElementById("bereich-vorschlag"));
    var p = profil(), k = kontext();
    var fehlt = [];
    if (!p) fehlt.push("Klassenprofil");
    if (!k.lernziele.length) fehlt.push("Lernziele");
    if (fehlt.length) c.appendChild(el("p", { class: "hinweis warn", text: "In Schritt 1 fehlt noch: " + fehlt.join(", ") + ". Der Vorschlag wird dadurch weniger passend." }));
    c.appendChild(el("p", { class: "rahmen-zeile", text: "Rahmen: " + k.gesamtMin + " Minuten = " + anzahlLektionen() + " Lektion(en) à " + k.lektionsdauer + " Minuten" }));
    if (Z.ablauf.length) c.appendChild(el("p", { class: "hinweis" }, ["Es gibt bereits einen Verlaufsplan (" + Z.ablauf.length + " Zeilen" + (Z.herkunft === "literatur" || Z.herkunft === "katalog" ? ", " + herkunftText() : "") + ").", el("br"), "Ein neuer Vorschlag ersetzt ihn."]));
    // Ersetzt einen bestehenden Plan erst nach Rückfrage
    function ersetzen(fn) {
      if (!Z.ablauf.length) { fn(); return; }
      PA.bestaetigen("Verlaufsplan ersetzen?", "Der bestehende Verlaufsplan wird mit allen Änderungen und Notizen ersetzt.", "Ersetzen", fn, true);
    }

    // Drei Wege als Auswahlkacheln; die Einstellungen des gewählten Wegs erscheinen darunter
    var wege = [
      ["a", "A", "Sofort-Vorschlag", "Aus dem Methodenkatalog, nach festen Regeln – ohne KI, sofort fertig."],
      ["b", "B", "Mit KI generieren", "Eine KI liest Unterlagen wie frühere Unterrichtsplanungen (Ordner in Claude Code oder Upload im KI-Chat) und schlägt einen begründeten Plan vor."],
      ["c", "C", "Ohne Vorschlag", "Nur die AVIVA-Zeiteinteilung, Methoden selbst wählen."]
    ];
    c.appendChild(el("div", { class: "wege", role: "group", "aria-label": "Weg zum Vorschlag" }, wege.map(function (w) {
      var aktiv = wegOffen.wahl === w[0];
      return el("button", { type: "button", class: "weg-kachel" + (aktiv ? " aktiv" : ""), "aria-pressed": aktiv ? "true" : "false", id: "weg-" + w[0],
        onclick: function () { wegOffen.wahl = w[0]; renderSchritt2(); var p = document.getElementById("weg-panel"); if (p) p.scrollIntoView({ block: "nearest" }); fokus("weg-" + w[0]); } }, [
        el("span", { class: "weg-buchstabe", "aria-hidden": "true", text: w[1] }),
        el("span", { class: "weg-titel", text: w[2] }),
        el("span", { class: "weg-text", text: w[3] })
      ]);
    })));
    if (!wegOffen.wahl) return;
    var panel = el("div", { class: "karte weg-panel formular-raster", id: "weg-panel" });
    c.appendChild(panel);
    var art = Z.vorlageArt || "lektion";
    function option(wert, titel, text, gewaehlt) {
      var an = (gewaehlt || art) === wert;
      return el("label", { class: "inline vorlage-option" + (an ? " aktiv" : "") }, [
        el("input", { type: "radio", name: "vorlage", id: "vorlage-" + wert, value: wert, checked: an, onchange: function () { Z.vorlageArt = wert; sichern(); renderSchritt2(); fokus("vorlage-" + wert); } }),
        el("span", {}, [el("strong", { text: titel }), el("br"), el("span", { class: "hilfe", text: text })])
      ]);
    }
    // Weg B: nur zwei Arten; «Ein AVIVA-Durchgang» gilt dort als Lernschlaufe über die ganze Einheit
    function aufbauWahlKi() {
      var g = art === "lektion" ? "lektion" : "schlaufen";
      return el("fieldset", { class: "vorlagen werkzeug-wahl" }, [el("legend", { text: "Aufbau" }),
        option("lektion", "AVIVA je Lektion", "Jede Lektion durchläuft alle fünf Phasen und endet mit einer Auswertung.", g),
        option("schlaufen", "Lernschlaufen", "AVIVA-Phasen in beliebiger Reihenfolge über die ganze Einheit, z. B. mehrmals Informieren – Verarbeiten mit Zwischenauswertungen.", g)
      ]);
    }
    function aufbauWahl() {
      return el("fieldset", { class: "vorlagen" }, [el("legend", { text: "Aufbau" }),
        option("lektion", "AVIVA je Lektion", "Jede Lektion hat alle fünf Phasen (5/10/25/40/20 %, Auswerten mind. 10 Min.)."),
        option("ganz", "Ein AVIVA-Durchgang", "Jede Phase einmal, über alle Lektionen verteilt (an den Lektionsgrenzen geteilt)."),
        option("schlaufen", "Lernschlaufen", "Ankommen und Vorwissen zu Beginn, dann wiederholt Informieren – Verarbeiten – kurze Zwischenauswertung, am Schluss ein längeres Auswerten.")
      ]);
    }

    if (wegOffen.wahl === "c") {
      panel.appendChild(el("h3", { text: "C · Ohne Vorschlag beginnen" }));
      panel.appendChild(el("p", { class: "hilfe", text: "Legt nur die AVIVA-Zeilen an, ohne Methoden. Die Methoden werden in Schritt 3 gewählt." }));
      panel.appendChild(aufbauWahl());
      panel.appendChild(el("div", { class: "knopfleiste" }, [el("button", { type: "button", onclick: function () {
        ersetzen(function () { Z.ablauf = vorlage(art); Z.ablaufFuer = signatur(); Z.lernzieleFuer = lzSignatur(); Z.verworfen = {}; Z.herkunft = "leer"; sichern(); zeigeSchritt(3, true); });
      }, text: "Zeiteinteilung anlegen →" })]));
      return;
    }
    if (wegOffen.wahl === "b") { wegB(panel, k, ersetzen, aufbauWahlKi); return; }

    // Weg A: aus dem Katalog
    var kA = panel;
    kA.appendChild(el("h3", { id: "weg-a-titel", text: "A · Sofort-Vorschlag aus dem Methodenkatalog" }));
    kA.appendChild(el("p", { class: "hilfe", text: "Die App teilt die Zeit nach AVIVA auf und wählt pro Zeile die am besten passende Methode aus dem Katalog (regelbasiert, ohne KI). Die Methoden stammen aus Römer, Bernet und Wiechmann/Wildhirt." }));
    kA.appendChild(aufbauWahl());
    kA.appendChild(el("div", { class: "knopfleiste" }, [el("button", { type: "button", onclick: function () {
      ersetzen(function () {
        autoVorschlag(art);
        PA.meldung("Vorschlag aus dem Katalog erzeugt (" + Z.ablauf.length + " Zeilen).", "ok");
        zeigeSchritt(3, true);
      });
    }, text: "Vorschlag erzeugen →" })]));
    kA.appendChild(regelnKarte());
  }

  // Kopier-Knopf mit bleibendem Zustand: bleibt grün («✓ Kopiert – erneut kopieren», mit Uhrzeit),
  // solange der Text unverändert ist; ändert sich der Text, springt er zurück. Gespeichert in Z.kopiert.
  function kopierKnopf(schluessel, textFn, beschriftung, klasse, beiAenderung) {
    var knopf = el("button", { type: "button", class: klasse || null });
    var zeit = el("span", { class: "kopiert-zeit hilfe", "aria-live": "polite" });
    function stand() { var s = (Z.kopiert || {})[schluessel]; return s && s.pruefwert === PA.pruefwert(textFn()) ? s : null; }
    function aktualisieren() {
      var s = stand();
      knopf.classList.toggle("kopiert", !!s);
      knopf.textContent = s ? "✓ Kopiert – erneut kopieren" : beschriftung;
      zeit.textContent = s ? "kopiert um " + s.zeit : "";
      if (beiAenderung) beiAenderung(!!s);
    }
    knopf.addEventListener("click", function () {
      var text = textFn();
      PA.kopieren(text, null, function () {
        var d = new Date();
        Z.kopiert = Z.kopiert || {};
        Z.kopiert[schluessel] = { pruefwert: PA.pruefwert(text), zeit: d.getHours() + ":" + String(d.getMinutes()).padStart(2, "0") };
        sichern(); aktualisieren();
      });
    });
    aktualisieren();
    return { knopf: knopf, zeit: zeit, aktualisieren: aktualisieren };
  }

  // Weg B: Planungsauftrag für Claude Code und Laden des Ergebnisses
  function wegB(kB, k, ersetzen, aufbauWahlKi) {
    var chat = k.kiWerkzeug === "chat";
    kB.appendChild(el("h3", { text: "B · Vorschlag mit KI generieren" }));
    // Wahl des Werkzeugs: Claude Code (Ordner, Datei) oder KI-Chat (Upload, JSON im Chat)
    kB.appendChild(kiWerkzeugWahl("ki", renderSchritt2));
    kB.appendChild(aufbauWahlKi());
    kB.appendChild(el("p", { class: "hilfe" }, chat
      ? ["Die App selbst liest keine Dateien und sendet nichts. Sie erstellt einen Planungsauftrag für den Chat; die Unterlagen (z. B. frühere Unterrichtsplanungen) werden dort hochgeladen. ",
        PA.infoTipp("Datenschutz und Urheberrecht: Die App sendet nichts. Hochgeladene Dateien gehen an den Anbieter des Chats (z. B. OpenAI bei ChatGPT, Google bei Gemini, Microsoft bei Copilot) und werden dort verarbeitet; je nach Anbieter und Einstellung auch zum Training. Bücher nur hochladen, wenn die Lizenz das erlaubt; keine Dateien mit Personendaten von Lernenden. Die Regeln der Schule zu KI-Werkzeugen beachten.", "Datenschutz und Urheberrecht")]
      : ["Die App selbst liest keine Dateien. Sie erstellt einen Planungsauftrag; Claude Code liest die Unterlagen in dem Ordner, in dem es geöffnet wird (z. B. frühere Unterrichtsplanungen), und speichert den Vorschlag als Datei, die hier geladen wird. ",
        PA.infoTipp("Datenschutz und Urheberrecht: Die App sendet nichts. Claude Code verarbeitet die gelesenen Dateien bei Anthropic, um den Vorschlag zu erstellen; veröffentlicht wird nichts. Der Auftrag verlangt eigene Worte statt wörtlicher Übernahmen und Quellenangaben mit Seite. Keine Dateien mit Personendaten von Lernenden in den Ordner legen.", "Datenschutz und Urheberrecht")]));
    kB.appendChild(el("ol", {}, chat ? [
      el("li", { text: "Planungsauftrag kopieren." }),
      el("li", { text: "Einen KI-Chat öffnen (z. B. ChatGPT, Gemini, Copilot), die Unterlagen hochladen und den Auftrag einfügen." }),
      el("li", { text: "Die KI gibt den Vorschlag als JSON in einem Codeblock aus. Den Codeblock kopieren (meist über das Kopier-Symbol oben rechts im Block)." }),
      el("li", { text: "Unten einfügen und «Übernehmen» wählen. Bietet die KI eine Datei an, geht auch «Datei laden». Danach in Schritt 3 anpassen." })
    ] : [
      el("li", { text: "Planungsauftrag kopieren." }),
      el("li", { text: "Claude Code mit dem Ordner der Unterlagen öffnen (Desktop-App «Code»: diesen Ordner wählen; oder im Terminal dort «claude»). Weitere Ordner bei Bedarf der Sitzung hinzufügen. Dann den Auftrag einfügen." }),
      el("li", {}, ["Claude Code speichert den Vorschlag im Ablageordner (siehe unten) als ", el("code", { text: PA.vorschlag.dateiStamm(k) + "-HHMM.json" }), " (HHMM = Uhrzeit) und nennt den Pfad. Frühere Vorschläge bleiben erhalten und gelten nicht als Unterlagen."]),
      el("li", { text: "Hier «Vorschlag laden» wählen und die Datei öffnen. Danach in Schritt 3 anpassen." })
    ]));
    var kk;   // Kopier-Knopf, siehe unten
    var auftragTa = el("textarea", { id: "planungsauftrag", class: "prompt-text", readonly: true });
    auftragTa.value = PA.vorschlag.auftrag(k);
    // Ablageordner (nur Claude Code). Der Browser kann keinen Ordnerpfad auslesen, darum als Texteingabe.
    if (!chat) {
      var ordnerHilfe = el("p", { class: "hilfe", id: "vorschlag-ordner-hilfe" });
      var ordnerFeld = el("input", { type: "text", id: "vorschlag-ordner", value: vorschlagOrdner(), spellcheck: "false",
        placeholder: PA.vorschlag.ORDNER, "aria-describedby": "vorschlag-ordner-hilfe", onchange: function () {
          var o = PA.vorschlag.ordnerBereinigen(ordnerFeld.value);
          PA.speicher.schreiben("vorschlagOrdner", o === PA.vorschlag.ORDNER ? "" : o);
          ordnerFeld.value = o; k.vorschlagOrdner = o;
          auftragTa.value = PA.vorschlag.auftrag(k); ordnerHilfeText(); kk.aktualisieren();
        } });
      var ordnerHilfeText = function () {
        var o = vorschlagOrdner();
        ordnerHilfe.textContent = (PA.vorschlag.istAbsolut(o)
          ? "Fester Ordner. Liegt er ausserhalb des Arbeitsordners, fragt Claude Code beim Speichern um Erlaubnis."
          : "Unterordner des Ordners, in dem Claude Code geöffnet wird.") +
          " Möglich ist ein Name (z. B. «" + PA.vorschlag.ORDNER + "») oder ein ganzer Pfad (Windows: Ordner im Explorer mit Rechtsklick → «Als Pfad kopieren»). Gilt für alle Planungen; leer = Standard.";
      };
      ordnerHilfeText();
      kB.appendChild(el("div", { class: "feld" }, [el("label", { for: "vorschlag-ordner", text: "Ablageordner für den Vorschlag" }), ordnerFeld, ordnerHilfe]));
    }
    kB.appendChild(el("details", {}, [el("summary", { text: "Planungsauftrag anzeigen (Prompt)" }), el("label", { for: "planungsauftrag", text: chat ? "Planungsauftrag für den KI-Chat" : "Planungsauftrag für Claude Code" }), auftragTa]));
    var fehlerBox = el("div", { id: "vorschlag-fehler", class: "hinweis fehler", hidden: true, tabindex: "-1" });
    // Gemeinsame Übernahme für Datei und eingefügten Text
    function uebernehmen(text, quelle) {
      var r = PA.vorschlag.pruefe(text, gesamtMin(), lektionsdauer());
      if (r.fehler.length) {
        PA.leeren(fehlerBox); fehlerBox.hidden = false;
        fehlerBox.appendChild(el("p", {}, [el("strong", { text: quelle + " kann nicht übernommen werden:" })]));
        fehlerBox.appendChild(el("ul", {}, r.fehler.map(function (f) { return el("li", { text: f }); })));
        fehlerBox.focus(); return;
      }
      fehlerBox.hidden = true;
      ersetzen(function () {
        vorschlagUebernehmen(r);
        Z.importHinweise = r.warnungen; sichern();
        PA.meldung(quelle + " übernommen (" + r.zeilen.length + " Zeilen).", "ok");
        zeigeSchritt(3, true);
      });
    }
    var laden = el("button", { type: "button", class: "sekundaer", onclick: function () {
        PA.dateiWaehlen(".json,application/json", function (text, name) { uebernehmen(text, "Vorschlag aus «" + name + "»"); });
      }, text: chat ? "Datei laden" : "Vorschlag laden (JSON) →" });
    var jsonTa = el("textarea", { id: "vorschlag-json", class: "prompt-text", placeholder: "Hier das JSON aus dem Chat einfügen (Codeblock oder ganze Antwort)." });
    var uebernahme = el("button", { type: "button", class: "sekundaer", onclick: function () {
        if (!jsonTa.value.trim()) { PA.meldung("Zuerst das JSON aus dem Chat einfügen.", "info"); jsonTa.focus(); return; }
        uebernehmen(jsonTa.value, "Eingefügter Vorschlag");
      }, text: "Übernehmen →" });
    // Nach dem Kopieren wird der nächste Schritt zum Hauptknopf (Datei laden bzw. Übernehmen)
    kk = kopierKnopf("auftrag", function () { return auftragTa.value; }, "Planungsauftrag kopieren", null,
      function (kopiert) { (chat ? uebernahme : laden).classList.toggle("sekundaer", !kopiert); });
    kB.appendChild(el("div", { class: "knopfleiste" }, [
      kk.knopf,
      el("button", { type: "button", class: "sekundaer", onclick: function () { PA.herunterladen("planungsauftrag-" + PA.datumHeute() + ".txt", auftragTa.value); }, text: "Als .txt herunterladen" }),
      chat ? null : laden, kk.zeit
    ]));
    var einfuegen = [el("label", { for: "vorschlag-json", text: "Vorschlag aus dem Chat (JSON)" }), jsonTa,
      el("div", { class: "knopfleiste" }, [uebernahme, chat ? laden : null])];
    // Beim KI-Chat ist das Einfügen der Hauptweg; bei Claude Code steht es zugeklappt als Alternative bereit
    kB.appendChild(chat ? el("div", { class: "json-einfuegen" }, einfuegen)
      : el("details", { class: "json-einfuegen" }, [el("summary", { text: "Oder JSON als Text einfügen" })].concat(einfuegen)));
    kB.appendChild(fehlerBox);
  }

  // ---------------- Schritt 3: Verlaufsplan anpassen ----------------
  function hoehe(ta) { ta.style.height = "auto"; ta.style.height = (ta.scrollHeight + 2) + "px"; }

  function renderSchritt3() {
    var c = PA.leeren(document.getElementById("bereich-uebersicht"));
    if (!Z.ablauf.length) {
      c.appendChild(el("div", { class: "karte" }, [el("p", { text: "Noch kein Verlaufsplan. Zuerst in Schritt 2 einen Vorschlag erzeugen oder laden." }),
        el("button", { type: "button", onclick: function () { zeigeSchritt(2, true); }, text: "← Zu Schritt 2" })]));
      c.appendChild(sequenzenKarte("Sequenz"));
      return;
    }
    var k = kontext(), p = k.profil;
    var karte = el("div", { class: "karte plan-karte" });   // darf breiter sein als die Spalte (so breit wie die Tabelle braucht, siehe planBreite)
    var themen = k.modus === "eigen" ? (Z.eigenTitel || "Eigenes Thema") : (k.bezug.map(function (x) { return x.themaId + " " + x.themaTitel + " – " + x.unterthemaTitel; }).join("; ") || "(kein Thema gewählt)");
    function angabe(name, wert) { return el("p", { class: "angabe" }, [el("strong", { text: name + ": " }), wert]); }
    karte.appendChild(el("details", { class: "rahmen" }, [el("summary", { text: "Rahmen der Planung: " + (p ? p.name : "kein Profil") + " · " + themen + " · " + k.lernziele.length + " Lernziel(e)" }),
      angabe("Klasse", p ? p.name + (p.beruf ? ", " + p.beruf : "") + ", " + p.lehrjahr + ". Lehrjahr" : "(kein Profil)"),
      angabe("Thema", themen),
      angabe("Lernziele", k.lernziele.length ? "" : "–"),
      k.lernziele.length ? el("ol", { class: "angabe-liste" }, k.lernziele.map(function (z) {
        return el("li", { text: z.text + " (" + PA.ebeneName(z.ebene) + "; " + (z.herkunft === "eigen" ? "eigenes Lernziel" : (z.wahl ? "Wahlteil" : z.nr) + (z.text.trim() !== z.original.trim() ? ", angepasst" : "")) + ")" });
      })) : null,
      angabe("Dauer", k.gesamtMin + " Minuten (" + anzahlLektionen() + " Lektion(en) à " + k.lektionsdauer + " Min.)"),
      angabe("Vorschlag", herkunftText())
    ]));
    var s = ablaufSumme(), g = k.gesamtMin;
    karte.appendChild(el("p", {}, [el("span", { class: s === g ? "summe-ok" : "summe-falsch", text: "Summe " + s + " von " + g + " Minuten" + (s === g ? " ✓" : " – " + (s > g ? "zu viel: " + (s - g) : "es fehlen " + (g - s)) + " Minuten") })]));
    if (Z.ablaufFuer && Z.ablaufFuer !== signatur()) karte.appendChild(el("p", { class: "hinweis warn nicht-drucken", text: "Die Dauer oder Lektionsdauer wurde seit dem Vorschlag geändert. Zeiten anpassen oder in Schritt 2 neu erzeugen." }));
    // Lernziele seit dem Vorschlag geändert: Plan bleibt, Methoden wurden aber für die früheren Lernziele gewählt
    if (Z.ablauf.length && Z.lernzieleFuer != null && Z.lernzieleFuer !== lzSignatur()) karte.appendChild(el("div", { class: "hinweis warn nicht-drucken" }, [
      el("p", { text: "Die Lernziele wurden seit dem Vorschlag geändert. Der Verlaufsplan bleibt unverändert; die Methoden wurden für die früheren Lernziele gewählt. Methoden prüfen oder in Schritt 2 einen neuen Vorschlag erzeugen." }),
      el("button", { type: "button", class: "sekundaer klein", onclick: function () { Z.lernzieleFuer = lzSignatur(); sichern(); renderSchritt3(); fokus("titel-3"); }, text: "Hinweis ausblenden" })
    ]));
    // Hinweise aus einem geladenen Vorschlag bleiben sichtbar, bis sie ausgeblendet werden
    if (Z.importHinweise && Z.importHinweise.length) karte.appendChild(el("div", { class: "hinweis warn nicht-drucken" }, [
      el("strong", { text: "Hinweise zum geladenen Vorschlag" }), el("ul", {}, Z.importHinweise.map(function (h) { return el("li", { text: h }); })),
      el("button", { type: "button", class: "sekundaer klein", onclick: function () { Z.importHinweise = []; sichern(); renderSchritt3(); }, text: "Hinweise ausblenden" })
    ]));
    karte.appendChild(zeitstrahl());
    var erklaerung = regelnKarte("Was bedeutet «passt sehr gut / gut / bedingt»?", "Die Methodenbeschreibungen sind eigene Kurzfassungen. Jede Methode vor dem Einsatz mit der angegebenen Quelle (Buch und Seite) prüfen.");
    erklaerung.classList.add("nicht-drucken");
    karte.appendChild(erklaerung);
    karte.appendChild(el("p", { class: "hilfe volle-breite nicht-drucken", text: "Alles ist bearbeitbar: Minuten, Phase, Sozialform und Ablauf direkt ändern; «Methode ändern» zeigt passende Vorschläge und den ganzen Katalog. Zeilen am Griff ⠿ ziehen oder über «⋯» verschieben, teilen und löschen. «+ Phase einfügen» steht am Ende jeder Lektion." }));

    var tb = el("tbody"), zt = zeiten(), letzteLektion = 0, nachRender = [], zeilen = planZeilen();
    var spalten = 7, dragVon = null, mehrereL = anzahlLektionen() > 1;
    Z.ablauf.forEach(function (b, i) {
      var t = zt[i], m = methode(b.methodeId), r = zeilen[i];
      // Lektionszeilen: jede Lektion bekommt eine Kopfzeile, auch wenn sie mitten in einer Zeile beginnt
      while (letzteLektion < t.lektion) {
        if (letzteLektion > 0) tb.appendChild(einfuegeZeile(i, spalten, letzteLektion));
        letzteLektion++;
        var start = (letzteLektion - 1) * k.lektionsdauer;
        if (letzteLektion > 1 && pauseNach(letzteLektion - 1)) {
          var pz = pauseNach(letzteLektion - 1);
          tb.appendChild(el("tr", { class: "pause" }, [el("td", { colspan: spalten, text: "Pause" + (beginnMin() !== null ? " " + uhr(start, true) + "–" + uhrText(beginnMin() + start + pausenListe().slice(0, letzteLektion - 1).reduce(function (s, x) { return s + x; }, 0)) : "") + " (" + pz + " Min.)" })]));
        }
        (function (lek) {
          var offen = !istZu(lek), zusatz = start < t.start ? " (beginnt bei " + (uhr(start) || start + "'") + " während der vorherigen Zeile)" : "";
          var anzahl = zt.filter(function (x) { return x.lektion === lek; }).length;
          var inhalt = mehrereL
            ? el("button", { type: "button", class: "lektion-knopf", "aria-expanded": offen ? "true" : "false", onclick: function () {
                offeneLektion = offen ? 0 : lek; renderSchritt3(); var k = document.getElementById("lektion-" + lek); if (k) k.focus();
              }, id: "lektion-" + lek }, [el("span", { class: "pfeil", "aria-hidden": "true" }), "Lektion " + lek + zusatz,
                offen ? null : el("span", { class: "hilfe", text: "  · " + anzahl + " Zeile(n) – zum Öffnen klicken" })])
            : "Lektion " + lek + zusatz;
          tb.appendChild(el("tr", { class: "lektion" }, [el("td", { colspan: spalten }, [inhalt])]));
        })(letzteLektion);
      }
      var id = "z-" + b.id;
      var min = el("input", { type: "number", id: id + "-min", min: 0, step: 5, value: b.minuten, "aria-label": "Minuten Zeile " + (i + 1), onchange: function () { b.minuten = Math.max(0, Number(min.value) || 0); sichern(); renderSchritt3(); fokus(id + "-min"); } });
      var phSel = el("select", { id: id + "-phase", disabled: !!b.teile, "aria-label": "Phase Zeile " + (i + 1), onchange: function () { b.phase = phSel.value; b.phasen = [b.phase]; sichern(); renderSchritt3(); fokus(id + "-phase"); } },
        PA.PHASEN.map(function (ph) { return el("option", { value: ph.id, selected: ph.id === b.phase, text: ph.name }); }));
      var soz = el("input", { type: "text", value: r.sozial, "aria-label": "Sozialform Zeile " + (i + 1), onchange: function () { b.sozial = soz.value; sichern(); } });
      var kurz = el("textarea", { value: r.kurz, placeholder: "Was tun Lehrperson und Lernende?", "aria-label": "Ablauf Zeile " + (i + 1), oninput: function () { b.kurz = kurz.value; hoehe(kurz); sichern(); } });
      var notiz = el("textarea", { value: r.notiz, placeholder: "z. B. Fallbeispiel aus dem Betrieb", "aria-label": "Hinweis für die KI, Zeile " + (i + 1), oninput: function () { b.notiz = notiz.value; hoehe(notiz); sichern(); } });
      nachRender.push(kurz, notiz);
      var bew = m ? E.bewerte(m, b.phase, kontextEmpfehlung(i)) : null;
      function verschiebe(d, knopf) { var j = i + d; if (j < 0 || j >= Z.ablauf.length) return; Z.ablauf.splice(j, 0, Z.ablauf.splice(i, 1)[0]); sichern(); renderSchritt3(); fokus("z-" + b.id + "-" + knopf); }
      // Ziehen und Ablegen: nur über den Griff, damit Textfelder normal bedienbar bleiben
      var tr = el("tr", { class: "planzeile" + (istZu(t.lektion) ? " zu" : ""), "data-lektion": t.lektion,
        ondragstart: function (e) { dragVon = i; tr.classList.add("zieht"); e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", String(i)); },
        ondragend: function () { tr.draggable = false; tr.classList.remove("zieht"); },
        ondragover: function (e) { if (dragVon !== null && dragVon !== i) { e.preventDefault(); tr.classList.add("ziel"); } },
        ondragleave: function () { tr.classList.remove("ziel"); },
        ondrop: function (e) {
          e.preventDefault(); tr.classList.remove("ziel");
          if (dragVon === null || dragVon === i) return;
          var block = Z.ablauf.splice(dragVon, 1)[0]; Z.ablauf.splice(i, 0, block); dragVon = null;
          sichern(); renderSchritt3(); PA.meldung("Zeile verschoben.", "ok");
        } });
      var griff = el("span", { class: "ziehgriff", title: "Zum Verschieben ziehen", "aria-hidden": "true", text: "⠿",
        onmousedown: function () { tr.draggable = true; }, onmouseup: function () { tr.draggable = false; } });
      function teilen() {
        var teil = 5;
        if (!b.teile && b.minuten >= 10) { teil = Math.floor(b.minuten / 2 / 5) * 5; b.minuten -= teil; }
        var nb = neuerBlock(b.phasen[b.phasen.length - 1], teil); Z.ablauf.splice(i + 1, 0, nb); sichern(); renderSchritt3(); fokus("z-" + nb.id + "-min");
      }
      // Löschen mit «Rückgängig» statt Rückfrage
      function loeschen() {
        var alt = Z.ablauf.splice(i, 1)[0]; sichern(); renderSchritt3();
        PA.meldung("Zeile «" + blockName(alt) + (r.mid || alt.methodeName ? " · " + r.methode : "") + "» gelöscht.", "info", { text: "Rückgängig", fn: function () {
          i = Math.min(i, Z.ablauf.length);
          Z.ablauf.splice(i, 0, alt); sichern(); renderSchritt3(); fokus("z-" + alt.id + "-min");
        } });
      }
      tr.appendChild(el("td", { class: "reihenfolge nicht-drucken" }, [griff,
        PA.menue("Aktionen für Zeile " + (i + 1), [
          i > 0 ? { text: "↑ Nach oben", fn: function () { verschiebe(-1, "min"); } } : null,
          i < Z.ablauf.length - 1 ? { text: "↓ Nach unten", fn: function () { verschiebe(1, "min"); } } : null,
          { text: "Teilen (zwei Zeilen derselben Phase)", fn: teilen },
          { text: "Zeile löschen", fn: loeschen, gefahr: true }
        ])
      ]));
      tb.appendChild(tr);
      [
        el("td", { class: "zeit" }, [r.uhrzeit ? el("strong", { text: r.uhrzeit }) : r.zeit, r.uhrzeit ? el("div", { class: "hilfe", text: r.zeit }) : el("br"), min, " Min.", t.lektion !== t.lektionEnde ? el("div", { class: "hilfe", text: "läuft in Lektion " + t.lektionEnde + " weiter" }) : null]),
        el("td", { class: "phase-zelle ph-" + b.phasen[0] + (b.teile ? " mehrere" : ""), style: b.teile ? "--mp-senkrecht:" + phasenVerlauf(b, "180deg", false) : null },
          [b.teile ? el("strong", { text: blockName(b) }) : phSel]),
        el("td", { class: "methode-zelle" }, [
          el("strong", { text: r.methode }), " ", stufeBadge(bew),
          b.teile && b.phasen.indexOf("auswerten") !== -1 ? el("div", { class: "hilfe", text: "Die Auswertung ist Teil dieser Methode." }) : null,
          r.begruendung ? el("div", { class: "begruendung-zeile", text: r.begruendung }) : null,
          bew && bew.ausgeschlossen ? el("div", { class: "hinweis warn", text: "Achtung: " + bew.grund + "." }) : null,
          el("div", { class: "knopfleiste nicht-drucken" }, [
            m ? details(m, bew, true) : null,
            el("button", { type: "button", class: m ? "sekundaer klein" : "klein", onclick: function () { oeffneMethodenwahl(i); }, text: m || b.methodeName ? "Methode ändern" : "Methode wählen" })
          ])
        ]),
        el("td", {}, [soz]), el("td", {}, [kurz]), el("td", {}, [notiz])
      ].forEach(function (td) { tr.appendChild(td); });
    });
    tb.appendChild(einfuegeZeile(Z.ablauf.length, spalten, letzteLektion));
    karte.appendChild(el("div", { style: "overflow-x:auto" }, [el("table", { class: "plan" }, [
      el("thead", {}, [el("tr", {}, ["", "Zeit", "Phase", "Methode", "Sozialform", "Ablauf", "Hinweis für die KI"].map(function (h, j) { return el("th", { scope: "col", class: j === 0 ? "nicht-drucken" : null, text: h, "aria-label": j === 0 ? "Zeile bearbeiten" : null }); }))]), tb
    ])]));
    karte.appendChild(el("div", { class: "knopfleiste" }, [
      el("button", { type: "button", onclick: function () { PA.exportWord(kontext(), (p && p.name) || ""); }, text: "In Word exportieren" }),
      PA.infoTipp("Erstellt ein Dokument zum Weiterarbeiten ausserhalb der App: eine Word-Datei (.doc) im Aufbau einer Unterrichtsplanung (Kopftabelle, Verlaufsplanung mit Lektionen und Pausen, Quellen der Methoden). Die Spalten «Medien & Material» und «Zwischen-/Lernprodukt» bleiben leer zum Ergänzen. Die App kann die Word-Datei nicht wieder einlesen – der Arbeitsstand lässt sich unter «Sequenz speichern und öffnen» sichern.", "Was ist der Word-Export?")
    ]));
    c.appendChild(karte);
    planBreite(true);
    nachRender.forEach(hoehe);
    c.appendChild(sequenzenKarte(themen));
  }

  // Verlaufsplan-Karte so breit, wie die Tabelle mindestens braucht (CSS begrenzt auf 840px bis Fensterbreite minus Rand).
  // Gemessen wird die Mindestbreite der Tabelle (Hülle kurz auf 1px); bei Fensteränderungen neu, Textfeld-Höhen dann nachführen.
  function planBreite(beimRendern) {
    var karte = document.querySelector(".plan-karte"), t = karte && karte.querySelector("table.plan");
    if (!t || !karte.offsetParent) return;
    var huelle = t.parentNode;
    huelle.style.width = "1px"; var noetig = t.offsetWidth; huelle.style.width = "";
    var cs = getComputedStyle(karte), rand = karte.offsetWidth - karte.clientWidth + parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
    karte.style.setProperty("--plan-noetig", Math.ceil(noetig + rand) + "px");
    if (!beimRendern) karte.querySelectorAll("table.plan textarea").forEach(hoehe);
  }

  // Zeitstrahl: pro Lektion ein Balken mit den Phasen (Farbe) und Minuten; Klick öffnet die Lektion
  function zeitstrahl() {
    var ld = lektionsdauer(), n = anzahlLektionen(), zt = zeiten(), g = gesamtMin(), zeilen = planZeilen();
    var box = el("div", { class: "zeitstrahl nicht-drucken", "aria-label": "Zeitstrahl der Sequenz" });
    for (var l = 1; l <= n; l++) {
      (function (lek) {
        var von = (lek - 1) * ld, bis = Math.min(lek * ld, g);
        var balken = el("div", { class: "zeitstrahl-balken" });
        Z.ablauf.forEach(function (b, i) {
          var a = Math.max(zt[i].start, von), e = Math.min(zt[i].ende, bis);
          if (e <= a) return;
          var min = e - a, phase = b.phasen[0];
          var stil = "flex-grow:" + min + ";flex-basis:0";
          if (b.teile) stil += ";--mp-hell:" + phasenVerlauf(b, "90deg", true, a - zt[i].start, e - zt[i].start) + ";--mp-kraeftig:" + phasenVerlauf(b, "90deg", false, a - zt[i].start, e - zt[i].start);
          balken.appendChild(el("button", { type: "button", class: "zeitstrahl-teil ph-" + phase + (b.teile ? " mehrere" : ""), style: stil,
            title: blockName(b) + " · " + zeilen[i].methode + " · " + min + " Min.",
            "aria-label": "Lektion " + lek + ": " + blockName(b) + ", " + zeilen[i].methode + ", " + min + " Minuten",
            onclick: function () { offeneLektion = zt[i].lektion; renderSchritt3(); var z = document.getElementById("z-" + b.id + "-min"); if (z) { z.scrollIntoView({ block: "center" }); fokus("z-" + b.id + "-min"); } } },
            [el("span", { class: "zt-name", text: b.teile ? blockName(b) : PA.phasenName(phase) }), el("span", { class: "zt-min", text: min + "'" })]));
        });
        var rest = (bis - von) - Z.ablauf.reduce(function (s, b, i) { return s + Math.max(0, Math.min(zt[i].ende, bis) - Math.max(zt[i].start, von)); }, 0);
        if (rest > 0) balken.appendChild(el("span", { class: "zeitstrahl-teil leer", style: "flex-grow:" + rest + ";flex-basis:0", title: rest + " Min. noch nicht verplant" }, [el("span", { class: "zt-min", text: rest + "'" })]));
        box.appendChild(el("div", { class: "zeitstrahl-zeile" }, [el("span", { class: "zeitstrahl-lektion", text: n > 1 ? "Lektion " + lek : "Sequenz" }), balken]));
      })(l);
    }
    return box;
  }

  // Akkordeon der Lektionen: nur eine Lektion ist offen (Standard: Lektion 1)
  function istZu(lektion) { return anzahlLektionen() > 1 && (lektion || 1) !== offeneLektion; }

  // Zeile «+ Phase einfügen» am Ende einer Lektion (fügt vor Zeile i ein; i = Länge: ganz am Ende)
  function einfuegeZeile(i, spalten, lektion) {
    var vorher = Z.ablauf[i - 1];
    var vorschlag = vorher ? PA.PHASEN[Math.min(PA.PHASEN.length - 1, phasenIndex(vorher.phasen[vorher.phasen.length - 1]) + 1)].id : "ankommen";
    var sel = el("select", { "aria-label": "Phase für die neue Zeile an Position " + (i + 1) }, PA.PHASEN.map(function (ph) { return el("option", { value: ph.id, selected: ph.id === vorschlag, text: ph.name }); }));
    var minIn = el("input", { type: "number", min: 5, step: 5, value: 10, "aria-label": "Minuten für die neue Zeile" });
    return el("tr", { class: "einfuegen nicht-drucken" + (istZu(lektion) ? " zu" : ""), "data-lektion": lektion || 1 }, [el("td", { colspan: spalten }, [
      el("div", { class: "einfuegen-leiste" }, [
        el("button", { type: "button", class: "sekundaer klein", onclick: function () {
          var nb = neuerBlock(sel.value, Math.max(5, Number(minIn.value) || 10));
          Z.ablauf.splice(i, 0, nb); sichern(); renderSchritt3(); fokus("z-" + nb.id + "-phase");
          PA.meldung("Phase «" + PA.phasenName(nb.phase) + "» eingefügt (" + nb.minuten + " Min.). Zeiten der anderen Zeilen bei Bedarf anpassen.", "ok");
        }, text: "+ Phase einfügen" + (lektion && anzahlLektionen() > 1 ? " (Lektion " + lektion + ")" : "") }), sel, minIn, " Min."
      ])
    ])]);
  }

  // Methode für eine Zeile wählen: passende Vorschläge + ganzer Katalog
  function oeffneMethodenwahl(i) {
    var b = Z.ablauf[i], phase = b.phase;
    var dlg = document.getElementById("dialog-katalog");
    PA.leeren(dlg);
    var inhalt = el("div", { class: "dialog-inhalt" });
    function fertig(id) { if (id) waehle(i, id); dlg.close(); renderSchritt3(); fokus("z-" + Z.ablauf[Math.min(i, Z.ablauf.length - 1)].id + "-min"); }
    inhalt.appendChild(el("div", { class: "dialog-kopf" }, [el("h2", { id: "dialog-katalog-titel", text: "Methode für «" + blockName(b) + "» (" + b.minuten + " Min.)" }), el("button", { type: "button", class: "sekundaer klein", onclick: function () { dlg.close(); }, text: "Schliessen" })]));

    // Passende Vorschläge
    var k = kontextEmpfehlung(i);
    var vor = E.vorschlaege(phase, k, 6).filter(function (r) { return r.m.id !== b.methodeId; }).slice(0, 4);
    inhalt.appendChild(el("h3", { text: "Passende Vorschläge" }));
    var grid = el("div", { class: "vorschlaege" });
    vor.forEach(function (r) {
      grid.appendChild(el("article", { class: "vorschlag" }, [
        el("h4", { text: r.m.name }), el("p", {}, [stufeBadge(r)]),
        r.m.deckt_mehrere_phasen ? el("p", { class: "hilfe", text: "Deckt mehrere Phasen ab (" + r.m.aviva.map(PA.phasenName).join(", ") + "), zusammen " + r.verfuegbar + " Min." }) : null,
        el("p", { class: "begruendung", text: E.begruendung(r) }), merkmale(r.m), details(r.m, r),
        el("button", { type: "button", class: "klein", onclick: function () { fertig(r.m.id); }, text: "Wählen" })
      ]));
    });
    if (!vor.length) inhalt.appendChild(el("p", { class: "hinweis warn", text: "Keine passende Methode für diese Zeit. Minuten anpassen oder unten im ganzen Katalog suchen." }));
    inhalt.appendChild(grid);
    inhalt.appendChild(el("div", { class: "knopfleiste" }, [el("button", { type: "button", class: "sekundaer", onclick: function () { aufheben(i); sichern(); fertig(null); }, text: "Keine Methode (eigene Aktivität im Ablauf beschreiben)" })]));

    // Ganzer Katalog
    inhalt.appendChild(el("h3", { text: "Ganzer Methodenkatalog" }));
    var suche = el("input", { type: "search", id: "kat-suche", placeholder: "Name, Stichwort …" });
    var phSel = el("select", { id: "kat-phase" }, [el("option", { value: "", text: "alle Phasen" })].concat(PA.PHASEN.map(function (p) { return el("option", { value: p.id, selected: p.id === phase, text: p.name }); })));
    var soSel = el("select", { id: "kat-sozial" }, [el("option", { value: "", text: "alle Sozialformen" })].concat(Object.keys(PA.SOZIAL).map(function (s) { return el("option", { value: s, text: PA.SOZIAL[s] }); })));
    var umSel = el("select", { id: "kat-umfang" }, [["", "alle Arten"], ["baustein", "Bausteine"], ["muster", "Grossformen"], ["auflockerung", "Auflockerungsspiele"], ["hilfsmethode", "Hilfsmethoden"]].map(function (x) { return el("option", { value: x[0], text: x[1] }); }));
    var anzahl = el("p", { class: "hilfe", role: "status", "aria-live": "polite" });
    var liste = el("ul", { class: "katalog-liste" });
    inhalt.appendChild(el("div", { class: "zeile" }, [
      el("div", {}, [el("label", { for: "kat-suche", text: "Suche" }), suche]),
      el("div", {}, [el("label", { for: "kat-phase", text: "Phase" }), phSel]),
      el("div", {}, [el("label", { for: "kat-sozial", text: "Sozialform" }), soSel]),
      el("div", {}, [el("label", { for: "kat-umfang", text: "Art" }), umSel])
    ]));
    inhalt.appendChild(anzahl);
    inhalt.appendChild(liste);
    function filtern() {
      var text = suche.value.trim().toLowerCase();
      PA.leeren(liste);
      var treffer = (window.METHODEN || []).filter(function (m) {
        if (phSel.value && m.aviva.indexOf(phSel.value) === -1) return false;
        if (soSel.value && m.sozialformen.indexOf(soSel.value) === -1) return false;
        if (umSel.value && m.umfang !== umSel.value) return false;
        if (text && [m.name, m.aliase.join(" "), m.kurzbeschreibung, m.eignet_sich_fuer].join(" ").toLowerCase().indexOf(text) === -1) return false;
        return true;
      }).sort(function (a, c) { return a.name.localeCompare(c.name, "de"); });
      anzahl.textContent = treffer.length + " Methode(n) gefunden.";
      treffer.forEach(function (m) {
        var r = E.bewerte(m, phase, k);
        liste.appendChild(el("li", {}, [
          el("h4", {}, [m.name + " ", stufeBadge(r)]),
          el("p", { text: m.kurzbeschreibung }),
          merkmale(m),
          el("p", { class: "hilfe", text: "Phasen: " + (m.aviva.length ? m.aviva.map(PA.phasenName).join(", ") : "beliebig (" + m.umfang + ")") }),
          r.ausgeschlossen ? el("p", { class: "hinweis warn", text: "Passt nach den Regeln nicht: " + r.grund + ". Wählen ist trotzdem möglich." }) : null,
          details(m, r),
          el("button", { type: "button", class: "klein", onclick: function () { fertig(m.id); }, text: "Wählen" })
        ]));
      });
    }
    suche.addEventListener("input", filtern);
    [phSel, soSel, umSel].forEach(function (x) { x.addEventListener("change", filtern); });
    dlg.appendChild(inhalt);
    filtern();
    dlg.showModal();
    var erster = inhalt.querySelector(".vorschlag button");
    (erster || suche).focus();
  }

  function sequenzenKarte(titel) {
    var p = profil();
    var anzahlSeq = PA.sequenzen.alle().length;
    var ks = el("details", { class: "karte nicht-drucken", open: !Z.ablauf.length && anzahlSeq > 0 }, [el("summary", { class: "karten-titel" }, [el("h3", { text: "Sequenz speichern und öffnen" + (anzahlSeq ? " (" + anzahlSeq + " gespeichert)" : "") })])]);
    var name = el("input", { type: "text", id: "seq-name", value: titel.split(" – ")[0] + " – " + PA.datumHeute() });
    ks.appendChild(el("div", { class: "hilfe erklaerung" }, [
      el("p", {}, [el("strong", { text: "Speichern ist nicht zwingend. " }), "Die App speichert die aktuelle Planung laufend im Browser. Das Fenster lässt sich schliessen; beim nächsten Öffnen ist alles wieder da."]),
      el("p", {}, [el("strong", { text: "«Speichern» braucht es …" })]),
      el("ul", {}, [
        el("li", { text: "vor einer neuen Planung: «Neue Planung beginnen» oder ein neuer Vorschlag in Schritt 2 ersetzt die aktuelle Planung. Die App fragt vorher nach, speichert aber nicht von sich aus." }),
        el("li", { text: "für mehrere Planungen nebeneinander, z. B. eine pro Klasse oder pro Thema." })
      ]),
      el("p", {}, [el("strong", { text: "«Exportieren» (JSON-Datei) braucht es …" })]),
      el("ul", {}, [
        el("li", { text: "zum Weitergeben im Tandem oder zum Wechsel auf einen anderen Computer." }),
        el("li", { text: "als Sicherung: Werden die Browserdaten gelöscht (Verlauf/Cookies), sind die aktuelle Planung und die gespeicherten Sequenzen weg." })
      ]),
      el("p", { text: "Ein Dokument zum Weiterarbeiten in Word entsteht mit «In Word exportieren»; die App kann es nicht wieder einlesen." })
    ]));
    ks.appendChild(el("label", { for: "seq-name", text: "Name der Sequenz" }));
    ks.appendChild(name);
    ks.appendChild(el("div", { class: "knopfleiste" }, [
      el("button", { type: "button", onclick: function () {
        var n = name.value.trim(); if (!n) { PA.meldung("Bitte einen Namen eingeben.", "fehler"); return; }
        var z = PA.kopie(Z); z.profilId = p ? p.id : null;
        PA.sequenzen.speichern(n, z, function () { PA.meldung("Sequenz gespeichert.", "ok"); renderSchritt3(); });
      }, text: "Speichern" }),
      el("button", { type: "button", class: "sekundaer", onclick: function () { PA.sequenzen.exportieren(); }, text: "Alle Sequenzen exportieren" }),
      el("button", { type: "button", class: "sekundaer", onclick: function () { PA.sequenzen.importieren(renderSchritt3); }, text: "Sequenzen importieren" }),
      el("button", { type: "button", class: "sekundaer", onclick: neuePlanung, text: "Neue Planung beginnen" })
    ]));
    var seq = PA.sequenzen.alle();
    if (!seq.length) { ks.appendChild(el("p", { class: "hilfe", text: "Noch keine Sequenz gespeichert." })); return ks; }
    ks.appendChild(el("ul", { class: "katalog-liste" }, seq.map(function (s) {
      return el("li", {}, [
        el("strong", { text: s.name }), el("span", { class: "hilfe", text: " · gespeichert " + new Date(s.gespeichert).toLocaleString("de-CH") }),
        el("div", { class: "knopfleiste" }, [
          el("button", { type: "button", class: "klein", onclick: function () {
            if (!s.zustand || s.zustand.version !== VERSION) { PA.meldung("Diese Sequenz stammt aus einer älteren Version der App und kann nicht geöffnet werden.", "fehler"); return; }
            Z = PA.kopie(s.zustand);
            if (s.zustand.profilId && PA.profile.finde(s.zustand.profilId)) PA.profile.setzeAktuell(s.zustand.profilId);
            sichern(); PA.meldung("Sequenz «" + s.name + "» geöffnet.", "ok"); zeigeSchritt(3, true);
          }, text: "Öffnen" }),
          el("button", { type: "button", class: "sekundaer klein", onclick: function () { PA.sequenzen.exportieren(s.id); }, text: "Exportieren" }),
          el("button", { type: "button", class: "gefahr klein", onclick: function () {
            PA.bestaetigen("Sequenz löschen?", "Die gespeicherte Sequenz «" + s.name + "» wird gelöscht.", "Löschen", function () {
              PA.sequenzen.loeschen(s.id); renderSchritt3();
            }, true);
          }, text: "Löschen" })
        ])
      ]);
    })));
    return ks;
  }

  // ---------------- Schritt 4: Prompts ----------------
  function renderSchritt4() {
    var c = PA.leeren(document.getElementById("bereich-prompts"));
    promptKnoepfe = [];
    var k = kontext();
    var fehlt = [];
    if (!k.profil) fehlt.push("Klassenprofil");
    if (!k.lernziele.length) fehlt.push("Lernziele");
    if (!Z.ablauf.length) fehlt.push("Verlaufsplan (Schritt 2)");
    if (k.plan.some(function (r) { return !r.mid && !r.kurz && r.methode.charAt(0) === "("; })) fehlt.push("Methode oder Ablauf für alle Zeilen");
    if (Z.ablauf.length && ablaufSumme() !== k.gesamtMin) fehlt.push("korrekte Zeitsumme");
    if (!Z.material.length) fehlt.push("mindestens ein Material");
    if (fehlt.length) c.appendChild(el("p", { class: "hinweis warn", text: "Noch unvollständig: " + fehlt.join(", ") + ". Die Prompts werden trotzdem erzeugt." }));

    var fs = el("fieldset", { class: "checkliste material-wahl" }, [el("legend", { text: "Was soll die KI erstellen?" })]);
    PA.prompts.MATERIAL.forEach(function (m) {
      var cb = el("input", { type: "checkbox", checked: Z.material.indexOf(m.id) !== -1, onchange: function () {
        Z.material = PA.prompts.MATERIAL.filter(function (x) { return x.id === m.id ? cb.checked : Z.material.indexOf(x.id) !== -1; }).map(function (x) { return x.id; });
        sichern(); aktualisierePrompts();
      } });
      fs.appendChild(el("label", { title: m.text }, [cb, m.name]));
    });
    // Einstellungen zusammengeklappt, nur mit Titel
    // Inhalt der Karten im Formularraster: Felder links, Tipp als Kontext rechts (schmal: darunter)
    c.appendChild(el("details", { class: "karte", open: !Z.material.length }, [el("summary", { class: "karten-titel" }, [el("h3", { text: "Materialien" })]), el("div", { class: "formular-raster" }, [fs,
      el("div", { class: "hilfe erklaerung kontext" }, [
        el("p", {}, [el("strong", { text: "Tipp bei mehreren Lektionen: " }), "KI-Chats können pro Antwort nur eine begrenzte Textmenge ausgeben. Wird zu viel auf einmal verlangt, bricht die Antwort mitten im Text ab, oder die KI kürzt selbst («weitere Aufgaben analog», «Lösungen siehe oben») – das merkt man oft nicht sofort."]),
        el("ul", {}, [
          el("li", { text: "Darum in zwei Durchgängen arbeiten: zuerst nur «Unterrichtsplanung» anhaken und den Prompt schicken, danach im selben Chat einen zweiten Prompt mit dem weiteren Material (z. B. Lösungen, Lernkontrolle)." }),
          el("li", { text: "Bricht eine Antwort trotzdem ab: «Bitte fahre genau dort fort, wo du aufgehört hast» schreiben." })
        ])
      ])])]));

    c.appendChild(el("details", { class: "karte" }, [el("summary", { class: "karten-titel" }, [el("h3", { text: "Unterlagen" })]), el("div", { class: "formular-raster" }, [
      el("label", { class: "inline" }, [el("input", { type: "checkbox", id: "lit-im-prompt", checked: Z.literaturImPrompt, onchange: function () {
        Z.literaturImPrompt = this.checked; sichern(); aktualisierePrompts();
      } }), kiWerkzeug() === "chat"
        ? "Die KI soll hochgeladene Unterlagen einbeziehen (z. B. frühere Unterrichtsplanungen)"
        : "Die KI soll Unterlagen aus dem Arbeitsordner einbeziehen (z. B. frühere Unterrichtsplanungen)"]),
      el("p", { class: "hilfe", text: (kiWerkzeug() === "chat"
        ? "Eingestellt auf KI-Chat: Die Unterlagen im Chat hochladen (Bücher nur, sofern die Lizenz das erlaubt)."
        : "Eingestellt auf Claude Code: Die KI liest die Unterlagen im Ordner, in dem sie geöffnet wird.") + " Das KI-Werkzeug wird in Schritt 2 (Weg B) gewählt." })
    ])]));

    // Allgemeine Hinweise an die KI (fliessen in den Material-Prompt)
    var hin = el("textarea", { id: "hinweise-ki", value: Z.hinweise, "aria-describedby": "hinweise-ki-hilfe", placeholder: "z. B. Material soll ohne Internet funktionieren; Fokus auf Fallbeispiele; einfache Sprache",
      oninput: function () { Z.hinweise = hin.value; sichern(); aktualisierePrompts(); } });
    c.appendChild(el("details", { class: "karte" }, [el("summary", { class: "karten-titel" }, [el("h3", { text: "Hinweise an die KI" })]), el("div", { class: "formular-raster" }, [
      el("div", { class: "feld" }, [
        el("label", { for: "hinweise-ki", text: "Allgemeine Hinweise an die KI (optional)" }),
        el("p", { class: "hilfe", id: "hinweise-ki-hilfe", text: "Diese Hinweise fliessen in den Material-Prompt unten ein, mit dem die KI die Unterrichtsplanung und das Material erstellt. Sie gelten für die ganze Sequenz; Hinweise zu einer einzelnen Zeile stehen in Schritt 3 in der Spalte «Hinweis für die KI»." }),
        hin])
    ])]));

    // Zwei nummerierte Karten: Kopieren ist die Hauptaktion, der Prompttext ist aufklappbar
    [
      { id: "material", nr: "1", titel: "Material-Prompt", datei: "material-prompt",
        text: "Kopieren und in einen KI-Chat einfügen. Das Ergebnis danach selbst kritisch lesen, besonders alle Stellen mit [PRÜFEN] anhand der genannten offiziellen Quellen." },
      { id: "pruef", nr: "2", titel: "Prüf-Prompt", datei: "pruef-prompt",
        text: "Kopieren, am Ende das Ergebnis von Prompt 1 einfügen und an einen KI-Chat schicken (gern einen anderen). Verbesserungen übernehmen – die Verantwortung für den Unterricht bleibt bei der Lehrperson." }
    ].forEach(function (x) {
      var ta = el("textarea", { id: "prompt-" + x.id, class: "prompt-text", readonly: true, "aria-label": x.titel });
      var kk = kopierKnopf(x.id, function () { return ta.value; }, x.titel + " kopieren", "gross");
      promptKnoepfe.push(kk);
      c.appendChild(el("div", { class: "karte prompt-karte formular-raster" }, [
        el("div", { class: "prompt-kopf" }, [el("span", { class: "prompt-nr", "aria-hidden": "true", text: x.nr }), el("h3", {}, [el("span", { class: "sr-only", text: x.nr + ". " }), x.titel])]),
        el("p", { class: "hilfe", text: x.text }),
        el("div", { class: "knopfleiste" }, [
          kk.knopf,
          el("button", { type: "button", class: "sekundaer", onclick: function () { PA.herunterladen(x.datei + "-" + PA.datumHeute() + ".txt", ta.value); }, text: "Als .txt herunterladen" }),
          kk.zeit
        ]),
        el("details", { class: "prompt-text-box" }, [el("summary", { text: "Prompt anzeigen" }), ta])
      ]));
    });
    c.appendChild(el("p", { class: "hilfe", text: "Keine Personendaten in den Chat eingeben. Die Prompts enthalten nur allgemeine Angaben zur Klasse." }));
    aktualisierePrompts();
  }
  function aktualisierePrompts() {
    var k = kontext();
    document.getElementById("prompt-material").value = PA.prompts.materialPrompt(k);
    document.getElementById("prompt-pruef").value = PA.prompts.pruefPrompt(k);
    promptKnoepfe.forEach(function (kk) { kk.aktualisieren(); });   // geänderter Prompt → nicht mehr «kopiert»
  }

  // ---------------- Start ----------------
  function start() {
    document.querySelectorAll(".stepper button[data-schritt]").forEach(function (b) {
      b.addEventListener("click", function () { zeigeSchritt(Number(b.getAttribute("data-schritt")), true); });
    });
    // Weiter ist nie gesperrt: fehlt noch etwas, springt der Klick zum ersten fehlenden Feld
    document.getElementById("btn-weiter").addEventListener("click", function () {
      var n = Math.min(4, Z.schritt + 1), fa = fehlendeAngaben(n);
      if (fa.length) zuFehlendem(fa[0]); else zeigeSchritt(n, true);
    });
    document.getElementById("btn-zurueck").addEventListener("click", function () { zeigeSchritt(Math.max(1, Z.schritt - 1), true); });
    document.getElementById("btn-neue-planung").addEventListener("click", neuePlanung);    neuKnopfZeigen();
    window.addEventListener("beforeprint", function () { document.querySelectorAll("details.rahmen").forEach(function (d) { d.open = true; }); });
    // Kopf: nur die Schritt-Pills bleiben beim Scrollen sichtbar (Versatz bis knapp über die Pills als CSS-Variable).
    // Dazu die Fensterbreite ohne Scrollbalken (Fussleiste, Verlaufsplan-Karte).
    var kopf = document.querySelector(".kopf"), letzteBreite = 0;
    function kopfHoehe() {
      var s = document.documentElement.style, nav = document.querySelector(".kopf .stepper"), breite = document.documentElement.clientWidth;
      s.setProperty("--fensterbreite", breite + "px");
      if (breite !== letzteBreite) { letzteBreite = breite; planBreite(); }
      if (!nav) return;
      var abstand = parseFloat(getComputedStyle(document.querySelector(".kopf-innen")).rowGap) || 16;
      s.setProperty("--kopf-innen-hoehe", Math.max(0, Math.round(nav.getBoundingClientRect().top - kopf.getBoundingClientRect().top - abstand)) + "px");
    }
    kopfHoehe(); window.addEventListener("resize", kopfHoehe);
    // z. B. wenn «Neue Planung» erscheint oder der Scrollbalken kommt und geht
    if (window.ResizeObserver) { var ro = new ResizeObserver(kopfHoehe); ro.observe(document.querySelector(".kopf-titel")); ro.observe(document.querySelector(".kopf .stepper")); ro.observe(document.documentElement); }
    var n = Z.schritt || 1;
    while (n > 1 && !bereit(n)) n--;
    zeigeSchritt(n, false);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();

  // Für Tests in der Konsole
  PA.app = { zustand: function () { return Z; }, kontext: kontext, planZeilen: planZeilen };
})();
