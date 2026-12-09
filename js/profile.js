// Klassenprofile: speichern, laden, bearbeiten, duplizieren, löschen, Export/Import.
(function () {
  "use strict";
  var PA = window.PA;
  var SCHLUESSEL = "profile";
  var LETZTES = "letztesProfil";

  function leer() {
    return {
      id: PA.id("profil"), name: "", beruf: "", lehrjahr: 1, groesse: 20,
      lehrplanId: (PA.lehrplaene.alle()[0] || {}).id || "",
      sprachniveau: "B1", vorwissen: "", voraussetzungen: "",
      geraete: "keine", beamer: true, visualizer: false, flipchart: false, bewegung: true, lektionsdauer: 45, notizen: "", geaendert: ""
    };
  }

  function alle() { return PA.speicher.lesen(SCHLUESSEL, []); }
  function speichernAlle(liste) { return PA.speicher.schreiben(SCHLUESSEL, liste); }
  function finde(id) { var l = alle(); for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i]; return null; }

  function aktuell() {
    var id = PA.speicher.lesen(LETZTES, null);
    return (id && finde(id)) || alle()[0] || null;
  }
  function setzeAktuell(id) { PA.speicher.schreiben(LETZTES, id); }

  function speichern(p) {
    p.geaendert = new Date().toISOString();
    var liste = alle(), gefunden = false;
    liste = liste.map(function (x) { if (x.id === p.id) { gefunden = true; return p; } return x; });
    if (!gefunden) liste.push(p);
    return speichernAlle(liste);
  }

  // Grobe Warnung, falls im Freitext offensichtlich Personendaten stehen.
  function personendatenVerdacht(p) {
    var t = [p.vorwissen, p.voraussetzungen, p.notizen].join(" ");
    var muster = [/\b(ADHS|ADS|Legasthenie|Dyskalkulie|Autis|Diagnose|Medikament|Depress|krank)/i, /\b[A-ZÄÖÜ][a-zäöü]+ [A-ZÄÖÜ][a-zäöü]+\b.*\b(hat|ist|kann)\b/];
    return muster.some(function (m) { return m.test(t); });
  }

  // ---------- Oberfläche ----------
  var onWechsel = function () {};

  function render(container, beiWechsel) {
    onWechsel = beiWechsel || onWechsel;
    PA.leeren(container);
    var liste = alle();
    var akt = aktuell();
    var karte = PA.el("div", { class: "karte" });
    var speicherInfo = "Profile werden nur in diesem Browser gespeichert. Für den Austausch im Tandem oder als Sicherung: «⋯» → «Alle Profile exportieren» (JSON-Datei).";
    karte.appendChild(PA.el("div", { class: "label-mit-info" }, [PA.el("h3", { text: "Klassenprofil" }), PA.infoTipp(speicherInfo, "Wo werden Profile gespeichert?")]));

    function neu() { oeffneFormular(leer(), container); }
    if (!liste.length) {
      karte.appendChild(PA.el("p", { text: "Noch kein Klassenprofil vorhanden. Zuerst ein Profil anlegen." }));
      karte.appendChild(PA.el("div", { class: "knopfleiste" }, [
        PA.el("button", { type: "button", onclick: neu, text: "Profil anlegen" }),
        PA.el("button", { type: "button", class: "sekundaer", onclick: function () { importieren(container); }, text: "Profile importieren" })
      ]));
      container.appendChild(karte);
      return;
    }
    var sel = PA.el("select", { id: "profil-wahl", "aria-label": "Profil wählen", onchange: function () { setzeAktuell(sel.value); render(container); onWechsel(); } },
      liste.map(function (p) { return PA.el("option", { value: p.id, selected: akt && p.id === akt.id, text: p.name || "(ohne Namen)" }); }));
    karte.appendChild(PA.el("div", { class: "profil-zeile" }, [sel,
      PA.el("button", { type: "button", class: "sekundaer", onclick: function () { oeffneFormular(PA.kopie(akt), container); }, text: "Bearbeiten" }),
      PA.menue("Weitere Aktionen für Profile", [
        { text: "Neues Profil", fn: neu },
        { text: "Duplizieren", fn: function () {
          var k = PA.kopie(akt); k.id = PA.id("profil"); k.name = akt.name + " (Kopie)";
          speichern(k); setzeAktuell(k.id); render(container); onWechsel(); PA.meldung("Profil dupliziert.", "ok");
        } },
        { text: "Alle Profile exportieren", fn: exportieren },
        { text: "Profile importieren", fn: function () { importieren(container); } },
        { text: "Profil löschen", gefahr: true, fn: function () {
          PA.bestaetigen("Profil löschen?", "Das Profil «" + akt.name + "» wird gelöscht. Das lässt sich nicht rückgängig machen.", "Löschen", function () {
            speichernAlle(alle().filter(function (p) { return p.id !== akt.id; }));
            var rest = alle(); setzeAktuell(rest[0] ? rest[0].id : null);
            render(container); onWechsel(); PA.meldung("Profil gelöscht.", "ok");
          }, true);
        } }
      ])
    ]));
    if (akt) karte.appendChild(zusammenfassung(akt, function (feldId) { oeffneFormular(PA.kopie(akt), container, feldId); }));
    container.appendChild(karte);
  }

  // Ein Chip pro Merkmal; ein Klick öffnet die Bearbeitungsmaske direkt beim zugehörigen Feld
  function zusammenfassung(p, bearbeiten) {
    var geraete = { keine: "keine Geräte", einige: "einige Geräte", alle: "alle mit Gerät (BYOD)" }[p.geraete];
    var merkmale = [[p.beruf, "pf-beruf"], [p.lehrjahr + ". Lehrjahr", "pf-lehrjahr"], ["ca. " + p.groesse + " Lernende", "pf-groesse"],
      ["Sprachniveau " + p.sprachniveau, "pf-sprache"], [geraete, "pf-geraete"], [p.beamer ? "Beamer" : "kein Beamer", "pf-beamer"],
      [p.visualizer ? "Visualizer" : "", "pf-visualizer"], [p.flipchart ? "Flipchart" : "", "pf-flipchart"],
      [p.bewegung ? "Platz für Bewegung" : "kein Platz für Bewegung", "pf-bewegung"],
      [p.lektionsdauer + " Min. pro Lektion", "pf-dauer"]].filter(function (m) { return m[0]; });
    return PA.el("ul", { class: "chips", "aria-label": "Merkmale des Profils (anklicken zum Bearbeiten)" },
      merkmale.map(function (m) {
        return PA.el("li", {}, [PA.el("button", { type: "button", class: "chip", title: "Bearbeiten", onclick: function () { bearbeiten(m[1]); }, text: m[0] })]);
      }));
  }

  // Lehrplan des Profils (oder der erste vorhandene)
  function lehrplanVon(p) {
    return (p && PA.lehrplaene.finde(p.lehrplanId)) || PA.lehrplaene.alle()[0] || null;
  }

  function feld(id, text, eingabe, hilfe) {
    return PA.el("div", {}, [PA.el("label", { for: id, text: text }), eingabe, hilfe ? PA.el("p", { class: "hilfe", id: id + "-hilfe", text: hilfe }) : null]);
  }

  function oeffneFormular(p, container, fokusId) {
    var dlg = document.getElementById("dialog-profil");
    PA.leeren(dlg);
    var lpOptionen = PA.lehrplaene.alle().map(function (lp) { return PA.el("option", { value: lp.id, selected: lp.id === p.lehrplanId, text: lp.titel }); });
    var f = PA.el("form", { method: "dialog", class: "dialog-inhalt", novalidate: true });
    var e = {
      name: PA.el("input", { type: "text", id: "pf-name", value: p.name, required: true, placeholder: "Kürzel und Beruf, z. B. «Klasse 2a – Beruf EFZ»" }),
      beruf: PA.el("input", { type: "text", id: "pf-beruf", value: p.beruf, placeholder: "Berufsbezeichnung" }),
      lehrjahr: PA.el("select", { id: "pf-lehrjahr" }, [1, 2, 3, 4].map(function (n) { return PA.el("option", { value: n, selected: Number(p.lehrjahr) === n, text: n + ". Lehrjahr" }); })),
      groesse: PA.el("input", { type: "number", id: "pf-groesse", min: 1, max: 40, value: p.groesse }),
      lehrplan: PA.el("select", { id: "pf-lehrplan" }, lpOptionen),
      sprache: PA.el("select", { id: "pf-sprache" },["A2", "B1", "B2"].map(function (n) { return PA.el("option", { value: n, selected: p.sprachniveau === n, text: n }); })),
      vorwissen: PA.el("textarea", { id: "pf-vorwissen", value: p.vorwissen }),
      voraus: PA.el("textarea", { id: "pf-voraus", value: p.voraussetzungen, "aria-describedby": "pf-voraus-hilfe" }),
      geraete: PA.el("select", { id: "pf-geraete" }, [["keine", "keine"], ["einige", "einige"], ["alle", "alle (BYOD)"]].map(function (g) { return PA.el("option", { value: g[0], selected: p.geraete === g[0], text: g[1] }); })),
      beamer: PA.el("input", { type: "checkbox", id: "pf-beamer", checked: p.beamer }),
      visualizer: PA.el("input", { type: "checkbox", id: "pf-visualizer", checked: p.visualizer }),
      flipchart: PA.el("input", { type: "checkbox", id: "pf-flipchart", checked: p.flipchart }),
      bewegung: PA.el("input", { type: "checkbox", id: "pf-bewegung", checked: p.bewegung }),
      dauer: PA.el("input", { type: "number", id: "pf-dauer", min: 20, max: 120, step: 5, value: p.lektionsdauer }),
      notizen: PA.el("textarea", { id: "pf-notizen", value: p.notizen })
    };
    var fehlerBox = PA.el("div", { class: "hinweis fehler", hidden: true, tabindex: "-1" });

    f.appendChild(PA.el("div", { class: "dialog-kopf" }, [
      PA.el("h2", { id: "dialog-profil-titel", text: p.name ? "Profil bearbeiten" : "Neues Klassenprofil" }),
      PA.el("button", { type: "button", class: "sekundaer klein", onclick: function () { dlg.close(); }, text: "Schliessen" })
    ]));
    f.appendChild(PA.el("div", { class: "hinweis warn", role: "note" }, [
      PA.el("strong", { text: "Datenschutz: " }),
      "Keine Namen, Gesundheitsangaben oder anderen Personendaten von Lernenden eintragen. Nur allgemeine Angaben zur Klasse. Die Daten bleiben in diesem Browser."
    ]));
    f.appendChild(fehlerBox);
    f.appendChild(feld("pf-name", "Profilname *", e.name));
    f.appendChild(PA.el("div", { class: "zeile" }, [feld("pf-beruf", "Beruf", e.beruf), feld("pf-lehrjahr", "Lehrjahr", e.lehrjahr), feld("pf-groesse", "Klassengrösse (ca.)", e.groesse)]));
    f.appendChild(PA.el("div", { class: "zeile" }, [feld("pf-sprache", "Sprachniveau (GER)", e.sprache), feld("pf-dauer", "Lektionsdauer (Min.)", e.dauer)]));
    f.appendChild(feld("pf-lehrplan", "Schullehrplan der Klasse", e.lehrplan, "Gilt für alle Planungen mit diesem Profil. Weitere Lehrpläne lassen sich in Schritt 1 importieren."));
    f.appendChild(feld("pf-vorwissen", "Vorwissen", e.vorwissen));
    f.appendChild(feld("pf-voraus", "Unterschiedliche Lernvoraussetzungen", e.voraus, "Allgemein beschreiben, z. B. «einige Lernende mit Deutsch als Zweitsprache» – keine Namen, keine Diagnosen."));
    f.appendChild(PA.el("fieldset", {}, [
      PA.el("legend", { text: "Infrastruktur" }),
      feld("pf-geraete", "Geräte der Lernenden", e.geraete),
      PA.el("label", { class: "inline", for: "pf-beamer" }, [e.beamer, "Beamer vorhanden"]),
      PA.el("label", { class: "inline", for: "pf-visualizer" }, [e.visualizer, "Visualizer vorhanden"]),
      PA.el("label", { class: "inline", for: "pf-flipchart" }, [e.flipchart, "Flipchart vorhanden"]),
      PA.el("label", { class: "inline", for: "pf-bewegung" }, [e.bewegung, "Platz für Bewegung im Raum"])
    ]));
    f.appendChild(feld("pf-notizen", "Notizen", e.notizen));
    f.appendChild(PA.el("div", { class: "knopfleiste" }, [
      PA.el("button", { type: "submit", text: "Speichern" }),
      PA.el("button", { type: "button", class: "sekundaer", onclick: function () { dlg.close(); }, text: "Abbrechen" })
    ]));

    f.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var neu = {
        id: p.id, name: e.name.value.trim(), beruf: e.beruf.value.trim(), lehrjahr: Number(e.lehrjahr.value),
        groesse: Number(e.groesse.value) || 0, lehrplanId: e.lehrplan.value, sprachniveau: e.sprache.value,
        vorwissen: e.vorwissen.value.trim(), voraussetzungen: e.voraus.value.trim(), geraete: e.geraete.value,
        beamer: e.beamer.checked, visualizer: e.visualizer.checked, flipchart: e.flipchart.checked, bewegung: e.bewegung.checked, lektionsdauer: Number(e.dauer.value) || 45,
        notizen: e.notizen.value.trim(), geaendert: p.geaendert
      };
      var fehler = [];
      if (!neu.name) fehler.push("Bitte einen Profilnamen eingeben.");
      if (neu.groesse < 1 || neu.groesse > 40) fehler.push("Klassengrösse zwischen 1 und 40 angeben.");
      if (neu.lektionsdauer < 20 || neu.lektionsdauer > 120) fehler.push("Lektionsdauer zwischen 20 und 120 Minuten angeben.");
      if (fehler.length) {
        PA.leeren(fehlerBox); fehlerBox.hidden = false;
        fehlerBox.appendChild(PA.el("ul", {}, fehler.map(function (x) { return PA.el("li", { text: x }); })));
        fehlerBox.focus(); return;
      }
      function ablegen() {
        if (speichern(neu)) { setzeAktuell(neu.id); dlg.close(); render(container); onWechsel(); PA.meldung("Profil gespeichert.", "ok"); }
      }
      if (personendatenVerdacht(neu)) PA.bestaetigen("Personendaten?", "Die Freitexte enthalten möglicherweise Namen oder Gesundheitsangaben von Lernenden. Diese sind nicht erlaubt. Trotzdem speichern?", "Trotzdem speichern", ablegen);
      else ablegen();
    });
    dlg.appendChild(f);
    dlg.showModal();
    // Aus einem Chip: direkt zum Feld springen und es kurz hervorheben, sonst beim Profilnamen beginnen
    var ziel = fokusId && document.getElementById(fokusId);
    if (ziel) {
      ziel.focus();
      var block = ziel.closest("label.inline") || ziel.closest(".zeile > div") || ziel.parentNode;
      block.scrollIntoView({ block: "center" });
      block.classList.add("feld-ziel");
      setTimeout(function () { block.classList.remove("feld-ziel"); }, 1600);
    } else e.name.focus();
  }

  function exportieren() {
    var daten = { typ: "aviva-planungsassistent-profile", version: 1, exportiert: new Date().toISOString(), profile: alle() };
    PA.herunterladen("klassenprofile-" + PA.datumHeute() + ".json", JSON.stringify(daten, null, 2), "application/json");
  }

  function importieren(container) {
    PA.dateiWaehlen(".json,application/json", function (text) {
      var d;
      try { d = JSON.parse(text); } catch (e) { PA.meldung("Die Datei ist kein gültiges JSON.", "fehler"); return; }
      var neu = Array.isArray(d) ? d : (d && d.profile);
      if (!Array.isArray(neu)) { PA.meldung("In der Datei wurden keine Klassenprofile gefunden.", "fehler"); return; }
      var ungueltig = 0, gueltig = [];
      neu.forEach(function (p) {
        if (!p || typeof p !== "object" || !p.name) { ungueltig++; return; }
        var basis = leer();
        Object.keys(basis).forEach(function (k) { if (p[k] === undefined) p[k] = basis[k]; });
        gueltig.push(p);
      });
      var ids = alle().map(function (x) { return x.id; });
      var doppelt = gueltig.filter(function (p) { return ids.indexOf(p.id) !== -1; });
      // Eine Rückfrage für alle schon vorhandenen Profile: ersetzen oder als Kopie hinzufügen
      function uebernehmen(ersetzen) {
        var liste = alle(), neuZahl = 0, ersetzt = 0, kopien = 0;
        gueltig.forEach(function (p) {
          if (ids.indexOf(p.id) === -1) { liste.push(p); neuZahl++; }
          else if (ersetzen) { liste = liste.map(function (x) { return x.id === p.id ? p : x; }); ersetzt++; }
          else { p.id = PA.id("profil"); p.name += " (importiert)"; liste.push(p); kopien++; }
        });
        speichernAlle(liste);
        if (!aktuell() && liste[0]) setzeAktuell(liste[0].id);
        render(container); onWechsel();
        PA.meldung("Import: " + neuZahl + " neu, " + ersetzt + " ersetzt, " + kopien + " als Kopie" + (ungueltig ? ", " + ungueltig + " ungültig übersprungen" : "") + ".", "ok");
      }
      if (!doppelt.length) { uebernehmen(false); return; }
      PA.frage({ titel: "Profile schon vorhanden",
        text: (doppelt.length === 1 ? "Das Profil «" + doppelt[0].name + "» existiert" : doppelt.length + " Profile existieren") + " schon in diesem Browser.",
        knoepfe: [{ wert: "ersetzen", text: "Ersetzen", art: "haupt" }, { wert: "kopie", text: "Als Kopie hinzufügen", art: "sekundaer" }]
      }, function (w) { if (w) uebernehmen(w === "ersetzen"); });
    });
  }

  PA.profile = { alle: alle, finde: finde, aktuell: aktuell, setzeAktuell: setzeAktuell, render: render, lehrplanVon: lehrplanVon };
})();
