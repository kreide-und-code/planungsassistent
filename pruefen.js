#!/usr/bin/env node
// Prüft die Daten des Planungsassistenten (ohne Abhängigkeiten).
// Aufruf im Projektordner:  node pruefen.js
// Prüft: Datenstruktur, eindeutige IDs, gültige AVIVA- und andere Werte, fehlende Felder, «ß».
"use strict";
var fs = require("fs");
var path = require("path");
var vm = require("vm");
var V = require("./js/validierung.js");

var basis = __dirname;
var fehlerTotal = 0, warnTotal = 0;

function ladeDatenDatei(datei) {
  var kontext = { window: {} };
  vm.createContext(kontext);
  vm.runInContext(fs.readFileSync(datei, "utf8"), kontext, { filename: datei });
  return kontext.window;
}

function bericht(titel, r) {
  console.log("\n== " + titel + " ==");
  r.fehler.forEach(function (f) { console.log("  FEHLER:  " + f); });
  r.warnungen.forEach(function (w) { console.log("  Hinweis: " + w); });
  if (!r.fehler.length && !r.warnungen.length) console.log("  ok");
  fehlerTotal += r.fehler.length; warnTotal += r.warnungen.length;
}

// Lehrpläne (alle .js im Ordner lehrplaene)
var lpOrdner = path.join(basis, "lehrplaene");
fs.readdirSync(lpOrdner).filter(function (f) { return /\.js$/.test(f); }).forEach(function (f) {
  var w;
  try { w = ladeDatenDatei(path.join(lpOrdner, f)); }
  catch (e) { bericht("lehrplaene/" + f, { fehler: ["Datei lässt sich nicht laden: " + e.message], warnungen: [] }); return; }
  (w.LEHRPLAENE || []).forEach(function (lp) {
    var r = V.pruefeLehrplan(lp);
    bericht("lehrplaene/" + f + " (" + lp.id + ")", r);
    var lz = 0, wz = 0;
    lp.themen.forEach(function (t) {
      t.unterthemen.forEach(function (u) { lz += u.lernziele.length; });
      (t.wahlteil || []).forEach(function (u) { wz += u.lernziele.length; });
    });
    console.log("  Statistik: " + lp.themen.length + " Themen, " + lz + " Lernziele, " + wz + " Wahlteil-Lernziele");
  });
});

// Vorlage (JSON) muss sich lesen lassen
try {
  JSON.parse(fs.readFileSync(path.join(lpOrdner, "vorlage.json"), "utf8"));
  bericht("lehrplaene/vorlage.json", { fehler: [], warnungen: [] });
} catch (e) {
  bericht("lehrplaene/vorlage.json", { fehler: ["Kein gültiges JSON: " + e.message], warnungen: [] });
}

// Methoden
try {
  var wm = ladeDatenDatei(path.join(basis, "daten", "methoden.js"));
  var liste = wm.METHODEN || [];
  bericht("daten/methoden.js", V.pruefeMethoden(liste));
  var zaehl = {};
  liste.forEach(function (m) { zaehl[m.umfang] = (zaehl[m.umfang] || 0) + 1; });
  var quellen = { roemer: 0, bernet: 0, wiechmann: 0, eigene: 0, mehrere: 0 };
  liste.forEach(function (m) {
    var w = m.quellen.map(function (q) { return q.werk; }).join("|");
    if (/Römer/.test(w)) quellen.roemer++;
    if (/Bernet/.test(w)) quellen.bernet++;
    if (/Wiechmann/.test(w)) quellen.wiechmann++;
    if (/eigene/.test(w)) quellen.eigene++;
    if (m.quellen.length > 1) quellen.mehrere++;
  });
  console.log("  Statistik: " + liste.length + " Einträge " + JSON.stringify(zaehl) + "; Quellen " + JSON.stringify(quellen) +
    "; geprüft: " + liste.filter(function (m) { return m.geprueft; }).length);
} catch (e) {
  bericht("daten/methoden.js", { fehler: ["Datei lässt sich nicht laden: " + e.message], warnungen: [] });
}

console.log("\nErgebnis: " + fehlerTotal + " Fehler, " + warnTotal + " Hinweise.");
process.exit(fehlerTotal ? 1 : 0);
