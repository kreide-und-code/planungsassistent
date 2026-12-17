// Vorschlag für die Verlaufsplanung mit KI, in zwei Varianten:
// 1) Planungsauftrag erzeugen. Claude Code liest die Unterlagen in dem Ordner, in dem es geöffnet wird
//    (und in weiteren Ordnern der Sitzung), und speichert eine Datei; ein KI-Chat (z. B. ChatGPT) nutzt
//    hochgeladene Dateien und gibt das JSON im Chat aus. Die App kennt und speichert keine Ordnerpfade.
// 2) Das Ergebnis (JSON-Datei oder eingefügter Text) prüfen und in Bausteine umwandeln.
// Die App selbst liest keine Dateien und sendet nichts.
(function () {
  "use strict";
  var PA = window.PA;
  var TYP = "aviva-planungsassistent-verlaufsplan";

  // Feste Regeln für Aktualität und Berufsbezug (auch in prompts.js verwendet)
  function regelnAktualitaet(beruf) {
    return [
      "- Aktualität: Verwende in jeder Lektion mindestens ein aktuelles Beispiel aus den Nachrichten, vorzugsweise von SRF (srf.ch), Tages-Anzeiger (tagesanzeiger.ch) oder NZZ (nzz.ch). Nenne jeweils Medium, Titel, Datum und Link. Verwende nur Artikel, die du tatsächlich gefunden hast; erfinde keine Artikel, Titel, Daten oder Links. Wenn du keinen Internetzugang hast, schreibe [ARTIKEL SUCHEN: Suchbegriffe] statt eines Artikels. Hinweis: Tages-Anzeiger und NZZ sind teilweise kostenpflichtig, SRF ist frei zugänglich.",
      "- Lebensbezug: Stelle in jeder Lektion einen konkreten Bezug zum Berufsalltag der Lernenden her" + (beruf ? " (" + beruf + ")" : "") + ", z. B. Situationen aus dem Betrieb, Kundschaft, Arbeitsrecht, Gesundheit oder Lohn."
    ];
  }

  function katalogListe() {
    return (window.METHODEN || []).filter(function (m) { return m.umfang === "baustein" || m.umfang === "muster"; })
      .map(function (m) {
        return "- " + m.id + " | " + m.name + " | " + m.aviva.map(PA.phasenName).join(", ") + " | " + m.dauer_min + "–" + m.dauer_max + " Min. | " +
          m.sozialformen.map(function (s) { return PA.SOZIAL[s]; }).join(", ") + (m.umfang === "muster" ? " | Grossform ab " + m.min_lektionen + " L." : "");
      }).join("\n");
  }

  // Ablage der Vorschläge: Standard ist ein eigener Unterordner im Arbeitsordner, damit sie nicht als Unterlagen
  // gelesen werden. Die Lehrperson kann einen anderen Ordner angeben (relativ zum Arbeitsordner oder absolut).
  var ORDNER = "planungsassistent-vorschlaege";
  // Eingabe bereinigen: Anführungszeichen (Windows «Als Pfad kopieren») und Schrägstriche am Ende entfernen
  function ordnerBereinigen(o) {
    var s = String(o || "").trim().replace(/^["'«]+|["'»]+$/g, "").trim();
    if (!/^[A-Za-z]:[\\\/]?$|^[\\\/]$/.test(s)) s = s.replace(/[\\\/]+$/, "");
    return s || ORDNER;
  }
  function istAbsolut(o) { return /^[A-Za-z]:[\\\/]|^[\\\/]|^~[\\\/]/.test(o); }
  // Ordner, wie er im Auftrag steht
  function ordnerText(o) {
    o = ordnerBereinigen(o);
    return istAbsolut(o) ? "im Ordner «" + o + "»" : "im Unterordner «" + o + "» des aktuellen Arbeitsordners";
  }
  // Dateiname ohne Uhrzeit, z. B. «vorschlag-slp2-budget-2026-12-04». Die Uhrzeit (HHMM) setzt Claude Code beim
  // Speichern selbst ein: So bleibt der Auftragstext stabil (Kopier-Status) und nichts wird überschrieben.
  function dateiStamm(k) {
    var teile = k.modus === "eigen" ? [k.eigenTitel || "eigenes-thema"]
      : (k.bezug && k.bezug.length ? [k.bezug[0].themaId, k.bezug[0].unterthemaTitel] : ["ohne-thema"]);
    var slug = teile.join(" ").toLowerCase()
      .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue")
      .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    if (slug.length > 40) slug = slug.slice(0, 41).replace(/-[^-]*$/, "");   // an einer Wortgrenze kürzen
    return "vorschlag-" + (slug || "planung") + "-" + PA.datumHeute();
  }

  // k: Kontext aus app.js (profil, lernziele, bezug, modus, eigenTitel, gesamtMin, lektionsdauer, schwerpunkt, kiWerkzeug)
  // kiWerkzeug: "code" (Claude Code liest den Ordner, speichert eine Datei) oder "chat" (KI-Chat, Upload, JSON im Chat)
  function auftrag(k) {
    var p = k.profil || {}, chat = k.kiWerkzeug === "chat";
    var lekt = Math.ceil(k.gesamtMin / k.lektionsdauer);
    var grenzen = [];
    for (var g = k.lektionsdauer; g < k.gesamtMin; g += k.lektionsdauer) grenzen.push(g + "'");
    var t = [];
    t.push("# Auftrag");
    t.push("Erstelle einen begründeten Vorschlag für einen Verlaufsplan nach dem AVIVA-Modell (Ankommen, Vorwissen aktivieren, Informieren, Verarbeiten, Auswerten) für den allgemeinbildenden Unterricht (ABU) an einer Berufsfachschule in der Schweiz.");
    if (chat) {
      t.push("Stütze dich auf die Dateien, die ich in diesem Chat hochgeladen habe (z. B. frühere Unterrichtsplanungen), soweit sie für Unterrichtsplanung, Methodenwahl, Lernziele und Lernkontrollen relevant sind. Wenn eine Datei nicht lesbar ist, nenne sie am Schluss.");
      t.push("Falls keine Dateien hochgeladen sind, stütze dich auf dein Fachwissen zur Didaktik und zum Methodenkatalog unten; erfinde dann keine Quellen.");
    } else {
      t.push("Stütze dich auf die Unterlagen im aktuellen Arbeitsordner und in allen weiteren Ordnern, die dieser Sitzung hinzugefügt wurden (z. B. frühere Unterrichtsplanungen).");
      t.push("Lies dort die Dateien, die für Unterrichtsplanung, Methodenwahl, Lernziele und Lernkontrollen relevant sind (z. B. PDF, Word). Wenn eine Datei nicht lesbar ist, nenne sie am Schluss.");
      t.push("Ausnahme: Der Ordner «" + ordnerBereinigen(k.vorschlagOrdner) + "» enthält frühere, ungeprüfte KI-Vorschläge. Verwende Dateien daraus nicht als Unterlagen.");
    }
    t.push("");
    t.push("# Klasse");
    t.push("- Beruf: " + (p.beruf || "(nicht angegeben)") + ", " + (p.lehrjahr ? p.lehrjahr + ". Lehrjahr" : "Lehrjahr ?") + ", ca. " + (p.groesse || "?") + " Lernende, Sprachniveau " + (p.sprachniveau || "?"));
    t.push("- Vorwissen: " + (p.vorwissen || "(keine Angaben)") + "; Lernvoraussetzungen: " + (p.voraussetzungen || "(keine Angaben)"));
    t.push("- Infrastruktur: Geräte " + (p.geraete || "?") + "; Beamer " + (p.beamer ? "ja" : "nein") + "; Visualizer " + (p.visualizer ? "ja" : "nein") + "; Flipchart " + (p.flipchart ? "ja" : "nein") + "; Platz für Bewegung " + (p.bewegung ? "ja" : "nein"));
    t.push("");
    t.push("# Thema und Lernziele");
    if (k.modus === "eigen") t.push("Eigenes Thema (nicht aus dem Lehrplan): " + (k.eigenTitel || "(ohne Titel)"));
    else k.bezug.forEach(function (b) { t.push("Lehrplan-Thema: " + b.themaId + " " + b.themaTitel + " – " + b.unterthemaTitel); });
    k.lernziele.forEach(function (z, i) { t.push((i + 1) + ". " + z.text + " (Zielebene " + PA.ebeneName(z.ebene) + ")"); });
    if (!k.lernziele.length) t.push("(keine Lernziele angegeben)");
    if (k.schluesselbegriffe && k.schluesselbegriffe.length) t.push("Schlüsselbegriffe: " + k.schluesselbegriffe.join("; "));
    if (k.schwerpunkt) t.push("Inhaltlicher Schwerpunkt: " + k.schwerpunkt);
    t.push("");
    t.push("# Zeitrahmen");
    t.push(k.gesamtMin + " Minuten = " + lekt + " Lektion(en) à " + k.lektionsdauer + " Minuten." + (grenzen.length ? " Lektionsgrenzen bei " + grenzen.join(", ") + "." : ""));
    if (k.datum || k.beginn) t.push((k.datum ? "Datum: " + k.datum + ". " : "") + (k.beginn ? "Beginn: " + k.beginn + " Uhr" + (k.pausen.length ? "; Pausen nach den Lektionen: " + k.pausen.join(", ") + " Min." : "") : ""));
    t.push("");
    t.push("# Methoden");
    t.push("Verwende wenn möglich Methoden aus diesem Katalog (Format: id | Name | Phasen | Dauer | Sozialformen). Gib dann die id an. Andere Methoden aus den Unterlagen sind erlaubt; dann bleibt methode_id leer.");
    t.push(katalogListe());
    t.push("");
    t.push("# Regeln");
    t.push("- Zeiten in 5-Minuten-Schritten; die Summe aller Zeilen ist genau " + k.gesamtMin + " Minuten. Eine Zeile darf keine Lektionsgrenze überschreiten.");
    // Aufbau, in Schritt 2 gewählt: AVIVA je Lektion oder Lernschlaufen über die ganze Einheit
    if (k.vorlageArt === "lektion") {
      t.push("- Aufbau: AVIVA je Lektion. Jede Lektion (" + k.lektionsdauer + " Minuten) enthält alle fünf Phasen in der Grundreihenfolge Ankommen – Vorwissen aktivieren – Informieren – Verarbeiten – Auswerten und endet mit einer Auswertung. Die passende Methode hat Vorrang: Innerhalb einer Lektion dürfen sich Phasen wiederholen (z. B. eine kurze Zwischenauswertung); begründe solche Abweichungen kurz.");
    } else {
      t.push("- Aufbau: Lernschlaufen über die ganze Einheit. Die AVIVA-Phasen müssen nicht in jeder Lektion vollständig vorkommen; sie dürfen sich über alle Lektionen hinweg in beliebiger Reihenfolge wiederholen und in Schlaufen folgen (z. B. Ankommen, Informieren, Verarbeiten, kurze Zwischenauswertung, erneut Informieren und Verarbeiten, Auswerten). Die passende Methode hat Vorrang vor der Reihenfolge. Sinnvoll sind ein Ankommen zu Beginn und ein Auswerten am Schluss der Einheit. Begründe die gewählte Abfolge kurz.");
    }
    t.push("- Eine Methode darf mehrere Phasen abdecken (z. B. ein Gruppenpuzzle mit Informieren und Verarbeiten). Gib dann als phase die Phase an, mit der sie beginnt, und nenne im Feld «ablauf», welche weiteren Phasen sie umfasst (z. B. auch die Auswertung).");
    t.push("- Achte darauf, dass Ergebnisse gesichert werden – als eigene Auswertung oder als Teil einer Methode. Wie oft, richtet sich nach der Passung, nicht nach einem festen Schema.");
    t.push("- Pro Zeile eine kurze Begründung (1–2 Sätze) mit Bezug zu den Unterlagen und eine Quelle (Autor oder Titel bzw. Dateiname, Seite). Wenn du keine passende Stelle findest: quelle leer lassen, nichts erfinden.");
    t.push("- Keine wörtlichen Passagen aus Büchern übernehmen (höchstens ein kurzer Satz als Zitat mit Seite). Beschreibe Abläufe in eigenen Worten.");
    regelnAktualitaet(p.beruf).forEach(function (r) { t.push(r); });
    t.push("  Halte das gefundene Beispiel und den Berufsbezug jeweils im Feld «ablauf» der passenden Zeile fest.");
    t.push("- Schweizer Rechtschreibung (ss statt ß). Keine Personendaten.");
    t.push("");
    t.push("# Ausgabe");
    if (chat) t.push("Gib den Vorschlag als JSON in einem einzigen Codeblock aus (ohne Kommentare im JSON). Falls du Dateien erstellen kannst, biete ihn zusätzlich als Datei «" + dateiStamm(k) + ".json» zum Herunterladen an. Format genau so:");
    else t.push("Speichere den Vorschlag " + ordnerText(k.vorschlagOrdner) + " als Datei «" + dateiStamm(k) + "-HHMM.json» (UTF-8). Ersetze HHMM durch die aktuelle Uhrzeit (z. B. 1430). Lege den Ordner an, falls er fehlt, und überschreibe keine bestehende Datei. Nenne am Schluss den vollständigen Pfad der Datei. Format genau so:");
    t.push(JSON.stringify({
      typ: TYP, version: 1, titel: "kurzer Titel der Sequenz",
      zeilen: [{ phase: "ankommen", minuten: 5, methode_id: "blitzlicht", methode: "Blitzlicht", sozialform: "Plenum", ablauf: "Was die Lehrperson und die Lernenden tun, 1–3 Sätze.", begruendung: "Warum hier, mit Bezug zu den Unterlagen.", quelle: "Autor/Titel oder Datei, S. 12" }],
      hinweise: "Allgemeine Hinweise zur Umsetzung (optional)"
    }, null, 2));
    t.push("Erlaubte Werte für phase: ankommen, vorwissen, informieren, verarbeiten, auswerten.");
    t.push(chat ? "Fasse danach ausserhalb des Codeblocks in wenigen Sätzen zusammen, welche Unterlagen du verwendet hast."
      : "Fasse danach in wenigen Sätzen zusammen, welche Unterlagen du verwendet hast, und nenne den vollständigen Pfad der gespeicherten Datei.");
    return t.join("\n");
  }

  // Prüft JSON (aus einer Datei oder aus einem Chat eingefügt) und liefert { fehler: [], warnungen: [], titel, hinweise, zeilen: [...] }
  function pruefe(text, gesamtMin, lektionsdauer) {
    var r = { fehler: [], warnungen: [], zeilen: [], titel: "", hinweise: "" };
    var d, roh;
    { roh = (String(text).replace(/^\uFEFF/, "")); }
    roh = roh.trim();
    // Aus einem Chat kopiert: Codeblock (```json … ```) oder Text rund um das JSON entfernen
    var kandidaten = [roh];
    var block = roh.match(/```[a-zA-Z]*\s*([\s\S]*?)```/);
    if (block) kandidaten.push(block[1]);
    if (roh.indexOf("{") !== -1) kandidaten.push(roh.slice(roh.indexOf("{"), roh.lastIndexOf("}") + 1));
    var fehler = null;
    for (var i = 0; i < kandidaten.length && d === undefined; i++) {
      try { d = JSON.parse(kandidaten[i]); } catch (e) { if (!fehler) fehler = e; }
    }
    if (d === undefined) { r.fehler.push("Kein gültiges JSON (" + (fehler ? fehler.message : "leer") + "). Aus dem Chat nur den Inhalt des Codeblocks kopieren."); return r; }
    if (!d || d.typ !== TYP) r.warnungen.push("Feld «typ» fehlt oder ist nicht «" + TYP + "» – die Datei wird trotzdem gelesen.");
    if (!d || !Array.isArray(d.zeilen) || !d.zeilen.length) { r.fehler.push("Die Datei enthält keine Liste «zeilen»."); return r; }
    var phasen = PA.PHASEN.map(function (p) { return p.id; });
    var summe = 0, start = 0;
    d.zeilen.forEach(function (z, i) {
      var nr = "Zeile " + (i + 1);
      if (!z || typeof z !== "object") { r.fehler.push(nr + ": ungültiger Eintrag."); return; }
      var phase = String(z.phase || "").toLowerCase().trim();
      if (phasen.indexOf(phase) === -1) { r.fehler.push(nr + ": Phase «" + z.phase + "» ist ungültig (erlaubt: " + phasen.join(", ") + ")."); return; }
      var min = Number(z.minuten);
      if (!(min > 0)) { r.fehler.push(nr + ": «minuten» fehlt oder ist nicht grösser als 0."); return; }
      var mid = String(z.methode_id || "").trim();
      var m = mid ? (window.METHODEN || []).filter(function (x) { return x.id === mid; })[0] : null;
      if (mid && !m) r.warnungen.push(nr + ": Methode «" + mid + "» ist nicht im Katalog – wird als eigene Methode übernommen.");
      if (Math.floor(start / lektionsdauer) !== Math.floor((start + min - 1) / lektionsdauer)) r.warnungen.push(nr + " («" + (z.methode || phase) + "») überschreitet eine Lektionsgrenze.");
      start += min; summe += min;
      r.zeilen.push({
        phase: phase, minuten: Math.round(min), methodeId: m ? m.id : null,
        methodeName: m ? "" : String(z.methode || "").trim(),
        sozial: z.sozialform ? String(z.sozialform) : null, kurz: z.ablauf ? String(z.ablauf) : null,
        begruendung: String(z.begruendung || "").trim(), quelleText: String(z.quelle || "").trim()
      });
    });
    if (!r.fehler.length && summe !== gesamtMin) r.warnungen.push("Die Zeiten ergeben " + summe + " statt " + gesamtMin + " Minuten. Bitte in Schritt 3 anpassen.");
    r.titel = String(d.titel || ""); r.hinweise = String(d.hinweise || "");
    return r;
  }

  PA.vorschlag = { regelnAktualitaet: regelnAktualitaet, auftrag: auftrag, pruefe: pruefe, ORDNER: ORDNER, ordnerBereinigen: ordnerBereinigen, istAbsolut: istAbsolut, dateiStamm: dateiStamm };
})();
