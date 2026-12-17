// Methodenkatalog – vollständig (Etappe 3)
// Alle Beschreibungen sind EIGENE, knappe Formulierungen (keine wörtlichen Passagen aus den Büchern).
// Quellen: Römer 2014 (Methodenkochbuch), Bernet et al. 2023 (Methodensammlung, gescannt),
//          Wiechmann/Wildhirt 2016 (12 Unterrichtsmethoden).
//
// umfang:
//   "baustein"     = passt in eine oder mehrere AVIVA-Phasen einer Sequenz
//   "muster"       = Grossform, die eine ganze Sequenz strukturiert (nur ab min_lektionen vorgeschlagen)
//   "auflockerung" = Bewegungs-/Entspannungsspiel ohne Inhaltsbezug (nicht automatisch vorgeschlagen)
//   "hilfsmethode" = Organisationshilfe, z. B. Paarbildung (nicht automatisch vorgeschlagen)
// deckt_mehrere_phasen: true = Methode belegt die Zeit mehrerer AVIVA-Phasen zusammen.
// AVIVA-Zuordnung bei Bernet: aus der Kapitelgliederung des Buchs abgeleitet
//   (Kennenlernen/Anfangsphase -> ankommen/vorwissen, Informationsphase -> informieren,
//    Verarbeitungsphase -> verarbeiten, Abschluss/Gesamtauswertung -> auswerten).
// geschaetzt: Liste der Felder, die NICHT aus dem Buch stammen, sondern von uns geschätzt sind.
// Alle Einträge starten mit geprueft: false.
(function () {
  var R = "Römer 2014, Methodenkochbuch";
  var B = "Bernet et al. 2023, Methodensammlung";
  var W = "Wiechmann/Wildhirt 2016, 12 Unterrichtsmethoden";
  var STD = ["dauer", "sprachanforderung", "gruppengroesse", "vorbereitung"];

  window.METHODEN = [

    // ===================== RÖMER (teilweise mit Bernet/Wiechmann zusammengeführt) =====================
    {
      id: "ampelmethode", name: "Ampelmethode", aliase: ["Farbe bekennen"], umfang: "baustein",
      kurzbeschreibung: "Alle haben drei Farbkarten. Zu drei Aussagen zeigen die Lernenden mit einer Farbe, welche sie für richtig halten oder welcher sie zustimmen; danach wird im Plenum geklärt oder diskutiert.",
      ablauf: ["Jede Person erhält eine rote, gelbe und grüne Karte.", "Lehrperson zeigt drei Aussagen (eine richtige oder drei strittige).", "Kurz überlegen oder austauschen, dann gleichzeitig Karte hochhalten.", "Im Plenum Fehler richtigstellen oder Meinungen diskutieren.", "Karten wieder einsammeln."],
      aviva: ["vorwissen", "verarbeiten", "auswerten"], zielebenen: ["wissen", "beurteilung"],
      dauer_min: 5, dauer_max: 15, sozialformen: ["plenum"], gruppengroesse: "beliebig",
      raum: "normal", braucht_bewegung: false, geraete: "keine", vorbereitung: "gering", sprachanforderung: "niedrig",
      eignet_sich_fuer: "Vorwissen und Meinungen sichtbar machen, Hausaufgaben kontrollieren, Ergebnisse sichern; alle müssen sich festlegen.",
      stolpersteine: "Minderheiten können unter Druck geraten; den Zweck vorher klären. Wer sich nur der Mehrheit anschliesst, später einzeln ansprechen.",
      quellen: [{ werk: R, seite: "2–3" }], geschaetzt: ["dauer", "zielebenen", "sprachanforderung"], geprueft: false
    },
    {
      id: "aquarium", name: "Aquarium", aliase: ["Fishbowl"], umfang: "baustein",
      kurzbeschreibung: "Eine kleine Gruppe diskutiert im Innenkreis stellvertretend für alle, die übrigen beobachten im Aussenkreis. Freie Stühle erlauben Wechsel; danach gibt der Aussenkreis Rückmeldung.",
      ablauf: ["Innenkreis (ca. 4–8 Personen) mit 1–2 freien Stühlen, Aussenkreis darum.", "Thema bzw. Diskussionsfrage festlegen.", "Innenkreis diskutiert; wer aus dem Aussenkreis etwas beitragen will, setzt sich kurz auf einen freien Stuhl.", "Aussenkreis hat Beobachtungsaufträge und gibt am Schluss Rückmeldung."],
      aviva: ["verarbeiten", "auswerten"], zielebenen: ["verstaendnis", "beurteilung"],
      dauer_min: 15, dauer_max: 30, sozialformen: ["gruppenarbeit", "plenum"], gruppengroesse: "eher grössere Klassen; Innenkreis 4–8 Personen",
      raum: "Platz für Innen- und Aussenkreis", braucht_bewegung: true, geraete: "keine", vorbereitung: "mittel", sprachanforderung: "hoch",
      eignet_sich_fuer: "Diskussionen in grossen Klassen, z. B. nach einer Gruppenarbeit mit Gruppensprecherinnen und -sprechern; Zurückhaltende können zuerst beobachten.",
      stolpersteine: "Der Aussenkreis darf nicht nur zuschauen (Beobachtungsaufträge geben). Wechsel bringen Unruhe und müssen geplant sein.",
      quellen: [{ werk: R, seite: "4–5" }, { werk: B, seite: "26" }], geschaetzt: STD.concat(["zielebenen"]), geprueft: false
    },
    {
      id: "blitzlicht", name: "Blitzlicht", aliase: [], umfang: "baustein",
      kurzbeschreibung: "Reihum sagt jede Person in ein bis zwei Sätzen etwas zu einer Frage. Die Beiträge werden zunächst nicht kommentiert.",
      ablauf: ["Kurze, klare Frage stellen (z. B. Was weiss ich schon? Was bleibt mir?).", "Reihum äussern sich alle knapp; wer nicht will, gibt weiter.", "Keine Diskussion während der Runde.", "Danach evtl. einzelne Punkte aufgreifen."],
      aviva: ["ankommen", "vorwissen", "auswerten"], zielebenen: ["wissen"],
      dauer_min: 5, dauer_max: 10, sozialformen: ["plenum"], gruppengroesse: "beliebig, bei grossen Klassen länger",
      raum: "normal", braucht_bewegung: false, geraete: "keine", vorbereitung: "gering", sprachanforderung: "niedrig",
      eignet_sich_fuer: "Vorwissen, Erwartungen oder Stimmung zu Beginn erfassen oder kurzer Rückblick am Ende; auch Zurückhaltende kommen zu Wort.",
      stolpersteine: "Kein Wettbewerb: niemand kommentiert, wenn jemand wenig weiss. Anzahl Begriffe oder Sätze begrenzen.",
      quellen: [{ werk: R, seite: "6–7" }, { werk: B, seite: "8, 38" }], geschaetzt: ["dauer", "zielebenen"], geprueft: false
    },
    {
      id: "didaktische-weiche", name: "Didaktische Weiche", aliase: ["Verschiedene Lernangebote", "Wahllernwege"], umfang: "baustein",
      kurzbeschreibung: "An einer Stelle im Unterricht stehen mehrere Lernwege oder Lernformen zur Wahl (allein, zu zweit, in der Gruppe, unterschiedliche Materialien). Nach einer festen Zeit geht es gemeinsam weiter.",
      ablauf: ["Zwei bis drei gleichwertige Lernwege zum gleichen Ziel vorbereiten (z. B. Text, Bild, Handlung).", "Lernende wählen frei.", "Arbeitsphase mit fester Zeit.", "Gemeinsame Weiterarbeit bzw. Austausch der Ergebnisse."],
      aviva: ["informieren", "verarbeiten"], zielebenen: ["verstaendnis", "anwendung"],
      dauer_min: 20, dauer_max: 45, sozialformen: ["einzelarbeit", "partnerarbeit", "gruppenarbeit"], gruppengroesse: "beliebig",
      raum: "Platz für parallele Arbeitsformen", braucht_bewegung: false, geraete: "keine", vorbereitung: "hoch", sprachanforderung: "mittel",
      eignet_sich_fuer: "Klassen mit unterschiedlichen Interessen und Lernvorlieben; stärkt Motivation und Eigenständigkeit.",
      stolpersteine: "Genug Zeit einplanen. Einzelne wählen den bequemsten Weg; Anforderungen klar machen.",
      quellen: [{ werk: R, seite: "8–9" }, { werk: B, seite: "24 (Verschiedene Lernangebote)" }], geschaetzt: ["dauer", "zielebenen", "sprachanforderung"], geprueft: false
    },
    {
      id: "domino", name: "Domino", aliase: [], umfang: "baustein",
      kurzbeschreibung: "Kärtchen mit Antwort oben und Frage unten werden zu einer geschlossenen Kette gelegt. So wird Gelerntes spielerisch wiederholt und selbst kontrolliert.",
      ablauf: ["Kartensatz herstellen: Frage auf einer Karte passt zur Antwort auf der nächsten; die letzte Frage führt zur ersten Karte zurück.", "Startkarte farbig markieren.", "Lernende legen die Kette allein, zu zweit oder in Gruppen.", "Geschlossene Kette zeigt die richtige Lösung."],
      aviva: ["verarbeiten", "auswerten"], zielebenen: ["wissen"],
      dauer_min: 10, dauer_max: 20, sozialformen: ["einzelarbeit", "partnerarbeit", "gruppenarbeit"], gruppengroesse: "beliebig (genug Kartensätze)",
      raum: "normal", braucht_bewegung: false, geraete: "keine", vorbereitung: "hoch", sprachanforderung: "niedrig",
      eignet_sich_fuer: "Wiederholen grösserer Stoffmengen im eigenen Tempo; Puffer für Schnelle.",
      stolpersteine: "Fragen müssen eindeutig sein. Nicht für neuen Stoff geeignet, sonst wird geraten.",
      quellen: [{ werk: R, seite: "10–11" }, { werk: B, seite: "27" }], geschaetzt: ["dauer", "zielebenen", "sprachanforderung"], geprueft: false
    },
    {
      id: "gruppenpuzzle", name: "Gruppenpuzzle", aliase: ["Expertenpuzzle", "Jigsaw"], umfang: "baustein", deckt_mehrere_phasen: true,
      kurzbeschreibung: "Ein Thema wird in gleich grosse Teile aufgeteilt. Lernende werden in Expertengruppen zu einem Teil kundig und erklären ihn danach in gemischten Stammgruppen den anderen.",
      ablauf: ["Kurzer Einstieg im Plenum: Thema, Teilthemen, Ablauf und Zeitplan (Ablauf grafisch zeigen).", "Teilthema zuerst allein erarbeiten (Text, Verständnisfragen).", "Expertengruppen klären Fragen und planen, wie sie ihr Teilthema weitergeben.", "Stammgruppen: alle erklären reihum ihr Teilthema; evtl. gemeinsame Vertiefungsaufgabe.", "Plenum: offene Fragen klären, Fazit ziehen, Arbeitsweise reflektieren."],
      aviva: ["informieren", "verarbeiten"], zielebenen: ["wissen", "verstaendnis"],
      dauer_min: 45, dauer_max: 90, sozialformen: ["einzelarbeit", "gruppenarbeit", "plenum"], gruppengroesse: "ab ca. 9 Lernenden; Gruppen höchstens 4–5 Personen",
      raum: "Gruppentische, die zweimal neu gebildet werden", braucht_bewegung: false, geraete: "keine", vorbereitung: "hoch", sprachanforderung: "hoch",
      eignet_sich_fuer: "Umfangreiche Informationen, die sich in gleichwertige Teile zerlegen lassen, vor allem aus Texten; fördert Verantwortung und Zusammenarbeit.",
      stolpersteine: "Gruppenwechsel kosten Zeit (Farbkarten helfen). Langsame Lesende brauchen mehr Zeit. Wenig geeignet für aufeinander aufbauende Inhalte. Im Schlussplenum nicht alles wiederholen.",
      quellen: [{ werk: R, seite: "12–13" }, { werk: B, seite: "16" }, { werk: W, seite: "52–64" }], geschaetzt: ["sprachanforderung"], geprueft: false
    },
    {
      id: "gruppenrallye", name: "Gruppenrallye", aliase: [], umfang: "baustein", deckt_mehrere_phasen: true,
      kurzbeschreibung: "Ein Eingangstest zeigt den Wissensstand. In leistungsgemischten Gruppen wird geübt, ein zweiter Test zeigt den Lernzuwachs jeder Person und der Gruppe.",
      ablauf: ["Kurzer Eingangstest (z. B. Multiple Choice).", "Leistungsgemischte Gruppen bilden.", "Gruppen üben gemeinsam die Inhalte.", "Zweiter Test; individueller Zuwachs und Gruppenzuwachs werden zurückgemeldet."],
      aviva: ["vorwissen", "verarbeiten", "auswerten"], zielebenen: ["wissen", "verstaendnis"],
      dauer_min: 45, dauer_max: 90, sozialformen: ["einzelarbeit", "gruppenarbeit"], gruppengroesse: "ab ca. 8 Lernenden",
      raum: "Gruppentische", braucht_bewegung: false, geraete: "keine", vorbereitung: "hoch", sprachanforderung: "mittel",
      eignet_sich_fuer: "Üben und Wiederholen; sichtbarer Lernzuwachs motiviert, schwächere Lernende werden integriert.",
      stolpersteine: "Zwei Tests vorbereiten. Auch den Zuwachs der Gruppe zurückmelden.",
      quellen: [{ werk: R, seite: "14–15" }], geschaetzt: STD.concat(["zielebenen"]), geprueft: false
    },
    {
      id: "hitparade", name: "Hitparade (Gewichten in Gruppen)", aliase: ["Punkte verteilen"], umfang: "baustein",
      kurzbeschreibung: "Gruppen verteilen eine feste Anzahl Punkte auf verschiedene Aspekte, Ursachen oder Positionen eines Themas, begründen ihre Gewichtung fachlich und vertreten sie im Plenum.",
      ablauf: ["Aspekte oder Ursachen sichtbar auflisten.", "Gruppen von 3–4 Personen erhalten eine feste Punktzahl.", "In der Gruppe die Verteilung diskutieren und begründen; Ergebnis sichtbar festhalten.", "Im Plenum vergleichen und die eigene Gewichtung vertreten."],
      aviva: ["verarbeiten", "auswerten"], zielebenen: ["beurteilung"],
      dauer_min: 20, dauer_max: 40, sozialformen: ["gruppenarbeit", "plenum"], gruppengroesse: "Gruppen mit 3–4 Personen",
      raum: "Wand oder Tafel für Ergebnisse", braucht_bewegung: false, geraete: "keine", vorbereitung: "mittel", sprachanforderung: "hoch",
      eignet_sich_fuer: "Mehrere Ursachen oder Positionen gewichten und begründen; zeigt, dass es selten nur eine Erklärung gibt.",
      stolpersteine: "Braucht gutes Vorwissen, sonst wird die Diskussion oberflächlich. Ziel ist eine begründete Meinung, nicht Rechthaben.",
      quellen: [{ werk: R, seite: "16–17" }], geschaetzt: ["dauer", "sprachanforderung", "vorbereitung", "aviva"], geprueft: false
    },
    {
      id: "klebepunkte", name: "Hitparade (Klebepunkte)", aliase: ["Punktabfrage", "Klebepunkte"], umfang: "baustein",
      kurzbeschreibung: "Alle erhalten einige Klebepunkte und kleben sie zu den Themen oder Inhalten, die sie am meisten interessieren (zu Beginn) oder die ihnen noch unklar sind (am Ende). Die Rangliste wird besprochen.",
      ablauf: ["Themen oder Inhalte an einer Wand auflisten.", "Jede Person erhält eine feste Zahl Klebepunkte (z. B. 3).", "Punkte kleben, auszählen, Rangliste erstellen.", "Ergebnis besprechen und Konsequenzen für die weitere Arbeit ziehen."],
      aviva: ["vorwissen", "auswerten"], zielebenen: [],
      dauer_min: 5, dauer_max: 15, sozialformen: ["einzelarbeit", "plenum"], gruppengroesse: "beliebig",
      raum: "Wandfläche", braucht_bewegung: true, geraete: "keine", vorbereitung: "gering", sprachanforderung: "niedrig",
      eignet_sich_fuer: "Erwartungen, Interessen oder Unklarheiten rasch sichtbar machen; Unterricht darauf abstimmen.",
      stolpersteine: "Ergebnisse auch wirklich berücksichtigen. [von uns ergänzt]",
      quellen: [{ werk: B, seite: "11, 41" }], geschaetzt: STD.concat(["stolpersteine"]), geprueft: false
    },
    {
      id: "kugellager", name: "Kugellager", aliase: ["Karussell", "Doppelkreis"], umfang: "baustein",
      kurzbeschreibung: "Die Klasse sitzt oder steht in einem Innen- und einem Aussenkreis einander gegenüber. Paare tauschen sich kurz zu einer Frage aus, danach rückt ein Kreis weiter und neue Paare entstehen.",
      ablauf: ["Zwei Kreise bilden, die Plätze schauen paarweise zueinander.", "Lehrperson stellt eine Frage; die Paare sprechen während einer festen Zeit.", "Auf ein Zeichen rückt ein Kreis weiter.", "Neue Frage mit neuer Partnerin, neuem Partner; mehrere Runden.", "Kurze Auswertung im Plenum."],
      aviva: ["vorwissen", "verarbeiten", "auswerten"], zielebenen: ["wissen", "verstaendnis"],
      dauer_min: 10, dauer_max: 20, sozialformen: ["partnerarbeit"], gruppengroesse: "ab ca. 8 Lernenden, gerade Zahl günstig",
      raum: "Platz für zwei Kreise", braucht_bewegung: true, geraete: "keine", vorbereitung: "mittel", sprachanforderung: "mittel",
      eignet_sich_fuer: "Erarbeitetes festigen oder Vorerfahrungen aktivieren; alle sprechen gleichzeitig, auch Zurückhaltende.",
      stolpersteine: "Möbel umstellen (vorher ankündigen). Paare nahe beisammen, Paare untereinander weit auseinander, sonst wird es laut.",
      quellen: [{ werk: R, seite: "18–19" }, { werk: B, seite: "10" }], geschaetzt: ["dauer", "zielebenen", "auswerten (AVIVA)"], geprueft: false
    },
    {
      id: "lerntempoduett", name: "Lerntempoduett", aliase: ["Tempo-Duett", "Lerntempotrio"], umfang: "baustein", deckt_mehrere_phasen: true,
      kurzbeschreibung: "Zwei Hälften der Klasse bearbeiten allein unterschiedliche Texte oder Aufgaben. Wer fertig ist, sucht sich jemanden von der anderen Hälfte, der ebenfalls fertig ist; die beiden erklären sich gegenseitig ihre Inhalte.",
      ablauf: ["Zwei verschiedene Texte oder Aufgaben verteilen; allein bearbeiten, Skizze oder Notizen machen.", "Wer fertig ist, zeigt dies an und wartet auf eine Person mit dem anderen Text.", "Paare erklären sich ihre Inhalte gegenseitig.", "Vertiefung: anderen Text lesen oder mit neuer Partnerin, neuem Partner Transferfragen lösen.", "Zusatzaufgaben für Schnelle."],
      aviva: ["informieren", "verarbeiten"], zielebenen: ["wissen", "verstaendnis"],
      dauer_min: 45, dauer_max: 90, sozialformen: ["einzelarbeit", "partnerarbeit"], gruppengroesse: "beliebig",
      raum: "Ruhezone für Einzelarbeit getrennt von Austauschzone", braucht_bewegung: false, geraete: "keine", vorbereitung: "mittel", sprachanforderung: "hoch",
      eignet_sich_fuer: "Umfangreichere Materialien in einer Doppellektion; nimmt Rücksicht auf unterschiedliche Lesetempi.",
      stolpersteine: "Gleichzeitig Stillarbeit und Austausch: Raum trennen. Manche bremsen absichtlich, um mit Freunden zu arbeiten.",
      quellen: [{ werk: R, seite: "20–21" }, { werk: B, seite: "19 (Tempo-Duett)" }], geschaetzt: ["sprachanforderung", "zielebenen"], geprueft: false
    },
    {
      id: "moderierte-ankerbegriffe", name: "Moderierte Ankerbegriffe", aliase: [], umfang: "baustein",
      kurzbeschreibung: "Schlüsselbegriffe eines Themas werden in fester Reihenfolge verteilt. Alle bereiten ihren Begriff vor und erklären ihn; die Lehrperson verbindet die Beiträge.",
      ablauf: ["Begriffsliste in sinnvoller Reihenfolge erstellen und allen abgeben.", "Jede Person bekommt einen Begriff und bereitet sich vor.", "Reihum erklären; Lehrperson macht die Überleitungen.", "Unklarheiten am Schluss klären."],
      aviva: ["auswerten"], zielebenen: ["wissen", "verstaendnis"],
      dauer_min: 15, dauer_max: 30, sozialformen: ["einzelarbeit", "plenum"], gruppengroesse: "beliebig",
      raum: "normal", braucht_bewegung: false, geraete: "keine", vorbereitung: "mittel", sprachanforderung: "mittel",
      eignet_sich_fuer: "Zusammenfassung am Ende eines Themas; Vorstufe zum Netzwerk.",
      stolpersteine: "Wer schon dran war, schaltet ab: Feedbackaufträge zu einzelnen Begriffen geben. Wenig geeignet, wenn Vernetzung im Vordergrund steht.",
      quellen: [{ werk: R, seite: "22–23" }], geschaetzt: STD.concat(["zielebenen"]), geprueft: false
    },
    {
      id: "netzwerk", name: "Netzwerk", aliase: ["Begriffsnetz"], umfang: "baustein",
      kurzbeschreibung: "Alle erhalten eine Karte mit einem zentralen Begriff. Eine Person beginnt; wer einen passenden Zusammenhang sieht, schliesst mit dem eigenen Begriff an, bis ein Netz entsteht.",
      ablauf: ["Begriffskarten verteilen; übrige Karten liegen zum Tausch bereit.", "Kurze Vorbereitungszeit, Karten dürfen getauscht werden.", "Eine Person erklärt ihren Begriff; wer eine Verbindung sieht, macht weiter.", "Begriffe sichtbar hinlegen oder aufhängen.", "Am Schluss Verbindungen und Fehler gemeinsam besprechen."],
      aviva: ["verarbeiten", "auswerten"], zielebenen: ["verstaendnis"],
      dauer_min: 15, dauer_max: 30, sozialformen: ["plenum"], gruppengroesse: "ab ca. 8 Lernenden",
      raum: "Stuhlkreis", braucht_bewegung: false, geraete: "keine", vorbereitung: "mittel", sprachanforderung: "mittel",
      eignet_sich_fuer: "Wiederholung und Ordnung am Ende einer Sequenz; zeigt vielfältige Verknüpfungen; Vorbereitung für Struktur-Lege-Technik.",
      stolpersteine: "Redezeit begrenzen. Lehrperson greift nur bei groben Fehlern ein. Lernende sprechen zueinander, nicht zur Lehrperson.",
      quellen: [{ werk: R, seite: "24–25" }, { werk: B, seite: "28" }], geschaetzt: STD.concat(["zielebenen"]), geprueft: false
    },
    {
      id: "partnerinterview", name: "Partnerinterview", aliase: ["PartnerInnen-Interview"], umfang: "baustein",
      kurzbeschreibung: "Paare stellen sich abwechselnd vorgegebene Fragen und halten die Antworten fest. Danach werden Antworten oder offene Fragen im Plenum besprochen.",
      ablauf: ["Paare bilden (z. B. per Los oder Karten).", "Lehrperson gibt Fragen vor (zum Kennenlernen, zum Vorwissen, zum Stoff oder zum Rückblick).", "Abwechselnd fragen, Antworten notieren oder auf Richtigkeit prüfen.", "Im Plenum ausgewählte Antworten oder gewünschte Fragen besprechen.", "Zusatzfragen für schnelle Paare."],
      aviva: ["ankommen", "vorwissen", "verarbeiten", "auswerten"], zielebenen: ["wissen", "verstaendnis"],
      dauer_min: 10, dauer_max: 20, sozialformen: ["partnerarbeit", "plenum"], gruppengroesse: "beliebig",
      raum: "normal", braucht_bewegung: false, geraete: "keine", vorbereitung: "gering", sprachanforderung: "mittel",
      eignet_sich_fuer: "Je nach Fragen: Kennenlernen, Vorwissen erfassen, Stoff festigen oder Lernrückblick; mindert Auftrittsangst.",
      stolpersteine: "Alle Fragen schriftlich abgeben. Im Plenum nur besprechen, was gewünscht wird; zuerst das Wissen der Klasse nutzen.",
      quellen: [{ werk: R, seite: "26–27" }, { werk: B, seite: "4, 9, 38" }], geschaetzt: ["dauer", "zielebenen", "sprachanforderung"], geprueft: false
    },
    {
      id: "partnerwahl", name: "Partnerwahl-Methoden", aliase: ["Paare finden"], umfang: "hilfsmethode",
      kurzbeschreibung: "Paare oder Gruppen finden sich über zusammengehörende Karten (z. B. Begriff und Erklärung, Ereignis und Jahr). So entsteht nebenbei eine kleine Wiederholung.",
      ablauf: ["Kartenpaare oder -gruppen zum Stoff vorbereiten.", "Karten verteilen, Lernende suchen ihr Gegenstück.", "Die gefundenen Paare arbeiten anschliessend zusammen."],
      aviva: [], zielebenen: ["wissen"],
      dauer_min: 3, dauer_max: 5, sozialformen: ["partnerarbeit"], gruppengroesse: "beliebig",
      raum: "normal", braucht_bewegung: true, geraete: "keine", vorbereitung: "mittel", sprachanforderung: "niedrig",
      eignet_sich_fuer: "Abwechselnde Paarbildung für andere Methoden mit spielerischer Repetition.",
      stolpersteine: "Karten vollständig wieder einsammeln.",
      quellen: [{ werk: R, seite: "28–29" }], geschaetzt: STD, geprueft: false
    },
    {
      id: "plakatbazar", name: "Plakatbazar", aliase: ["Galerierundgang", "Marktplatz"], umfang: "baustein",
      kurzbeschreibung: "Gruppen halten ihre Ergebnisse auf Plakaten fest. Eine Person pro Gruppe erklärt das eigene Plakat, die anderen wandern von Plakat zu Plakat; die Rolle der erklärenden Person wechselt.",
      ablauf: ["Gruppen gestalten Plakate.", "Plakate aufhängen; je eine Person bleibt als Erklärerin beim eigenen Plakat.", "Die übrigen verteilen sich, hören zu und fragen nach.", "Wechsel: andere Person erklärt, Publikum geht zum nächsten Plakat.", "Ergebnisse für alle sichern (Foto, Kopie)."],
      aviva: ["verarbeiten", "auswerten"], zielebenen: ["verstaendnis"],
      dauer_min: 20, dauer_max: 40, sozialformen: ["gruppenarbeit"], gruppengroesse: "ab ca. 8 Lernenden",
      raum: "Wände oder Tische für Plakate, Platz zum Zirkulieren", braucht_bewegung: true, geraete: "keine", vorbereitung: "mittel", sprachanforderung: "mittel",
      eignet_sich_fuer: "Austausch von Gruppenergebnissen mit Fokus auf Visualisierung; zeigt verschiedene Darstellungen desselben Inhalts.",
      stolpersteine: "Zeit und Raum gut planen, Wechsel bringen Unruhe. Echte Plakate statt dicht beschriebener Wandzeitungen.",
      quellen: [{ werk: R, seite: "30–31" }], geschaetzt: STD.concat(["zielebenen"]), geprueft: false
    },
    {
      id: "reporterspiel", name: "Reporterspiel", aliase: ["Marktplatz-Interview"], umfang: "baustein",
      kurzbeschreibung: "Alle erhalten eine Frage und befragen als Reporterinnen und Reporter möglichst viele andere im Raum. Danach werten sie die Antworten aus und stellen sie kurz vor.",
      ablauf: ["Jede Person erhält eine Frage auf einem Blatt.", "Herumgehen, kurze Paare bilden, sich gegenseitig die Fragen stellen, wechseln.", "Antworten auswerten (bei grossen Klassen zu zweit).", "Ergebnisse im Plenum vorstellen."],
      aviva: ["vorwissen", "auswerten"], zielebenen: ["wissen", "verstaendnis"],
      dauer_min: 15, dauer_max: 25, sozialformen: ["partnerarbeit", "plenum"], gruppengroesse: "ab ca. 8 Lernenden; grosse Klassen halbieren",
      raum: "Platz zum Herumgehen", braucht_bewegung: true, geraete: "keine", vorbereitung: "mittel", sprachanforderung: "mittel",
      eignet_sich_fuer: "Vorwissen, Interessen oder Meinungen erfassen; Wiederholung am Ende eines Themas; mischt die Klasse.",
      stolpersteine: "Kann unruhig werden; evtl. halbe Klasse spielen lassen, andere Hälfte still beschäftigen.",
      quellen: [{ werk: R, seite: "32–33" }], geschaetzt: STD.concat(["zielebenen"]), geprueft: false
    },
    {
      id: "richtig-falsch", name: "Richtig-Falsch-Methode", aliase: ["Daumen hoch, Daumen runter"], umfang: "baustein",
      kurzbeschreibung: "Die Lehrperson zeigt einige Aussagen; nach kurzer Absprache zu zweit zeigen die Lernenden mit Daumen oder Karte, ob sie richtig oder falsch sind. Falsches wird gemeinsam korrigiert.",
      ablauf: ["Höchstens fünf Aussagen vorbereiten (Folie, Beamer).", "Kurz zu zweit beraten.", "Gleichzeitig Daumen hoch/runter oder grüne/rote Karte zeigen.", "Falsche Aussagen gemeinsam richtigstellen."],
      aviva: ["vorwissen"], zielebenen: ["wissen"],
      dauer_min: 5, dauer_max: 10, sozialformen: ["partnerarbeit", "plenum"], gruppengroesse: "beliebig",
      raum: "normal", braucht_bewegung: false, geraete: "keine", vorbereitung: "gering", sprachanforderung: "niedrig",
      eignet_sich_fuer: "Einstieg ins Thema, Interesse wecken, Klischees aufdecken, Hausaufgaben kontrollieren.",
      stolpersteine: "Nicht mehr als fünf Aussagen.",
      quellen: [{ werk: R, seite: "34–35" }], geschaetzt: ["dauer", "zielebenen", "sprachanforderung"], geprueft: false
    },
    {
      id: "sortieraufgabe", name: "Sortieraufgabe", aliase: ["Begriffe sortieren"], umfang: "baustein",
      kurzbeschreibung: "Zentrale Begriffe auf Kärtchen werden in Stapel sortiert: kenne ich, kenne ich teilweise, kenne ich nicht. Lücken werden anschliessend geschlossen, bis alle Begriffe geklärt sind.",
      ablauf: ["Kartensatz mit zentralen Begriffen abgeben (oder von Lernenden schreiben lassen).", "Begriffe in Stapel sortieren.", "Unklare Begriffe durch Nachlesen, Fragen oder Partnergespräch klären.", "Geklärte Karten wandern auf den Stapel «kenne ich»."],
      aviva: ["vorwissen", "verarbeiten", "auswerten"], zielebenen: ["wissen", "verstaendnis"],
      dauer_min: 15, dauer_max: 30, sozialformen: ["einzelarbeit", "partnerarbeit"], gruppengroesse: "beliebig",
      raum: "normal", braucht_bewegung: false, geraete: "keine", vorbereitung: "hoch", sprachanforderung: "mittel",
      eignet_sich_fuer: "Vorwissen erfassen, Lücken schliessen, Rückmeldung an die Lehrperson, was vertieft werden muss.",
      stolpersteine: "Kartensätze machen Aufwand (Ausschneiden als Hausaufgabe möglich).",
      quellen: [{ werk: R, seite: "36–37" }, { werk: B, seite: "10, 29" }], geschaetzt: ["dauer", "zielebenen", "sprachanforderung"], geprueft: false
    },
    {
      id: "struktur-lege-technik", name: "Struktur-Lege-Technik", aliase: ["Struktur legen", "Begriffslandkarte"], umfang: "baustein",
      kurzbeschreibung: "Mit Begriffskärtchen legt jede Person eine Struktur, die zeigt, wie die Begriffe zusammenhängen. Danach erklären sich Paare ihre Strukturen und vergleichen sie.",
      ablauf: ["Kartensatz mit wichtigen Begriffen abgeben.", "Allein eine sinnvolle Struktur legen.", "Zu zweit Strukturen erklären und diskutieren.", "Offene Fragen im Plenum klären; verschiedene Lösungen vergleichen."],
      aviva: ["verarbeiten", "auswerten"], zielebenen: ["verstaendnis"],
      dauer_min: 20, dauer_max: 40, sozialformen: ["einzelarbeit", "partnerarbeit"], gruppengroesse: "beliebig",
      raum: "Tischfläche zum Legen", braucht_bewegung: false, geraete: "keine", vorbereitung: "hoch", sprachanforderung: "mittel",
      eignet_sich_fuer: "Kernbegriffe ordnen und vernetzen, nach einer Übersicht oder zum Abschluss eines Themas.",
      stolpersteine: "Es gibt nicht nur eine richtige Lösung. Kartenherstellung ist aufwendig.",
      quellen: [{ werk: R, seite: "38–39" }, { werk: B, seite: "30 (Struktur legen)" }], geschaetzt: ["dauer", "zielebenen", "sprachanforderung"], geprueft: false
    },
    {
      id: "strukturierte-kontroverse", name: "Strukturierte Kontroverse", aliase: [], umfang: "baustein", deckt_mehrere_phasen: true,
      kurzbeschreibung: "In Vierergruppen bereiten zwei Paare je eine Seite einer Streitfrage vor, tragen ihre Argumente vor, diskutieren, tauschen die Rollen und versuchen sich auf eine begründete gemeinsame Position zu einigen.",
      ablauf: ["Einführung: Ziel ist ein Argumentvergleich, kein Sieg; Zeitplan bekannt geben.", "Paare bereiten Pro bzw. Contra vor (z. B. Mindmap).", "Paare stellen sich ihre Argumente gegenseitig vor.", "Diskussion, Rollentausch, erneute Diskussion, gemeinsame begründete Position.", "Abschluss: kurze Berichte, Abstimmung, Ergebnisse visualisieren, offene Fragen klären."],
      aviva: ["verarbeiten", "auswerten"], zielebenen: ["beurteilung"],
      dauer_min: 45, dauer_max: 90, sozialformen: ["partnerarbeit", "gruppenarbeit", "plenum"], gruppengroesse: "Vierergruppen",
      raum: "Gruppentische", braucht_bewegung: false, geraete: "keine", vorbereitung: "hoch", sprachanforderung: "hoch",
      eignet_sich_fuer: "Strittige Fragen mit klaren Positionen, wenn die Lernenden schon genug Informationen haben, oft als Abschluss einer Sequenz.",
      stolpersteine: "Ohne Vorwissen bleibt die Diskussion flach. Lehrperson hält sich in den Lernphasen zurück. Zusatzaufgaben für Schnelle.",
      quellen: [{ werk: R, seite: "40–41" }], geschaetzt: ["dauer", "sprachanforderung"], geprueft: false
    },
    {
      id: "vier-ecken", name: "Vier-Ecken-Methode", aliase: ["Vier Ecken"], umfang: "baustein",
      kurzbeschreibung: "In jeder Ecke des Zimmers hängt eine Aussage zu einer strittigen Frage. Die Lernenden stellen sich zu einer Aussage, besprechen sie in der Ecke und berichten danach im Plenum.",
      ablauf: ["Vier Aussagen oder Thesen zu einer Frage mit verschiedenen Sichtweisen in die Ecken hängen.", "Ecke wählen (Variante A: nach Zustimmung, Variante B: nach Interesse).", "In jeder Ecke diskutieren; eine Person leitet, eine notiert. Grosse Ecken teilen.", "Kurze Berichte im Plenum, danach gemeinsame Diskussion."],
      aviva: ["vorwissen", "verarbeiten", "auswerten"], zielebenen: ["beurteilung"],
      dauer_min: 15, dauer_max: 30, sozialformen: ["gruppenarbeit", "plenum"], gruppengroesse: "ab ca. 8 Lernenden; Ecken-Gruppen höchstens 4 Personen",
      raum: "Platz, um sich in den vier Ecken zu versammeln", braucht_bewegung: true, geraete: "keine", vorbereitung: "gering", sprachanforderung: "mittel",
      eignet_sich_fuer: "Meinungsbildung bei kontroversen Fragen; regt an, über die eigene Haltung nachzudenken.",
      stolpersteine: "Gelingt am besten mit gutem Vorwissen (z. B. am Ende eines Themas). Thesen sichtbar machen. Bei politischen Fragen ausgewogene Thesen wählen.",
      quellen: [{ werk: R, seite: "42–43" }, { werk: B, seite: "25" }], geschaetzt: ["dauer", "sprachanforderung", "vorwissen (AVIVA)"], geprueft: false
    },

    // ===================== BERNET: Kennenlernen (S. 3–6) =====================
    {
      id: "namensschild", name: "Namensschild", aliase: [], umfang: "baustein",
      kurzbeschreibung: "Alle gestalten ein Namensschild, evtl. mit einem Symbol, und stellen sich damit kurz vor.",
      ablauf: ["Gefaltetes Blatt mit Namen beschriften.", "Variante: ein Symbol dazu zeichnen.", "Kurze Vorstellungsrunde; andere raten oder fragen nach der Bedeutung des Symbols."],
      aviva: ["ankommen"], zielebenen: [],
      dauer_min: 5, dauer_max: 15, sozialformen: ["einzelarbeit", "plenum"], gruppengroesse: "beliebig",
      raum: "normal", braucht_bewegung: false, geraete: "keine", vorbereitung: "gering", sprachanforderung: "niedrig",
      eignet_sich_fuer: "Erste Lektion mit einer neuen Klasse.",
      stolpersteine: "Bei grossen Klassen kurz halten. [Stolperstein von uns ergänzt]",
      quellen: [{ werk: B, seite: "3" }], geschaetzt: STD.concat(["stolpersteine"]), geprueft: false
    },
    {
      id: "steckbrief", name: "Steckbrief", aliase: ["Personensuche"], umfang: "baustein",
      kurzbeschreibung: "Ein Blatt nennt Merkmale (z. B. liest gern, kennt sich im Thema aus). Die Lernenden gehen herum und suchen zu jedem Merkmal eine passende Person.",
      ablauf: ["Blatt mit Merkmalen verteilen, gern auch mit Bezug zum Thema.", "Im Raum herumgehen und Personen suchen, Namen notieren.", "Kurz austauschen, was man erfahren hat."],
      aviva: ["ankommen", "vorwissen"], zielebenen: ["wissen"],
      dauer_min: 10, dauer_max: 15, sozialformen: ["plenum"], gruppengroesse: "ab ca. 8 Lernenden",
      raum: "Platz zum Herumgehen", braucht_bewegung: true, geraete: "keine", vorbereitung: "gering", sprachanforderung: "mittel",
      eignet_sich_fuer: "Rasch viele Kontakte und erste Zugänge zum Thema schaffen.",
      stolpersteine: "Merkmale ohne persönliche Daten wählen, niemand soll blossgestellt werden. [von uns ergänzt]",
      quellen: [{ werk: B, seite: "4" }], geschaetzt: STD.concat(["stolpersteine"]), geprueft: false
    },
    {
      id: "portraet", name: "Porträt", aliase: ["Schattenkopf"], umfang: "baustein",
      kurzbeschreibung: "Der Schattenumriss jedes Kopfes wird auf Papier nachgezeichnet. Die Lernenden füllen ihn mit Angaben zu sich; die Köpfe werden aufgehängt und gelesen.",
      ablauf: ["Mit Lampe oder Beamer Schattenbild an die Wand werfen; Partnerin oder Partner zeichnet nach.", "Kopf mit passenden Angaben füllen.", "Köpfe aufhängen und lesen."],
      aviva: ["ankommen"], zielebenen: [],
      dauer_min: 20, dauer_max: 40, sozialformen: ["partnerarbeit", "plenum"], gruppengroesse: "beliebig",
      raum: "Wand für Schattenbilder", braucht_bewegung: true, geraete: "keine", vorbereitung: "mittel", sprachanforderung: "niedrig",
      eignet_sich_fuer: "Intensives Kennenlernen; die Porträts bleiben länger sichtbar.",
      stolpersteine: "Nur freiwillige, unverfängliche Angaben (Datenschutz, keine heiklen Informationen). [von uns ergänzt]",
      quellen: [{ werk: B, seite: "5" }], geschaetzt: STD.concat(["stolpersteine"]), geprueft: false
    },
    {
      id: "gegenstaende", name: "Gegenstände", aliase: ["Ich bringe etwas mit"], umfang: "baustein",
      kurzbeschreibung: "Alle bringen einen Gegenstand mit, der für sie typisch ist, oder wählen vor Ort einen aus, und stellen sich damit vor.",
      ablauf: ["Auftrag vorab geben oder vor Ort Gegenstände (z. B. aus der Natur) suchen lassen.", "Vorstellungsrunde mit dem Gegenstand.", "Wer nichts dabei hat, erzählt, was er mitgenommen hätte."],
      aviva: ["ankommen"], zielebenen: [],
      dauer_min: 10, dauer_max: 20, sozialformen: ["plenum"], gruppengroesse: "beliebig",
      raum: "normal", braucht_bewegung: false, geraete: "keine", vorbereitung: "gering", sprachanforderung: "niedrig",
      eignet_sich_fuer: "Kennenlernen über Gefühle und Geschichten; ein Gegenstand gibt Halt beim Sprechen.",
      stolpersteine: "Auftrag rechtzeitig vorher geben. [von uns ergänzt]",
      quellen: [{ werk: B, seite: "5" }], geschaetzt: STD.concat(["stolpersteine"]), geprueft: false
    },
    {
      id: "inselspiel", name: "Inselspiel", aliase: [], umfang: "baustein",
      kurzbeschreibung: "Die Lernenden notieren, was sie auf eine längere Zeit auf einer Insel mitnehmen würden (Buch, Lied, Tier usw.), und vergleichen ihre Listen.",
      ablauf: ["Blatt mit Kategorien verteilen.", "Allein ausfüllen.", "Listen gegenseitig anschauen und besprechen."],
      aviva: ["ankommen"], zielebenen: [],
      dauer_min: 10, dauer_max: 15, sozialformen: ["einzelarbeit", "partnerarbeit"], gruppengroesse: "beliebig",
      raum: "normal", braucht_bewegung: false, geraete: "keine", vorbereitung: "gering", sprachanforderung: "niedrig",
      eignet_sich_fuer: "Persönliche Vorlieben sichtbar machen, Gesprächsanlass in neuen Klassen.",
      stolpersteine: "[keine Angaben im Buch]",
      quellen: [{ werk: B, seite: "6" }], geschaetzt: STD, geprueft: false
    },

    // ===================== BERNET: Anfangsphase (S. 7–14) =====================
    {
      id: "strukturieren", name: "Strukturieren", aliase: ["Programm auf Kärtchen"], umfang: "baustein",
      kurzbeschreibung: "Zu Beginn wird der geplante Ablauf auf Kärtchen an der Wand gezeigt und gemeinsam besprochen. Erledigte Schritte werden entfernt, Änderungen eingeordnet.",
      ablauf: ["Ablauf der Einheit auf Kärtchen an die Wand.", "Gemeinsam besprechen, evtl. umordnen oder ergänzen.", "Erledigte Kärtchen entfernen bzw. Pfeil weiterschieben."],
      aviva: ["ankommen"], zielebenen: [],
      dauer_min: 5, dauer_max: 10, sozialformen: ["plenum"], gruppengroesse: "beliebig",
      raum: "Wandfläche", braucht_bewegung: false, geraete: "keine", vorbereitung: "gering", sprachanforderung: "niedrig",
      eignet_sich_fuer: "Ablauf und Ziele transparent machen; Lernende können Wünsche einbringen.",
      stolpersteine: "[keine Angaben im Buch]",
      quellen: [{ werk: B, seite: "8" }], geschaetzt: STD, geprueft: false
    },
    {
      id: "fragen-notieren", name: "Fragen notieren", aliase: ["Fragensammlung"], umfang: "baustein",
      kurzbeschreibung: "Die Lernenden schreiben ihre Fragen zum Thema auf Kärtchen. Die Fragen werden gesammelt, geordnet und bilden die Grundlage der weiteren Arbeit.",
      ablauf: ["Fragen allein oder in Kleingruppen auf Kärtchen schreiben.", "Sammeln und ordnen.", "Wichtigkeit diskutieren, Fragen im weiteren Unterricht bearbeiten."],
      aviva: ["vorwissen"], zielebenen: ["wissen", "verstaendnis"],
      dauer_min: 10, dauer_max: 20, sozialformen: ["einzelarbeit", "gruppenarbeit"], gruppengroesse: "beliebig",
      raum: "Wand oder Tafel", braucht_bewegung: false, geraete: "keine", vorbereitung: "gering", sprachanforderung: "mittel",
      eignet_sich_fuer: "Lernbedürfnisse und Interessen sichtbar machen, Neugier wecken.",
      stolpersteine: "Fragen später wirklich aufgreifen. [von uns ergänzt]",
      quellen: [{ werk: B, seite: "9" }], geschaetzt: STD.concat(["zielebenen", "stolpersteine"]), geprueft: false
    },
    {
      id: "interessenerhebung", name: "Interessenerhebung", aliase: [], umfang: "baustein",
      kurzbeschreibung: "Gruppen ordnen Begriffskarten des kommenden Themas. Mit einer zweiten Farbe markieren sie, was sie besonders interessiert oder was sie nicht verstehen; so werden Wissen und Bedürfnisse sichtbar.",
      ablauf: ["Kartensatz mit wichtigen Begriffen und Oberbegriffen an Gruppen geben.", "Begriffe ordnen, Lösung besprechen.", "Mit andersfarbigem Kartensatz Interessen und Unklarheiten markieren, eigene Begriffe ergänzen.", "Unterschied der Farben zeigt Wissen und Bedürfnisse."],
      aviva: ["vorwissen"], zielebenen: ["wissen", "verstaendnis"],
      dauer_min: 15, dauer_max: 25, sozialformen: ["gruppenarbeit"], gruppengroesse: "Kleingruppen",
      raum: "Gruppentische oder Pinnwand", braucht_bewegung: false, geraete: "keine", vorbereitung: "hoch", sprachanforderung: "mittel",
      eignet_sich_fuer: "Überblick über Vorwissen und Erwartungen; macht die Struktur des Themas transparent.",
      stolpersteine: "Zwei Kartensätze pro Gruppe nötig. [von uns ergänzt]",
      quellen: [{ werk: B, seite: "11" }], geschaetzt: STD.concat(["zielebenen", "stolpersteine"]), geprueft: false
    },
    {
      id: "collage", name: "Collage", aliase: [], umfang: "baustein",
      kurzbeschreibung: "Aus Zeitschriftenbildern gestalten Gruppen oder Einzelne eine Collage zu einem Thema oder einer Frage und erklären danach ihre Aussage.",
      ablauf: ["Zeitschriften, Scheren, Leim, Plakate bereitstellen.", "Collage zum Thema gestalten.", "Gruppen erklären ihre Collage im Plenum.", "Varianten: Teilaspekte verteilen oder Gruppen wählen selbst."],
      aviva: ["vorwissen"], zielebenen: ["verstaendnis"],
      dauer_min: 30, dauer_max: 45, sozialformen: ["gruppenarbeit", "einzelarbeit"], gruppengroesse: "beliebig",
      raum: "Tische mit Platz für Material", braucht_bewegung: false, geraete: "keine", vorbereitung: "mittel", sprachanforderung: "niedrig",
      eignet_sich_fuer: "Neue Zugänge zum Thema über Bilder und Emotionen.",
      stolpersteine: "Zeitbedarf wird leicht unterschätzt. [von uns ergänzt]",
      quellen: [{ werk: B, seite: "12" }], geschaetzt: STD.concat(["zielebenen", "stolpersteine"]), geprueft: false
    },
    {
      id: "brainstorming", name: "Brainstorming", aliase: ["Ideensammlung"], umfang: "baustein",
      kurzbeschreibung: "Zu einem Thema oder Problem nennen alle spontan Ideen, die ohne Wertung festgehalten und am Schluss geordnet werden.",
      ablauf: ["Thema oder Problem nennen.", "Alle nennen Einfälle; ohne Kommentar notieren (oder auf Zettel schreiben lassen).", "Am Ende ordnen, auswerten, Unklares klären."],
      aviva: ["vorwissen"], zielebenen: ["wissen", "verstaendnis"],
      dauer_min: 10, dauer_max: 15, sozialformen: ["plenum"], gruppengroesse: "beliebig",
      raum: "normal", braucht_bewegung: false, geraete: "keine", vorbereitung: "gering", sprachanforderung: "mittel",
      eignet_sich_fuer: "Vorwissen aktivieren, festgefahrene Diskussionen lösen, Lösungsideen sammeln.",
      stolpersteine: "Keine Bewertung während der Sammelphase. [von uns ergänzt]",
      quellen: [{ werk: B, seite: "12" }], geschaetzt: STD.concat(["zielebenen"]), geprueft: false
    },
    {
      id: "motivationsplakat", name: "Motivationsplakat", aliase: [], umfang: "baustein",
      kurzbeschreibung: "Auf einem Plakat sind verschiedene Beweggründe für die Teilnahme gezeichnet. Die Lernenden setzen ihren Namen dorthin, wo es für sie zutrifft, und begründen kurz.",
      ablauf: ["Plakat mit verschiedenen Motiven vorbereiten.", "Namen beim passenden Motiv notieren (näher = trifft mehr zu).", "Einige begründen ihre Wahl.", "Variante: Motive auf Blättern im Raum, Lernende stellen sich dazu."],
      aviva: ["ankommen"], zielebenen: [],
      dauer_min: 10, dauer_max: 15, sozialformen: ["plenum"], gruppengroesse: "beliebig",
      raum: "Wand oder Boden", braucht_bewegung: true, geraete: "keine", vorbereitung: "gering", sprachanforderung: "niedrig",
      eignet_sich_fuer: "Motive und Erwartungen rasch sichtbar machen.",
      stolpersteine: "Öffentliche Zuordnung kann unangenehm sein; Variante anonym anbieten. [von uns ergänzt]",
      quellen: [{ werk: B, seite: "13" }], geschaetzt: STD.concat(["stolpersteine"]), geprueft: false
    },
    {
      id: "99-fragen", name: "99 Fragen", aliase: ["Ja-Nein-Seiten"], umfang: "baustein",
      kurzbeschreibung: "Die Leitung stellt Ja-Nein-Fragen; die Lernenden antworten mit Handzeichen oder stellen sich auf eine Ja- bzw. Nein-Seite. Danach können einzelne ihre Antwort erläutern.",
      ablauf: ["Fragenliste vorbereiten (Einstellungen, Erfahrungen, Vorwissen).", "Fragen vorlesen, Antworten per Handzeichen oder Positionswechsel im Raum.", "Einzelne Antworten erläutern lassen."],
      aviva: ["ankommen", "vorwissen"], zielebenen: ["wissen"],
      dauer_min: 10, dauer_max: 15, sozialformen: ["plenum"], gruppengroesse: "beliebig",
      raum: "Platz für Ja- und Nein-Seite (Variante)", braucht_bewegung: true, geraete: "keine", vorbereitung: "gering", sprachanforderung: "niedrig",
      eignet_sich_fuer: "Lockere Atmosphäre, rascher Austausch über Einstellungen und Vorwissen.",
      stolpersteine: "Keine Fragen, die Persönliches preisgeben. [von uns ergänzt]",
      quellen: [{ werk: B, seite: "13" }], geschaetzt: STD.concat(["zielebenen", "stolpersteine"]), geprueft: false
    },
    {
      id: "themenspeicher", name: "Themenspeicher", aliase: ["Parkplatz"], umfang: "hilfsmethode",
      kurzbeschreibung: "Eine Wandfläche sammelt Fragen und Themen, die während der Arbeit auftauchen, aber erst später bearbeitet werden.",
      ablauf: ["Wandfläche einrichten.", "Lernende notieren Fragen und Anliegen.", "Zum passenden Zeitpunkt gemeinsam klären."],
      aviva: [], zielebenen: [],
      dauer_min: 2, dauer_max: 5, sozialformen: ["plenum"], gruppengroesse: "beliebig",
      raum: "Wandfläche", braucht_bewegung: false, geraete: "keine", vorbereitung: "gering", sprachanforderung: "niedrig",
      eignet_sich_fuer: "Fragen gehen nicht verloren, der Ablauf bleibt geordnet.",
      stolpersteine: "Gesammeltes auch wirklich bearbeiten. [von uns ergänzt]",
      quellen: [{ werk: B, seite: "14" }], geschaetzt: STD.concat(["stolpersteine"]), geprueft: false
    },
    {
      id: "grad-mache", name: "Grad mache", aliase: ["Jetzt-Karte"], umfang: "hilfsmethode",
      kurzbeschreibung: "Mit einer Karte signalisieren Lernende, dass sie etwas sofort machen möchten; die Gruppe entscheidet, ob dem Wunsch nachgegangen wird.",
      ablauf: ["Karte einführen.", "Bei Bedarf Karte zeigen.", "Gruppe entscheidet kurz."],
      aviva: [], zielebenen: [],
      dauer_min: 1, dauer_max: 5, sozialformen: ["plenum"], gruppengroesse: "beliebig",
      raum: "normal", braucht_bewegung: false, geraete: "keine", vorbereitung: "gering", sprachanforderung: "niedrig",
      eignet_sich_fuer: "Spontane Anliegen geordnet aufnehmen.",
      stolpersteine: "[keine Angaben im Buch]",
      quellen: [{ werk: B, seite: "14" }], geschaetzt: STD, geprueft: false
    },

    // ===================== BERNET: Informationsphase (S. 15–22) =====================
    {
      id: "leittext", name: "Leittext", aliase: [], umfang: "baustein",
      kurzbeschreibung: "Wesentliche Informationen werden in einem kurzen, gegliederten Text zusammengestellt. Die Lernenden lesen ihn selbständig und beantworten dazu schriftliche Aufgaben.",
      ablauf: ["Kurzen, gut gegliederten Text mit Leitfragen erstellen.", "Lernende lesen und lösen die Aufgaben selbständig.", "Ergebnisse vergleichen oder besprechen."],
      aviva: ["informieren"], zielebenen: ["wissen", "verstaendnis"],
      dauer_min: 20, dauer_max: 40, sozialformen: ["einzelarbeit"], gruppengroesse: "beliebig",
      raum: "normal", braucht_bewegung: false, geraete: "keine", vorbereitung: "hoch", sprachanforderung: "hoch",
      eignet_sich_fuer: "Wichtige Informationen vermitteln und Selbständigkeit fördern; Lernende verknüpfen Neues mit Vorwissen.",
      stolpersteine: "Textschwierigkeit dem Sprachniveau anpassen. [von uns ergänzt]",
      quellen: [{ werk: B, seite: "16" }], geschaetzt: STD.concat(["zielebenen", "stolpersteine"]), geprueft: false
    },
    {
      id: "referat", name: "Referat", aliase: ["Kurzvortrag", "Lehrervortrag"], umfang: "baustein",
      kurzbeschreibung: "Eine Person vermittelt in höchstens 20 Minuten die wesentlichen Gedanken zu einem Thema, klar gegliedert, anschaulich und mit Einbezug des Publikums.",
      ablauf: ["Einige wenige Kernaussagen festlegen.", "Aufbau: Anfang (Thema, Ablauf), Hauptteil, Schluss mit Zusammenfassung.", "Mit Bildern, Beispielen, Fragen veranschaulichen.", "Publikum einbeziehen, Blickkontakt halten."],
      aviva: ["informieren"], zielebenen: ["wissen", "verstaendnis"],
      dauer_min: 10, dauer_max: 20, sozialformen: ["plenum"], gruppengroesse: "beliebig",
      raum: "normal", braucht_bewegung: false, geraete: "keine", vorbereitung: "mittel", sprachanforderung: "mittel",
      eignet_sich_fuer: "Knappe Vermittlung von Grundlagen durch Lehrperson oder Lernende.",
      stolpersteine: "Länger als ca. 20 Minuten nur zuhören überfordert; einfache Sätze, Fachwörter erklären.",
      quellen: [{ werk: B, seite: "17" }], geschaetzt: ["sprachanforderung", "gruppengroesse", "vorbereitung", "zielebenen"], geprueft: false
    },
    {
      id: "pro-kontra", name: "Pro-Kontra", aliase: ["Pro und Contra"], umfang: "baustein",
      kurzbeschreibung: "Zugeteilte Gruppen sammeln Pro- oder Kontra-Argumente und vertreten sie in einer gemeinsamen Diskussion. Danach äussern alle ihre persönliche Meinung.",
      ablauf: ["Gruppen zuteilen oder auslosen, Pro bzw. Kontra sammeln.", "Diskussion, in der jede Person die vorbereitete Position vertritt.", "Argumente sichtbar notieren.", "Persönliche Stellungnahme aller und Zusammenfassung."],
      aviva: ["informieren", "verarbeiten"], zielebenen: ["beurteilung"],
      dauer_min: 20, dauer_max: 40, sozialformen: ["gruppenarbeit", "plenum"], gruppengroesse: "ab ca. 8 Lernenden",
      raum: "normal", braucht_bewegung: false, geraete: "keine", vorbereitung: "mittel", sprachanforderung: "hoch",
      eignet_sich_fuer: "Entscheidungen bei unterschiedlichen Meinungen vorbereiten; fördert auch in zurückhaltenden Gruppen das Gespräch.",
      stolpersteine: "Bei politischen Themen ausgewogen bleiben; zugeteilte Rolle ist nicht die eigene Meinung. [von uns ergänzt]",
      quellen: [{ werk: B, seite: "17" }], geschaetzt: STD.concat(["stolpersteine"]), geprueft: false
    },
    {
      id: "gruppenarbeit", name: "Gruppenarbeit", aliase: [], umfang: "baustein",
      kurzbeschreibung: "Gruppen von 3–4 Personen bearbeiten selbständig einen schriftlichen Auftrag und stellen ihre Ergebnisse danach kurz vor.",
      ablauf: ["Auftrag schriftlich: Ausgangslage, Ziel, Zeit, Vorgehen, Material, Ergebnisform.", "Gruppen arbeiten selbständig (ca. 30 Minuten), Lehrperson hält sich zurück.", "Kurzpräsentationen, Plakate oder Ergebnisseiten.", "Lehrperson verbindet die Ergebnisse, klärt Fehler; evtl. Kontrollfragen."],
      aviva: ["informieren", "verarbeiten"], zielebenen: ["verstaendnis", "anwendung"],
      dauer_min: 30, dauer_max: 60, sozialformen: ["gruppenarbeit", "plenum"], gruppengroesse: "Gruppen mit 3–4 Personen",
      raum: "Gruppentische", braucht_bewegung: false, geraete: "keine", vorbereitung: "mittel", sprachanforderung: "mittel",
      eignet_sich_fuer: "Selbständiges Erarbeiten mit gemeinsamer Verantwortung.",
      stolpersteine: "Ohne klaren schriftlichen Auftrag verliert sich die Gruppe. [von uns ergänzt]",
      quellen: [{ werk: B, seite: "18" }], geschaetzt: ["sprachanforderung", "vorbereitung", "zielebenen", "stolpersteine"], geprueft: false
    },
    {
      id: "ideensalat", name: "Ideensalat", aliase: [], umfang: "baustein",
      kurzbeschreibung: "Ein Thema wird in mehrere Teilbereiche aufgeteilt. Alle notieren Einfälle zu jedem Bereich auf farbigen Karten; Gruppen ordnen dann die Karten eines Bereichs und stellen sie vor.",
      ablauf: ["4–8 Teilbereiche sichtbar aufhängen, jeder mit eigener Kartenfarbe.", "Einzeln oder zu zweit Einfälle, Fragen, Wünsche zu jedem Bereich notieren.", "Jede Gruppe erhält die Karten eines Bereichs und ordnet sie.", "Ordnungen im Plenum erläutern."],
      aviva: ["informieren", "vorwissen"], zielebenen: ["verstaendnis"],
      dauer_min: 30, dauer_max: 45, sozialformen: ["einzelarbeit", "gruppenarbeit", "plenum"], gruppengroesse: "ab ca. 8 Lernenden",
      raum: "Wandfläche", braucht_bewegung: true, geraete: "keine", vorbereitung: "mittel", sprachanforderung: "mittel",
      eignet_sich_fuer: "Wissen zu Teilbereichen erfassen und ordnen, Lösungsideen sammeln.",
      stolpersteine: "[keine Angaben im Buch]",
      quellen: [{ werk: B, seite: "18" }], geschaetzt: STD.concat(["zielebenen"]), geprueft: false
    },
    {
      id: "impulskarussell", name: "Impulskarussell", aliase: ["Stationenkarussell"], umfang: "baustein",
      kurzbeschreibung: "Im Raum stehen 4–6 Stationen mit Fragen, Bildern oder Aufgaben zu Aspekten eines Themas. Gruppen wechseln nach fester Zeit von Station zu Station.",
      ablauf: ["4–6 Stationen mit klaren schriftlichen Anweisungen einrichten.", "Gruppen einteilen und Stationen zuweisen.", "Nach fester Zeit wechseln; Ergebnisse festhalten.", "Variante: nur einige Stationen verpflichtend; Ergebnisse im Plenum klären."],
      aviva: ["informieren"], zielebenen: ["wissen", "verstaendnis"],
      dauer_min: 30, dauer_max: 60, sozialformen: ["gruppenarbeit"], gruppengroesse: "ab ca. 8 Lernenden",
      raum: "Platz für 4–6 Stationen", braucht_bewegung: true, geraete: "keine", vorbereitung: "hoch", sprachanforderung: "mittel",
      eignet_sich_fuer: "Selbständige Informationsaufnahme, auch mit Experimenten oder Handlungen; kleine Form der Stationenarbeit.",
      stolpersteine: "Stationen müssen ungefähr gleich lang dauern. [von uns ergänzt]",
      quellen: [{ werk: B, seite: "19" }], geschaetzt: STD.concat(["zielebenen", "stolpersteine"]), geprueft: false
    },
    {
      id: "textpuzzle", name: "Textpuzzle", aliase: [], umfang: "baustein",
      kurzbeschreibung: "Ein Text oder Fragen mit Antworten werden in Teile zerschnitten. Jede Person erhält ein Stück; die Gruppe setzt die Teile in die richtige Reihenfolge und bespricht den Text.",
      ablauf: ["Text so zerschneiden, dass die Reihenfolge nur durch Lesen erkennbar ist.", "Teile in der Gruppe verteilen.", "Jede Person erklärt ihren Teil, die Gruppe ordnet.", "Text gemeinsam besprechen."],
      aviva: ["informieren", "verarbeiten"], zielebenen: ["verstaendnis"],
      dauer_min: 15, dauer_max: 25, sozialformen: ["gruppenarbeit"], gruppengroesse: "Kleingruppen",
      raum: "Gruppentische", braucht_bewegung: false, geraete: "keine", vorbereitung: "mittel", sprachanforderung: "mittel",
      eignet_sich_fuer: "Bekannte Inhalte vertiefen, Zusammenhänge erkennen; Neugier durch Lücken.",
      stolpersteine: "Schnittkanten dürfen die Lösung nicht verraten.",
      quellen: [{ werk: B, seite: "20" }], geschaetzt: STD.concat(["zielebenen"]), geprueft: false
    },
    {
      id: "powerpoint-karaoke", name: "PowerPoint-Karaoke", aliase: ["Folien-Karaoke"], umfang: "baustein",
      kurzbeschreibung: "Nummerierte, selbsterklärende Folien werden an Personen oder Kleingruppen verteilt. Sie bereiten sich vor und präsentieren die Folien dann in Reihenfolge ohne Unterbruch im Plenum.",
      ablauf: ["Selbsterklärende, nummerierte Folien vorbereiten und verteilen.", "Folien studieren, Fragen klären, Informationen ergänzen.", "Präsentation aller Folien in Reihenfolge.", "Feedback durch Klasse und Lehrperson."],
      aviva: ["informieren"], zielebenen: ["verstaendnis"],
      dauer_min: 30, dauer_max: 45, sozialformen: ["einzelarbeit", "gruppenarbeit", "plenum"], gruppengroesse: "beliebig",
      raum: "Beamer im Zimmer", braucht_bewegung: false, geraete: "optional", vorbereitung: "hoch", sprachanforderung: "hoch",
      eignet_sich_fuer: "Selbständiges Aufarbeiten und Vorstellen von Informationen.",
      stolpersteine: "Braucht Beamer; Lernende mit Sprechangst unterstützen. [von uns ergänzt]",
      quellen: [{ werk: B, seite: "20" }], geschaetzt: STD.concat(["zielebenen", "stolpersteine", "geraete"]), geprueft: false
    },
    {
      id: "wahr", name: "Wahr?", aliase: ["Fehlertext"], umfang: "baustein",
      kurzbeschreibung: "Ein Sachtext enthält absichtlich einige Fehlinformationen. Die Lernenden markieren die falschen Stellen und begründen; danach wird besprochen.",
      ablauf: ["Sachtext mit einigen eingebauten Fehlern vorbereiten.", "Falsche Informationen markieren und begründen.", "Ergebnisse besprechen."],
      aviva: ["informieren", "verarbeiten"], zielebenen: ["verstaendnis", "beurteilung"],
      dauer_min: 15, dauer_max: 25, sozialformen: ["einzelarbeit", "partnerarbeit"], gruppengroesse: "beliebig",
      raum: "normal", braucht_bewegung: false, geraete: "keine", vorbereitung: "mittel", sprachanforderung: "mittel",
      eignet_sich_fuer: "Richtige von falschen Informationen unterscheiden lernen.",
      stolpersteine: "Die Fehler am Schluss klar richtigstellen, damit nichts Falsches hängen bleibt. [von uns ergänzt]",
      quellen: [{ werk: B, seite: "21" }], geschaetzt: STD.concat(["zielebenen", "stolpersteine"]), geprueft: false
    },
    {
      id: "internet-recherche", name: "Internet-Recherche", aliase: ["Internet"], umfang: "baustein",
      kurzbeschreibung: "Die Lernenden recherchieren einzeln oder in Gruppen im Internet zu einer Frage, stellen die Ergebnisse vor und prüfen sie auf Glaubwürdigkeit.",
      ablauf: ["Klare Rechercheaufgabe stellen.", "Recherche einzeln oder in Gruppen.", "Ergebnisse vorstellen.", "Glaubwürdigkeit der Quellen gemeinsam prüfen."],
      aviva: ["informieren"], zielebenen: ["wissen", "beurteilung"],
      dauer_min: 20, dauer_max: 45, sozialformen: ["einzelarbeit", "gruppenarbeit", "plenum"], gruppengroesse: "beliebig",
      raum: "normal", braucht_bewegung: false, geraete: "notwendig", vorbereitung: "mittel", sprachanforderung: "mittel",
      eignet_sich_fuer: "Informationen selbst beschaffen und kritisch prüfen.",
      stolpersteine: "Ohne klare Frage und Quellenkriterien wird viel kopiert. [von uns ergänzt]",
      quellen: [{ werk: B, seite: "21" }], geschaetzt: STD.concat(["zielebenen", "stolpersteine"]), geprueft: false
    },
    {
      id: "partnerpuzzle", name: "Partnerpuzzle", aliase: [], umfang: "baustein", deckt_mehrere_phasen: true,
      kurzbeschreibung: "Kleine Form des Gruppenpuzzles: Paare mit gleichem Teil erarbeiten ihren Stoff, dann erklären sich Mischpaare gegenseitig ihre Teile und vergleichen am Schluss.",
      ablauf: ["Paare A+A und B+B erarbeiten ihren Teil und halten Wichtiges fest.", "Mischpaare A+B bilden und Stoff gegenseitig vermitteln.", "Ursprüngliche Paare vergleichen, was sie erfahren haben."],
      aviva: ["informieren", "verarbeiten"], zielebenen: ["wissen", "verstaendnis"],
      dauer_min: 20, dauer_max: 40, sozialformen: ["partnerarbeit"], gruppengroesse: "beliebig, Vielfaches von 4 günstig",
      raum: "normal", braucht_bewegung: false, geraete: "keine", vorbereitung: "mittel", sprachanforderung: "mittel",
      eignet_sich_fuer: "Wissen selbst erarbeiten und weitergeben, mit weniger Organisationsaufwand als das Gruppenpuzzle.",
      stolpersteine: "[keine Angaben im Buch]",
      quellen: [{ werk: B, seite: "22" }], geschaetzt: STD.concat(["zielebenen"]), geprueft: false
    },

    // ===================== BERNET: Verarbeitungsphase (S. 23–32) =====================
    {
      id: "eingeschobene-aufgaben", name: "Eingeschobene Aufgaben", aliase: [], umfang: "baustein",
      kurzbeschreibung: "Während einer längeren Vermittlungsphase werden kurze Aufgaben eingeschoben, die einzeln oder zu zweit gelöst und dann besprochen werden.",
      ablauf: ["Kurze Aufgaben (Tafel, Plakat, Buch, Internet) vorbereiten.", "Vermittlung unterbrechen, Aufgaben lösen lassen.", "Einige Ergebnisse vorstellen, Fehler gemeinsam klären."],
      aviva: ["verarbeiten"], zielebenen: ["wissen", "verstaendnis"],
      dauer_min: 5, dauer_max: 10, sozialformen: ["einzelarbeit", "partnerarbeit"], gruppengroesse: "beliebig, auch grosse Klassen",
      raum: "normal", braucht_bewegung: false, geraete: "keine", vorbereitung: "gering", sprachanforderung: "niedrig",
      eignet_sich_fuer: "Aktivierung bei längeren Inputs; weniger geeignet, wenn intensive Auseinandersetzung nötig ist.",
      stolpersteine: "Aufgaben kurz und eindeutig halten. [von uns ergänzt]",
      quellen: [{ werk: B, seite: "24" }], geschaetzt: ["dauer", "sprachanforderung", "vorbereitung", "zielebenen", "stolpersteine"], geprueft: false
    },
    {
      id: "partner-rollenspiel", name: "Partner-Rollenspiel", aliase: [], umfang: "baustein",
      kurzbeschreibung: "Zwei Gruppen bereiten je eine Rolle vor (z. B. Befürworter und Gegnerin). Dann spielen gemischte Paare gleichzeitig ohne Publikum; im Plenum wird über Verlauf und Ergebnis berichtet.",
      ablauf: ["Rollen A und B mit Rollenbeschreibung verteilen.", "Gruppen bereiten ihre Rolle vor.", "Paare A+B spielen gleichzeitig.", "Im Plenum Verlauf und Ergebnisse besprechen; Variante mit Beobachtenden."],
      aviva: ["verarbeiten"], zielebenen: ["anwendung", "beurteilung"],
      dauer_min: 20, dauer_max: 40, sozialformen: ["gruppenarbeit", "partnerarbeit", "plenum"], gruppengroesse: "beliebig, gerade Zahl günstig",
      raum: "normal", braucht_bewegung: false, geraete: "keine", vorbereitung: "mittel", sprachanforderung: "hoch",
      eignet_sich_fuer: "Einstellungen und Verhalten trainieren, z. B. Gesprächsführung; ohne Publikum geringere Hemmschwelle.",
      stolpersteine: "Rollen klar beschreiben; danach bewusst aus der Rolle aussteigen. [von uns ergänzt]",
      quellen: [{ werk: B, seite: "25" }], geschaetzt: STD.concat(["zielebenen", "stolpersteine"]), geprueft: false
    },
    {
      id: "podiumsdiskussion", name: "Podiumsdiskussion", aliase: [], umfang: "baustein",
      kurzbeschreibung: "Drei bis sechs Personen diskutieren vorne unter Leitung zu einem Thema; das Publikum stellt Fragen. Varianten: Gruppen bestimmen ihre Vertretung oder mehrere Podien folgen aufeinander.",
      ablauf: ["Positionen in Kleingruppen vorbereiten, Vertretungen bestimmen.", "Leitung eröffnet, Podium nennt kurz die eigene Meinung.", "Publikum stellt Fragen an das Podium.", "Zusammenfassung durch die Leitung."],
      aviva: ["verarbeiten"], zielebenen: ["beurteilung"],
      dauer_min: 30, dauer_max: 45, sozialformen: ["gruppenarbeit", "plenum"], gruppengroesse: "ab ca. 10 Lernenden",
      raum: "Podium vorne", braucht_bewegung: false, geraete: "keine", vorbereitung: "mittel", sprachanforderung: "hoch",
      eignet_sich_fuer: "Unterschiedliche Meinungen darstellen; auch für grosse Gruppen.",
      stolpersteine: "Bei politischen Themen ausgewogene Besetzung sichern (Kontroversität). [von uns ergänzt]",
      quellen: [{ werk: B, seite: "26" }], geschaetzt: STD.concat(["zielebenen", "stolpersteine"]), geprueft: false
    },
    {
      id: "gespraech-diskussion", name: "Gespräch, Diskussion", aliase: ["Klassengespräch", "Unterrichtsgespräch"], umfang: "baustein",
      kurzbeschreibung: "Ein vorbereitetes Gespräch mit Einleitung, Ziel, Thesen oder offenen Impulsen. Die Leitung hält sich zurück, wartet nach Impulsen und fasst am Schluss das Wesentliche zusammen.",
      ablauf: ["Einleitung und Ziel klären.", "Mit provozierender These oder offenem Impuls starten.", "Wartezeit nach Impulsen lassen, möglichst viele beteiligen.", "Wesentliches zusammenfassen und nötige Entscheide festhalten."],
      aviva: ["verarbeiten"], zielebenen: ["verstaendnis", "beurteilung"],
      dauer_min: 15, dauer_max: 30, sozialformen: ["plenum"], gruppengroesse: "beliebig",
      raum: "normal", braucht_bewegung: false, geraete: "keine", vorbereitung: "mittel", sprachanforderung: "hoch",
      eignet_sich_fuer: "Vielseitiges Durchdenken von Inhalten, Klären von Sachverhalten und Konflikten.",
      stolpersteine: "Geschlossene Fragen verhindern eine echte Diskussion; nur einzelne reden. [von uns ergänzt]",
      quellen: [{ werk: B, seite: "27" }], geschaetzt: STD.concat(["zielebenen", "stolpersteine"]), geprueft: false
    },
    {
      id: "methode-66", name: "Methode 66", aliase: ["6-6-Methode", "Phillips 66"], umfang: "baustein",
      kurzbeschreibung: "Gruppen von sechs Personen sprechen während sechs Minuten über eine Frage. Danach berichtet jede Gruppe ihre Kernpunkte kurz im Plenum.",
      ablauf: ["Frage klar formulieren und sichtbar machen.", "Sechsergruppen bilden (auch an fester Bestuhlung möglich); Varianten mit 3–5 Personen.", "Sechs Minuten Gespräch, eine Person notiert.", "Jede Gruppe nennt im Plenum ihre wichtigsten Punkte."],
      aviva: ["verarbeiten"], zielebenen: ["wissen", "verstaendnis"],
      dauer_min: 10, dauer_max: 15, sozialformen: ["gruppenarbeit", "plenum"], gruppengroesse: "ab ca. 6 Lernenden",
      raum: "normal", braucht_bewegung: false, geraete: "keine", vorbereitung: "gering", sprachanforderung: "mittel",
      eignet_sich_fuer: "Rasch alle aktivieren und in kurzer Zeit viele Überlegungen oder Reaktionen zu einer Frage sammeln, auch in ungeübten Gruppen.",
      stolpersteine: "Die kurze Zeit verlangt eine präzise Frage. Ohne Notizperson gehen Ergebnisse verloren. [von uns ergänzt]",
      quellen: [{ werk: B, seite: "28" }], geschaetzt: ["dauer (Plenumsteil)", "zielebenen", "sprachanforderung", "stolpersteine"], geprueft: false
    },
    {
      id: "szene-stopp-reaktion", name: "Szene – Stopp – Reaktion", aliase: [], umfang: "baustein",
      kurzbeschreibung: "Eine Problemsituation wird als Filmszene, Kurzbeschreibung oder kurzes Rollenspiel gezeigt und an einer heiklen Stelle angehalten. Die Lernenden überlegen, wie sie reagieren würden, und besprechen ihre Vorschläge.",
      ablauf: ["Problemsituation zeigen und im heiklen Moment stoppen.", "Reaktionen überlegen, evtl. aufschreiben.", "Reaktionen vorspielen oder erklären und besprechen."],
      aviva: ["verarbeiten"], zielebenen: ["anwendung", "beurteilung"],
      dauer_min: 15, dauer_max: 30, sozialformen: ["einzelarbeit", "plenum"], gruppengroesse: "beliebig",
      raum: "normal", braucht_bewegung: false, geraete: "keine", vorbereitung: "mittel", sprachanforderung: "mittel",
      eignet_sich_fuer: "Auf Verhaltensweisen aufmerksam machen und sie trainieren, z. B. Konflikte am Arbeitsplatz.",
      stolpersteine: "Situation darf nicht reale Personen der Klasse abbilden. [von uns ergänzt]",
      quellen: [{ werk: B, seite: "29" }], geschaetzt: STD.concat(["zielebenen", "stolpersteine"]), geprueft: false
    },
    {
      id: "vergewisserungsphase", name: "Vergewisserungsphase", aliase: ["Denkzeit"], umfang: "baustein",
      kurzbeschreibung: "Vor einer Plenumsdiskussion erhalten alle einige Minuten Zeit, um über eine Frage, ein Bild oder ein Fallbeispiel nachzudenken, nachzuschlagen oder sich mit jemandem abzusprechen.",
      ablauf: ["Frage oder Material zeigen.", "Einige Minuten Denkzeit (allein, zu zweit oder in Gruppen, Notizen erlaubt).", "Danach Plenumsgespräch."],
      aviva: ["verarbeiten"], zielebenen: ["verstaendnis"],
      dauer_min: 3, dauer_max: 10, sozialformen: ["einzelarbeit", "partnerarbeit"], gruppengroesse: "beliebig",
      raum: "normal", braucht_bewegung: false, geraete: "keine", vorbereitung: "gering", sprachanforderung: "niedrig",
      eignet_sich_fuer: "Mehr Beteiligung in Plenumsdiskussionen; Langsamere und Unsichere gewinnen Sicherheit.",
      stolpersteine: "[keine Angaben im Buch]",
      quellen: [{ werk: B, seite: "30" }], geschaetzt: ["dauer", "sprachanforderung", "zielebenen"], geprueft: false
    },
    {
      id: "kopfstand", name: "Kopfstand", aliase: ["Umkehrmethode"], umfang: "baustein",
      kurzbeschreibung: "Die Frage wird ins Gegenteil gedreht (z. B. Wie erreiche ich, dass ich noch weniger Zeit habe?). Die gesammelten Ideen werden wieder umgekehrt und ergeben Lösungsansätze.",
      ablauf: ["Problem ins Gegenteil formulieren.", "Ideen dazu sammeln (z. B. Brainstorming).", "Ideen umkehren und als Lösungsmöglichkeiten nutzen.", "Lösungsweg mit den Kopfstand-Ideen ausarbeiten."],
      aviva: ["verarbeiten"], zielebenen: ["anwendung"],
      dauer_min: 15, dauer_max: 25, sozialformen: ["gruppenarbeit", "plenum"], gruppengroesse: "beliebig",
      raum: "normal", braucht_bewegung: false, geraete: "keine", vorbereitung: "gering", sprachanforderung: "mittel",
      eignet_sich_fuer: "Wenn andere Lösungsversuche festgefahren sind; neue Perspektive auf ein Problem.",
      stolpersteine: "[keine Angaben im Buch]",
      quellen: [{ werk: B, seite: "31" }], geschaetzt: STD.concat(["zielebenen"]), geprueft: false
    },
    {
      id: "kontrollierter-dialog", name: "Kontrollierter Dialog", aliase: [], umfang: "baustein",
      kurzbeschreibung: "In Dreiergruppen sagt A die eigene Meinung, B fasst sie zusammen, bevor B die eigene Meinung äussern darf. C beobachtet die Regeln; danach werden die Rollen getauscht.",
      ablauf: ["Dreiergruppen und Frage festlegen.", "A äussert Meinung, B fasst zusammen, A bestätigt oder korrigiert.", "Erst dann äussert B die eigene Meinung usw.", "C achtet auf die Regeln; Rollen tauschen."],
      aviva: ["verarbeiten"], zielebenen: ["verstaendnis", "beurteilung"],
      dauer_min: 15, dauer_max: 25, sozialformen: ["gruppenarbeit"], gruppengroesse: "Dreiergruppen",
      raum: "normal", braucht_bewegung: false, geraete: "keine", vorbereitung: "gering", sprachanforderung: "hoch",
      eignet_sich_fuer: "Zuhören üben, fruchtlose Diskussionen vermeiden, wenn oft aneinander vorbeigeredet wird.",
      stolpersteine: "Für Lernende mit tieferem Sprachniveau anspruchsvoll; Satzanfänge anbieten. [von uns ergänzt]",
      quellen: [{ werk: B, seite: "31" }], geschaetzt: STD.concat(["zielebenen", "stolpersteine"]), geprueft: false
    },
    {
      id: "partnerarbeiten", name: "Verschiedene Partnerarbeiten", aliase: ["Partnerarbeit"], umfang: "baustein",
      kurzbeschreibung: "Zu zweit werden Fragen oder Aufträge bearbeitet, z. B. sich gegenseitig abfragen, Fehler in einen Text einbauen, Inhalte rückwärts erzählen oder Feedback geben.",
      ablauf: ["Partnerform wählen (Fragen stellen, Fehlertext, Rückwärtsbericht, Feedback).", "Auftrag zu zweit bearbeiten, Rollen klar verteilen.", "Kurze Besprechung."],
      aviva: ["verarbeiten"], zielebenen: ["wissen", "verstaendnis"],
      dauer_min: 10, dauer_max: 20, sozialformen: ["partnerarbeit"], gruppengroesse: "beliebig",
      raum: "normal", braucht_bewegung: false, geraete: "keine", vorbereitung: "gering", sprachanforderung: "mittel",
      eignet_sich_fuer: "Überall einsetzbar; fördert Eigenverantwortung.",
      stolpersteine: "[keine Angaben im Buch]",
      quellen: [{ werk: B, seite: "32" }], geschaetzt: STD.concat(["zielebenen"]), geprueft: false
    },
    {
      id: "material-veranschaulichen", name: "Mit Material veranschaulichen", aliase: ["Modell legen"], umfang: "baustein",
      kurzbeschreibung: "Ein Thema wird mit Material (Klötze, Figuren, Lego) allein, zu zweit oder in der Gruppe dargestellt und anschliessend vorgestellt.",
      ablauf: ["Material bereitstellen.", "Thema oder Ablauf mit Material darstellen.", "Darstellung vorstellen und besprechen."],
      aviva: ["verarbeiten"], zielebenen: ["verstaendnis"],
      dauer_min: 15, dauer_max: 30, sozialformen: ["einzelarbeit", "partnerarbeit", "gruppenarbeit"], gruppengroesse: "beliebig",
      raum: "Tischfläche", braucht_bewegung: false, geraete: "keine", vorbereitung: "mittel", sprachanforderung: "niedrig",
      eignet_sich_fuer: "Praxisthemen und Abläufe sichtbar machen (z. B. Gesetzgebungsprozess).",
      stolpersteine: "[keine Angaben im Buch]",
      quellen: [{ werk: B, seite: "32" }], geschaetzt: STD.concat(["zielebenen"]), geprueft: false
    },

    // ===================== BERNET: Spiele zur Auflockerung (S. 33–36) =====================
    {
      id: "spiegelpantomime", name: "Spiegelpantomime", aliase: [], umfang: "auflockerung",
      kurzbeschreibung: "Paare: eine Person bewegt sich, die andere spiegelt die Bewegung; danach Rollenwechsel.",
      ablauf: ["Paare bilden.", "Eine Person führt Bewegungen aus, die andere spiegelt.", "Rollen tauschen."],
      aviva: [], zielebenen: [], dauer_min: 3, dauer_max: 5, sozialformen: ["partnerarbeit"], gruppengroesse: "beliebig",
      raum: "etwas Platz zum Stehen", braucht_bewegung: true, geraete: "keine", vorbereitung: "gering", sprachanforderung: "niedrig",
      eignet_sich_fuer: "Unruhe durch Bewegung abbauen, Spannungen lösen.", stolpersteine: "[keine Angaben im Buch]",
      quellen: [{ werk: B, seite: "34" }], geschaetzt: STD, geprueft: false
    },
    {
      id: "fruchtsalat", name: "Fruchtsalat", aliase: [], umfang: "auflockerung",
      kurzbeschreibung: "Im Stuhlkreis erhält jede Person eine Fruchtsorte. Wer in der Mitte steht, ruft eine Frucht; diese Personen tauschen die Plätze, die Person in der Mitte versucht einen Platz zu ergattern.",
      ablauf: ["Stuhlkreis mit einem Stuhl weniger.", "Fruchtsorten zuteilen.", "Gerufene Frucht wechselt Platz; «Fruchtsalat» heisst: alle wechseln."],
      aviva: [], zielebenen: [], dauer_min: 5, dauer_max: 10, sozialformen: ["plenum"], gruppengroesse: "ab ca. 10 Lernenden",
      raum: "Stuhlkreis", braucht_bewegung: true, geraete: "keine", vorbereitung: "gering", sprachanforderung: "niedrig",
      eignet_sich_fuer: "Aktivierung und Auflockerung.", stolpersteine: "[keine Angaben im Buch]",
      quellen: [{ werk: B, seite: "34" }], geschaetzt: STD, geprueft: false
    },
    {
      id: "atome-molekuele", name: "Atome – Moleküle", aliase: [], umfang: "auflockerung",
      kurzbeschreibung: "Alle bewegen sich als «Atome» je nach angesagter Temperatur schneller oder langsamer durch den Raum. Auf das Signal «Molekül 3» bilden sich Dreiergruppen.",
      ablauf: ["Temperatur ansagen und wechseln (0 = still, 100 = schnell).", "Auf «Molekül + Zahl» Gruppen dieser Grösse bilden.", "Kann zur Gruppenbildung genutzt werden."],
      aviva: [], zielebenen: [], dauer_min: 3, dauer_max: 10, sozialformen: ["plenum"], gruppengroesse: "ab ca. 8 Lernenden",
      raum: "freier Platz im Raum", braucht_bewegung: true, geraete: "keine", vorbereitung: "gering", sprachanforderung: "niedrig",
      eignet_sich_fuer: "Kurze Unterbrechung nach anstrengender Arbeit; zugleich Gruppenbildung.", stolpersteine: "[keine Angaben im Buch]",
      quellen: [{ werk: B, seite: "35" }], geschaetzt: STD, geprueft: false
    },
    {
      id: "pferderennen", name: "Pferderennen", aliase: [], umfang: "auflockerung",
      kurzbeschreibung: "Im Kreis wird gemeinsam ein Pferderennen mit Händen und Körper nachgespielt (Start, Kurve, Hürden, Wassergraben, Ziel).",
      ablauf: ["Bewegungen zu den Stationen des Rennens einführen.", "Leitung kommentiert, alle spielen mit.", "Varianten: Auto-, Velo-, Skirennen."],
      aviva: [], zielebenen: [], dauer_min: 3, dauer_max: 5, sozialformen: ["plenum"], gruppengroesse: "beliebig",
      raum: "Stuhlkreis", braucht_bewegung: true, geraete: "keine", vorbereitung: "gering", sprachanforderung: "niedrig",
      eignet_sich_fuer: "Entspannung.", stolpersteine: "[keine Angaben im Buch]",
      quellen: [{ werk: B, seite: "35" }], geschaetzt: STD, geprueft: false
    },
    {
      id: "boese-zahl", name: "Böse Zahl", aliase: [], umfang: "auflockerung",
      kurzbeschreibung: "Reihum wird gezählt; eine vereinbarte Zahl, ihre Vielfachen und Zahlen, die sie enthalten, werden durch «Böse» ersetzt.",
      ablauf: ["«Böse» Zahl festlegen (z. B. 7).", "Reihum zählen und ersetzen.", "Varianten: im Rhythmus klatschen; wer einen Fehler macht, setzt aus."],
      aviva: [], zielebenen: [], dauer_min: 3, dauer_max: 5, sozialformen: ["plenum"], gruppengroesse: "beliebig",
      raum: "normal", braucht_bewegung: false, geraete: "keine", vorbereitung: "gering", sprachanforderung: "niedrig",
      eignet_sich_fuer: "Konzentration und Wachsamkeit fördern.", stolpersteine: "[keine Angaben im Buch]",
      quellen: [{ werk: B, seite: "36" }], geschaetzt: STD, geprueft: false
    },
    {
      id: "dirigentenspiel", name: "Dirigentenspiel", aliase: [], umfang: "auflockerung",
      kurzbeschreibung: "Eine Person geht hinaus. Die anderen bestimmen eine Dirigentin oder einen Dirigenten, die pantomimisch Instrumente vorgeben, alle machen mit; die Person muss die Leitung herausfinden.",
      ablauf: ["Eine Person vor die Tür.", "Dirigent bestimmen, der Instrumente pantomimisch wechselt.", "Person kommt herein und sucht die Leitung.", "Varianten: Lied singen, Rhythmen klatschen."],
      aviva: [], zielebenen: [], dauer_min: 5, dauer_max: 10, sozialformen: ["plenum"], gruppengroesse: "ab ca. 8 Lernenden",
      raum: "Stuhlkreis", braucht_bewegung: true, geraete: "keine", vorbereitung: "gering", sprachanforderung: "niedrig",
      eignet_sich_fuer: "Entspannung.", stolpersteine: "[keine Angaben im Buch]",
      quellen: [{ werk: B, seite: "36" }], geschaetzt: STD, geprueft: false
    },

    // ===================== BERNET: Abschluss einer Sequenz (S. 37–42) =====================
    {
      id: "bilanzfrage", name: "Bilanzfrage", aliase: [], umfang: "baustein",
      kurzbeschreibung: "Die Lernenden beantworten zwei gegensätzliche Fragen schriftlich oder mündlich (z. B. Was nehme ich mit? Was hat mir gefehlt?) und tauschen sich im Plenum aus.",
      ablauf: ["Zwei zentrale, gegensätzliche Fragen stellen.", "Schriftlich oder mündlich beantworten.", "Austausch im Plenum; Rückmeldungen für die Weiterarbeit nutzen."],
      aviva: ["auswerten"], zielebenen: ["beurteilung"],
      dauer_min: 10, dauer_max: 15, sozialformen: ["einzelarbeit", "plenum"], gruppengroesse: "beliebig",
      raum: "normal", braucht_bewegung: false, geraete: "keine", vorbereitung: "gering", sprachanforderung: "mittel",
      eignet_sich_fuer: "Rückblick auf eine Lernsequenz; wichtige Hinweise für die Lehrperson.",
      stolpersteine: "Rückmeldungen ernst nehmen und darauf eingehen. [von uns ergänzt]",
      quellen: [{ werk: B, seite: "39" }], geschaetzt: STD.concat(["zielebenen", "stolpersteine"]), geprueft: false
    },
    {
      id: "ein-wort", name: "Ein Wort", aliase: [], umfang: "baustein",
      kurzbeschreibung: "Alle überlegen sich ein Wort (oder einen Satz, ein Symbol), das für sie die beendete Lernsequenz am besten trifft, und nennen es reihum.",
      ablauf: ["Ein Wort überlegen.", "Reihum nennen.", "Evtl. einzelne nach der Bedeutung fragen.", "Varianten: ein Satz oder ein Symbol."],
      aviva: ["auswerten"], zielebenen: [],
      dauer_min: 5, dauer_max: 10, sozialformen: ["plenum"], gruppengroesse: "beliebig",
      raum: "normal", braucht_bewegung: false, geraete: "keine", vorbereitung: "gering", sprachanforderung: "niedrig",
      eignet_sich_fuer: "Kurzer Abschluss, wenn wenig Zeit bleibt; Wichtigstes verdichten.",
      stolpersteine: "[keine Angaben im Buch]",
      quellen: [{ werk: B, seite: "39" }], geschaetzt: STD, geprueft: false
    },
    {
      id: "kurznachricht", name: "SMS oder WhatsApp", aliase: ["Kurznachricht"], umfang: "baustein",
      kurzbeschreibung: "Die Lernenden fassen das Wichtigste der Einheit in einer Nachricht mit höchstens 20 Wörtern zusammen, evtl. zu vorgegebenen Teilthemen. Die Nachrichten werden vorgelesen oder an die Lehrperson geschickt.",
      ablauf: ["Auftrag: Wichtigstes in max. 20 Wörtern, evtl. Teilthemen vorgeben (Inhalt, Ziel, Gestaltung, Leitung, Gruppe).", "Nachrichten schreiben.", "Vorlesen oder schicken; wichtige Punkte diskutieren und in der nächsten Stunde aufgreifen."],
      aviva: ["auswerten"], zielebenen: ["wissen", "verstaendnis"],
      dauer_min: 5, dauer_max: 15, sozialformen: ["einzelarbeit"], gruppengroesse: "beliebig",
      raum: "normal", braucht_bewegung: false, geraete: "optional", vorbereitung: "gering", sprachanforderung: "niedrig",
      eignet_sich_fuer: "Sich kurz fassen und Wichtigstes verdichten.",
      stolpersteine: "Beim Verschicken auf Datenschutz achten (kein privater Kanal nötig, Zettel genügt). [von uns ergänzt]",
      quellen: [{ werk: B, seite: "40" }], geschaetzt: STD.concat(["zielebenen", "stolpersteine"]), geprueft: false
    },
    {
      id: "fieberkurve", name: "Fieberkurve", aliase: ["Stimmungsbarometer"], umfang: "baustein",
      kurzbeschreibung: "Die Lernenden markieren ihre Befindlichkeit nach einer Lernsequenz mit einem Symbol oder Punkt auf einer Skala; die Gruppe deutet das Bild gemeinsam.",
      ablauf: ["Skala vorbereiten.", "Alle setzen ihre Markierung.", "Bild gemeinsam deuten und Konsequenzen ziehen.", "Varianten: eigene Tageskurve zeichnen, Körperhaltung als Skala."],
      aviva: ["auswerten"], zielebenen: [],
      dauer_min: 5, dauer_max: 10, sozialformen: ["einzelarbeit", "plenum"], gruppengroesse: "beliebig",
      raum: "Wand oder Tafel", braucht_bewegung: false, geraete: "keine", vorbereitung: "gering", sprachanforderung: "niedrig",
      eignet_sich_fuer: "Befindlichkeit rasch erfassen; Anlass für weitere Gespräche.",
      stolpersteine: "Liefert keine differenzierte Aussage; Konsequenzen sichtbar machen.",
      quellen: [{ werk: B, seite: "40" }], geschaetzt: STD, geprueft: false
    },
    {
      id: "fotosprache", name: "Fotosprache", aliase: [], umfang: "baustein",
      kurzbeschreibung: "Viele Bilder liegen aus. Alle wählen ein Bild, das zu ihrer Stimmung oder zum Thema passt, und begründen ihre Wahl reihum.",
      ablauf: ["Bildersammlung auslegen.", "Ein Bild wählen (Varianten: Bild für das Thema, die Gruppe, die Leitung; Gegenstände statt Bilder).", "Reihum vorstellen und begründen."],
      aviva: ["auswerten"], zielebenen: [],
      dauer_min: 10, dauer_max: 20, sozialformen: ["plenum"], gruppengroesse: "beliebig",
      raum: "Tisch oder Boden für Bilder", braucht_bewegung: true, geraete: "keine", vorbereitung: "mittel", sprachanforderung: "niedrig",
      eignet_sich_fuer: "Stimmungen und Emotionen erfassen; auch für Lernende mit geringerem Wortschatz.",
      stolpersteine: "[keine Angaben im Buch]",
      quellen: [{ werk: B, seite: "41" }], geschaetzt: STD, geprueft: false
    },
    {
      id: "strukturmosaik", name: "Strukturmosaik", aliase: [], umfang: "baustein",
      kurzbeschreibung: "So viele Gruppen, wie es zentrale Inhalte gab: Jede fasst einen zugeteilten Bereich zusammen und trägt ihn kurz vor; in logischer Reihenfolge entsteht eine Wiederholung des Ganzen.",
      ablauf: ["Zentrale Inhalte der Sequenz bestimmen und Gruppen zuteilen.", "Gruppen besprechen und fassen ihren Bereich zusammen.", "Vorträge in logischer Reihenfolge."],
      aviva: ["auswerten"], zielebenen: ["wissen", "verstaendnis"],
      dauer_min: 20, dauer_max: 30, sozialformen: ["gruppenarbeit", "plenum"], gruppengroesse: "ab ca. 8 Lernenden",
      raum: "normal", braucht_bewegung: false, geraete: "keine", vorbereitung: "mittel", sprachanforderung: "mittel",
      eignet_sich_fuer: "Abschluss einer Sequenz; Kerninhalte verankern.",
      stolpersteine: "[keine Angaben im Buch]",
      quellen: [{ werk: B, seite: "42" }], geschaetzt: STD.concat(["zielebenen"]), geprueft: false
    },
    {
      id: "ki-aufgaben-pruefen", name: "KI wie ChatGPT", aliase: ["KI-Aufgaben prüfen"], umfang: "baustein",
      kurzbeschreibung: "Die Lernenden lassen eine KI Übungsaufgaben oder einen Test mit Lösungen zum Thema erstellen, bearbeiten diese und prüfen, wie gut Auftrag und KI-Aufgaben sind. Danach reflektieren sie ihr Vorgehen.",
      ablauf: ["Auftrag an die KI formulieren (Übungsaufgaben oder Test mit Lösungen zum Thema).", "Aufgaben lösen.", "Qualität von Auftrag und KI-Aufgaben beurteilen (Richtigkeit, Niveau).", "Arbeitsweise allein oder zu zweit reflektieren."],
      aviva: ["auswerten", "verarbeiten"], zielebenen: ["verstaendnis", "beurteilung"],
      dauer_min: 20, dauer_max: 40, sozialformen: ["einzelarbeit", "partnerarbeit"], gruppengroesse: "beliebig",
      raum: "normal", braucht_bewegung: false, geraete: "notwendig", vorbereitung: "mittel", sprachanforderung: "mittel",
      eignet_sich_fuer: "Fachwissen prüfen und zugleich Erfahrungen mit KI sammeln.",
      stolpersteine: "KI-Lösungen können falsch sein; Prüfauftrag ernst nehmen. Datenschutz: keine Personendaten eingeben. [von uns ergänzt]",
      quellen: [{ werk: B, seite: "42" }], geschaetzt: STD.concat(["zielebenen", "stolpersteine", "verarbeiten (AVIVA)"]), geprueft: false
    },

    // ===================== BERNET: Gesamtauswertung (S. 43–49) =====================
    {
      id: "gedaechtnisprotokoll", name: "Gedächtnisprotokoll", aliase: [], umfang: "baustein",
      kurzbeschreibung: "Die Lernenden notieren auf Plakaten, was ihnen vom behandelten Stoff besonders geblieben ist. Die Plakate werden vorgestellt oder aufgehängt.",
      ablauf: ["Plakate vorbereiten.", "Notieren, was wichtig war und geblieben ist.", "Vorstellen oder aufhängen; evtl. als Protokoll für alle."],
      aviva: ["auswerten"], zielebenen: ["wissen"],
      dauer_min: 10, dauer_max: 20, sozialformen: ["einzelarbeit", "gruppenarbeit"], gruppengroesse: "beliebig",
      raum: "Wandfläche", braucht_bewegung: false, geraete: "keine", vorbereitung: "gering", sprachanforderung: "niedrig",
      eignet_sich_fuer: "Lehrperson erfährt, ob zentrale Inhalte angekommen sind; Wiederholung.",
      stolpersteine: "[keine Angaben im Buch]",
      quellen: [{ werk: B, seite: "44" }], geschaetzt: STD.concat(["zielebenen"]), geprueft: false
    },
    {
      id: "fragebogen", name: "Fragebogen", aliase: ["Feedbackbogen"], umfang: "baustein",
      kurzbeschreibung: "Ein Fragebogen zur Lernsequenz wird ausgefüllt (z. B. Zielerreichung, Gelerntes, Gefallen). Die Ergebnisse werden besprochen; Variante: Meinungsstriche an der Tafel.",
      ablauf: ["Fragebogen vorbereiten.", "Ausfüllen.", "Ergebnisse besprechen; Variante: Meinungen sichtbar an der Tafel markieren."],
      aviva: ["auswerten"], zielebenen: ["beurteilung"],
      dauer_min: 10, dauer_max: 15, sozialformen: ["einzelarbeit", "plenum"], gruppengroesse: "beliebig",
      raum: "normal", braucht_bewegung: false, geraete: "keine", vorbereitung: "mittel", sprachanforderung: "mittel",
      eignet_sich_fuer: "Rückmeldung zur Lernsequenz; unterschiedliche Meinungen können Klärungen auslösen.",
      stolpersteine: "Anonymität ermöglichen. [von uns ergänzt]",
      quellen: [{ werk: B, seite: "44" }], geschaetzt: STD.concat(["zielebenen", "stolpersteine"]), geprueft: false
    },
    {
      id: "zweiergespraech", name: "Zweiergruppen-Gespräch", aliase: [], umfang: "baustein",
      kurzbeschreibung: "Paare sprechen rund zehn Minuten frei über die Lernsequenz (evtl. mit Leitfragen). Danach werden zentrale Gedanken im Plenum gesammelt.",
      ablauf: ["Paare bilden.", "Zehn Minuten Gespräch, evtl. mit Fragen wie: Was war zu viel? Was fehlte? Was war gut?", "Zentrale Gedanken im Plenum zusammentragen."],
      aviva: ["auswerten"], zielebenen: ["beurteilung"],
      dauer_min: 10, dauer_max: 20, sozialformen: ["partnerarbeit", "plenum"], gruppengroesse: "beliebig",
      raum: "normal", braucht_bewegung: false, geraete: "keine", vorbereitung: "gering", sprachanforderung: "mittel",
      eignet_sich_fuer: "Auswertung ohne Aufwand; für Gruppen, die nicht gern schreiben.",
      stolpersteine: "[keine Angaben im Buch]",
      quellen: [{ werk: B, seite: "45" }], geschaetzt: STD.concat(["zielebenen"]), geprueft: false
    },
    {
      id: "gruppenturnier", name: "Gruppenturnier", aliase: [], umfang: "baustein", deckt_mehrere_phasen: true,
      kurzbeschreibung: "Gruppen wiederholen den Stoff mit Unterlagen. In Mischgruppen ziehen dann alle Fragen und beantworten sie; die Gruppe entscheidet über die Punkte. Die Stammgruppe mit den meisten Punkten gewinnt.",
      ablauf: ["Geloste Gruppen wiederholen den Stoff mit Unterlagen.", "Mischgruppen bilden; Fragen ziehen und beantworten; Gruppe vergibt Punkte, Lehrperson schlichtet.", "Punkte für die Stammgruppen zusammenzählen.", "Varianten: Lernende formulieren Fragen selbst."],
      aviva: ["verarbeiten", "auswerten"], zielebenen: ["wissen"],
      dauer_min: 30, dauer_max: 45, sozialformen: ["gruppenarbeit"], gruppengroesse: "ab ca. 8 Lernenden",
      raum: "Gruppentische", braucht_bewegung: false, geraete: "keine", vorbereitung: "mittel", sprachanforderung: "mittel",
      eignet_sich_fuer: "Prüfungsvorbereitung; spielerische Motivation, Lücken schliessen.",
      stolpersteine: "Wettbewerb kann Schwächere unter Druck setzen. [von uns ergänzt]",
      quellen: [{ werk: B, seite: "45" }], geschaetzt: STD.concat(["zielebenen", "stolpersteine", "verarbeiten (AVIVA)"]), geprueft: false
    },
    {
      id: "gruppenplakate", name: "Gruppenplakate", aliase: ["Stumme Diskussion"], umfang: "baustein",
      kurzbeschreibung: "Auf mehreren Plakaten stehen Aspekte, die ausgewertet werden sollen. Die Lernenden gehen von Plakat zu Plakat und notieren ihre Meinung, ohne zu sprechen; danach werden die Plakate gemeinsam besprochen.",
      ablauf: ["Plakate mit Aspekten (Inhalt, Ziele, Leitung, Gruppe usw.) aufhängen.", "Stumm Stellung nehmen und kommentieren.", "Plakate studieren, ergänzen und diskutieren.", "Varianten: alle Plakate oder Gruppen diskutieren vor dem Schreiben."],
      aviva: ["auswerten"], zielebenen: ["beurteilung"],
      dauer_min: 15, dauer_max: 30, sozialformen: ["einzelarbeit", "gruppenarbeit", "plenum"], gruppengroesse: "beliebig",
      raum: "Wandfläche, Platz zum Zirkulieren", braucht_bewegung: true, geraete: "keine", vorbereitung: "gering", sprachanforderung: "mittel",
      eignet_sich_fuer: "Schnell wichtige Aspekte auswerten; effizient durch Aufteilung.",
      stolpersteine: "[keine Angaben im Buch]",
      quellen: [{ werk: B, seite: "46" }], geschaetzt: STD.concat(["zielebenen"]), geprueft: false
    },
    {
      id: "koerbchen", name: "Körbchen", aliase: ["Fragenkorb"], umfang: "baustein",
      kurzbeschreibung: "Alle schreiben ein bis zwei wichtige Fragen oder Begriffe des Themas auf Kärtchen in einen Korb. Reihum werden Kärtchen gezogen und die Fragen beantwortet oder Begriffe erklärt.",
      ablauf: ["Kärtchen mit Fragen oder Begriffen schreiben, im Korb sammeln.", "Reihum ziehen und beantworten bzw. erklären.", "Lücken durch Antworten der anderen schliessen."],
      aviva: ["auswerten"], zielebenen: ["wissen", "verstaendnis"],
      dauer_min: 10, dauer_max: 20, sozialformen: ["einzelarbeit", "plenum"], gruppengroesse: "beliebig",
      raum: "normal", braucht_bewegung: false, geraete: "keine", vorbereitung: "gering", sprachanforderung: "mittel",
      eignet_sich_fuer: "Wiederholung mit Fragen der Lernenden; Lücken erkennen.",
      stolpersteine: "[keine Angaben im Buch]",
      quellen: [{ werk: B, seite: "46" }], geschaetzt: STD.concat(["zielebenen"]), geprueft: false
    },
    {
      id: "memory", name: "Memory", aliase: [], umfang: "baustein",
      kurzbeschreibung: "Fragen und Antworten stehen auf getrennten Karten, verdeckt ausgelegt. Reihum werden zwei Karten aufgedeckt; passende Paare bleiben offen.",
      ablauf: ["Kartenpaare Frage/Antwort herstellen.", "Verdeckt auslegen.", "Reihum zwei Karten aufdecken; Paare bleiben offen, sonst wieder umdrehen.", "Bis alle Fragen beantwortet sind."],
      aviva: ["auswerten", "verarbeiten"], zielebenen: ["wissen"],
      dauer_min: 10, dauer_max: 20, sozialformen: ["partnerarbeit", "gruppenarbeit"], gruppengroesse: "Kleingruppen",
      raum: "Tischfläche", braucht_bewegung: false, geraete: "keine", vorbereitung: "hoch", sprachanforderung: "niedrig",
      eignet_sich_fuer: "Gelerntes trainieren und selbst kontrollieren; spielerisch, nimmt Leistungsangst.",
      stolpersteine: "[keine Angaben im Buch]",
      quellen: [{ werk: B, seite: "47" }], geschaetzt: STD.concat(["zielebenen", "verarbeiten (AVIVA)"]), geprueft: false
    },
    {
      id: "grosser-preis", name: "Grosser Preis", aliase: ["Quiz-Wand"], umfang: "baustein",
      kurzbeschreibung: "An einer Wand stehen Hauptbegriffe mit Fragekarten verschiedener Punktwerte. Gruppen wählen Begriff und Schwierigkeit, beantworten die Frage und sammeln Punkte.",
      ablauf: ["Hauptbegriffe und Fragekarten mit Punktwerten (100, 200 …) aufhängen.", "Gruppen wählen Begriff und Schwierigkeit.", "Richtige Antwort bringt die Punkte.", "Siegergruppe erhält kleinen Preis; Variante im Plenum."],
      aviva: ["auswerten"], zielebenen: ["wissen"],
      dauer_min: 20, dauer_max: 40, sozialformen: ["gruppenarbeit", "plenum"], gruppengroesse: "ab ca. 8 Lernenden",
      raum: "Wand oder Tafel", braucht_bewegung: false, geraete: "keine", vorbereitung: "hoch", sprachanforderung: "mittel",
      eignet_sich_fuer: "Spielerische Wiederholung; alle können Fragen nach Wissensstand wählen.",
      stolpersteine: "[keine Angaben im Buch]",
      quellen: [{ werk: B, seite: "47" }], geschaetzt: STD.concat(["zielebenen"]), geprueft: false
    },
    {
      id: "zeitungsartikel", name: "Zeitungsartikel", aliase: ["Reportage"], umfang: "baustein",
      kurzbeschreibung: "Kleingruppen schreiben über eine grössere Einheit einen Zeitungsartikel im Stil einer vorgegebenen Zeitung. Die Artikel werden vorgelesen und besprochen.",
      ablauf: ["Zeitungsstil zuteilen (Boulevard, Qualitätszeitung …).", "Artikel in Kleingruppen schreiben.", "Vorlesen und diskutieren.", "Varianten: Radio- oder Fernsehreportage, Einzelarbeit."],
      aviva: ["auswerten"], zielebenen: ["verstaendnis", "anwendung"],
      dauer_min: 45, dauer_max: 90, sozialformen: ["gruppenarbeit", "einzelarbeit"], gruppengroesse: "Kleingruppen",
      raum: "normal", braucht_bewegung: false, geraete: "optional", vorbereitung: "mittel", sprachanforderung: "hoch",
      eignet_sich_fuer: "Zusammenfassen und Ausdrucksfähigkeit fördern; gut mit SUK verknüpfbar.",
      stolpersteine: "Bei politischen Themen auf Ausgewogenheit achten. [von uns ergänzt]",
      quellen: [{ werk: B, seite: "48" }], geschaetzt: STD.concat(["zielebenen", "stolpersteine", "geraete"]), geprueft: false
    },
    {
      id: "adventskalender", name: "Adventskalender", aliase: [], umfang: "baustein",
      kurzbeschreibung: "Fragen oder Begriffe liegen nummeriert und verdeckt aus. Der Reihe nach werden Kärtchen umgedreht und beantwortet, bis alle geklärt sind.",
      ablauf: ["Fragen oder Begriffe nummeriert verdeckt auslegen (z. B. 1–24, nach Inhaltsfolge).", "Reihum ein Kärtchen aufdecken und beantworten.", "Richtige Antworten bleiben offen, sonst zurücklegen."],
      aviva: ["auswerten"], zielebenen: ["wissen"],
      dauer_min: 15, dauer_max: 25, sozialformen: ["plenum", "gruppenarbeit"], gruppengroesse: "beliebig",
      raum: "Boden oder grosser Tisch", braucht_bewegung: false, geraete: "keine", vorbereitung: "mittel", sprachanforderung: "niedrig",
      eignet_sich_fuer: "Gelerntes wiederholen und zusammenfassen; Rückmeldung zum Lernprozess.",
      stolpersteine: "[keine Angaben im Buch]",
      quellen: [{ werk: B, seite: "48" }], geschaetzt: STD.concat(["zielebenen"]), geprueft: false
    },
    {
      id: "selbstgemacht", name: "Selbstgemacht", aliase: ["Lernkontrolle selbst erstellen"], umfang: "baustein",
      kurzbeschreibung: "Gruppen stellen mit klaren Rahmenbedingungen selbst eine Lernkontrolle zum Thema zusammen. Die Blätter werden getauscht, von einer anderen Gruppe gelöst und von den Erstellenden korrigiert.",
      ablauf: ["Rahmen festlegen (Inhalte, Ziele, Anzahl Aufgaben, Zeit).", "Gruppen erstellen Aufgaben auf einem Blatt.", "Blätter tauschen und lösen.", "Erstellende Gruppe korrigiert."],
      aviva: ["auswerten"], zielebenen: ["verstaendnis", "anwendung"],
      dauer_min: 30, dauer_max: 60, sozialformen: ["gruppenarbeit"], gruppengroesse: "Kleingruppen",
      raum: "Gruppentische", braucht_bewegung: false, geraete: "keine", vorbereitung: "gering", sprachanforderung: "hoch",
      eignet_sich_fuer: "Stoffüberblick, eigene Kenntnisse wahrnehmen; Lehrperson sieht, was als schwierig gilt.",
      stolpersteine: "[keine Angaben im Buch]",
      quellen: [{ werk: B, seite: "49" }], geschaetzt: STD.concat(["zielebenen"]), geprueft: false
    },

    // ===================== WIECHMANN/WILDHIRT: Methodenmuster =====================
    {
      id: "frontalunterricht", name: "Frontalunterricht", aliase: ["Darbieten – Durcharbeiten – Üben – Anwenden"], umfang: "muster", min_lektionen: 1, deckt_mehrere_phasen: true,
      kurzbeschreibung: "Lehrergelenktes Muster in vier aufeinander aufbauenden Schritten: Darbieten, im Klassengespräch durcharbeiten, übend wiederholen und problemorientiert anwenden.",
      ablauf: ["Darbieten: kurzer, klar gegliederter Vortrag (Thema, Ziel, Gliederung; Regel – Beispiel – Regel) oder problemorientierter Einstieg.", "Konstruktives Durcharbeiten: Klassengespräch mit kurzen Fragen aus wechselnden Blickwinkeln.", "Übendes Wiederholen: Einzelarbeit mit gestuften Aufgaben und Selbstkontrolle.", "Problemorientiertes Anwenden: echte Problemaufgaben zu zweit oder in Kleingruppen, Ergebnisse würdigen."],
      aviva: ["informieren", "verarbeiten"], zielebenen: ["verstaendnis", "anwendung"],
      dauer_min: 45, dauer_max: 135, sozialformen: ["plenum", "einzelarbeit", "partnerarbeit"], gruppengroesse: "beliebig",
      raum: "normal", braucht_bewegung: false, geraete: "keine", vorbereitung: "mittel", sprachanforderung: "mittel",
      eignet_sich_fuer: "Verständnis und Anwendung von Fakten- und Strukturwissen, z. B. Rechtsbegriffe oder Gliederung von Texten.",
      stolpersteine: "Vortrag nicht länger als ca. 5–15 Minuten. Nicht alle vier Schritte in eine Lektion pressen. Anwendung nicht weglassen, sonst kein Transfer.",
      quellen: [{ werk: W, seite: "24–39 (Wiechmann)" }], geschaetzt: ["dauer", "sprachanforderung", "min_lektionen"], geprueft: false
    },
    {
      id: "direkte-instruktion", name: "Direkte Instruktion", aliase: [], umfang: "muster", min_lektionen: 1, deckt_mehrere_phasen: true,
      kurzbeschreibung: "Stark lehrergelenktes Muster: Präsentation in kleinen Schritten, gemeinsames Üben mit vielen kurzen Fragen und Rückmeldungen, dann kurzes individuelles Üben; gerahmt von Einstieg und Bilanz.",
      ablauf: ["Einstieg: an Bekanntes anknüpfen, Ziel nennen.", "Präsentation in kleinen, klaren Schritten mit Beispielen.", "Gemeinsames Üben: viele kurze Fragen, sofortige Rückmeldung, alle aktivieren.", "Individuelles Üben (5–10 Min.), Lehrperson geht herum.", "Bilanz: Was haben wir gelernt?"],
      aviva: ["informieren", "verarbeiten", "auswerten"], zielebenen: ["wissen"],
      dauer_min: 30, dauer_max: 90, sozialformen: ["plenum", "einzelarbeit"], gruppengroesse: "beliebig",
      raum: "normal", braucht_bewegung: false, geraete: "keine", vorbereitung: "mittel", sprachanforderung: "niedrig",
      eignet_sich_fuer: "Rasches Vermitteln von Grundlagenwissen, besonders bei wenig Vorwissen; z. B. Fachbegriffe, Abläufe.",
      stolpersteine: "Weiter erst, wenn ca. 80 % sicher sind. Nicht für offene oder komplexe Fragen. Braucht überzeugte, aktive Lehrperson.",
      quellen: [{ werk: W, seite: "40–51 (Wiechmann)" }], geschaetzt: ["dauer", "sprachanforderung", "min_lektionen"], geprueft: false
    },
    {
      id: "stationenarbeit", name: "Stationenarbeit", aliase: ["Lernzirkel", "Lernen an Stationen"], umfang: "muster", min_lektionen: 2, deckt_mehrere_phasen: true,
      kurzbeschreibung: "Zu einem Thema werden unabhängige Lernstationen (Pflicht und Wahl) angeboten. Die Lernenden bearbeiten sie in selbst gewählter Reihenfolge und Zeit und dokumentieren den Stand auf einem Laufzettel.",
      ablauf: ["Einstieg, der Interesse weckt.", "Rundgang: Stationen und Regeln kurz vorstellen.", "Arbeit an den Stationen mit Laufzettel; Lehrperson beobachtet und hilft.", "Zwischen- und Schlussauswertung im Plenum.", "Präsentation der Ergebnisse."],
      aviva: ["informieren", "verarbeiten", "auswerten"], zielebenen: ["wissen", "verstaendnis", "anwendung"],
      dauer_min: 90, dauer_max: 270, sozialformen: ["einzelarbeit", "partnerarbeit", "gruppenarbeit"], gruppengroesse: "beliebig",
      raum: "Platz für mehrere Stationen", braucht_bewegung: true, geraete: "optional", vorbereitung: "hoch", sprachanforderung: "mittel",
      eignet_sich_fuer: "Üben und Vertiefen oder erfahrungsbezogener Zugang; Einstieg in offeneren Unterricht.",
      stolpersteine: "Stationen dürfen nicht aufeinander aufbauen. Anspruchsvolle Aufgaben nötig, sonst bleibt es oberflächlich. Lernschwächere brauchen gezielte Hilfe.",
      quellen: [{ werk: W, seite: "65–80 (Hegele)" }], geschaetzt: ["dauer", "sprachanforderung", "min_lektionen", "geraete"], geprueft: false
    },
    {
      id: "wochenplanarbeit", name: "Wochenplanarbeit", aliase: ["Wochenplan", "Tagesplan"], umfang: "muster", min_lektionen: 3, deckt_mehrere_phasen: true,
      kurzbeschreibung: "Ein Plan mit Pflicht- und Wahlaufgaben für einen Zeitraum; die Lernenden bestimmen Reihenfolge, Tempo und teilweise Sozialform selbst. Am Ende werden Ergebnisse präsentiert und die Arbeit ausgewertet.",
      ablauf: ["Plan mit klaren Aufgaben, Materialien und Zeitraum erstellen.", "Plan vorstellen, Fragen klären.", "Selbständige Arbeit; Lehrperson berät und beobachtet.", "Optional: Metaphase zur Zwischenreflexion.", "Auswertung und Präsentation."],
      aviva: ["informieren", "verarbeiten", "auswerten"], zielebenen: ["wissen", "verstaendnis", "anwendung"],
      dauer_min: 135, dauer_max: 360, sozialformen: ["einzelarbeit", "partnerarbeit", "gruppenarbeit"], gruppengroesse: "beliebig",
      raum: "normal", braucht_bewegung: false, geraete: "optional", vorbereitung: "hoch", sprachanforderung: "mittel",
      eignet_sich_fuer: "Individualisierung in heterogenen Klassen; Einstieg über überschaubaren Tagesplan möglich.",
      stolpersteine: "Aufgaben müssen ohne Lehrperson verständlich sein. Nicht zum reinen Abarbeiten verkommen lassen.",
      quellen: [{ werk: W, seite: "81–93 (Vaupel)" }], geschaetzt: ["dauer", "sprachanforderung", "min_lektionen", "geraete"], geprueft: false
    },
    {
      id: "rollenspiel", name: "Rollenspiel", aliase: [], umfang: "baustein", deckt_mehrere_phasen: true,
      kurzbeschreibung: "Die Lernenden versetzen sich in Rollen einer Problemsituation und handeln darin. Auf Vorbereitung und Durchführung folgt eine ausführliche Auswertung mit Ausstieg aus der Rolle und Übertragung auf die Realität.",
      ablauf: ["Vorbereitung: Einstimmung, Szenario und Rollenkarten, Beobachtungsaufträge.", "Durchführung (z. B. Fischteich-Technik oder mehrere Gruppen parallel).", "Auswertung 1: Erleben in der Rolle schildern.", "Auswertung 2: aus der Rolle aussteigen, Verhalten analysieren.", "Auswertung 3: Übertrag auf künftige Situationen."],
      aviva: ["verarbeiten", "auswerten"], zielebenen: ["anwendung", "beurteilung"],
      dauer_min: 45, dauer_max: 90, sozialformen: ["gruppenarbeit", "plenum"], gruppengroesse: "beliebig",
      raum: "freie Spielfläche", braucht_bewegung: true, geraete: "keine", vorbereitung: "hoch", sprachanforderung: "hoch",
      eignet_sich_fuer: "Soziale und kommunikative Kompetenzen, Perspektivenübernahme, auch Sachwissen in Konfliktsituationen (z. B. Arbeitsplatz, Mietrecht).",
      stolpersteine: "Auswertung mindestens so lang wie das Spiel. Scheu und Übertreibung auffangen. Kein Abgleiten in Therapie.",
      quellen: [{ werk: W, seite: "94–110 (Fürstenau)" }], geschaetzt: ["dauer", "sprachanforderung"], geprueft: false
    },
    {
      id: "lehrstueck", name: "Lehrstückunterricht", aliase: ["Lehrkunstdidaktik"], umfang: "muster", min_lektionen: 4, deckt_mehrere_phasen: true,
      kurzbeschreibung: "Eine wichtige Entdeckung oder kulturelle Errungenschaft wird anhand eines reizvollen Phänomens und historischer Quellen nachentdeckt, gegliedert wie ein Theaterstück in Akte und Szenen, mit einem Werk am Schluss.",
      ablauf: ["Reizvolles Alltagsphänomen zeigen.", "Leitfrage(n) der Lernenden entwickeln.", "Nachentdecken entlang der historischen Entdeckungsgeschichte, im sokratischen Gespräch und Eigenarbeit.", "Originalquelle einbeziehen.", "Werk oder Gesamtbild als Abschluss."],
      aviva: ["informieren", "verarbeiten", "auswerten"], zielebenen: ["verstaendnis", "beurteilung"],
      dauer_min: 180, dauer_max: 720, sozialformen: ["plenum", "einzelarbeit", "gruppenarbeit"], gruppengroesse: "beliebig",
      raum: "normal", braucht_bewegung: false, geraete: "keine", vorbereitung: "hoch", sprachanforderung: "hoch",
      eignet_sich_fuer: "Tiefes Verstehen zentraler Konzepte (im ABU z. B. Verfassungsfragen, Zeitung).",
      stolpersteine: "Hoher Planungsaufwand; erprobte Lehrstücke nutzen. Stark von der Lehrperson abhängig.",
      quellen: [{ werk: W, seite: "111–128 (Wildhirt/Jänichen/Berg)" }], geschaetzt: ["dauer", "sprachanforderung", "min_lektionen"], geprueft: false
    },
    {
      id: "entdeckendes-lernen", name: "Entdeckendes Lernen", aliase: [], umfang: "muster", min_lektionen: 2, deckt_mehrere_phasen: true,
      kurzbeschreibung: "Ausgehend von einem echten Problem gehen die Lernenden eigenen Fragen nach, fokussieren, systematisieren und analysieren ihre Erkenntnisse und präsentieren sie. Die Lehrperson begleitet.",
      ablauf: ["Konfrontation mit einem echten, irritierenden Problem; Fragen sammeln.", "Fokussieren: eine Frage gezielt erkunden, Material bereitstellen.", "Systematisieren: Prinzipien herausarbeiten, Ergebnisse vergleichen.", "Analysieren: Lernprozess und Ergebnisse mit Kriterien bewerten.", "Präsentation."],
      aviva: ["vorwissen", "informieren", "verarbeiten", "auswerten"], zielebenen: ["verstaendnis", "anwendung", "beurteilung"],
      dauer_min: 90, dauer_max: 360, sozialformen: ["einzelarbeit", "gruppenarbeit", "plenum"], gruppengroesse: "beliebig",
      raum: "normal", braucht_bewegung: false, geraete: "optional", vorbereitung: "hoch", sprachanforderung: "hoch",
      eignet_sich_fuer: "Tieferes Verstehen und Selbständigkeit, wenn Grundwissen und Arbeitstechniken vorhanden sind.",
      stolpersteine: "Ohne Lenkung und Arbeitstechniken überfordert es viele, besonders Schwächere. Bezug zum Lehrplan sichern.",
      quellen: [{ werk: W, seite: "129–145 (Hameyer/Rösser)" }], geschaetzt: ["dauer", "sprachanforderung", "min_lektionen", "geraete"], geprueft: false
    },
    {
      id: "fallstudie", name: "Fallstudie", aliase: ["Fallmethode", "Case Study"], umfang: "muster", min_lektionen: 2, deckt_mehrere_phasen: true,
      kurzbeschreibung: "Die Lernenden bearbeiten einen realitätsnahen Fall mit einer Entscheidungssituation, entwickeln in Kleingruppen Lösungsvarianten, entscheiden sich begründet und vergleichen ihre Lösung mit der tatsächlich getroffenen Entscheidung.",
      ablauf: ["Konfrontation: Fall vorstellen, Problem und Entscheidungssituation erfassen.", "Information: Fallmaterial auswerten, fehlende Informationen beschaffen; Zeitplan festlegen.", "Exploration: Lösungsvarianten sammeln, Vor- und Nachteile und Folgen in einer Entscheidungsmatrix abwägen.", "Resolution: Gruppe entscheidet sich.", "Disputation: Gruppen vertreten ihre Entscheidung im Plenum.", "Kollation: Vergleich mit der realen Entscheidung, Übertragung."],
      aviva: ["informieren", "verarbeiten", "auswerten"], zielebenen: ["anwendung", "analyse", "beurteilung"],
      dauer_min: 90, dauer_max: 180, sozialformen: ["gruppenarbeit", "plenum"], gruppengroesse: "Kleingruppen mit 4–6 Personen",
      raum: "Gruppentische", braucht_bewegung: false, geraete: "optional", vorbereitung: "hoch", sprachanforderung: "hoch",
      eignet_sich_fuer: "Entscheidungsfähigkeit fördern, z. B. bei wirtschaftlichen oder politischen Fragen aus dem Alltag; Denken in Alternativen.",
      stolpersteine: "Ohne klare Arbeitsanweisung verlaufen Gruppendiskussionen unsystematisch; Moderation und Zeitplan helfen. Disputation und Kollation nicht weglassen. Der Fall muss konkret, realistisch und konfliktreich sein.",
      quellen: [{ werk: W, seite: "146–160 (Kaiser/Brettschneider)" }], geschaetzt: ["dauer", "min_lektionen", "geraete"], geprueft: false
    },
    {
      id: "werkstattarbeit", name: "Pädagogische Werkstattarbeit", aliase: ["Zukunftswerkstatt"], umfang: "muster", min_lektionen: 4, deckt_mehrere_phasen: true,
      kurzbeschreibung: "Ein echtes Problem aus dem Alltag der Lernenden wird in festen Schritten bearbeitet: Thema, Kritik, Kreativitätsübung, Ideen, Machbarkeit, Strategie, Umsetzung und Rückblick auf das Gelernte.",
      ablauf: ["Vorbereitung: echtes Thema, Zeitbudget, Raum.", "Thema formulieren, Kritikphase (Probleme sammeln).", "Kreativitätsübung und Kreativitätsphase (Ideen ohne Bewertung).", "Verwirklichungs- und Strategieprüfung.", "Umsetzung bis zum fertigen Produkt.", "Rekonstruktion: Was haben wir gelernt?"],
      aviva: ["vorwissen", "verarbeiten", "auswerten"], zielebenen: ["anwendung", "beurteilung"],
      dauer_min: 180, dauer_max: 720, sozialformen: ["gruppenarbeit", "plenum"], gruppengroesse: "beliebig",
      raum: "umgestaltbarer Raum", braucht_bewegung: true, geraete: "optional", vorbereitung: "hoch", sprachanforderung: "hoch",
      eignet_sich_fuer: "Echte Alltagsprobleme kreativ lösen; Kompetenzen zur Problembewältigung.",
      stolpersteine: "Schritte diszipliniert einhalten. Rekonstruktionsphase nicht weglassen. Braucht geübte Leitung.",
      quellen: [{ werk: W, seite: "161–174 (Pallasch/Wiechmann)" }], geschaetzt: ["dauer", "sprachanforderung", "min_lektionen", "geraete"], geprueft: false
    },
    {
      id: "projektmethode", name: "Projektmethode", aliase: ["Projektunterricht"], umfang: "muster", min_lektionen: 4, deckt_mehrere_phasen: true,
      kurzbeschreibung: "Klasse und Lehrperson nehmen sich eine Idee oder ein Problem vor, entwickeln gemeinsam eine Projektskizze und einen Plan und führen ihn aus; Fixpunkte und Zwischengespräche steuern den Prozess.",
      ablauf: ["Projektinitiative: Ideen sammeln.", "Auseinandersetzung: eine Idee auswählen, Projektskizze.", "Betätigungsgebiet entwickeln: Projektplan mit Aufgabenverteilung.", "Durchführung, mit Fixpunkten (Organisation) und Zwischengesprächen (Reflexion).", "Abschluss: Produkt, Rückblick oder Übergang in den Alltag."],
      aviva: ["vorwissen", "informieren", "verarbeiten", "auswerten"], zielebenen: ["anwendung", "synthese", "beurteilung"],
      dauer_min: 180, dauer_max: 900, sozialformen: ["gruppenarbeit", "plenum", "einzelarbeit"], gruppengroesse: "beliebig",
      raum: "normal", braucht_bewegung: false, geraete: "optional", vorbereitung: "hoch", sprachanforderung: "hoch",
      eignet_sich_fuer: "Selbstorganisation, Entscheidungsfähigkeit, Kooperation; erstes Projekt ca. drei Stunden bis zwei Tage.",
      stolpersteine: "Nicht geeignet für raschen Erwerb vorgegebener Fakten unter Zeitdruck.",
      quellen: [{ werk: W, seite: "175–182 (Frey/Frey-Eiling)" }], geschaetzt: ["sprachanforderung", "min_lektionen", "geraete", "dauer_max"], geprueft: false
    },
    {
      id: "webquest", name: "WebQuest", aliase: [], umfang: "muster", min_lektionen: 2, deckt_mehrere_phasen: true,
      kurzbeschreibung: "Eine entdeckende Rechercheaufgabe im Internet mit vorausgewählten Quellen: Thema, Aufgabe, Ressourcen, Arbeitsprozess, Präsentation und Bewertung sind in einem WebQuest-Dokument festgehalten.",
      ablauf: ["Thema anschaulich einführen (Geschichte, Film, Zeitungsartikel).", "Lösbare Aufgabenstellungen formulieren, evtl. mit Rollen.", "Vorausgewählte Webquellen bereitstellen.", "Arbeitsprozess mit Hinweisen; Lehrperson coacht.", "Präsentation der Ergebnisse.", "Bewertung nach vorher bekannten Kriterien."],
      aviva: ["informieren", "verarbeiten", "auswerten"], zielebenen: ["verstaendnis", "anwendung", "beurteilung"],
      dauer_min: 90, dauer_max: 270, sozialformen: ["gruppenarbeit", "partnerarbeit", "plenum"], gruppengroesse: "beliebig",
      raum: "normal", braucht_bewegung: false, geraete: "notwendig", vorbereitung: "hoch", sprachanforderung: "hoch",
      eignet_sich_fuer: "Recherchekompetenz und kritischen Umgang mit Internetquellen; aktuelle Themen (z. B. Abstimmungsvorlagen).",
      stolpersteine: "Nicht zu einem reinen Abfragen von Fakten machen (sonst kein echtes WebQuest). Links vorher prüfen.",
      quellen: [{ werk: W, seite: "183–195 (Moser)" }], geschaetzt: ["dauer", "sprachanforderung", "min_lektionen"], geprueft: false
    }
    // Die eigene Methode «KI-Übungstutor» wurde auf Wunsch entfernt (noch nicht ausgearbeitet).
  ];
})();
