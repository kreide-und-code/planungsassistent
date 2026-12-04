// Gespeicherte Sequenzen (Planungsstand) in localStorage, inkl. Export/Import.
(function () {
  "use strict";
  var PA = window.PA;
  var SCHLUESSEL = "sequenzen";

  function alle() { return PA.speicher.lesen(SCHLUESSEL, []); }
  function speichernAlle(l) { return PA.speicher.schreiben(SCHLUESSEL, l); }

  // fertig() wird nach erfolgreichem Speichern aufgerufen
  function speichern(name, zustand, fertig) {
    var l = alle();
    var vorhanden = l.filter(function (s) { return s.name === name; })[0];
    var eintrag = { id: vorhanden ? vorhanden.id : PA.id("seq"), name: name, gespeichert: new Date().toISOString(), zustand: PA.kopie(zustand) };
    function ablegen() {
      if (vorhanden) l = l.map(function (s) { return s.id === vorhanden.id ? eintrag : s; }); else l.push(eintrag);
      if (speichernAlle(l) && fertig) fertig();
    }
    if (vorhanden) PA.bestaetigen("Sequenz überschreiben?", "Eine Sequenz «" + name + "» existiert schon.", "Überschreiben", ablegen);
    else ablegen();
  }

  function loeschen(id) { speichernAlle(alle().filter(function (s) { return s.id !== id; })); }

  function exportieren(nurId) {
    var l = alle().filter(function (s) { return !nurId || s.id === nurId; });
    var daten = { typ: "aviva-planungsassistent-sequenzen", version: 1, exportiert: new Date().toISOString(), sequenzen: l };
    PA.herunterladen((nurId ? "sequenz-" : "sequenzen-") + PA.datumHeute() + ".json", JSON.stringify(daten, null, 2), "application/json");
  }

  function importieren(fertig) {
    PA.dateiWaehlen(".json,application/json", function (text) {
      var d;
      try { d = JSON.parse(text); } catch (e) { PA.meldung("Die Datei ist kein gültiges JSON.", "fehler"); return; }
      var neu = d && Array.isArray(d.sequenzen) ? d.sequenzen : null;
      if (!neu) { PA.meldung("In der Datei wurden keine Sequenzen gefunden.", "fehler"); return; }
      var l = alle(), zahl = 0;
      neu.forEach(function (s) {
        if (!s || !s.name || !s.zustand) return;
        if (l.some(function (x) { return x.id === s.id; })) { s.id = PA.id("seq"); s.name += " (importiert)"; }
        l.push(s); zahl++;
      });
      speichernAlle(l);
      PA.meldung(zahl + " Sequenz(en) importiert.", "ok");
      if (fertig) fertig();
    });
  }

  PA.sequenzen = { alle: alle, speichern: speichern, loeschen: loeschen, exportieren: exportieren, importieren: importieren };
})();
