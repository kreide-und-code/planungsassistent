// Lehrpläne: mitgelieferte (window.LEHRPLAENE) und importierte (localStorage).
(function () {
  "use strict";
  var PA = window.PA;
  var SCHLUESSEL = "lehrplaene";

  function importierte() { return PA.speicher.lesen(SCHLUESSEL, []); }
  function mitgeliefert() { return window.LEHRPLAENE || []; }

  function alle() { return mitgeliefert().concat(importierte()); }
  function finde(id) {
    var l = alle();
    for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i];
    return null;
  }
  function istImportiert(id) { return importierte().some(function (p) { return p.id === id; }); }

  function thema(lp, themaId) {
    if (!lp) return null;
    for (var i = 0; i < lp.themen.length; i++) if (lp.themen[i].id === themaId) return lp.themen[i];
    return null;
  }

  // Unterthemen eines Themas inkl. Wahlteil, mit stabilem Schlüssel.
  function unterthemen(t) {
    if (!t) return [];
    var liste = [];
    (t.unterthemen || []).forEach(function (u, i) { liste.push({ key: "p" + i, titel: u.titel, wahl: false, u: u }); });
    (t.wahlteil || []).forEach(function (u, i) { liste.push({ key: "w" + i, titel: u.titel, wahl: true, u: u }); });
    return liste;
  }

  function unterthema(t, key) {
    var l = unterthemen(t);
    for (var i = 0; i < l.length; i++) if (l[i].key === key) return l[i];
    return null;
  }

  // Alle Lernziele eines Plans flach (für Verweis bei «Eigenes Thema»).
  function alleLernziele(lp) {
    var res = [];
    if (!lp) return res;
    lp.themen.forEach(function (t) {
      unterthemen(t).forEach(function (u) {
        u.u.lernziele.forEach(function (z, zi) {
          res.push({ key: t.id + "|" + u.key + "|" + zi, nr: z.nr, text: z.text, themaId: t.id, themaTitel: t.titel, unterthema: u.titel, wahl: u.wahl });
        });
      });
    });
    return res;
  }

  function lernzielNachKey(lp, key) {
    var l = alleLernziele(lp);
    for (var i = 0; i < l.length; i++) if (l[i].key === key) return l[i];
    return null;
  }

  // JSON aus einer Datei oder aus einem Chat (Codeblock, Text rundherum) lesen
  function jsonLesen(text) {
    var roh = String(text).replace(/^\s+|\s+$/g, "");
    if (roh.charCodeAt(0) === 0xFEFF) roh = roh.slice(1);
    var kandidaten = [roh], block = roh.match(/```[a-zA-Z]*\s*([\s\S]*?)```/);
    if (block) kandidaten.push(block[1]);
    if (roh.indexOf("{") !== -1) kandidaten.push(roh.slice(roh.indexOf("{"), roh.lastIndexOf("}") + 1));
    var fehler = null;
    for (var i = 0; i < kandidaten.length; i++) {
      try { return { wert: JSON.parse(kandidaten[i]) }; } catch (e) { if (!fehler) fehler = e; }
    }
    return { fehler: fehler ? fehler.message : "leer" };
  }

  // Zusammenfassung zur Kontrolle nach dem Import
  function zusammenfassung(lp) {
    var lz = 0, lektionen = 0, ohneLektionen = 0;
    lp.themen.forEach(function (t) {
      unterthemen(t).forEach(function (u) { lz += (u.u.lernziele || []).length; });
      if (typeof t.lektionen === "number") lektionen += t.lektionen; else ohneLektionen++;
    });
    var pruefen = (JSON.stringify(lp).match(/\[PR[ÜU]FEN/g) || []).length;
    return { themen: lp.themen.length, lernziele: lz, lektionen: lektionen, ohneLektionen: ohneLektionen, pruefen: pruefen,
      hinweise: Array.isArray(lp.hinweise_umwandlung) ? lp.hinweise_umwandlung.filter(function (h) { return typeof h === "string" && h.trim(); }) : [] };
  }

  // Import aus Text (Datei oder eingefügt) mit Prüfung. Ruft fertig(lp, info) bei Erfolg auf.
  // Gibt es schon einen importierten Lehrplan mit derselben id, kann der neue ihn ersetzen oder seine Themen
  // ergänzen (für Umwandlungen in Teilen, z. B. themenweise aus einem KI-Chat).
  function importText(text, name, fertig) {
    var j = jsonLesen(text);
    if (j.fehler) {
      zeigeImportFehler(name, ["Kein gültiges JSON. Häufige Ursachen: fehlendes Komma, Anführungszeichen « » statt \" \", abgeschnittene Antwort der KI (dann in Teilen umwandeln lassen). (Technisch: " + j.fehler + ")"], []);
      return;
    }
    var lp = j.wert;
    var r = PA.validierung.pruefeLehrplan(lp);
    if (lp && lp.id && mitgeliefert().some(function (p) { return p.id === lp.id; })) {
      r.fehler.push("Die id «" + lp.id + "» gehört zu einem mitgelieferten Lehrplan. Bitte eine andere id wählen.");
    }
    if (r.fehler.length) { zeigeImportFehler(name, r.fehler, r.warnungen); return; }
    var box = document.getElementById("import-fehler");
    if (box) box.hidden = true;
    var liste = importierte();
    var idx = -1;
    liste.forEach(function (p, i) { if (p.id === lp.id) idx = i; });
    function ablegen(neu, art) {
      if (idx >= 0) liste[idx] = neu; else liste.push(neu);
      if (!PA.speicher.schreiben(SCHLUESSEL, liste)) return;
      PA.meldung("Lehrplan «" + neu.titel + "» " + art + " (" + neu.themen.length + " Themen).", "ok");
      if (fertig) fertig(neu, { art: art, warnungen: r.warnungen, zusammenfassung: zusammenfassung(neu) });
    }
    if (idx < 0) { ablegen(lp, "importiert"); return; }
    var alt = liste[idx];
    PA.frage({ titel: "Lehrplan schon vorhanden", text: "Ein importierter Lehrplan mit der id «" + lp.id + "» existiert schon (" + alt.themen.length + " Themen). «Themen ergänzen» fügt neue Themen hinzu und ersetzt Themen mit gleicher id – passend, wenn die KI den Lehrplan in Teilen umgewandelt hat.",
      knoepfe: [{ wert: "ergaenzen", text: "Themen ergänzen", art: "haupt" }, { wert: "ersetzen", text: "Ganz ersetzen", art: "gefahr" }] }, function (w) {
      if (w === "ersetzen") { ablegen(lp, "ersetzt"); return; }
      if (w !== "ergaenzen") return;
      var neu = PA.kopie(alt);
      lp.themen.forEach(function (t) {
        var i = -1;
        neu.themen.forEach(function (x, k) { if (x.id === t.id) i = k; });
        if (i >= 0) neu.themen[i] = t; else neu.themen.push(t);
      });
      neu.hinweise_umwandlung = (alt.hinweise_umwandlung || []).concat(lp.hinweise_umwandlung || []);
      var r2 = PA.validierung.pruefeLehrplan(neu);
      if (r2.fehler.length) { zeigeImportFehler(name + " (zusammengeführt)", r2.fehler, r2.warnungen); return; }
      r = r2; ablegen(neu, "ergänzt");
    });
  }

  // Auftrag an eine KI: Schullehrplan (PDF) in das Lehrplan-Format umwandeln.
  // werkzeug: "code" (Claude Code liest das PDF im Ordner, schreibt eine Datei) oder "chat" (PDF hochgeladen, JSON im Chat).
  // Das Beispiel entspricht lehrplaene/vorlage.json (bei Änderungen beide nachführen).
  function umwandlungsauftrag(werkzeug) {
    var chat = werkzeug === "chat", t = [];
    t.push("# Auftrag");
    t.push(chat ? "Wandle den Schullehrplan im hochgeladenen PDF in eine JSON-Datei für den AVIVA-Planungsassistenten um."
      : "Wandle den Schullehrplan (PDF) im aktuellen Arbeitsordner in eine JSON-Datei für den AVIVA-Planungsassistenten um. Gibt es mehrere PDFs, frag zuerst, welches gemeint ist.");
    t.push("Es handelt sich um einen öffentlichen Schullehrplan für den allgemeinbildenden Unterricht (ABU) an einer Berufsfachschule in der Schweiz.");
    t.push("");
    t.push("# Regeln");
    t.push("- Lernziele wörtlich und vollständig übernehmen, mit ihrer Nummer aus dem Lehrplan. Nichts kürzen, umformulieren, ergänzen oder zusammenfassen. Reihenfolge wie im PDF.");
    t.push("- Nichts erfinden. Fehlt eine Angabe, bleibt das Feld leer (bzw. «lektionen» weglassen). Lies Tabellen sorgfältig Zeile für Zeile; achte darauf, dass Spalten nicht vermischt werden.");
    t.push("- Schlüsselbegriffe und Verknüpfungen gehören zu dem Unterthema in derselben Tabellenzeile. Schlüsselbegriffe an Semikolons trennen; Klammerzusätze bleiben beim Begriff. Silbentrennungen am Zeilenende zusammenziehen.");
    t.push("- Lernziel-Nummern ohne Schlusspunkt («3.1.1», nicht «3.1.1.»). «suk» bleibt eine leere Liste.");
    t.push("- Unsicheres (unleserlich, Zuordnung unklar, Nummer fehlt) im betroffenen Text mit [PRÜFEN] markieren und zusätzlich in «hinweise_umwandlung» kurz beschreiben (mit Seite).");
    t.push("- Weichen Angaben in einer Übersicht und auf der Themenseite voneinander ab, gilt die Themenseite; die Abweichung in «hinweise_umwandlung» notieren.");
    t.push("- id des Lehrplans: nur Kleinbuchstaben, Ziffern und Bindestriche, z. B. «schule-niveau-jahr». Themen-ids wie im Lehrplan (z. B. «SLP1»), sonst «T1», «T2» …");
    t.push("- Lernziel-Nummern müssen im ganzen Lehrplan eindeutig sein. Hat der Wahlteil keine Nummern, nummeriere ihn als «<Themen-id>-W1», «<Themen-id>-W2» … und notiere das in «hinweise_umwandlung».");
    t.push("- «seite»: gedruckte Seitenzahl der Themenseite. «lektionen»: Zahl der Lektionen des Themas, nur wenn im Lehrplan angegeben. «schluesselbegriffe» und «verknuepfung_ges_suk» nur, wenn der Lehrplan sie nennt.");
    t.push("- «quelle»: Dateiname des PDF. Text bleibt wie im Original (Schweizer Schreibweise, ss statt ß).");
    t.push("- Sind Seiten gescannt und nicht als Text lesbar, lies sie als Bild; geht das nicht, nenne die Seiten in «hinweise_umwandlung».");
    t.push("");
    t.push("# Format");
    t.push(JSON.stringify({
      id: "schule-niveau-jahr", titel: "Schullehrplan Allgemeinbildung …, Ausgabe …", schule: "", niveau: "", ausgabe: "", quelle: "dateiname.pdf",
      hinweise_umwandlung: ["S. 12: Nummer von Lernziel … unleserlich [PRÜFEN]"],
      themen: [{ id: "SLP1", titel: "", lernfeld: "", lektionen: 12, zeitpunkt: "", seite: 7, leitidee: "",
        unterthemen: [{ titel: "", lernziele: [{ nr: "1.1.1", text: "" }], schluesselbegriffe: [], verknuepfung_ges_suk: [] }],
        wahlteil: [{ titel: "", lernziele: [{ nr: "SLP1-W1", text: "" }] }] }],
      suk: []
    }, null, 2));
    t.push("Jedes Thema braucht mindestens ein Unterthema mit mindestens einem Lernziel. «wahlteil» weglassen, wenn es keinen gibt.");
    t.push("");
    t.push("# Ausgabe");
    if (chat) {
      t.push("Gib das JSON in einem einzigen Codeblock aus. Falls du Dateien erstellen kannst, biete es zusätzlich als Datei zum Herunterladen an.");
      t.push("Ist der Lehrplan zu lang für eine Antwort, wandle ihn in Teilen um: jede Antwort ein vollständiges JSON mit denselben Angaben (id, titel …), aber nur einem Teil der Themen. Sag am Ende jedes Teils, welche Themen noch fehlen; ich fordere den nächsten Teil mit «weiter» an.");
    } else {
      t.push("Speichere das JSON als Datei «lehrplan-<id>.json» (UTF-8) im aktuellen Arbeitsordner und überschreibe keine bestehende Datei.");
    }
    t.push("Fasse danach kurz zusammen: Anzahl Themen und Lernziele und alle Stellen mit [PRÜFEN].");
    return t.join("\n");
  }

  function importieren(fertig) {
    PA.dateiWaehlen(".json,application/json", function (text, name) { importText(text, "«" + name + "»", fertig); });
  }

  function zeigeImportFehler(name, fehler, warnungen) {
    var box = document.getElementById("import-fehler");
    if (!box) { window.alert(fehler.join("\n")); return; }
    PA.leeren(box);
    box.hidden = false;
    box.appendChild(PA.el("p", {}, [PA.el("strong", { text: "Import von " + name + " nicht möglich. Bitte korrigieren:" })]));
    box.appendChild(PA.el("ul", {}, fehler.slice(0, 30).map(function (f) { return PA.el("li", { text: f }); })));
    if (fehler.length > 30) box.appendChild(PA.el("p", { text: "… und " + (fehler.length - 30) + " weitere." }));
    if (warnungen.length) box.appendChild(PA.el("p", { class: "hilfe", text: "Zusätzliche Hinweise: " + warnungen.slice(0, 5).join(" ") }));
    box.focus();
  }

  function loeschen(id) {
    var liste = importierte().filter(function (p) { return p.id !== id; });
    PA.speicher.schreiben(SCHLUESSEL, liste);
  }

  PA.lehrplaene = {
    alle: alle, finde: finde, istImportiert: istImportiert, thema: thema,
    unterthemen: unterthemen, unterthema: unterthema, alleLernziele: alleLernziele,
    lernzielNachKey: lernzielNachKey, importieren: importieren, importText: importText, loeschen: loeschen,
    umwandlungsauftrag: umwandlungsauftrag, zusammenfassung: zusammenfassung
  };
})();
