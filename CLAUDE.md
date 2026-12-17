# Planungsassistent (AVIVA, ABU Kanton Zürich) – Projektregeln

Auftrag im Detail: `Prompt_Planungsassistent_Claude_Code.txt`. Gearbeitet wird in 5 Etappen; nach jeder Etappe anhalten und Freigabe abwarten.

## Feste Regeln
- Nur HTML/CSS/JS, kein Backend, keine externen Bibliotheken/CDNs, kein Tracking. Muss per Doppelklick unter file:// laufen und auf GitHub Pages.
- Daten als JS-Dateien per `<script src>` (`window.LEHRPLAENE.push(...)`, `window.METHODEN`), kein fetch(). Keine ES-Module.
- Deutsch, Schweizer Rechtschreibung: immer «ss», nie «ß».
- Speicherung nur in localStorage (Präfix `pa.v1.`). Keine Personendaten von Lernenden; Hinweis beim Profilformular.
- Urheberrecht: Methodenbücher in /quellen nie wörtlich übernehmen, nur eigene Kurzbeschreibungen mit Quelle und Seite. /quellen ist in .gitignore und wird nie veröffentlicht. Schullehrplan ist öffentlich: Lernziele wörtlich mit Nummer.
- Nichts erfinden. Unsicheres markieren und in `docs/pruefliste.txt` eintragen. Abweichungen SLP-Übersicht (S. 5) ↔ Themenseite: Themenseite gilt, Abweichung notieren.
- Alle Methoden starten mit `geprueft: false`.
- Kein Thema und kein Testfall fest einbauen.

## Entscheide
- AVIVA-Standardanteile: Ankommen 5 %, Vorwissen 10 %, Informieren 25 %, Verarbeiten 40 %, Auswerten 20 % (anpassbar). Auswerten mindestens 10 Min., sobald das Budget ≥ 40 Min. ist (`mindestens` in `PA.PHASEN`).
- Wiechmann-Grossformen als `umfang: "muster"` mit `min_lektionen`.
- Empfehlung deterministisch und regelbasiert (siehe Plan, `js/empfehlung.js`).
- Lehrplan nur im Klassenprofil. Lernziele: aus dem Lehrplan ankreuzen, dann anpassen/ergänzen; Zielebene je Lernziel.
- Zielebenen = Taxonomiestufen nach Bloom: Wissen (K1), Verständnis (K2), Anwendung (K3), Analyse (K4), Synthese (K5), Beurteilung (K6) (`PA.ZIELEBENEN`, `PA.ebeneName`); alte Schlüssel verstehen/anwenden/beurteilen werden über `PA.ebeneNorm` gelesen. Verbliste `daten/verben.js` nach den Kursunterlagen, mehrfach genannte Verben bei der niedrigsten Stufe.
- Passende Methode hat Vorrang vor strenger AVIVA-Reihenfolge (Schlaufen wie A-I-V-A-V-I-V-A erlaubt, keine Reihenfolge-Warnung). Aufbau «Lernschlaufen» (`vorlageArt: "schlaufen"`, `lernschlaufen()` in app.js) neben «AVIVA je Lektion» und «Ein AVIVA-Durchgang». Weg B bietet nur «AVIVA je Lektion» oder «Lernschlaufen» (über die ganze Einheit); die Wahl steht als Regel «Aufbau» im Planungsauftrag. Mehrphasige Methoden dürfen auch das Auswerten übernehmen, wenn sie es laut Katalog abdecken; sichtbar in allen Phasenfarben.
- Ablauf = Liste von Bausteinen (Vorlage AVIVA je Lektion, frei änderbar, mehrere Methoden pro Phase); Vorlagen werden an Lektionsgrenzen geteilt.
- Schritte: 1 Klasse und Lernziele · 2 Vorschlag (A Katalog automatisch, B mit KI: wählbar Claude Code im Ordner der Unterlagen oder KI-Chat wie ChatGPT mit Upload und JSON zum Einfügen; Planungsauftrag mit JSON-Rückgabe `aviva-planungsassistent-verlaufsplan`, Einstellung `pa.v1.kiWerkzeug` "code"|"chat", nicht Teil der Planung; C leer)
- Weitere Lehrpläne als PDF: App liest kein PDF, sondern erzeugt einen Umwandlungsauftrag für die KI (gleiches KI-Werkzeug); Import als Datei oder eingefügtes JSON, «Themen ergänzen» für Teil-Umwandlungen, Zusammenfassung zur Stichprobe. Format-Beispiel in `umwandlungsauftrag()` und `lehrplaene/vorlage.json` gemeinsam nachführen. · 3 Verlaufsplan anpassen (Tabelle) · 4 Prompts. Die App liest keine Bücher selbst (kein API-Schlüssel).
- Feedback: bearbeitbarer Verlaufsplan + Hinweise für die KI (keine Bewertung, die Vorschläge lernt).
- Passungsstufe statt nackter Punkte, Rechnung aufklappbar. Materialien für den Prompt wählbar.
- Zustand `pa.v1.aktuell` hat `version: 2`; ältere Sequenzen werden nicht geöffnet (Hinweis).
- Methoden werden nicht als Ganzes geprüft (kein Prüfmodus): Bei jeder Methode und über dem Verlaufsplan steht der Hinweis, sie vor dem Einsatz mit der Quelle (Buch, Seite) zu prüfen. Das Feld `geprueft` bleibt in den Daten, wird in der App aber nicht mehr verwendet.
- Standarddauer einer neuen Planung: 3 Lektionen. Optional Datum, Beginn, Pausen → Uhrzeiten im Verlaufsplan.
- Endprodukt (Standard-Material): Unterrichtsplanung nach der Vorlage der Lehrperson (Titel, Kopftabelle, Verlaufsplanung mit Uhrzeiten, Anhang mit Materialien/Lösungen/Artikeln).
- Jeder Prompt (Material, Planungsauftrag, Prüfung): aktuelle Nachrichten (SRF, Tages-Anzeiger, NZZ) mit Datum und Link, nichts erfinden; Lebensbezug zum Beruf in jeder Lektion.
- Gestaltung: Farbkonzept «Aubergine & Salbei» (Variablen oben in css/style.css), weisser Hintergrund, Kacheln mit dezentem Schatten.
- Ordner der Unterlagen: Die App kennt und speichert keinen Pfad für die Unterlagen. Planungsauftrag und Material-Prompt sprechen vom «aktuellen Arbeitsordner und weiteren Ordnern der Sitzung»; Claude Code wird dort geöffnet. In Schritt 4 nur ein Häkchen «Unterlagen». Vorschläge aus Weg B: `vorschlag-<thema>-<datum>-HHMM.json` (Uhrzeit setzt Claude Code) im Ablageordner; dieser ist wählbar (Textfeld bei Claude Code, Einstellung `pa.v1.vorschlagOrdner`, nicht Teil der Planung, leer = Unterordner `planungsassistent-vorschlaege`; Name = Unterordner des Arbeitsordners, absoluter Pfad = fester Ordner) und gilt nicht als Unterlage. (`pa.v1.literaturordner` wird nicht mehr verwendet.)
- UI-Texte neutral ohne Anrede (weder «Sie» noch «ihr»). Begriffe: Phase = AVIVA-Phase, Zeile = Eintrag im Verlaufsplan, Methode.
- Keine Browser-Dialoge (`window.confirm`/`alert`): `PA.frage`/`PA.bestaetigen`; Zeilenaktionen im Menü `PA.menue` («⋯»); Löschen einer Zeile mit «Rückgängig» über `PA.meldung(text, art, aktion)`.
- Phasenfarben: Ankommen #9C8FD0, Vorwissen #6FA0D2, Informieren #E3B25A, Verarbeiten #7FAE8E, Auswerten #E39A84 (Klassen `ph-<phase>`). Zeitstrahl über dem Verlaufsplan. Auch im Word-Export (AVIVA-Zelle, Inline-Stil).
- Stepper und Aktionsleiste fixiert; Schritt 2 mit Wegen als Kacheln; Schritt 4 mit nummerierten Prompt-Karten.
- Layout: gemeinsamer zentrierter Container `--container` 840px für Kopf-Inhalt, Schritt-Pills, Inhalt und Fussleisten-Inhalt Ausnahme: Verlaufsplan-Karte in Schritt 3 (`.plan-karte`) so breit, wie die Tabelle braucht (`planBreite()` misst, `--plan-noetig`), mind. 840px, höchstens Fensterbreite minus Rand, zentriert; erst wenn das nicht reicht, scrollt die Tabelle darin. Farbflächen von Kopf und Fussleiste über die ganze Breite (`--fensterbreite` aus app.js). Kopf ab 600px: Zeile A = Logo (so hoch wie die zwei Titelzeilen, reines CSS) + Titel/Untertitel; Zeile B = Pills ab der linken Logo-Kante + «Neue Planung» rechts (Ghost-Knopf ohne Rahmen). Unter 600px: Logo 28px + Titel (ohne Untertitel) + Plus-Knopf (40×40, `aria-label`); Pills kompakt, nur der aktive Schritt mit Text (`.pill-text` sonst nur für Screenreader). Beim Scrollen bleibt nur Zeile B / die Pill-Zeile oben (`--kopf-innen-hoehe`). Speicherhinweis mit Icon rechts neben dem Schritt-Titel (`.titelzeile`, wird umgehängt), sonst darunter. In Schritt 2–4 `.kontextzeile` mit den Eckdaten aus Schritt 1 (`eckdatenSchritt1()`). «Weiter» ist nie gesperrt: fehlt etwas, springt es zum ersten fehlenden Feld (`fehlendeAngaben()`, `zuFehlendem()`).

## Werkzeuge
- Node.js (für `pruefen.js`) und Poppler (`pdftotext`, `pdftoppm`) sind per winget installiert. Bernet-PDF ist gescannt: Seiten mit `pdftoppm` als Bild lesen. SLP-Seiten: PDF-Seite = gedruckte Seite + 2.
