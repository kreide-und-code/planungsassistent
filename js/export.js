// Export des Verlaufsplans als Word-Datei (.doc). Ohne Bibliothek: Word öffnet ein HTML-Dokument mit
// der Endung .doc. Aufbau angelehnt an eine Unterrichtsplanung: Titel, Kopftabelle, Verlaufsplanung, Quellen.
(function () {
  "use strict";
  var PA = window.PA;

  function esc(s) {
    return String(s === null || s === undefined ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/\n/g, "<br>");
  }
  // Phasenfarben wie in der App (Rand kräftig, Fläche hell); inline, weil Word Klassen in Zellen unzuverlässig übernimmt
  var FARBEN = {
    ankommen: ["#9C8FD0", "#EDE7F6"], vorwissen: ["#6FA0D2", "#E3EEF8"], informieren: ["#E3B25A", "#FFF1D6"],
    verarbeiten: ["#7FAE8E", "#E4F0E7"], auswerten: ["#E39A84", "#FBE7E1"]
  };
  function phasenStil(id) {
    var f = FARBEN[id];
    return f ? " style='background:" + f[1] + ";border-left:4.5pt solid " + f[0] + "'" : "";
  }
  function zeile(titel, inhalt) { return "<tr><th class='kopf'>" + esc(titel) + "</th><td>" + inhalt + "</td></tr>"; }

  // k = Kontext aus app.js; profilName optional
  function exportWord(k, profilName) {
    var p = k.profil || {};
    var thema = k.modus === "eigen" ? (k.eigenTitel || "Eigenes Thema") : (k.bezug.map(function (b) { return b.themaTitel + " – " + b.unterthemaTitel; }).join("; ") || "Thema");
    var slp = k.modus === "eigen" ? "Eigenes Thema (nicht aus dem Lehrplan)" : k.bezug.map(function (b) { return b.themaId + " «" + b.themaTitel + "»"; }).filter(function (x, i, l) { return l.indexOf(x) === i; }).join(", ");
    var lekt = Math.max(1, Math.ceil(k.gesamtMin / k.lektionsdauer));
    var h = [];

    h.push("<h1>Unterrichtsplanung" + (k.datum ? " " + esc(k.datum) : "") + ": " + esc(thema) + "</h1>");
    h.push("<p>" + [slp, p.beruf, p.lehrjahr ? p.lehrjahr + ". Lehrjahr" : "", lekt + " Lektion" + (lekt > 1 ? "en" : ""), "verantwortlich: [Name]"].filter(Boolean).map(esc).join(", ") + "</p>");

    // Kopftabelle
    var ausLehrplan = k.lernziele.filter(function (z) { return z.herkunft === "lehrplan"; });
    var kopf = [];
    kopf.push(zeile("Leitfrage", "[ergänzen]"));
    if (ausLehrplan.length) kopf.push(zeile("Lernziele GES (SLP)", ausLehrplan.map(function (z) { return esc((z.wahl ? "Wahlteil: " : z.nr + " ") + z.original); }).join("<br>")));
    kopf.push(zeile("Lernziele", "Die Lernenden können:<br>" + k.lernziele.map(function (z, i) {
      return "LZ " + (i + 1) + " " + esc(z.text) + " <i>(" + esc(PA.ebeneName(z.ebene)) + (z.herkunft === "eigen" ? ", eigenes Lernziel" : "") + ")</i>";
    }).join("<br>")));
    var suk = [];
    k.bezug.forEach(function (b) { (b.verknuepfungSuk || []).forEach(function (s) { if (suk.indexOf(s) === -1) suk.push(s); }); });
    kopf.push(zeile("Lernziele SuK", suk.length ? "Verknüpfungen laut Lehrplan:<br>" + suk.map(esc).join("<br>") : "[ergänzen]"));
    kopf.push(zeile("Lernprodukte", "[ergänzen]"));
    kopf.push(zeile("Schlüsselbegriffe", esc((k.schluesselbegriffe || []).join(", ")) || "[ergänzen]"));
    h.push("<table class='kopftabelle'>" + kopf.join("") + "</table>");

    // Verlaufsplanung
    h.push("<h2>Verlaufsplanung</h2>");
    var t = ["<table class='verlauf'><tr><th>Zeit</th><th>AVIVA</th><th>Inhalt / Ablauf / Aufträge</th><th>Sozialform &amp; Methode</th><th>Medien &amp; Material</th><th>Zwischen- / Lernprodukt</th></tr>"];
    var letzte = 0, vorher = null;
    k.plan.forEach(function (r) {
      var lek = Number(String(r.lektion).split("–")[0]) || 1;
      if (lek !== letzte) {
        if (letzte > 0) {
          var pause = (k.pausen || [])[letzte - 1];
          if (pause) {
            var von = vorher && vorher.uhrzeit ? vorher.uhrzeit.split("–")[1] : "", bis = r.uhrzeit ? r.uhrzeit.split("–")[0] : "";
            t.push("<tr class='pause'><td colspan='6'>" + (von && bis ? esc(von + "–" + bis) + " " : "") + "Pause (" + pause + " Min.)</td></tr>");
          }
        }
        t.push("<tr class='lektion'><td colspan='6'>" + lek + ". Lektion: [Titel]</td></tr>");
        letzte = lek;
      }
      t.push("<tr><td class='zeit'>" + esc(r.uhrzeit || r.zeit) + "</td><td" + phasenStil(r.phaseId) + ">" + esc(r.phase) + "</td><td>" + esc(r.kurz) + "</td><td>" +
        esc(r.sozial) + (r.methode && r.methode.charAt(0) !== "(" ? "<br><i>" + esc(r.methode) + "</i>" : "") + "</td><td></td><td></td></tr>");
      vorher = r;
    });
    t.push("</table>");
    h.push(t.join(""));

    // Quellen der Methoden
    var quellen = [];
    k.plan.forEach(function (r) { if (r.quelle && r.methode.charAt(0) !== "(") { var q = r.methode + ": " + r.quelle; if (quellen.indexOf(q) === -1) quellen.push(q); } });
    if (quellen.length) {
      h.push("<h2>Quellen der Methoden</h2><ul>" + quellen.map(function (q) { return "<li>" + esc(q) + "</li>"; }).join("") + "</ul>");
      h.push("<p class='hinweis'>Die Methodenbeschreibungen sind eigene Kurzfassungen. Jede Methode vor dem Einsatz mit der angegebenen Quelle (Buch und Seite) prüfen.</p>");
    }

    var css = [
      "@page Querformat { size: 841.9pt 595.3pt; mso-page-orientation: landscape; margin: 50pt 45pt; }",
      "div.Querformat { page: Querformat; }",
      "body { font-family: Calibri, Arial, sans-serif; font-size: 10.5pt; }",
      "h1 { font-size: 18pt; margin: 0 0 6pt; } h2 { font-size: 13pt; margin: 14pt 0 6pt; }",
      "table { border-collapse: collapse; width: 100%; } th, td { border: 1px solid #808080; padding: 4pt; vertical-align: top; text-align: left; }",
      "th { background: #e8ecf2; } th.kopf { width: 22%; }",
      "tr.lektion td { background: #dce6f2; font-weight: bold; } tr.pause td { background: #f2f2f2; font-style: italic; }",
      "td.zeit { white-space: nowrap; } .hinweis { color: #8a4b00; font-size: 9.5pt; }"
    ].join("\n");
    var doc = "﻿<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>" +
      "<head><meta charset='utf-8'><title>Unterrichtsplanung</title><style>" + css + "</style></head><body><div class='Querformat'>" + h.join("\n") + "</div></body></html>";
    var name = "unterrichtsplanung-" + (thema.replace(/[^A-Za-z0-9ÄÖÜäöü]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "sequenz") + "-" + PA.datumHeute() + ".doc";
    PA.herunterladen(name, doc, "application/msword");
    PA.meldung("Word-Datei «" + name + "» wird heruntergeladen.", "ok");
  }

  PA.exportWord = exportWord;
})();
