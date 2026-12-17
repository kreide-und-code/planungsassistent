// Material-Prompt und Prüf-Prompt werden aus den Eingaben zusammengesetzt (reine Textbausteine).
(function () {
  "use strict";
  var PA = window.PA;

  var GERAETE = { keine: "keine Geräte der Lernenden", einige: "einige Lernende mit eigenem Gerät", alle: "alle Lernenden mit eigenem Gerät (BYOD)" };

  // Wählbare Materialien. «standard: true» = vorausgewählt.
  var MATERIAL = [
    { id: "unterrichtsplanung", name: "Unterrichtsplanung (Dokument nach Vorlage)", standard: true,
      text: [
        "Eine vollständige Unterrichtsplanung als Dokument mit diesem Aufbau:",
        "   a) Titel «Unterrichtsplanung [Datum]: [Thema]» und darunter eine Zeile mit Lehrplan-Thema, Beruf der Klasse, Lehrjahr, Anzahl Lektionen und «verantwortlich: [Name]».",
        "   b) Kopftabelle mit den Zeilen: Leitfrage | Lernziele GES (SLP, wörtlich mit Nummer) | Lernziele (konkretisiert, nummeriert «LZ 1», «LZ 2» …, je mit Kurztitel und beobachtbarem Verb) | Lernziele SuK (abgeleitet aus den Verknüpfungen GES–SuK) | Lernprodukte (gemeinsam, individuell, Zwischenprodukte) | Schlüsselbegriffe.",
        "   c) Verlaufsplanung als Tabelle mit den Spalten: Zeit (Uhrzeit von–bis) | AVIVA-Phase | Inhalt / Ablauf / Aufträge | Sozialform & Methode | Medien & Material | Zwischen- / Lernprodukt. Pro Lektion eine Zwischenzeile mit Lektionstitel; Pausen als eigene Zeile. In «Inhalt / Ablauf / Aufträge»: kurzer Titel der Sequenz, nummerierte Aufträge im Wortlaut für die Lernenden (mit Angabe, wie sie erteilt werden: mündlich, Beamer, Aufgabenblatt), Fragen der Lehrperson und erwartete Erkenntnisse bzw. Stolpersteine.",
        "   d) Anhang: alle Materialien vollständig (z. B. Situationen, Rollenkarten, Aufgabenblätter, Argumente, Tabellen) jeweils mit möglichen Lösungen; die verwendeten Zeitungsartikel mit Medium, Datum, Titel und Link; kurze Hintergrundinformationen für die Lehrperson (Fakten mit [PRÜFEN]).",
        "   Wenn du Dateien erstellen kannst (z. B. Claude Code), erstelle die Unterrichtsplanung zusätzlich als Word-Datei (.docx) mit echten Tabellen."
      ].join("\n") },
    { id: "verlaufsplan", name: "Nur Verlaufsplan (Tabelle)", standard: false,
      text: "Detaillierter Verlaufsplan als Tabelle mit den Spalten: Zeit | Phase | Tätigkeit Lehrperson | Tätigkeit Lernende | Sozialform | Material." },
    { id: "auftraege", name: "Arbeitsaufträge und Arbeitsblätter (separat)", standard: false,
      text: "Alle Arbeitsaufträge bzw. Arbeitsblätter für die Lernenden, vollständig ausformuliert und direkt einsetzbar." },
    { id: "methodenmaterial", name: "Material für die gewählten Methoden (separat)", standard: false,
      text: "Das Material, das die gewählten Methoden brauchen (z. B. Aussagen, Fragekarten, Rollenbeschreibungen, Expertentexte, Gruppenaufträge)." },
    { id: "infotext", name: "Informationstext für Lernende", standard: false,
      text: "Informationstext(e) für die Lernenden: sachlich, gegliedert, höchstens etwa eine A4-Seite pro Text." },
    { id: "praesentation", name: "Präsentation (Folienstichworte)", standard: false,
      text: "Präsentation als Folienstichworte: pro Folie Titel und höchstens fünf Stichpunkte, dazu ein Satz Sprechnotiz." },
    { id: "tafelbild", name: "Tafelbild / Flipchart / Visualizer", standard: false,
      text: "Tafelbild bzw. Vorlage für Flipchart oder Visualizer: Aufbau und Inhalte (als Skizze in Textform)." },
    { id: "differenzierung", name: "Differenzierung (Basis/Erweiterung)", standard: true,
      text: "Differenzierung: zu den zentralen Aufträgen je eine Basisaufgabe und eine Erweiterungsaufgabe." },
    { id: "loesungen", name: "Lösungen zu den Aufgaben", standard: false,
      text: "Lösungen bzw. Lösungshinweise zu allen Aufgaben." },
    { id: "lernkontrolle", name: "Lernkontrolle mit Kriterien", standard: true,
      text: "Eine kurze Lernkontrolle passend zu den Lernzielen, mit Lösungshinweisen oder Beurteilungskriterien. Beschreibe zusätzlich: Welche Leistung der Lernenden wird damit sichtbar? Wie würde sich die Aussagekraft verändern, wenn Lernende dabei KI nutzen, und wie lässt sich das berücksichtigen?" },
    { id: "hausaufgabe", name: "Hausaufgabe / Vertiefung", standard: false,
      text: "Eine Hausaufgabe oder Vertiefungsaufgabe, die ohne Hilfe der Lehrperson lösbar ist." }
  ];
  function standardMaterial() { return MATERIAL.filter(function (m) { return m.standard; }).map(function (m) { return m.id; }); }

  function klassenBlock(p) {
    p = p || {};
    var medien = ["Beamer: " + (p.beamer ? "ja" : "nein"), "Visualizer: " + (p.visualizer ? "ja" : "nein"), "Flipchart: " + (p.flipchart ? "ja" : "nein")];
    return [
      "- Beruf: " + (p.beruf || "(nicht angegeben)"),
      "- Lehrjahr: " + (p.lehrjahr ? p.lehrjahr + ". Lehrjahr" : "(nicht angegeben)"),
      "- Klassengrösse: ca. " + (p.groesse || "?") + " Lernende",
      "- Sprachniveau Deutsch (GER): " + (p.sprachniveau || "?"),
      "- Vorwissen: " + (p.vorwissen || "(keine Angaben)"),
      "- Unterschiedliche Lernvoraussetzungen: " + (p.voraussetzungen || "(keine Angaben)"),
      "- Infrastruktur: " + (GERAETE[p.geraete] || "?") + "; " + medien.join("; ") + "; Platz für Bewegung: " + (p.bewegung ? "ja" : "nein"),
      "- Lektionsdauer: " + (p.lektionsdauer || 45) + " Minuten"
    ].join("\n");
  }

  function herkunftText(z) {
    if (z.herkunft === "eigen") return "eigenes Lernziel, NICHT aus dem Lehrplan";
    var bez = z.wahl ? "Wahlteil «" + z.unterthemaTitel + "»" : z.nr;
    return z.text.trim() === z.original.trim() ? "wörtlich aus dem Lehrplan, " + bez : "angepasst aus dem Lehrplan, " + bez;
  }

  function lernzieleBlock(k) {
    return k.lernziele.map(function (z, i) {
      return (i + 1) + ". " + z.text.trim() + " (Zielebene " + PA.ebeneName(z.ebene) + "; " + herkunftText(z) + ")";
    }).join("\n");
  }

  function lehrplanBlock(k) {
    var z = [];
    var ausLehrplan = k.lernziele.filter(function (x) { return x.herkunft === "lehrplan"; });
    if (k.modus === "eigen") {
      z.push("ACHTUNG: Das Thema und die Lernziele stammen NICHT aus dem Schullehrplan. Sie wurden von der Lehrperson selbst formuliert.");
      z.push("Thema: " + (k.eigenTitel || "(ohne Titel)"));
      if (k.verweis) z.push("Verwandtes Lernziel im Lehrplan «" + k.lehrplan.titel + "»: " + k.verweis.nr + " " + k.verweis.text + " (" + k.verweis.themaId + " " + k.verweis.themaTitel + ")");
    } else {
      z.push("Lehrplan: " + k.lehrplan.titel + (k.lehrplan.schule ? " (" + k.lehrplan.schule + ")" : ""));
      k.bezug.forEach(function (b) {
        z.push("Thema: " + b.themaId + " «" + b.themaTitel + "»" + (b.lernfeld ? ", Lernfeld " + b.lernfeld : "") + " – " + (b.wahl ? "Wahlteil: " : "Unterthema: ") + b.unterthemaTitel);
        if (b.verknuepfungSuk && b.verknuepfungSuk.length) z.push("  Verknüpfungen GES–SuK laut Lehrplan (Grundlage für die Lernziele SuK): " + b.verknuepfungSuk.join("; "));
      });
      if (ausLehrplan.length) {
        z.push("Lernziele im Lehrplan (wörtlich zitiert, nicht verändern):");
        ausLehrplan.forEach(function (x) { z.push("- " + (x.wahl ? "(Wahlteil, ohne Nummer) " : x.nr + " ") + x.original); });
      }
    }
    if (k.schluesselbegriffe && k.schluesselbegriffe.length) {
      z.push("Schlüsselbegriffe" + (k.modus === "eigen" ? " (von der Lehrperson)" : k.schluesselAngepasst ? " (aus dem Lehrplan, von der Lehrperson angepasst)" : " (laut Lehrplan)") + ": " + k.schluesselbegriffe.join("; "));
    }
    z.push("");
    z.push("Lernziele für diese Sequenz (von der Lehrperson festgelegt):");
    z.push(lernzieleBlock(k) || "(keine Lernziele angegeben)");
    if (k.modus !== "eigen") z.push("Ergänze keine weiteren Lernziele. Angepasste und eigene Lernziele sind als solche gekennzeichnet.");
    return z.join("\n");
  }

  function ablaufBlock(k) {
    var mitNotiz = k.plan.some(function (r) { return r.notiz; });
    var mitBegruendung = k.plan.some(function (r) { return r.begruendung; });
    var mitUhr = k.plan.some(function (r) { return r.uhrzeit; });
    var kopf = ["Lektion", mitUhr ? "Uhrzeit" : "Zeit", "Phase", "Methode", "Sozialform", "Kurzablauf"]
      .concat(mitBegruendung ? ["Begründung"] : [], ["Quelle"], mitNotiz ? ["Hinweis der Lehrperson"] : []);
    var z = ["| " + kopf.join(" | ") + " |", "|" + kopf.map(function () { return "---"; }).join("|") + "|"];
    k.plan.forEach(function (r) {
      var zellen = [r.lektion, mitUhr ? r.uhrzeit : r.zeit, r.phase, r.methode, r.sozial, r.kurz]
        .concat(mitBegruendung ? [r.begruendung || ""] : [], [r.quelle || ""], mitNotiz ? [r.notiz || ""] : []);
      z.push("| " + zellen.map(function (c) { return String(c).replace(/\|/g, "/").replace(/\n+/g, " "); }).join(" | ") + " |");
    });
    return z.join("\n");
  }

  function materialPrompt(k) {
    var t = [];
    var gewaehlt = MATERIAL.filter(function (m) { return (k.material || []).indexOf(m.id) !== -1; });
    t.push("# Rolle");
    t.push("Du bist eine erfahrene Lehrperson für den allgemeinbildenden Unterricht (ABU) an einer Berufsfachschule in der Schweiz. Du planst nach dem AVIVA-Modell (Ankommen, Vorwissen aktivieren, Informieren, Verarbeiten, Auswerten).");
    t.push("");
    t.push("# Klasse");
    t.push(klassenBlock(k.profil));
    t.push("");
    t.push("# Lehrplanbezug und Lernziele");
    t.push(lehrplanBlock(k));
    if (k.schwerpunkt) { t.push(""); t.push("# Inhaltlicher Schwerpunkt"); t.push(k.schwerpunkt); }
    t.push("");
    if (k.literatur) {
      t.push("");
      t.push("# Unterlagen der Lehrperson");
      if (k.kiWerkzeug === "chat") t.push("Beziehe die Dateien ein, die ich in diesem Chat hochgeladen habe (z. B. frühere Unterrichtsplanungen, Materialien und Lernkontrollen).");
      else t.push("Falls du auf lokale Dateien zugreifen kannst, beziehe die Unterlagen im aktuellen Arbeitsordner und in weiteren Ordnern dieser Sitzung ein (z. B. frühere Unterrichtsplanungen, Materialien und Lernkontrollen).");
      t.push("Nenne bei Bezügen Titel bzw. Dateiname und Seite. Übernimm keine längeren Passagen wörtlich. " +
        (k.kiWerkzeug === "chat" ? "Falls keine Dateien hochgeladen sind, ignoriere diesen Abschnitt und sag es kurz." : "Falls du keinen Zugriff hast, ignoriere diesen Abschnitt und sag es kurz."));
    }
    t.push("");
    t.push("# Geplanter Ablauf (" + k.gesamtMin + " Minuten" + (k.lektionen ? ", " + k.lektionen + " Lektion(en) à " + k.lektionsdauer + " Minuten" : "") + ")");
    if (k.datum || k.beginn) t.push((k.datum ? "Datum: " + k.datum + ". " : "") + (k.beginn ? "Beginn: " + k.beginn + " Uhr" + (k.pausen && k.pausen.length ? "; Pausen nach den Lektionen: " + k.pausen.join(", ") + " Min." : ".") : ""));
    t.push("Die Methoden sind von der Lehrperson gewählt. Behalte Reihenfolge, Zeiten und Methoden bei und beachte die Hinweise der Lehrperson. Begründung und Quelle zeigen, warum eine Methode gewählt wurde (Quellen: Methodensammlungen bzw. Unterlagen der Lehrperson); nutze sie als Orientierung, zitiere daraus nicht.");
    t.push(ablaufBlock(k));
    if (k.hinweise) { t.push(""); t.push("# Hinweise der Lehrperson"); t.push(k.hinweise); }
    t.push("");
    t.push("# Gewünschtes Ergebnis");
    t.push("Erstelle nur die folgenden Teile:");
    gewaehlt.forEach(function (m, i) { t.push((i + 1) + ". " + m.text); });
    if (!gewaehlt.length) t.push("(Keine Materialien gewählt – frage zuerst nach, was erstellt werden soll.)");
    t.push("Alle Texte für Lernende im Sprachniveau " + ((k.profil && k.profil.sprachniveau) || "der Klasse") + " und mit Bezug zum Beruf" + (k.profil && k.profil.beruf ? " " + k.profil.beruf : "") + ". Nutze nur die vorhandene Infrastruktur.");
    t.push("");
    t.push("# Regeln");
    t.push("- Schweizer Rechtschreibung: immer «ss», nie «ß».");
    t.push("- Bei politischen oder gesellschaftlich umstrittenen Themen ausgewogen bleiben und keine eigene Position vertreten (Beutelsbacher Konsens: Überwältigungsverbot, Kontroversität, Schülerorientierung). Was kontrovers ist, wird kontrovers dargestellt.");
    t.push("- Konkrete Fakten wie Zahlen, Daten, Fristen, Quoren, Beträge und Gesetzesartikel mit [PRÜFEN] markieren und jeweils eine offizielle Quelle nennen (z. B. admin.ch, ch.ch, parlament.ch, bfs.admin.ch, fedlex.admin.ch).");
    PA.vorschlag.regelnAktualitaet(k.profil && k.profil.beruf).forEach(function (r) { t.push(r); });
    t.push("- Keine Personendaten verwenden; Beispiele mit erfundenen Vornamen sind erlaubt.");
    t.push("- Wenn dir Angaben fehlen, triff eine sinnvolle Annahme und kennzeichne sie als Annahme.");
    return t.join("\n");
  }

  function pruefPrompt(k) {
    var t = [];
    var p = k.profil;
    t.push("# Auftrag");
    t.push("Du bist eine kritische, erfahrene Fachperson für den allgemeinbildenden Unterricht (ABU) in der Schweiz. Prüfe die unten eingefügte Unterrichtsplanung mit Materialien sorgfältig. Lobe nicht pauschal, sondern benenne konkrete Schwächen.");
    t.push("");
    t.push("# Rahmen der Planung");
    t.push("- Klasse: " + [(p && p.beruf), (p && p.lehrjahr ? p.lehrjahr + ". Lehrjahr" : ""), (p ? "ca. " + p.groesse + " Lernende" : ""), (p ? "Sprachniveau " + p.sprachniveau : "")].filter(Boolean).join(", "));
    t.push("- Zeit: " + k.gesamtMin + " Minuten" + (k.lektionen ? " (" + k.lektionen + " Lektionen)" : ""));
    t.push("- Lernziele:");
    t.push(lernzieleBlock(k) || "(keine)");
    t.push("- Geplanter Ablauf: " + k.plan.map(function (r) { return r.phase + " " + r.minuten + " Min. (" + r.methode + ")"; }).join("; "));
    t.push("");
    t.push("# Ausgabe");
    t.push("Erstelle eine Tabelle mit den Spalten: Kriterium | Befund | Verbesserungsvorschlag. Prüfe diese Kriterien:");
    t.push("1. Passung zwischen Lernzielen, Aktivitäten und Lernkontrolle (Constructive Alignment)");
    t.push("2. Realistisches Zeitbudget pro Phase");
    t.push("3. Aktivierung der Lernenden (Anteil Eigenaktivität)");
    t.push("4. Sprachniveau und Verständlichkeit der Aufträge");
    t.push("5. Fachliche Richtigkeit, insbesondere aller mit [PRÜFEN] markierten Stellen (nenne, was mit welcher offiziellen Quelle zu überprüfen ist)");
    t.push("6. Neutralität bei kontroversen Themen (Beutelsbacher Konsens)");
    t.push("7. Differenzierung und Chancengerechtigkeit");
    t.push("8. Aussagekraft der Lernkontrolle bei möglicher KI-Nutzung durch Lernende");
    t.push("9. Aktualität und Quellen der Beispiele: Gibt es die genannten Artikel (Medium, Titel, Datum, Link) wirklich, und sind sie aktuell? Markiere alles, was nicht überprüfbar ist.");
    t.push("10. Lebensbezug zum Beruf der Lernenden" + (p && p.beruf ? " (" + p.beruf + ")" : "") + " in jeder Lektion");
    t.push("Fasse danach in höchstens drei Sätzen zusammen, was vor dem Einsatz unbedingt geändert werden muss. Schweizer Rechtschreibung (ss statt ß).");
    t.push("");
    t.push("# Zu prüfendes Ergebnis");
    t.push("[Hier das vollständige Ergebnis aus dem KI-Chat einfügen]");
    return t.join("\n");
  }

  PA.prompts = { materialPrompt: materialPrompt, pruefPrompt: pruefPrompt, MATERIAL: MATERIAL, standardMaterial: standardMaterial };
})();
