// Schullehrplan Allgemeinbildung ABZH, Kern 3, Ausgabe 2025
// Quelle: quellen/SLP2025_K3.pdf (oeffentlich). Lernziele, Schluesselbegriffe und Verknuepfungen woertlich.
// Seitenangaben = gedruckte Seitenzahl im SLP (PDF-Seite = gedruckte Seite + 2).
// lernfeld/lektionen = Angabe der Themenseite; Abweichungen zur Uebersicht S. 5 -> docs/pruefliste.txt
// zeitpunkt = aus Uebersicht S. 5 (Themenseiten nennen keinen Zeitpunkt).
// Wahlteil-Lernziele haben im SLP keine Nummer -> eigene Kennung SLPx-Wn.
// suk: Der Teil «Sprache und Kommunikation» (S. 19-22) ist ein mehrspaltiges Raster und laesst sich
//      nicht sauber extrahieren -> bewusst leer gelassen.
window.LEHRPLAENE = window.LEHRPLAENE || [];
window.LEHRPLAENE.push({
  id: "abzh-k3-2025",
  titel: "Schullehrplan Allgemeinbildung ABZH, Kern 3, Ausgabe 2025",
  schule: "Allgemeine Berufsschule Zürich",
  niveau: "Kern 3",
  ausgabe: "2025",
  quelle: "SLP2025_K3.pdf",
  themen: [
    {
      id: "SLP1",
      titel: "Lernen und Arbeiten",
      lernfeld: "Selbstorganisation",
      lektionen: 12,
      zeitpunkt: "1. und 2. Semester",
      seite: 7,
      leitidee: "Mit dem Eintritt in die Berufslehre beginnt für die Lernenden eine neue Lebensphase. Wichtige bisherige Erfahrungen sollen reflektiert werden, zugleich sollen sie sorgfältig in die berufliche Grundbildung eingeführt werden. Insbesondere stehen die Lernenden zum ersten Mal unter den Bestimmungen eines Arbeitsvertrags, der ihnen einerseits Rechte zugesteht, andererseits aber auch neue Pflichten abverlangt. Es ergeben sich Situationen, in denen sie mit ihrem Betrieb in Konflikt geraten. Die Lernenden sollen in solchen Fällen ihre rechtliche Lage einschätzen können, Konflikten angemessen begegnen und wissen, wo sie Hilfe finden.",
      unterthemen: [
        {
          titel: "Lehrvertrag",
          lernziele: [
            { nr: "3.1.1", text: "alle Angaben im Lehrvertrag erklären" },
            { nr: "3.1.2", text: "Lohnabrechnung kontrollieren und die Abzüge erklären" }
          ],
          schluesselbegriffe: ["Lehrbetrieb", "Lehrvertrag: Lohnabrechnung (Brutto-/ Nettolohn)", "Mittelschul- und Berufsbildungsamt", "Probezeit", "Sozialversicherungen (AHV, ALV, EO, IV, BU/ NBU, KTG)", "Vertragsparteien"],
          verknuepfung_ges_suk: ["Lehrverträge und Lohnabrechnungen vergleichen"]
        },
        {
          titel: "Rechtsgrundlagen",
          lernziele: [
            { nr: "3.1.3", text: "wichtige Begriffe des Personenrechts verstehen" },
            { nr: "3.1.4", text: "einfache Grundlagen des Vertragsrechts erklären" }
          ],
          schluesselbegriffe: ["beschränkte Handlungsfähigkeit", "Mündigkeit", "natürliche und juristische Personen", "Rechtsfähigkeit", "Rechtsgrundsätze", "Urteilsfähigkeit", "Vertragsformen", "Vertragsmängel", "ZBG/OR"],
          verknuepfung_ges_suk: ["Systematiken erarbeiten und in anschaulicher Weise festhalten"]
        },
        {
          titel: "Rechte und Pflichten",
          lernziele: [
            { nr: "3.1.5", text: "Rechte und Pflichten der Lehrvertragspartner aufzählen" },
            { nr: "3.1.6", text: "Rechtsfragen zur beruflichen Grundbildung unter Beizug relevanter Gesetzesartikel beantworten" }
          ],
          schluesselbegriffe: ["ArG", "BBG", "BBV", "BV", "OR"],
          verknuepfung_ges_suk: ["Gesetzestexte zum Lehrvertrag verstehen und auf konkrete Fälle anwenden", "junge Berufsleute in den Unterricht einladen für Referate und Gespräche"]
        },
        {
          titel: "Konflikte am Arbeitsplatz",
          lernziele: [
            { nr: "3.1.7", text: "Aufgaben des Berufsinspektors erklären" },
            { nr: "3.1.8", text: "anhand konkreter Fallbeispiele verschiedene Lösungsstrategien zur Beilegung von Arbeitskonflikten entwerfen" }
          ],
          schluesselbegriffe: ["Berufsinspektor", "schulische und ausserschulische Beratungsstellen"],
          verknuepfung_ges_suk: ["Konflikte am Arbeitsplatz durch Rollenspiele und/oder Soziogramme darstellen und analysieren"]
        },
        {
          titel: "Lern- und Arbeitstechnik",
          lernziele: [
            { nr: "3.1.9", text: "bisherige Lern-/Arbeitstechnik reflektieren" },
            { nr: "3.1.10", text: "neue Lernmethoden testen und Ergebnisse überprüfen" }
          ],
          schluesselbegriffe: ["gehirngerecht lernen", "Lernbiografie", "Lern- und Arbeitsstrategien", "Prüfungsvorbereitung und -verhalten"],
          verknuepfung_ges_suk: ["die eigene Lernumgebung analysieren", "MindMap mit generellen und persönlichen Tipps gestalten", "neue, insbesondere digitale Lernplattformen und -tools testen"]
        },
        {
          titel: "Schweizerisches Bildungssystem",
          lernziele: [
            { nr: "3.1.11", text: "Grundzüge des schweizerischen Bildungssystems erklären" },
            { nr: "3.1.12", text: "Stellung/Ansehen der Berufslehre in der Gesellschaft beurteilen" }
          ],
          schluesselbegriffe: ["Berufsmaturität", "BMS", "duale Berufsbildung", "Durchlässigkeit", "Fachhochschule", "ÜK"],
          verknuepfung_ges_suk: ["eine Übersicht über Weiterbildungsmöglichkeiten erstellen", "Medienberichte zur Berufslehre analysieren"]
        }
      ],
      wahlteil: [
        { titel: "Biografien", lernziele: [ { nr: "SLP1-W1", text: "sich mit eigener und fremden Biographien auseinandersetzen" } ] },
        { titel: "Lehrbetrieb", lernziele: [
          { nr: "SLP1-W2", text: "Organisation und Tätigkeiten im Lehrbetrieb vertiefter kennen lernen" },
          { nr: "SLP1-W3", text: "Mitarbeitende und Berufslaufbahnen näher kennen lernen" }
        ] }
      ]
    },
    {
      id: "SLP2",
      titel: "Mit Geld umgehen",
      lernfeld: "Selbstorganisation",
      lektionen: 12,
      zeitpunkt: "1. und 2. Semester",
      seite: 8,
      leitidee: "Die Lernenden verfügen neu über ein regelmässiges Einkommen. Dieser Lohn weckt Wünsche; mit dem Geld muss aber auch ein Teil der Lebenshaltungskosten bezahlt werden. Im Spannungsfeld zwischen den Wünschen einerseits und den zur Verfügung stehenden Mitteln andererseits ist eine sorgfältige finanzielle Planung hilfreich. Die Lernenden werden dazu ermutigt, ihr Konsumverhalten zu reflektieren. Überdies werden die Lernenden befähigt, Rechtsfragen zum Konsum mit Hilfe von Gesetzestexten zu bearbeiten.",
      unterthemen: [
        {
          titel: "Geld verwalten",
          lernziele: [
            { nr: "3.2.1", text: "ein persönliches Budget erstellen" },
            { nr: "3.2.2", text: "den finanziellen Beitrag zu den Lebenshaltungskosten beurteilen" }
          ],
          schluesselbegriffe: ["Budget", "Budgetposten: Einnahmen, Ausgaben", "feste/veränderliche Verpflichtungen", "Rückstellungen"],
          verknuepfung_ges_suk: ["ein Standardbudget mit dem persönlichen Budget vergleichen", "Kaufwünsche beschreiben und aufzeigen"]
        },
        {
          titel: "Finanzierung und Kaufverträge",
          lernziele: [
            { nr: "3.2.3", text: "Finanzierungsmöglichkeiten für die Konsumwünsche prüfen und deren Risiken abschätzen" },
            { nr: "3.2.4", text: "den Ablauf eines Kaufvertrags erklären und die Rechte und Pflichten der Vertragsparteien nennen" },
            { nr: "3.2.5", text: "Chancen und Risiken des Online-Kaufs kennen lernen", hinweis: "Nummer 3.2.5 kommt im SLP zweimal vor" }
          ],
          schluesselbegriffe: ["beschränkte Handlungsfähigkeit", "Mündigkeit", "natürliche und juristische Personen", "Rechtsfähigkeit", "Rechtsgrundsätze", "Urteilsfähigkeit", "Vertragsformen", "Vertragsmängel", "ZBG/OR", "Barkauf", "Debitkarte", "Eigenfinanzierung", "Fremdfinanzierung (Vergleich Preis/Leistung)", "Kaufvertrag (Anfrage, Offerte, Bestellung)", "Kaufvertragsarten", "Konsumkreditgesetz (KKG)", "Kreditkarte", "Kreditkauf", "Leasing (Raten, Restwert, Vollkasko)", "Leasingnehmer", "Leasinggeber", "Schuldenfalle", "Online-Kauf"],
          verknuepfung_ges_suk: ["die Kosten eines geleasten Autos im Rahmen eines Budgets für junge Erwachsene berechnen", "Vor- und Nachteile verschiedener Kauf- und Finanzierungsarten präsentieren", "Rechtsfragen zu Kaufverträgen mit Hilfe von OR und KKG beantworten"]
        },
        {
          titel: "Konsumentenschutz",
          lernziele: [
            { nr: "3.2.5", text: "die Ziele und Aufgaben von Konsumentenschutzorganisationen erklären", hinweis: "Nummer 3.2.5 kommt im SLP zweimal vor" },
            { nr: "3.2.6", text: "den Nutzen von Labels für den persönlichen Konsum und für Unternehmen erklären" }
          ],
          schluesselbegriffe: ["Konsumentenschutz", "Konsumentenschutzorganisationen", "Ökobilanz", "zertifiziertes Label"],
          verknuepfung_ges_suk: ["aufgrund von Informationen des Konsumentenschutzes alltägliche Produkte vergleichen", "Label für ausgewählte Güter vergleichen", "Steckbriefe für Label entwerfen und präsentieren"]
        }
      ],
      wahlteil: [
        { titel: "Werbung", lernziele: [ { nr: "SLP2-W1", text: "Werbebotschaften beschreiben und analysieren; wie Werbung das Kaufverhalten beeinflusst" } ] },
        { titel: "Verschuldung", lernziele: [ { nr: "SLP2-W2", text: "das eigene Konsumverhalten mit demjenigen jener vergleichen; die in die Schuldenfalle tappen" } ] }
      ]
    },
    {
      id: "SLP3",
      titel: "Mitreden in der Politik",
      lernfeld: "Selbstorganisation",
      lektionen: 18,
      zeitpunkt: "1. und 2. Semester",
      seite: 9,
      leitidee: "Die Lernenden sollen darin bestärkt werden, ihre politischen Rechte in Zukunft wahrzunehmen. Sie sollen befähigt werden, ihre Meinung zu politischen Themen zu äussern und zu begründen. Im Unterricht werden die Standpunkte der wichtigsten Parteien der Schweiz und die zugrundeliegenden politischen Grundhaltungen vermittelt. Es wird auf das aktuelle politische Geschehen eingegangen, damit die Lernenden fundiert eigene Wahl- und Abstimmungsentscheidungen treffen können.",
      unterthemen: [
        {
          titel: "Politische Grundhaltungen",
          lernziele: [
            { nr: "3.3.1", text: "die persönliche Meinung zu einem kontroversen politischen Thema äussern und begründen" },
            { nr: "3.3.2", text: "elementare politische Grundhaltungen erklären" },
            { nr: "3.3.3", text: "die wichtigsten Positionen der grossen Parteien unterscheiden" }
          ],
          schluesselbegriffe: ["Diskriminierung", "Ideologie (bürgerlich, christlich, demokratisch, konservativ, liberal, links, ökologisch, patriotisch, progressiv, rechts, repressiv, sozial, sozialistisch)", "Kompromiss", "Nationalismus", "Opposition", "Partei (Mitte, FDP, GLP, GP, SP, SVP)", "Politik", "Rechtsgleichheit"],
          verknuepfung_ges_suk: ["Informationen und Argumente aus verschiedenen Quellen zu politischen Themen zusammenstellen", "Parlamentsdebatten verfolgen; Argumente zusammenfassen und politischen Grundhaltungen zuordnen", "Diskussionen zu politischen Themen in der Klasse veranstalten"]
        },
        {
          titel: "Abstimmen und Wählen",
          lernziele: [
            { nr: "3.3.4", text: "zwischen Abstimmen und Wählen unterscheiden" },
            { nr: "3.3.5", text: "die demokratischen Instrumente Referendum und Initiative erklären" }
          ],
          schluesselbegriffe: ["Bundesgesetz", "Bundesverfassung", "Kandidat", "kumulieren", "Listenverbindung", "Majorz", "Mehr (absolutes, relatives)", "panaschieren", "politische Rechte", "Proporz", "Referendum (fakultatives, obligatorisches)", "Ständemehr", "Stimmbeteiligung", "Volksinitiative", "Volksmehr", "Wahlbeteiligung", "Wahlkampf", "Wahlrecht (aktives, passives)"],
          verknuepfung_ges_suk: ["Initiativ- und Referendumstexte analysieren", "sich mit aktuellen Abstimmungsvorlagen auseinandersetzen und in der Klasse diskutieren", "Abstimmungsplakate während laufenden Kampagnen interpretieren"]
        },
        {
          titel: "Die Rolle der Medien",
          lernziele: [
            { nr: "3.3.6", text: "die Rolle der Medien im Meinungsbildungsprozess beurteilen" }
          ],
          schluesselbegriffe: ["Blogs", "Information", "Kritik", "Massenmedien", "Meinungsbildung", "Meinungspluralismus", "öffentliche Meinung", "Öffentlichkeit", "Social Media", "vierte Gewalt im Staat"],
          verknuepfung_ges_suk: ["Beiträge und Kommentare in Medien analysieren und vergleichen", "eigene Kommentare verfassen"]
        }
      ],
      wahlteil: [
        { titel: "Smartspider", lernziele: [ { nr: "SLP3-W1", text: "die eigene politische Meinung mit Hilfe von Smartspider verorten" } ] },
        { titel: "Verbände", lernziele: [ { nr: "SLP3-W2", text: "die Bedeutung von Verbänden für die Demokratie erklären" } ] }
      ]
    },
    {
      id: "SLP4",
      titel: "Auf dem Markt",
      lernfeld: "Wirtschaft und Umwelt",
      lektionen: 12,
      zeitpunkt: "1. und 2. Semester",
      seite: 10,
      leitidee: "Die Lernenden sind auf dem Markt einerseits Konsumenten. Dabei stehen ihnen begrenzte Mittel zur Befriedigung unterschiedlicher Bedürfnisse zur Verfügung. Andererseits sind sie als Arbeitnehmer dem Zwang zu stetig wachsender Produktivität ausgesetzt. Die Lernenden sollen die Mechanismen der Marktwirtschaft kennen und ihre eigene Position beschreiben können.",
      unterthemen: [
        {
          titel: "Markt",
          lernziele: [
            { nr: "3.4.1", text: "verschiedene Bedürfnisarten unterscheiden" },
            { nr: "3.4.2", text: "Güter in verschiedene Gruppen einteilen" },
            { nr: "3.4.3", text: "die Preisbildung anhand von Beispielen erklären" }
          ],
          schluesselbegriffe: ["Angebot", "Bedürfnispyramide nach Maslow", "Dienstleistungen", "freie Güter", "Grund- und Wahlbedürfnisse", "Individual- und Kollektivbedürfnisse", "Knappheit", "Konsumgüter", "Marktpreis", "Nachfrage", "Produktivgüter", "wirtschaftliche Güter"],
          verknuepfung_ges_suk: ["Interviews zu Bedürfnissen führen"]
        },
        {
          titel: "Produktionsfaktoren / Wirtschaftssektoren",
          lernziele: [
            { nr: "3.4.4", text: "die Produktionsfaktoren in einer arbeitsteiligen Wirtschaft beschreiben" },
            { nr: "3.4.5", text: "berufliche Tätigkeiten den drei Wirtschaftssektoren zuordnen" }
          ],
          schluesselbegriffe: ["Automatisierung", "Dienstleistung", "Industrie", "Produktionsfaktoren (Boden, Arbeit, Kapital, Wissen, Umwelt)", "Produktivität, Rationalisierung", "Strukturwandel", "Urproduktion"],
          verknuepfung_ges_suk: ["Produktionsfaktoren im eigenen Betrieb herausarbeiten und in einer Infografik darstellen"]
        },
        {
          titel: "Wirtschaftskreislauf",
          lernziele: [
            { nr: "3.4.6", text: "den einfachen und den erweiterten Wirtschaftskreislauf beschreiben" }
          ],
          schluesselbegriffe: ["Einkommen (Löhne, Zinsen, Grundrenten)", "Ersparnisse", "Export", "Import", "Kredite", "Steuern", "Subventionen", "Wirtschaftssubjekte (Produzent, Konsument, Staat, Bank, Ausland)"],
          verknuepfung_ges_suk: ["Wirtschaftskreislauf mit verschiedenen Hilfsmitteln darstellen"]
        },
        {
          titel: "Volkswirtschaftslehre",
          lernziele: [
            { nr: "3.4.7", text: "die Zusammensetzung und die Grenzen des BIP erklären" },
            { nr: "3.4.8", text: "die Verteilung des Volkseinkommens anhand einer Lorenzkurve aufzeigen" }
          ],
          schluesselbegriffe: ["Bruttoinlandprodukt BIP", "Volkseinkommen VE"],
          verknuepfung_ges_suk: ["Entwicklung des BIP recherchieren und darstellen"]
        }
      ],
      wahlteil: [
        { titel: "Konjunktur", lernziele: [ { nr: "SLP4-W1", text: "den Konjunkturverlauf graphisch darstellen" } ] },
        { titel: "Mein Betrieb auf dem Markt", lernziele: [ { nr: "SLP4-W2", text: "die Bedeutung meines Betriebs auf dem Markt darstellen" } ] },
        { titel: "Strukturwandel", lernziele: [ { nr: "SLP4-W3", text: "das Phänomen des Strukturwandels anhand von Beispielen aus meiner Branche erläutern" } ] },
        { titel: "Wirtschaftsordnungen", lernziele: [ { nr: "SLP4-W4", text: "Verschiedene Wirtschaftsordnungen unterscheiden und ihre historische Entwicklung aufzeigen" } ] }
      ]
    },
    {
      id: "SLP5",
      titel: "Umweltverträglich handeln",
      lernfeld: "Wirtschaft und Umwelt",
      lektionen: 18,
      zeitpunkt: "3. und 4. Semester",
      seite: 11,
      leitidee: "Die Lernenden erfahren aus eigener Anschauung und aus den Medien, dass die Umwelt unter den menschlichen Einflüssen leidet. Die Folgen der exzessiven Nutzung von Energie und anderen Ressourcen sind schwer abzuschätzen und stellen ein grosses Risiko für die Zukunft unserer Erde dar. Es ist unbestritten, dass die Lebens- und Wirtschaftsweisen der Menschen in Zukunft umweltverträglicher gestaltet werden müssen. Die Lernenden sollen einerseits ihre eigenen Handlungsmöglichkeiten wahrnehmen können, andererseits auch die verschiedenen Ansätze in Wissenschaft und Politik zur Begrenzung der Schäden an unserer Umwelt verstehen.",
      unterthemen: [
        {
          titel: "Klimawandel",
          lernziele: [
            { nr: "3.5.1", text: "den Zusammenhang zwischen Treibhausgasen und Klimawandel beschreiben" },
            { nr: "3.5.2", text: "die Folgen des Klimawandels erklären" }
          ],
          schluesselbegriffe: ["CO²", "Klima", "Nachhaltigkeit", "Treibhauseffekt", "Treibhausgas"],
          verknuepfung_ges_suk: ["Sachtexte und Video zu Treibhausgasen und Klimawandel kommentieren und Lösungsvorschläge beurteilen", "Diagramme zum Thema interpretieren und analysieren"]
        },
        {
          titel: "Konsum und Energieverbrauch",
          lernziele: [
            { nr: "3.5.3", text: "das eigene Konsumverhalten analysieren" }
          ],
          schluesselbegriffe: ["graue Energie", "ökologischer Fussabdruck"],
          verknuepfung_ges_suk: ["den eigenen ökologischen Fussabdruck berechnen und reflektieren", "Unterschiede sowohl weltweit als auch innerhalb der Klasse und der Schweiz darstellen"]
        },
        {
          titel: "Nachhaltigkeit",
          lernziele: [
            { nr: "3.5.4", text: "wichtige Energieträger nennen und diese auf ihre Nachhaltigkeit prüfen" },
            { nr: "3.5.5", text: "Ideen für umweltverträgliches Handeln entwickeln" }
          ],
          schluesselbegriffe: ["Energieträger", "Nachhaltigkeit"],
          verknuepfung_ges_suk: ["Vor- und Nachteile verschiedener Energieträger zusammenstellen", "Grafiken zum Wachstum/zum Anteil nachhaltiger Energieträger in umliegenden Ländern analysieren", "in einem Experiment nachhaltiges Handeln prüfen"]
        }
      ],
      wahlteil: [
        { titel: "Mobilität", lernziele: [ { nr: "SLP5-W1", text: "verschiedene Antriebssysteme von Fahrzeugen vergleichen" } ] },
        { titel: "Ökolabels", lernziele: [ { nr: "SLP5-W2", text: "Umweltlabels vergleichen" } ] }
      ]
    },
    {
      id: "SLP6",
      titel: "Staatsaufbau und Politik",
      lernfeld: "Politik und Soziales",
      lektionen: 18,
      zeitpunkt: "3. und 4. Semester",
      seite: 12,
      leitidee: "Grundrechte, Gewaltenteilung und Demokratie sind notwendige Elemente jedes Rechtsstaates. Die Lernenden kennen die Organisation des Staates mit seinen verschiedenen Organen auf allen Stufen. Sie verstehen den Staatsaufbau und den Gesetzgebungsprozess der Schweiz.",
      unterthemen: [
        {
          titel: "Aufgaben und Aufbau des Staates",
          lernziele: [
            { nr: "3.6.1", text: "die wichtigsten Aufgabenbereiche des Staates beschreiben" },
            { nr: "3.6.2", text: "den Gesetzgebungsprozess in der Schweiz auf Ebene Bund beschreiben" },
            { nr: "3.6.3", text: "die Bedeutung der Gewaltenteilung erklären" }
          ],
          schluesselbegriffe: ["Bundesgericht", "Bundesrat", "Bundesverwaltung", "Gesetzgebung", "Gewaltenteilung (Legislative, Exekutive, Judikative)", "Kollegialitätsprinzip", "Kommission", "Konkordanz", "Lobby", "Nationalrat", "Parlament", "Rechtsprechung", "Regierung", "Ständerat", "Vernehmlassung"],
          verknuepfung_ges_suk: ["Grafiken zu Aufgabenbereichen des Bundes analysieren", "den Gesetzgebungsprozess in einem Flussdiagramm darstellen", "Aufgaben der drei Gewalten in einer Tabelle festhalten", "Einfluss der vierten Gewalt analysieren vergleichen"]
        },
        {
          titel: "Formen des Staates und der Regierung",
          lernziele: [
            { nr: "3.6.4", text: "die Unterschiede zwischen der direkten, halbdirekten und indirekten Demokratie aufzeigen" },
            { nr: "3.6.5", text: "verschiedene Staats- und Regierungsformen beschreiben" }
          ],
          schluesselbegriffe: ["Bundesstaat", "Demokratie", "Diktatur", "Einheitsstaat", "Föderalismus", "Zentralismus"],
          verknuepfung_ges_suk: ["an aktuellen Beispielen die Unterschiede zwischen den Staatsformen herausarbeiten", "reale Konsequenzen von Diktatur anhand aktueller Beispiele studieren und kommentieren", "Diktaturopfer/-verfolgte in den Unterricht einladen oder interviewen"]
        }
      ],
      wahlteil: [
        { titel: "Gemeindeporträt", lernziele: [ { nr: "SLP6-W1", text: "Die eigene Wohngemeinde vorstellen" } ] }
      ]
    },
    {
      id: "SLP7",
      titel: "Steuern zahlen",
      lernfeld: "Selbstorganisation",
      lektionen: 18,
      zeitpunkt: "3. und 4. Semester",
      seite: 13,
      leitidee: "Zur Erfüllung seiner Aufgaben ist der Staat auf Einnahmen angewiesen, die grösstenteils aus Steuern bestehen. Als Konsumenten entrichten die Lernenden schon seit längerer Zeit, meist ohne sich dessen bewusst zu sein, solche Steuern. Mit 18 Jahren müssen sie zudem eine eigene Steuererklärung einreichen. Die Lernenden sollen fähig sein, die Gründe für unterschiedliche Steuerbelastungen zu verstehen und ihre Steuererklärung auszufüllen.",
      unterthemen: [
        {
          titel: "Steuersystem der Schweiz",
          lernziele: [
            { nr: "3.7.1", text: "die wichtigsten Einnahmen und Ausgaben des Staates aufzeigen" },
            { nr: "3.7.2", text: "direkte und indirekte Steuern unterscheiden" },
            { nr: "3.7.3", text: "zwischen Steuern und Gebühren unterscheiden" },
            { nr: "3.7.4", text: "die Auswirkung unterschiedlicher Besteuerungssysteme beurteilen" },
            { nr: "3.7.5", text: "die Vor- und Nachteile des Steuerwettbewerbs unter Kantonen und Gemeinden erklären" }
          ],
          schluesselbegriffe: ["CO²-Abgabe", "Direkte Bundessteuer", "Einkommenssteuer", "Finanzhaushalt", "Finanzausgleich", "Flat Tax", "Lenkungsabgaben", "Mehrwertsteuer", "Pauschalbesteuerung", "progressiver Steuersatz", "Staatsbudget", "Vermögenssteuer", "Verrechnungssteuer", "Zölle"],
          verknuepfung_ges_suk: ["Diagramme zu Einnahmen und Ausgaben analysieren/erstellen", "den Begriff der «Steuergerechtigkeit» erörtern", "Medienberichte zu Steuerthemen kommentieren"]
        },
        {
          titel: "Eigene Steuererklärung",
          lernziele: [
            { nr: "3.7.6", text: "die eigene Steuererklärung ausfüllen und die eigenen Steuern berechnen" }
          ],
          schluesselbegriffe: ["Berufsauslagen", "Fristerstreckung", "Lohnausweis", "steuerbares Einkommen", "Steuerfuss", "Steuersatz", "Stundung", "Wertschriftenverzeichnis"],
          verknuepfung_ges_suk: ["Unterlagen zum Ausfüllen der Steuererklärung beschaffen", "die zu erwartenden Steuern berechnen", "Fristerstreckungs- und Stundungsgesuche verfassen"]
        }
      ],
      wahlteil: [
        { titel: "Staatsverschuldung", lernziele: [ { nr: "SLP7-W1", text: "Ursachen und Folgen der Staatsverschuldung beurteilen" } ] },
        { titel: "Steuerflucht", lernziele: [ { nr: "SLP7-W2", text: "die Problematik der Steuerflucht/der Steuerhinterziehung für das betroffene Land verstehen" } ] }
      ]
    },
    {
      id: "SLP8",
      titel: "Globale Herausforderungen",
      lernfeld: "Wirtschaft und Umwelt",
      lektionen: 18,
      zeitpunkt: "5. und 6. Semester",
      seite: 14,
      leitidee: "Die Schweizer Gesellschaft ist global vernetzt. Als Konsumenten profitieren wir von der Globalisierung, beispielsweise in Form von Billigreisen oder preisgünstigen Gütern aus Asien. Mit unserem Konsumverhalten tragen wir auch eine Verantwortung für die Umwelt und sozialverträgliche Arbeitsbedingungen an den Produktionsstandorten. Migranten haben Kultur und Wirtschaft in unserem Land mitgeprägt. Die Lernenden analysieren die kulturelle Vielfalt der Schweiz und nehmen diese auch als Bereicherung wahr.",
      unterthemen: [
        {
          titel: "Migration und Kultur",
          lernziele: [
            { nr: "3.8.1", text: "verschiedene Gründe für Migration unterscheiden" },
            { nr: "3.8.2", text: "Migrations- und Flüchtlingsströme beschreiben" },
            { nr: "3.8.3", text: "Entwicklung der Schweizer Bevölkerung seit 1800 beschreiben" },
            { nr: "3.8.4", text: "Ziele der Schweizer Migrationspolitik erklären" }
          ],
          schluesselbegriffe: ["Assimilation und Integration", "Asyl (Asylgesetz, Flüchtlinge, Konflikte, Vertriebene)", "Bevölkerung mit Migrationshintergrund", "Migrant", "Migration", "Nettozuwanderung", "Nord-Süd-Gefälle", "Push- und Pullfaktoren"],
          verknuepfung_ges_suk: ["die Biografie eines Migranten/einer Migrantin oder eines Flüchtlings analysieren", "Grafiken zu den Migrationsströmen verstehen", "den Einfluss von Migration und Globalisierung auf die Kultur der Schweiz aufzeigen", "Vorstellungen von gelungener Integration diskutieren"]
        },
        {
          titel: "Globalisierung und Wirtschaft",
          lernziele: [
            { nr: "3.8.5", text: "die Grundlagen der wirtschaftlichen Globalisierung erklären" },
            { nr: "3.8.6", text: "aktuelle Einflüsse der Globalisierung auf die Schweizer Wirtschaft analysieren" },
            { nr: "3.8.7", text: "Gewinner und Verlierer der wirtschaftlichen Globalisierung benennen" }
          ],
          schluesselbegriffe: ["Auslagerung", "Globalisierung", "internationale Arbeitsteilung", "Internet", "Multinationale Unternehmen", "Subventionen", "Welthandel", "WTO", "Zölle"],
          verknuepfung_ges_suk: ["den eigenen Konsum (z. B. Ernährung, Kleidung, Handy, Ferienreisen) beschreiben", "Arbeitsbedingungen in verschiedenen Ländern vergleichen"]
        },
        {
          titel: "Globalisierung und Umwelt",
          lernziele: [
            { nr: "3.8.8", text: "Auswirkungen der Globalisierung auf die Umwelt beschreiben" }
          ],
          schluesselbegriffe: ["Agenda 2030", "Dreieck der Nachhaltigkeit", "internationale Klimapolitik"],
          verknuepfung_ges_suk: ["die Umsetzung der Ziele der Agenda 2030 im eigenen Alltag beschreiben", "Texte der internationalen Klimakonferenzen analysieren"]
        }
      ],
      wahlteil: [
        { titel: "Digitalisierung", lernziele: [
          { nr: "SLP8-W1", text: "Bedeutung und Auswirkung der Digitalisierung analysieren" },
          { nr: "SLP8-W2", text: "Folgen der Digitalisierung auf den eigenen Beruf analysieren" }
        ] },
        { titel: "Bevölkerungswachstum", lernziele: [
          { nr: "SLP8-W3", text: "Szenarien kennen" },
          { nr: "SLP8-W4", text: "Auswirkungen beschreiben und beurteilen" }
        ] }
      ]
    },
    {
      id: "SLP9",
      titel: "Die Schweiz in der Welt",
      lernfeld: "Politik und Soziales",
      lektionen: 18,
      zeitpunkt: "5. und 6. Semester",
      seite: 15,
      leitidee: "An vielen Orten der Welt sind kriegsartige Zustände sowie Verletzungen der Menschenrechte an der Tagesordnung. Die Lernenden sollen die Bemühungen der UNO für die Durchsetzung von Frieden und Menschenrechten kennen und beispielhaft erklären. Sie sollen die Anliegen der EU kennen und die Position der Schweiz gegenüber der EU und im internationalen Umfeld erörtern.",
      unterthemen: [
        {
          titel: "Menschenrechte",
          lernziele: [
            { nr: "3.9.1", text: "die Ziele und Inhalte der Allgemeinen Erklärung der Menschenrechte erklären" },
            { nr: "3.9.2", text: "Verfahren und Bedeutung der EMRK analysieren" }
          ],
          schluesselbegriffe: ["Allgemeine Erklärung der Menschenrechte", "Bundesverfassung", "EMRK", "Europäischer Gerichtshof für Menschenrechte", "Grundrechte", "Völkerrecht", "Willkür"],
          verknuepfung_ges_suk: ["eine Kurzfassung der Menschenrechtserklärung in jugendgemässer Sprache verfassen"]
        },
        {
          titel: "Internationale Organisationen",
          lernziele: [
            { nr: "3.9.3", text: "die Ziele und den Aufbau der UNO beschreiben" },
            { nr: "3.9.4", text: "Ziele und Aktivitäten internationaler Organisationen erklären/NGO" }
          ],
          schluesselbegriffe: ["AI", "Blauhelme", "Europarat", "friedenserhaltende Einsätze", "Greenpeace", "IKRK", "Internationaler Strafgerichtshof", "Handelsembargo", "Médecines sans frontières", "NGO", "UN-Charta", "UN-Generalsekretär", "UN-Generalversammlung", "Resolution", "Sicherheitsrat", "Vetorecht", "WTO", "WWF"],
          verknuepfung_ges_suk: ["ein Mindmap über Ziele und Organisation der UNO erstellen", "zu einem Videobeitrag Notizen machen und einen Kommentar verfassen", "über die Aktivität einer internationalen Organisation recherchieren und die Ergebnisse in einem Kurzvortrag präsentieren"]
        },
        {
          titel: "EU und Bilaterale",
          lernziele: [
            { nr: "3.9.5", text: "die Entstehung und Entwicklung der EU bis heute beschreiben" },
            { nr: "3.9.6", text: "die aktuelle Beziehung der Schweiz zur EU erklären" },
            { nr: "3.9.7", text: "Organisation und Aufbau der EU beschreiben" }
          ],
          schluesselbegriffe: ["Bilaterale Verträge", "Binnenmarkt", "EG", "EGKS", "EFTA", "EU", "Euro", "EWG", "EWR", "4 Freiheiten", "Osterweiterung", "Kommission", "Ministerrat", "Parlament", "Rat der EU"],
          verknuepfung_ges_suk: ["ein Zeitablaufdiagramm zur Geschichte der EU erstellen", "die Mitgliedstaaten der EU und der EFTA auf einer Europakarte einzeichnen", "Medienberichte analysieren und kommentieren", "Aufgaben den Organen zuordnen"]
        }
      ],
      wahlteil: [
        { titel: "UNESCO und Welterbe", lernziele: [ { nr: "SLP9-W1", text: "sich mit ausgewählten Denkmälern des UNESCO-Welterbes auseinandersetzen" } ] },
        { titel: "Entwicklungszusammenarbeit", lernziele: [ { nr: "SLP9-W2", text: "die Entwicklungszusammenarbeit an Projekten aufzeigen" } ] }
      ]
    },
    {
      id: "SLP10",
      titel: "Wohnen und Zusammenleben",
      lernfeld: "Selbstorganisation",
      lektionen: 12,
      zeitpunkt: "5. und 6. Semester",
      seite: 16,
      leitidee: "Viele Lernende planen den Auszug aus dem Elternhaus, wollen eigene Wohnungen mieten und diese zum Teil mit Freunden oder Partnern teilen. Sie leben teilweise in festen Paarbeziehungen und denken daran, später eine Familie zu gründen. Sie sollen fähig sein, eine Wohnung zu finden und sich als Mieter in Konfliktfällen richtig zu verhalten. Als Partner in Paarbeziehungen sollen sie die entsprechenden rechtlichen Bestimmungen kennen und sich ihrer Rolle bewusst sein.",
      unterthemen: [
        {
          titel: "Wohnungssuche",
          lernziele: [
            { nr: "3.10.1", text: "Situation auf dem Wohnungsmarkt bezüglich Angebot und Nachfrage klären" },
            { nr: "3.10.2", text: "verschiedene Möglichkeiten für die Wohnungssuche aufzählen" }
          ],
          schluesselbegriffe: ["Mieter, Vermieter", "Verwaltung", "Wohnungsbesichtigung"],
          verknuepfung_ges_suk: ["eigene Traumwohnung beschreiben", "sich für eine Wohnung bewerben"]
        },
        {
          titel: "Wohnkultur",
          lernziele: [
            { nr: "3.10.3", text: "verschiedene Wohnformen vergleichen" }
          ],
          schluesselbegriffe: ["Familienhaushalt", "Paarhaushalt", "Singlehaushalt", "Wohngemeinschaft"],
          verknuepfung_ges_suk: ["Übersicht über Vor- und Nachteile verschiedener Wohnformen erstellen"]
        },
        {
          titel: "Wohnungsmiete",
          lernziele: [
            { nr: "3.10.4", text: "gesetzliche Bestimmungen des Mietrechts anwenden" }
          ],
          schluesselbegriffe: ["Akontozahlung", "Betriebskosten", "Erstreckung", "Heizkostenabrechnung", "Hypothekarzins", "Kaution", "Kündigungsfristen", "Mängelliste", "Mietvertrag", "indexierter Mietzins", "Mietzinserhöhung", "Nachmieter", "Nebenkosten", "Referenzzinssatz", "Rückgabeprotokoll", "Schlichtungsbehörde", "Sorgfaltspflicht", "Untermiete"],
          verknuepfung_ges_suk: ["Rechtsfälle zum Mietrecht lösen"]
        },
        {
          titel: "Partnerschaft und Familienleben",
          lernziele: [
            { nr: "3.10.5", text: "rechtliche Bestimmungen zum Zusammenleben verstehen" }
          ],
          schluesselbegriffe: ["Ehe", "eingetragene Partnerschaft", "Konkubinat", "Patchwork-Familie", "Sorgerecht", "Scheidung"],
          verknuepfung_ges_suk: ["Rechtsfälle zum Ehe- und Familienrecht lösen"]
        },
        {
          titel: "Rollenbilder",
          lernziele: [
            { nr: "3.10.6", text: "Den Sexismus in den Medien beschreiben" },
            { nr: "3.10.7", text: "Rollenerwartungen an Mann und Frau reflektieren" }
          ],
          schluesselbegriffe: ["Emanzipation", "Feminismus", "Gender", "Geschlechterrolle", "Gleichberechtigung", "Machismo", "Sexismus"],
          verknuepfung_ges_suk: ["ein Plakat zum Thema Sexismus in den Medien gestalten", "einen Dialog am Küchentisch schreiben"]
        }
      ],
      wahlteil: [
        { titel: "Partnerschaft und Familienleben", lernziele: [ { nr: "SLP10-W1", text: "die wichtigsten Veränderungen des Zusammenlebens der letzten 100 Jahre darstellen" } ] },
        { titel: "Geschlechterrollen in verschiedenen Kulturen", lernziele: [ { nr: "SLP10-W2", text: "Geschlechterrollen in verschiedenen Kulturen vergleichen" } ] },
        { titel: "Wohnkultur", lernziele: [ { nr: "SLP10-W3", text: "die Geschichte von Alltagsgegenständen erkunden" } ] }
      ]
    },
    {
      id: "SLP11",
      titel: "Versichern und Vorsorgen",
      lernfeld: "Selbstorganisation",
      lektionen: 12,
      zeitpunkt: "5. und 6. Semester",
      seite: 17,
      leitidee: "Die Absicherung unterschiedlicher Risiken beansprucht das Budget. Einzelne Kosten tragen Lernende bereits selber, wie zum Beispiel Sozialversicherungsabzüge via ihren Arbeitserwerb. Weitere Versicherungsprämien werden sie in näherer oder fernerer Zukunft zusätzlich bezahlen müssen. Die Lernenden sollen das Funktionsprinzip der Versicherungen sowie deren Leistungen kennen und das System der Altersvorsorge in der Schweiz verstehen.",
      unterthemen: [
        {
          titel: "Versicherungen allgemein",
          lernziele: [
            { nr: "3.11.1", text: "den Grundgedanken des Versicherungswesens erklären und anhand von Beispielen aus dem Alltag erläutern" }
          ],
          schluesselbegriffe: ["Leistung", "Police", "Prämie", "Regress", "Selbstbehalt", "Solidaritätsprinzip"],
          verknuepfung_ges_suk: ["die Bedeutung von Versicherungen reflektieren"]
        },
        {
          titel: "Krankenversicherung",
          lernziele: [
            { nr: "3.11.2", text: "den Leistungsumfang der Grundversicherung beschreiben" },
            { nr: "3.11.3", text: "Sparmöglichkeiten vergleichen" },
            { nr: "3.11.4", text: "die Zweckmässigkeit von Zusatzversicherungen abschätzen" }
          ],
          schluesselbegriffe: ["Alternativmedizin", "Franchise", "Grundversicherung", "Hausarztmodell", "HMO", "Krankentaggeldversicherung", "Leistungen der Krankenversicherung", "Obligatorium der Krankenversicherung", "Prämienverbilligung", "Sistierung der Unfalldeckung", "Zusatzversicherung"],
          verknuepfung_ges_suk: ["die eigene Police analysieren", "Prämienvergleiche anstellen", "Sparmöglichkeiten berechnen"]
        },
        {
          titel: "Unfallversicherung",
          lernziele: [
            { nr: "3.11.5", text: "den Begriff «Unfall» definieren" },
            { nr: "3.11.6", text: "Leistungen der Unfallversicherung erklären" }
          ],
          schluesselbegriffe: ["Behandlung", "Berufskrankheit", "Berufsunfall", "Nichtberufsunfall", "Obligatorium der Unfallversicherung", "Rente", "SUVA", "Taggeld"],
          verknuepfung_ges_suk: ["den Ablauf eines Versicherungsfalls erklären", "Unfallereignisse protokollieren", "einen Werbespot für eine Versicherung schreiben"]
        },
        {
          titel: "Haftpflichtversicherung",
          lernziele: [
            { nr: "3.11.7", text: "mit Beispielen verschiedene Arten von Haftung erklären" }
          ],
          schluesselbegriffe: ["Haftpflicht", "Haftung", "Kausalhaftung", "Motorfahrzeughaftpflichtversicherung", "Privathaftpflichtversicherung", "Verschuldenshaftung"],
          verknuepfung_ges_suk: ["Schadensmitteilungen verfassen"]
        },
        {
          titel: "Sozialversicherungen",
          lernziele: [
            { nr: "3.11.8", text: "das Sozialversicherungssystem der Schweiz erklären" },
            { nr: "3.11.9", text: "das Drei-Säulen-Prinzip der Altersvorsorge erklären" },
            { nr: "3.11.10", text: "die Absicherung einer allfälligen Arbeitslosigkeit beschreiben" }
          ],
          schluesselbegriffe: ["AHV", "Arbeitslosenversicherung", "Berufliche Vorsorge", "Dritte Säule", "EO", "IV", "Sozialversicherung"],
          verknuepfung_ges_suk: ["Diagramme analysieren", "Zukunftsszenarien entwickeln"]
        }
      ],
      wahlteil: [
        { titel: "Sachversicherungen im Haushalt", lernziele: [ { nr: "SLP11-W1", text: "erklären, welche Sachversicherungen welche Risiken abdecken" } ] },
        { titel: "Autoversicherungen", lernziele: [ { nr: "SLP11-W2", text: "die verschiedenen Autoversicherungen kennen und ihre Zweckmässigkeit beurteilen" } ] }
      ]
    },
    {
      id: "SLP12",
      titel: "Bewerben und Arbeiten",
      lernfeld: "Selbstorganisation",
      lektionen: 18,
      zeitpunkt: "8. Semester",
      seite: 18,
      leitidee: "Die Lernenden stehen unmittelbar vor dem Ende der beruflichen Grundbildung. Sie werden erneut mit den Chancen und Schwierigkeiten von Zukunftsplanung und Arbeitssuche konfrontiert. Viele schliessen in naher Zukunft neue Arbeitsverträge ab oder beginnen eine Weiterbildung. Die Lernenden sollen am Ende ihrer Ausbildung eine Standortbestimmung durchführen, sich auf dem Arbeitsmarkt orientieren und sich für eine Arbeitsstelle bewerben können. Ebenfalls sollen sie arbeitsrechtliche Konfliktfälle beurteilen können.",
      unterthemen: [
        {
          titel: "EAV",
          lernziele: [
            { nr: "3.12.1", text: "wesentliche Rechte und Pflichten von Arbeitgebenden und Arbeitnehmenden beschreiben" },
            { nr: "3.12.2", text: "die Bestandteile eines Arbeitszeugnisses kennen und Zeugnisse interpretieren" }
          ],
          schluesselbegriffe: ["Arbeitsbestätigung", "Arbeitsgesetz", "Arbeitszeugnis", "Einzelarbeitsvertrag", "Haftung", "Konkurrenzverbot", "Kündigung zur Unzeit", "missbräuchliche Kündigung", "Probezeit", "Sperrfristen", "Überstunden", "Überzeit"],
          verknuepfung_ges_suk: ["Rechtsfälle zum Einzelarbeitsvertrag bearbeiten", "Beispiele von Arbeitszeugnissen analysieren und vergleichen"]
        },
        {
          titel: "GAV",
          lernziele: [
            { nr: "3.12.3", text: "den Hauptzweck eines GAV erklären und Vor-/ Nachteile für die Vertragspartner benennen" },
            { nr: "3.12.4", text: "die wesentlichen Inhalte des eigenen/eines konkreten GAV verstehen" },
            { nr: "3.12.5", text: "Unterschiede zwischen EAV und GAV anhand konkreter Beispiele benennen" }
          ],
          schluesselbegriffe: ["Allgemeinverbindlichkeitserklärung", "Arbeitnehmerverbände", "Arbeitgeberverbände", "Arbeitskonflikt", "Gesamtarbeitsvertrag", "Gewerkschaft", "Sozialpartner", "Schlichtungsverfahren", "Streik", "Streikrecht"],
          verknuepfung_ges_suk: ["Texte und/oder Videobeiträge zur Entstehung der Sozialpartnerschaft zusammenfassen", "einen konkreten GAV analysieren", "Berichterstattung zu aktuellen GAV oder Arbeitskonflikten verfolgen"]
        },
        {
          titel: "Laufbahn",
          lernziele: [
            { nr: "3.12.6", text: "eine Standortbestimmung durchführen und danach die berufliche Zukunft planen" }
          ],
          schluesselbegriffe: ["allgemeine und berufliche Weiterbildungsmöglichkeiten", "persönliche Standortbestimmung", "Schlüssel- und Fachkompetenzen", "Schweizerisches Bildungssystem"],
          verknuepfung_ges_suk: ["Anhand eines Fragebogens ein Selbst- und ein Fremdbild erstellen", "Möglichkeiten für die eigene Berufslaufbahn entwerfen"]
        },
        {
          titel: "Bewerbung",
          lernziele: [
            { nr: "3.12.7", text: "die eigenen Arbeitsmarktchancen einschätzen" },
            { nr: "3.12.8", text: "verschiedene Möglichkeiten der Stellensuche kennen" },
            { nr: "3.12.9", text: "ein Bewerbungsdossier mit Bewerbungsschreiben und Lebenslauf erstellen" },
            { nr: "3.12.10", text: "sich gezielt auf ein Vorstellungsgespräch vorbereiten" }
          ],
          schluesselbegriffe: ["Arbeitsmarkt", "Bewerbungsdossier", "Lebenslauf", "Portfolio", "Stellenbewerbung", "Stellensuche", "Stellenvermittlung", "Vorstellungsgespräch"],
          verknuepfung_ges_suk: ["eine Recherche zu geeigneten Arbeitsstellen durchführen", "einen Bewerbungsbrief und den Lebenslauf erstellen", "Auswahl für das Portfolio erstellen", "Fragen für ein Vorstellungsgespräch zusammenstellen; ein Rollenspiel durchführen"]
        }
      ],
      wahlteil: [
        { titel: "Personenfreizügigkeit und Allgemeinverbindlichkeitserklärung", lernziele: [ { nr: "SLP12-W1", text: "die zunehmende Bedeutung der AVE im Zusammenhang mit der Personenfreizügigkeit erklären" } ] }
      ]
    }
  ],
  suk: []
});
