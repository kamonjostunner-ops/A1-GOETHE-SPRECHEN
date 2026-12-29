import { ExamSet } from '../types/exam';

export const EXAM_SETS_BATCH_4: ExamSet[] = [
  {
    serialNumber: 'DE-A1-SP-31',
    title: 'GOETHE A1 PRÜFUNG — Exam Set 31: Im Hotel & Check-in · Frühstücksbuffet',
    subtitle: 'Start Deutsch 1 · Kandidatenblätter · Sprechen (circa 15 Minuten)',
    examBoard: 'Goethe-Institut · GOETHE A1 PRÜFUNG (Start Deutsch 1)',
    theme: 'Teil 2: Im Hotel & Check-in / Frühstücksbuffet · Teil 3: Schlüssel, Koffer, Handtücher, Bett, Kaffeetasse, Brötchen & Butter u. a.',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich in der Gruppe anhand der 7 Stichwörter vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Buchstabieren Sie Ihren Nachnamen und nennen Sie Ihre Zimmernummer.',
        promptContent:
          'Start Deutsch 1 · Kandidatenblätter — Teil 1: Sich vorstellen.\nStichwörter: Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?\nZusatzaufgabe der Prüfungsperson: Bitte buchstabieren Sie Ihren Nachnamen. Welche Zimmernummer haben Sie?',
        bulletPoints: [
          'Stellen Sie sich kurz und freundlich in der Sie-Form vor.',
          'Nennen Sie Ihr Alter und Ihre Zimmernummer deutlich als Zahl.',
          'Buchstabieren Sie Ihren Nachnamen Buchstabe für Buchstabe.',
        ],
        usefulPhrases: [
          'Guten Tag! Ich heiße Mei-Ling Zhou.',
          'Ich bin 31 Jahre alt und komme aus China.',
          'Jetzt wohne ich in München.',
          'Ich spreche Chinesisch, Englisch und etwas Deutsch.',
          'Meine Zimmernummer ist dreihundertzwölf (312).',
        ],
        sampleDialogueOrSpeech:
          'Kandidatin: Guten Tag! Ich heiße Mei-Ling Zhou. Ich bin 31 Jahre alt. Ich komme aus China, aus Shanghai, und wohne jetzt in München. Ich spreche Chinesisch, Englisch und ein bisschen Deutsch. Von Beruf bin ich Ingenieurin. Meine Hobbys sind Reisen und Wandern.\nPrüfer: Bitte buchstabieren Sie Ihren Nachnamen.\nKandidatin: Z-H-O-U.\nPrüfer: Und welche Zimmernummer haben Sie?\nKandidatin: Zimmer dreihundertzwölf (312).',
        sampleDialogueOrSpeechEn:
          'Candidate: Hello! My name is Mei-Ling Zhou. I am 31 years old. I come from China, from Shanghai, and now I live in Munich. I speak Chinese, English, and a little German. By profession I am an engineer. My hobbies are traveling and hiking.\nExaminer: Please spell your surname.\nCandidate: Z-H-O-U.\nExaminer: And what is your room number?\nCandidate: Room three hundred twelve (312).',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Ziehen Sie eine Wortkarte zu „Im Hotel & Check-in“ oder „Frühstücksbuffet“. Stellen Sie eine klare A1-Frage und beantworten Sie die Frage Ihres Partners.',
        promptContent:
          'Thema A: Im Hotel & Check-in — Wortkarten: Einzelzimmer, Aufzug, Preis, WLAN, Check-out, Ruhe\nThema B: Frühstücksbuffet — Wortkarten: Brötchen, Kaffee, Tee, Käse, Saft, Uhrzeit',
        bulletPoints: [
          'Bei „Im Hotel“: Fragen Sie nach Preis, WLAN-Passwort oder Check-out-Zeit.',
          'Bei „Frühstücksbuffet“: Fragen Sie nach Uhrzeiten und Lieblingsgetränken.',
          'Antworten Sie direkt und höflich mit konkreten Angaben.',
        ],
        usefulPhrases: [
          'Wie viel kostet ein Einzelzimmer pro Nacht?',
          'Hat das Hotel kostenloses WLAN?',
          'Wann ist der Check-out am Morgen?',
          'Ab wie viel Uhr gibt es Frühstücksbuffet?',
          'Möchten Sie lieber Kaffee oder Tee trinken?',
        ],
        sampleDialogueOrSpeech:
          'Thema Im Hotel & Check-in (Karten: Einzelzimmer, Preis, WLAN):\nKandidat A: Entschuldigung, was kostet ein Einzelzimmer pro Nacht?\nKandidat B: Ein Einzelzimmer kostet 85 Euro inklusive Frühstück. Möchten Sie auch WLAN?\nKandidat A: Ja, ist das WLAN frei?\nKandidat B: Ja, es ist kostenlos.\n\nThema Frühstücksbuffet (Karten: Kaffee, Uhrzeit, Käse):\nKandidat B: Wann beginnt das Frühstück im Hotel?\nKandidat A: Von 7:00 bis 10:00 Uhr. Es gibt frische Brötchen, Käse und heißen Kaffee.',
        sampleDialogueOrSpeechEn:
          'Topic At the Hotel & Check-in (Cards: Einzelzimmer, Preis, WLAN):\nCandidate A: Excuse me, how much does a single room cost per night?\nCandidate B: A single room costs 85 euros including breakfast. Would you also like Wi-Fi?\nCandidate A: Yes, is the Wi-Fi free?\nCandidate B: Yes, it is free of charge.\n\nTopic Breakfast Buffet (Cards: Kaffee, Uhrzeit, Käse):\nCandidate B: When does breakfast start at the hotel?\nCandidate A: From 7:00 to 10:00 a.m. There are fresh rolls, cheese, and hot coffee.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Ziehen Sie eine Bildkarte aus Set 31 und formulieren Sie eine höfliche Bitte im Hotelalltag. Ihr Partner reagiert passend.',
        promptContent:
          'Bildkarten (1–6): Schlüssel, Koffer, Handtücher, Bett, Kaffeetasse, Brötchen & Butter\nBildkarten (7–12): Käse, Milch, Reisepass, Wecker, Telefon, Toilette',
        bulletPoints: [
          'Bitten Sie an der Rezeption freundlich um „Schlüssel“, „Handtücher“ oder einen „Wecker“.',
          'Bei „Koffer“: Fragen Sie, ob jemand beim Tragen helfen kann.',
          'Reagieren Sie mit „Ja, sofort!“, „Natürlich!“ oder „Einen Moment bitte.“.',
        ],
        usefulPhrases: [
          'Können Sie mir bitte zwei frische Handtücher bringen?',
          'Darf ich bitte den Zimmerschlüssel haben?',
          'Könnten Sie mir bitte mit dem Koffer helfen?',
          'Ich brauche bitte noch eine Kaffeetasse.',
          'Ja, sehr gern. Ich bringe es gleich auf Ihr Zimmer.',
        ],
        sampleDialogueOrSpeech:
          'Bildkarte „Handtücher“:\nKandidat A: Entschuldigung, können wir bitte noch zwei frische Handtücher für Zimmer 312 haben?\nKandidat B: Ja, natürlich! Ich bringe sie in fünf Minuten hoch.\n\nBildkarte „Reisepass“:\nKandidat B: Darf ich bitte kurz Ihren Reisepass für den Check-in sehen?\nKandidat A: Ja, selbstverständlich. Hier bitte schön.\n\nBildkarte „Wecker“:\nKandidat A: Können Sie mich bitte morgen früh um 7 Uhr wecken? Mein Wecker funktioniert nicht.\nKandidat B: Gern, ich notiere den Weckruf für 7:00 Uhr.',
        sampleDialogueOrSpeechEn:
          'Picture card "Towels":\nCandidate A: Excuse me, could we please have two more fresh towels for room 312?\nCandidate B: Yes, of course! I will bring them up in five minutes.\n\nPicture card "Passport":\nCandidate B: May I please see your passport briefly for check-in?\nCandidate A: Yes, certainly. Here you go.\n\nPicture card "Alarm clock":\nCandidate A: Could you please wake me up tomorrow morning at 7 a.m.? My alarm clock is not working.\nCandidate B: Gladly, I will note the wake-up call for 7:00 a.m.',
        durationMinutes: 6,
      },
    ],
  },
  {
    serialNumber: 'DE-A1-SP-32',
    title: 'GOETHE A1 PRÜFUNG — Exam Set 32: Umzug & Neue Nachbarn · Hausordnung',
    subtitle: 'Start Deutsch 1 · Kandidatenblätter · Sprechen (circa 15 Minuten)',
    examBoard: 'Goethe-Institut · GOETHE A1 PRÜFUNG (Start Deutsch 1)',
    theme: 'Teil 2: Umzug & Neue Nachbarn / Hausordnung · Teil 3: Haus, Schreibtisch, Stuhl, Bett, Waschmaschine, Mülleimer u. a.',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich mit allen 7 Stichwörtern vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Buchstabieren Sie Ihren Wohnort und nennen Sie Ihre Postleitzahl.',
        promptContent:
          'Start Deutsch 1 · Kandidatenblätter — Teil 1: Sich vorstellen.\nStichwörter: Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?\nZusatzaufgabe der Prüfungsperson: Bitte buchstabieren Sie Ihren Wohnort. Wie ist Ihre Postleitzahl?',
        bulletPoints: [
          'Nennen Sie alle 7 Basisangaben in vollständigen A1-Sätzen.',
          'Sagen Sie klar, seit wann oder wo Sie jetzt wohnen.',
          'Buchstabieren Sie Ihren Wohnort langsam und sprechen Sie die Postleitzahl Ziffer für Ziffer.',
        ],
        usefulPhrases: [
          'Hallo! Mein Name ist Piotr Kowalski.',
          'Ich bin 34 Jahre alt und komme aus Polen.',
          'Ich wohne seit kurzem in Hamburg.',
          'Ich spreche Polnisch und Deutsch.',
          'Meine Postleitzahl ist 20095.',
        ],
        sampleDialogueOrSpeech:
          'Kandidat: Guten Tag! Ich heiße Piotr Kowalski. Ich bin 34 Jahre alt und komme aus Polen. Jetzt wohne ich in Hamburg. Ich spreche Polnisch, Deutsch und etwas Englisch. Ich bin Elektriker von Beruf. Meine Hobbys sind Angeln und Fußball.\nPrüferin: Buchstabieren Sie bitte Ihren Wohnort.\nKandidat: H-A-M-B-U-R-G.\nPrüferin: Wie ist Ihre Postleitzahl?\nKandidat: Zwei-null-null-neun-fünf (20095).',
        sampleDialogueOrSpeechEn:
          'Candidate: Hello! My name is Piotr Kowalski. I am 34 years old and come from Poland. Now I live in Hamburg. I speak Polish, German, and some English. I am an electrician by profession. My hobbies are fishing and soccer.\nExaminer: Please spell your city of residence.\nCandidate: H-A-M-B-U-R-G.\nExaminer: What is your postal code?\nCandidate: Two-zero-zero-nine-five (20095).',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Ziehen Sie eine Wortkarte zu „Umzug & Neue Nachbarn“ oder „Hausordnung“. Formulieren Sie eine Frage und antworten Sie auf die Frage Ihres Partners.',
        promptContent:
          'Thema A: Umzug & Neue Nachbarn — Wortkarten: Kartons, Termin, Hilfe, Stock, Klingel, Balkon\nThema B: Hausordnung — Wortkarten: Ruhezeit, Müll, Treppenhaus, Haustier, Waschraum, Schlüssel',
        bulletPoints: [
          'Fragen Sie bei „Umzug“ nach Tag, Uhrzeit, Stockwerk oder Hilfe.',
          'Fragen Sie bei „Hausordnung“ nach Regeln („Wann ist Ruhezeit?“).',
          'Verwenden Sie Modalverben wie „können“, „müssen“ und „dürfen“.',
        ],
        usefulPhrases: [
          'Wann ziehen Sie in die neue Wohnung um?',
          'In welchem Stock liegt Ihre Wohnung?',
          'Wann ist hier im Haus Ruhezeit?',
          'Wo kann man den Müll trennen?',
          'Darf man im Haus ein Haustier haben?',
        ],
        sampleDialogueOrSpeech:
          'Thema Umzug & Neue Nachbarn (Karten: Termin, Hilfe, Stock):\nKandidat A: Wann ist Ihr Umzug? Brauchen Sie Hilfe?\nKandidat B: Am Samstag um 9 Uhr. Ja, danke! Wir wohnen im dritten Stock ohne Aufzug.\nKandidat A: Kein Problem, ich helfe gern bei den Kartons.\n\nThema Hausordnung (Karten: Ruhezeit, Müll, Waschraum):\nKandidat B: Wann ist die Ruhezeit im Haus?\nKandidat A: Von 22:00 Uhr bis 6:00 Uhr. Und den Waschraum dürfen wir von Montag bis Samstag benutzen.',
        sampleDialogueOrSpeechEn:
          'Topic Moving & New Neighbors (Cards: Termin, Hilfe, Stock):\nCandidate A: When is your move? Do you need help?\nCandidate B: On Saturday at 9 a.m. Yes, thank you! We live on the third floor without an elevator.\nCandidate A: No problem, I am glad to help with the boxes.\n\nTopic House Rules (Cards: Ruhezeit, Müll, Waschraum):\nCandidate B: When are the quiet hours in the building?\nCandidate A: From 10:00 p.m. to 6:00 a.m. And we are allowed to use the laundry room from Monday to Saturday.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Ziehen Sie eine Bildkarte aus Set 32 und bitten Sie Ihren Nachbarn höflich um etwas. Ihr Partner reagiert freundlich.',
        promptContent:
          'Bildkarten (1–6): Haus, Schreibtisch, Stuhl, Bett, Waschmaschine, Mülleimer\nBildkarten (7–12): Tischlampe, Glühbirne, Paket, Vorhang, Schlüssel, Spiegel',
        bulletPoints: [
          'Bei schweren Möbeln („Schreibtisch“, „Bett“): Bitten Sie um Hilfe beim Tragen.',
          'Bei „Paket“: Fragen Sie den Nachbarn, ob er ein Paket annehmen kann.',
          'Bei „Mülleimer“ oder „Glühbirne“: Stellen Sie eine kurze Alltagfrage.',
        ],
        usefulPhrases: [
          'Können Sie mir bitte helfen, den Schreibtisch zu tragen?',
          'Können Sie heute bitte mein Paket annehmen?',
          'Haben Sie vielleicht eine neue Glühbirne für mich?',
          'Wo steht der große Mülleimer im Hof?',
          'Ja, natürlich! Ich nehme das Paket gern an.',
        ],
        sampleDialogueOrSpeech:
          'Bildkarte „Paket“:\nKandidat A: Entschuldigung, ich bin heute Nachmittag nicht zu Hause. Können Sie bitte mein Paket annehmen?\nKandidat B: Ja, kein Problem! Ich bin ab 14 Uhr da.\n\nBildkarte „Schreibtisch“:\nKandidat B: Kannst du mir bitte helfen? Der Schreibtisch ist sehr schwer.\nKandidat A: Klar! Komm, wir tragen ihn zusammen ins Arbeitszimmer.\n\nBildkarte „Glühbirne“:\nKandidat A: Hast du vielleicht eine Glühbirne? Meine Tischlampe im Flur ist kaputt.\nKandidat B: Ja, ich habe noch eine im Schrank. Hier, bitte!',
        sampleDialogueOrSpeechEn:
          'Picture card "Package":\nCandidate A: Excuse me, I am not at home this afternoon. Could you please accept my package?\nCandidate B: Yes, no problem! I will be here from 2 p.m.\n\nPicture card "Desk":\nCandidate B: Can you please help me? The desk is very heavy.\nCandidate A: Sure! Come on, let us carry it into the study together.\n\nPicture card "Light bulb":\nCandidate A: Do you perhaps have a light bulb? My table lamp in the hallway is broken.\nCandidate B: Yes, I still have one in the cupboard. Here you go!',
        durationMinutes: 6,
      },
    ],
  },
  {
    serialNumber: 'DE-A1-SP-33',
    title: 'GOETHE A1 PRÜFUNG — Exam Set 33: Musik, Konzerte & Theater · Wochenendpläne',
    subtitle: 'Start Deutsch 1 · Kandidatenblätter · Sprechen (circa 15 Minuten)',
    examBoard: 'Goethe-Institut · GOETHE A1 PRÜFUNG (Start Deutsch 1)',
    theme: 'Teil 2: Musik, Konzerte & Theater / Wochenendpläne · Teil 3: Gitarre, Konzertkarte, Kino, Kopfhörer, Radio, Kamera u. a.',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich in der Runde anhand der 7 Stichwörter vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Buchstabieren Sie Ihren Vornamen und nennen Sie Ihr Geburtsjahr.',
        promptContent:
          'Start Deutsch 1 · Kandidatenblätter — Teil 1: Sich vorstellen.\nStichwörter: Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?\nZusatzaufgabe der Prüfungsperson: Bitte buchstabieren Sie Ihren Vornamen. In welchem Jahr sind Sie geboren?',
        bulletPoints: [
          'Erzählen Sie kurz und flüssig zu allen 7 Punkten.',
          'Verbinden Sie Ihren Beruf und Ihre Hobbys in natürlichen Sätzen.',
          'Sprechen Sie die Jahreszahl korrekt (z. B. neunzehnhundertvierundneunzig).',
        ],
        usefulPhrases: [
          'Guten Tag! Ich heiße Sofia Rossi.',
          'Ich bin 30 Jahre alt und komme aus Italien.',
          'Ich wohne und arbeite jetzt in Wien.',
          'Meine Hobbys sind Musik hören und Gitarre spielen.',
          'Ich bin 1996 geboren.',
        ],
        sampleDialogueOrSpeech:
          'Kandidatin: Guten Tag! Ich heiße Sofia Rossi. Ich bin 30 Jahre alt. Ich komme aus Italien, aus Bologna, und wohne jetzt in Wien. Ich spreche Italienisch, Deutsch und Französisch. Von Beruf bin ich Lehrerin. Meine Hobbys sind Konzerte besuchen und Gitarre spielen.\nPrüfer: Bitte buchstabieren Sie Ihren Vornamen.\nKandidatin: S-O-F-I-A.\nPrüfer: Und in welchem Jahr sind Sie geboren?\nKandidatin: Neunzehnhundertsechsundneunzig (1996).',
        sampleDialogueOrSpeechEn:
          'Candidate: Hello! My name is Sofia Rossi. I am 30 years old. I come from Italy, from Bologna, and now I live in Vienna. I speak Italian, German, and French. By profession I am a teacher. My hobbies are attending concerts and playing guitar.\nExaminer: Please spell your first name.\nCandidate: S-O-F-I-A.\nExaminer: And in which year were you born?\nCandidate: Nineteen ninety-six (1996).',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Ziehen Sie eine Wortkarte zu „Musik, Konzerte & Theater“ oder „Wochenendpläne“. Fragen Sie Ihren Partner und antworten Sie in ganzen Sätzen.',
        promptContent:
          'Thema A: Musik, Konzerte & Theater — Wortkarten: Konzert, Ticket, Musik, Instrument, Anfang, Sitzplatz\nThema B: Wochenendpläne — Wortkarten: Samstag, Sonntag, Abend, Freunde, Film, Treffpunkt',
        bulletPoints: [
          'Fragen Sie nach Preis, Beginn oder Lieblingsmusik.',
          'Schlagen Sie einen Treffpunkt oder eine Uhrzeit vor.',
          'Beantworten Sie Rückfragen positiv oder mit einer Alternative.',
        ],
        usefulPhrases: [
          'Hörst du gern Rockmusik oder klassische Musik?',
          'Wann ist der Anfang vom Konzert?',
          'Was machst du am Samstagabend?',
          'Wo ist unser Treffpunkt vor dem Theater?',
          'Hast du schon Tickets gekauft?',
        ],
        sampleDialogueOrSpeech:
          'Thema Musik, Konzerte & Theater (Karten: Konzert, Ticket, Anfang):\nKandidat A: Gehst du am Freitag auf das Konzert?\nKandidat B: Ja, gern! Wann ist der Anfang und was kostet ein Ticket?\nKandidat A: Es beginnt um 20 Uhr und ein Ticket kostet 25 Euro.\n\nThema Wochenendpläne (Karten: Samstag, Film, Treffpunkt):\nKandidat B: Wollen wir am Samstagabend zusammen einen Film sehen?\nKandidat A: Super Idee! Unser Treffpunkt ist um 19 Uhr vor dem Kino.',
        sampleDialogueOrSpeechEn:
          'Topic Music, Concerts & Theater (Cards: Konzert, Ticket, Anfang):\nCandidate A: Are you going to the concert on Friday?\nCandidate B: Yes, gladly! When does it start and how much is a ticket?\nCandidate A: It starts at 8 p.m. and a ticket costs 25 euros.\n\nTopic Weekend Plans (Cards: Samstag, Film, Treffpunkt):\nCandidate B: Shall we watch a movie together on Saturday evening?\nCandidate A: Great idea! Our meeting point is at 7 p.m. in front of the cinema.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Ziehen Sie eine Bildkarte aus Set 33 und formulieren Sie eine höfliche Bitte rund um Freizeit und Musik. Ihr Partner reagiert darauf.',
        promptContent:
          'Bildkarten (1–6): Gitarre, Konzertkarte, Kino, Kopfhörer, Radio, Kamera\nBildkarten (7–12): Fernseher, CD, Kaffeetasse, Kuchen, Uhr, Stadtplan',
        bulletPoints: [
          'Bei „Radio“ oder „Fernseher“: Bitten Sie, leiser oder lauter zu machen.',
          'Bei „Konzertkarte“: Fragen Sie, ob man noch eine Karte kaufen kann.',
          'Bei „Kamera“: Bitten Sie freundlich um ein gemeinsames Foto.',
        ],
        usefulPhrases: [
          'Kannst du bitte das Radio etwas leiser machen?',
          'Darf ich bitte kurz deine Kopfhörer benutzen?',
          'Können Sie bitte ein Foto mit unserer Kamera machen?',
          'Hast du noch eine Konzertkarte für mich?',
          'Ja, gern! Lächelt bitte!',
        ],
        sampleDialogueOrSpeech:
          'Bildkarte „Konzertkarte“:\nKandidat A: Hast du vielleicht noch eine Konzertkarte für Samstag? Mein Bruder möchte mitkommen.\nKandidat B: Ja, ich habe noch eine Karte übrig! Du kannst sie gern haben.\n\nBildkarte „Radio“:\nKandidat B: Entschuldigung, kannst du das Radio bitte etwas leiser stellen? Ich telefoniere gerade.\nKandidat A: Oh, tut mir leid! Ich mache es sofort leiser.\n\nBildkarte „Kamera“:\nKandidat A: Können Sie bitte ein Foto von uns mit meiner Kamera machen?\nKandidat B: Sehr gern! Stellen Sie sich einfach vor das Theater.',
        sampleDialogueOrSpeechEn:
          'Picture card "Concert ticket":\nCandidate A: Do you perhaps have one more concert ticket for Saturday? My brother wants to come along.\nCandidate B: Yes, I have one ticket left! You are welcome to have it.\n\nPicture card "Radio":\nCandidate B: Excuse me, can you please turn the radio down a bit? I am on the phone right now.\nCandidate A: Oh, I am sorry! I will turn it down right away.\n\nPicture card "Camera":\nCandidate A: Could you please take a photo of us with my camera?\nCandidate B: Very gladly! Just stand in front of the theater.',
        durationMinutes: 6,
      },
    ],
  },
  {
    serialNumber: 'DE-A1-SP-34',
    title: 'GOETHE A1 PRÜFUNG — Exam Set 34: Haustiere & Bauernhof · Gartenarbeit',
    subtitle: 'Start Deutsch 1 · Kandidatenblätter · Sprechen (circa 15 Minuten)',
    examBoard: 'Goethe-Institut · GOETHE A1 PRÜFUNG (Start Deutsch 1)',
    theme: 'Teil 2: Haustiere & Bauernhof / Gartenarbeit · Teil 3: Hund, Katze, Vogel, Ente, Kuh, Blumen u. a.',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich mit allen 7 Stichwörtern vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Buchstabieren Sie Ihren Nachnamen und nennen Sie Ihre Telefonnummer.',
        promptContent:
          'Start Deutsch 1 · Kandidatenblätter — Teil 1: Sich vorstellen.\nStichwörter: Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?\nZusatzaufgabe der Prüfungsperson: Bitte buchstabieren Sie Ihren Nachnamen. Wie ist Ihre Telefonnummer?',
        bulletPoints: [
          'Halten Sie Ihre Sätze einfach und grammatisch klar.',
          'Nennen Sie Ihr Land, Ihren Wohnort und Ihre Sprachen.',
          'Buchstabieren Sie Ihren Nachnamen deutlich, inklusive Akzentbuchstaben einfach als Grundbuchstabe.',
        ],
        usefulPhrases: [
          'Guten Tag! Ich heiße Lukas Novák.',
          'Ich bin 29 Jahre alt und komme aus Tschechien.',
          'Jetzt lebe ich in Dresden.',
          'Ich arbeite als Tierarzt.',
          'Meine Telefonnummer ist 0152 44 81 90.',
        ],
        sampleDialogueOrSpeech:
          'Kandidat: Guten Tag! Ich heiße Lukas Novák. Ich bin 29 Jahre alt. Ich komme aus Tschechien, aus Prag, und wohne jetzt in Dresden. Ich spreche Tschechisch, Deutsch und Englisch. Von Beruf bin ich Tierarzt. Meine Hobbys sind Gartenarbeit und mit dem Hund spazieren gehen.\nPrüferin: Buchstabieren Sie bitte Ihren Nachnamen.\nKandidat: N-O-V-A-K.\nPrüferin: Wie ist Ihre Telefonnummer?\nKandidat: 0152 44 81 90.',
        sampleDialogueOrSpeechEn:
          'Candidate: Hello! My name is Lukas Novák. I am 29 years old. I come from the Czech Republic, from Prague, and now I live in Dresden. I speak Czech, German, and English. By profession I am a veterinarian. My hobbies are gardening and walking the dog.\nExaminer: Please spell your surname.\nCandidate: N-O-V-A-K.\nExaminer: What is your phone number?\nCandidate: 0152 44 81 90.',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Ziehen Sie eine Wortkarte zu „Haustiere & Bauernhof“ oder „Gartenarbeit“. Stellen Sie Ihrem Partner eine Frage und beantworten Sie seine Frage.',
        promptContent:
          'Thema A: Haustiere & Bauernhof — Wortkarten: Hund, Katze, Futter, Spaziergang, Milch, Tierarzt\nThema B: Gartenarbeit — Wortkarten: Blumen, Baum, Wasser, Sonne, Sommer, Gemüse',
        bulletPoints: [
          'Fragen Sie nach Vorlieben („Haben Sie ein Haustier?“).',
          'Verwenden Sie bei „Gartenarbeit“ einfache Verben wie „gießen“, „pflanzen“, „arbeiten“.',
          'Antworten Sie persönlich und nachvollziehbar.',
        ],
        usefulPhrases: [
          'Haben Sie zu Hause einen Hund oder eine Katze?',
          'Wie oft gehen Sie mit dem Hund spazieren?',
          'Welche Blumen pflanzen Sie im Garten?',
          'Haben Sie im Sommer viel Gemüse im Garten?',
          'Wann müssen die Blumen Wasser bekommen?',
        ],
        sampleDialogueOrSpeech:
          'Thema Haustiere & Bauernhof (Karten: Hund, Katze, Spaziergang):\nKandidat A: Hast du ein Haustier zu Hause?\nKandidat B: Ja, ich habe einen Hund und eine Katze. Mit dem Hund mache ich jeden Morgen einen Spaziergang.\nKandidat A: Das ist schön! Ich mag Tiere auch sehr gern.\n\nThema Gartenarbeit (Karten: Blumen, Wasser, Sonne):\nKandidat B: Was machst du am Wochenende im Garten?\nKandidat A: Ich pflanze neue Blumen in die Sonne und gebe allen Bäumen viel Wasser.',
        sampleDialogueOrSpeechEn:
          'Topic Pets & Farm (Cards: Hund, Katze, Spaziergang):\nCandidate A: Do you have a pet at home?\nCandidate B: Yes, I have a dog and a cat. I go for a walk with the dog every morning.\nCandidate A: That is nice! I also like animals very much.\n\nTopic Gardening (Cards: Blumen, Wasser, Sonne):\nCandidate B: What do you do in the garden on the weekend?\nCandidate A: I plant new flowers in the sun and give all the trees lots of water.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Ziehen Sie eine Bildkarte aus Set 34 und formulieren Sie eine höfliche Bitte. Ihr Partner reagiert darauf.',
        promptContent:
          'Bildkarten (1–6): Hund, Katze, Vogel, Ente, Kuh, Blumen\nBildkarten (7–12): Baum, Tomate, Äpfel, Wasserflasche, Sonne, Fahrrad',
        bulletPoints: [
          'Bitten Sie jemanden, im Urlaub auf „Hund“, „Katze“ oder „Blumen“ aufzupassen.',
          'Bei „Wasserflasche“ oder „Tomate“: Fragen Sie freundlich nach etwas zum Trinken oder Essen.',
          'Antworten Sie hilfsbereit und bestätigen Sie die Bitte.',
        ],
        usefulPhrases: [
          'Kannst du am Wochenende bitte auf meinen Hund aufpassen?',
          'Gibst du bitte meinen Blumen ein bisschen Wasser?',
          'Können Sie mir bitte die Wasserflasche reichen?',
          'Möchtest du frische Tomaten aus meinem Garten probieren?',
          'Ja, sehr gern! Ich kümmere mich darum.',
        ],
        sampleDialogueOrSpeech:
          'Bildkarte „Katze“:\nKandidat A: Ich fahre für zwei Tage weg. Kannst du bitte meine Katze füttern?\nKandidat B: Ja, natürlich! Ich komme morgens und abends vorbei.\n\nBildkarte „Blumen“:\nKandidat B: Vergiss bitte nicht, den Blumen im Garten Wasser zu geben.\nKandidat A: Keine Sorge, ich gieße die Blumen jeden Abend.\n\nBildkarte „Tomate“:\nKandidat A: Darf ich dir zwei frische Tomaten und Äpfel geben?\nKandidat B: Oh, vielen Dank! Die schmecken bestimmt super.',
        sampleDialogueOrSpeechEn:
          'Picture card "Cat":\nCandidate A: I am going away for two days. Can you please feed my cat?\nCandidate B: Yes, of course! I will come by in the morning and evening.\n\nPicture card "Flowers":\nCandidate B: Please do not forget to water the flowers in the garden.\nCandidate A: Do not worry, I water the flowers every evening.\n\nPicture card "Tomato":\nCandidate A: May I give you two fresh tomatoes and apples?\nCandidate B: Oh, thank you very much! They surely taste great.',
        durationMinutes: 6,
      },
    ],
  },
  {
    serialNumber: 'DE-A1-SP-35',
    title: 'GOETHE A1 PRÜFUNG — Exam Set 35: Büro, Arbeitsplatz & Meeting · Mittagspause',
    subtitle: 'Start Deutsch 1 · Kandidatenblätter · Sprechen (circa 15 Minuten)',
    examBoard: 'Goethe-Institut · GOETHE A1 PRÜFUNG (Start Deutsch 1)',
    theme: 'Teil 2: Büro & Meeting / Mittagspause · Teil 3: Laptop, Telefon, Schreibtisch, Kalender, Kaffeeautomat, Salat u. a.',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich anhand der 7 Stichwörter vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Buchstabieren Sie Ihren Nachnamen und nennen Sie die Durchwahl oder Hausnummer.',
        promptContent:
          'Start Deutsch 1 · Kandidatenblätter — Teil 1: Sich vorstellen.\nStichwörter: Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?\nZusatzaufgabe der Prüfungsperson: Bitte buchstabieren Sie Ihren Nachnamen. Wie ist Ihre Büro- oder Hausnummer?',
        bulletPoints: [
          'Nennen Sie Ihren Beruf und Ihre Sprachkenntnisse sicher.',
          'Verwenden Sie klare, kurze Aussagesätze.',
          'Nennen Sie die Nummer laut und deutlich.',
        ],
        usefulPhrases: [
          'Guten Tag! Ich heiße Nadia Benali.',
          'Ich bin 27 Jahre alt und komme aus Marokko.',
          'Ich wohne in Köln und arbeite als Buchhalterin.',
          'Ich spreche Arabisch, Französisch und Deutsch.',
          'Meine Büronummer ist zweiundvierzig (42).',
        ],
        sampleDialogueOrSpeech:
          'Kandidatin: Guten Tag! Ich heiße Nadia Benali. Ich bin 27 Jahre alt. Ich komme aus Marokko, aus Rabat, und wohne jetzt in Köln. Ich spreche Arabisch, Französisch und Deutsch. Von Beruf bin ich Buchhalterin. Meine Hobbys sind Joggen und Lesen.\nPrüfer: Bitte buchstabieren Sie Ihren Nachnamen.\nKandidatin: B-E-N-A-L-I.\nPrüfer: Wie ist Ihre Büronummer?\nKandidatin: Raum zweiundvierzig (42).',
        sampleDialogueOrSpeechEn:
          'Candidate: Hello! My name is Nadia Benali. I am 27 years old. I come from Morocco, from Rabat, and now I live in Cologne. I speak Arabic, French, and German. By profession I am an accountant. My hobbies are jogging and reading.\nExaminer: Please spell your surname.\nCandidate: B-E-N-A-L-I.\nExaminer: What is your office number?\nCandidate: Room forty-two (42).',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Ziehen Sie eine Wortkarte zu „Büro, Arbeitsplatz & Meeting“ oder „Mittagspause“. Stellen Sie eine präzise Frage und beantworten Sie die Gegenfrage.',
        promptContent:
          'Thema A: Büro & Meeting — Wortkarten: Chef, E-Mail, Termin, Arbeitszeit, Computer, Pause\nThema B: Mittagspause — Wortkarten: Kantine, Salat, Suppe, Kaffee, Kollege, Uhrzeit',
        bulletPoints: [
          'Bei „Büro“: Fragen Sie nach Arbeitszeiten, Terminen oder E-Mails.',
          'Bei „Mittagspause“: Fragen Sie, wann und was man zusammen isst.',
          'Antworten Sie höflich und klar.',
        ],
        usefulPhrases: [
          'Wann fängt unser Meeting mit dem Chef an?',
          'Haben Sie meine E-Mail schon bekommen?',
          'Wie sind Ihre Arbeitszeiten im Büro?',
          'Gehen wir heute zusammen in die Kantine?',
          'Um wie viel Uhr machst du Mittagspause?',
        ],
        sampleDialogueOrSpeech:
          'Thema Büro & Meeting (Karten: Termin, E-Mail, Arbeitszeit):\nKandidat A: Wann haben wir den Termin am Dienstag?\nKandidat B: Um 10 Uhr im Besprechungsraum. Ich schicke dir gleich eine E-Mail.\nKandidat A: Super, danke! Meine Arbeitszeit beginnt um 8:30 Uhr.\n\nThema Mittagspause (Karten: Kantine, Suppe, Uhrzeit):\nKandidat B: Wann machst du heute Mittagspause?\nKandidat A: Um 12:30 Uhr. Wollen wir in der Kantine eine Suppe oder einen Salat essen?',
        sampleDialogueOrSpeechEn:
          'Topic Office & Meeting (Cards: Termin, E-Mail, Arbeitszeit):\nCandidate A: When do we have the appointment on Tuesday?\nCandidate B: At 10 a.m. in the meeting room. I will send you an email right away.\nCandidate A: Great, thank you! My working hours start at 8:30 a.m.\n\nTopic Lunch Break (Cards: Kantine, Suppe, Uhrzeit):\nCandidate B: When are you taking your lunch break today?\nCandidate A: At 12:30 p.m. Shall we eat a soup or a salad in the cafeteria?',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Ziehen Sie eine Bildkarte aus Set 35 und formulieren Sie eine höfliche Bitte im Büroalltag.',
        promptContent:
          'Bildkarten (1–6): Laptop, Telefon, Schreibtisch, Kalender, Kaffeeautomat, Salat\nBildkarten (7–12): Suppe, Kugelschreiber, WLAN, Pause / Kaffee, Brille, Uhr',
        bulletPoints: [
          'Bitten Sie um Büromaterial („Kugelschreiber“, „Laptop“) oder Hilfe beim WLAN.',
          'Schlagen Sie freundlich eine gemeinsame Kaffeepause vor.',
          'Reagieren Sie mit „Gern!“, „Kein Problem!“ oder einer höflichen Absage mit Grund.',
        ],
        usefulPhrases: [
          'Können Sie mir bitte das WLAN-Passwort geben?',
          'Darf ich bitte kurz Ihren Kalender sehen?',
          'Holen wir uns schnell einen Kaffee am Kaffeeautomat?',
          'Kannst du mir bitte meinen Kugelschreiber zurückgeben?',
          'Ja, sofort! Hier bitte.',
        ],
        sampleDialogueOrSpeech:
          'Bildkarte „WLAN“:\nKandidat A: Entschuldigung, können Sie mir bitte helfen? Mein Laptop hat kein WLAN.\nKandidat B: Ja, gern! Hier ist das neue Passwort für das Büro-WLAN.\n\nBildkarte „Kaffeeautomat“:\nKandidat B: Wir haben fünf Minuten Pause. Wollen wir zusammen zum Kaffeeautomat gehen?\nKandidat A: Ja, super Idee! Ich trinke einen Kaffee mit Milch.\n\nBildkarte „Brille“:\nKandidat A: Hast du meine Brille gesehen? Sie liegt nicht auf dem Schreibtisch.\nKandidat B: Schau mal neben dem Telefon, da liegt sie!',
        sampleDialogueOrSpeechEn:
          'Picture card "Wi-Fi":\nCandidate A: Excuse me, could you please help me? My laptop has no Wi-Fi.\nCandidate B: Yes, gladly! Here is the new password for the office Wi-Fi.\n\nPicture card "Coffee machine":\nCandidate B: We have a five-minute break. Shall we go to the coffee machine together?\nCandidate A: Yes, great idea! I will drink a coffee with milk.\n\nPicture card "Glasses":\nCandidate A: Have you seen my glasses? They are not on the desk.\nCandidate B: Look next to the telephone, there they are!',
        durationMinutes: 6,
      },
    ],
  },
  {
    serialNumber: 'DE-A1-SP-36',
    title: 'GOETHE A1 PRÜFUNG — Exam Set 36: Schuh- & Bekleidungsgeschäft · Umtausch & Kasse',
    subtitle: 'Start Deutsch 1 · Kandidatenblätter · Sprechen (circa 15 Minuten)',
    examBoard: 'Goethe-Institut · GOETHE A1 PRÜFUNG (Start Deutsch 1)',
    theme: 'Teil 2: Bekleidungsgeschäft / Umtausch & Kasse · Teil 3: Kleid, Jacke, Rock, Turnschuhe, Gürtel, Schal u. a.',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich in der Gruppe anhand der 7 Stichwörter vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Buchstabieren Sie Ihren Vornamen und nennen Sie Ihr Alter oder Ihre Schuhgröße.',
        promptContent:
          'Start Deutsch 1 · Kandidatenblätter — Teil 1: Sich vorstellen.\nStichwörter: Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?\nZusatzaufgabe der Prüfungsperson: Bitte buchstabieren Sie Ihren Vornamen. Welche Schuhgröße haben Sie?',
        bulletPoints: [
          'Nennen Sie alle 7 Angaben flüssig im Präsens.',
          'Verwenden Sie klare Zahlen für Alter und Schuhgröße.',
          'Buchstabieren Sie langsam und deutlich.',
        ],
        usefulPhrases: [
          'Guten Tag! Ich heiße David Mensah.',
          'Ich bin 24 Jahre alt und komme aus Ghana.',
          'Ich wohne in Stuttgart und arbeite als Verkäufer.',
          'Ich spreche Englisch, Twi und Deutsch.',
          'Meine Schuhgröße ist dreiundvierzig (43).',
        ],
        sampleDialogueOrSpeech:
          'Kandidat: Guten Tag! Ich heiße David Mensah. Ich bin 24 Jahre alt. Ich komme aus Ghana, aus Accra, und wohne jetzt in Stuttgart. Ich spreche Englisch, Twi und Deutsch. Von Beruf bin ich Verkäufer. Meine Hobbys sind Basketball und Musik.\nPrüferin: Buchstabieren Sie bitte Ihren Vornamen.\nKandidat: D-A-V-I-D.\nPrüferin: Welche Schuhgröße haben Sie?\nKandidat: Dreiundvierzig (43).',
        sampleDialogueOrSpeechEn:
          'Candidate: Hello! My name is David Mensah. I am 24 years old. I come from Ghana, from Accra, and now I live in Stuttgart. I speak English, Twi, and German. By profession I am a salesperson. My hobbies are basketball and music.\nExaminer: Please spell your first name.\nCandidate: D-A-V-I-D.\nExaminer: What is your shoe size?\nCandidate: Forty-three (43).',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Ziehen Sie eine Wortkarte zu „Bekleidungsgeschäft“ oder „Umtausch & Kasse“. Stellen Sie eine Kauf- oder Umtauschfrage und antworten Sie freundlich.',
        promptContent:
          'Thema A: Bekleidungsgeschäft — Wortkarten: Größe, Farbe, Jacke, Schuhe, Kabine, billig\nThema B: Umtausch & Kasse — Wortkarten: Kasse, Rechnung, Preis, bezahlen, Karte, Umtausch',
        bulletPoints: [
          'Fragen Sie nach Größe, Farbe oder Anprobe („Wo ist die Kabine?“).',
          'Bei „Kasse“: Fragen Sie, wie man bezahlen kann (bar oder mit Karte).',
          'Antworten Sie höflich aus Sicht des Kunden oder Verkäufers.',
        ],
        usefulPhrases: [
          'Haben Sie diese Jacke auch in Größe M?',
          'Welche Farbe gefällt Ihnen besser?',
          'Wo ist die Kasse bitte?',
          'Kann ich mit Karte bezahlen?',
          'Haben Sie die Rechnung für den Umtausch dabei?',
        ],
        sampleDialogueOrSpeech:
          'Thema Bekleidungsgeschäft (Karten: Größe, Farbe, Kabine):\nKandidat A: Entschuldigung, haben Sie diese Jacke auch in Größe L und in Blau?\nKandidat B: Ja, hier ist sie! Die Kabine ist dort hinten links.\nKandidat A: Vielen Dank, ich probiere sie sofort an.\n\nThema Umtausch & Kasse (Karten: Rechnung, Kasse, bezahlen):\nKandidat B: Wo kann ich bezahlen? Ich möchte mit Karte zahlen.\nKandidat A: An der Kasse im Erdgeschoss. Hier ist auch Ihre Rechnung für einen Umtausch.',
        sampleDialogueOrSpeechEn:
          'Topic Clothing Store (Cards: Größe, Farbe, Kabine):\nCandidate A: Excuse me, do you also have this jacket in size L and in blue?\nCandidate B: Yes, here it is! The fitting room is back there on the left.\nCandidate A: Thank you very much, I will try it on right away.\n\nTopic Exchange & Checkout (Cards: Rechnung, Kasse, bezahlen):\nCandidate B: Where can I pay? I would like to pay by card.\nCandidate A: At the checkout on the ground floor. Here is also your receipt for an exchange.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Ziehen Sie eine Bildkarte aus Set 36 und formulieren Sie eine höfliche Bitte beim Einkaufen.',
        promptContent:
          'Bildkarten (1–6): Kleid, Jacke, Rock, Turnschuhe, Gürtel, Schal\nBildkarten (7–12): Mütze, Socken, Halskette, Münzen / Geld, Rechnung, Tasche',
        bulletPoints: [
          'Bitten Sie um eine größere/kleinere Größe oder eine andere Farbe.',
          'Fragen Sie nach einer „Tasche“ oder der „Rechnung“ an der Kasse.',
          'Antworten Sie höflich und lösungsorientiert.',
        ],
        usefulPhrases: [
          'Kann ich bitte diese Turnschuhe in Größe 41 probieren?',
          'Können Sie mir bitte eine größere Tasche geben?',
          'Ich möchte das Kleid bitte umtauschen.',
          'Darf ich bitte mit Münzen bezahlen?',
          'Natürlich, geben Sie mir bitte kurz die Rechnung.',
        ],
        sampleDialogueOrSpeech:
          'Bildkarte „Turnschuhe“:\nKandidat A: Entschuldigung, können Sie mir bitte diese Turnschuhe in Größe 42 bringen?\nKandidat B: Ja, gern! Einen Moment bitte, ich schaue im Lager nach.\n\nBildkarte „Tasche“:\nKandidat B: Brauchen Sie eine Tasche für die Jacke und den Schal?\nKandidat A: Ja, bitte. Eine große Tasche wäre super.\n\nBildkarte „Rechnung“:\nKandidat A: Kann ich bitte die Rechnung bekommen? Das Kleid ist ein Geschenk.\nKandidat B: Selbstverständlich! Hier ist die Rechnung für den Umtausch.',
        sampleDialogueOrSpeechEn:
          'Picture card "Sneakers":\nCandidate A: Excuse me, could you please bring me these sneakers in size 42?\nCandidate B: Yes, gladly! One moment please, I will check in the stockroom.\n\nPicture card "Bag":\nCandidate B: Do you need a bag for the jacket and the scarf?\nCandidate A: Yes, please. A large bag would be great.\n\nPicture card "Receipt":\nCandidate A: Can I please get the receipt? The dress is a gift.\nCandidate B: Certainly! Here is the receipt for an exchange.',
        durationMinutes: 6,
      },
    ],
  },
  {
    serialNumber: 'DE-A1-SP-37',
    title: 'GOETHE A1 PRÜFUNG — Exam Set 37: Bahnhof, Bus & Verspätung · Taxi & Flughafen',
    subtitle: 'Start Deutsch 1 · Kandidatenblätter · Sprechen (circa 15 Minuten)',
    examBoard: 'Goethe-Institut · GOETHE A1 PRÜFUNG (Start Deutsch 1)',
    theme: 'Teil 2: Bus, Bahn & Verspätung / Taxi & Flughafen · Teil 3: Zug / Fahrplan, Bushaltestelle, Taxi, Flughafen, Bahnhof, Fahrkarte u. a.',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich mit allen 7 Stichwörtern vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Buchstabieren Sie Ihren Nachnamen und nennen Sie Ihre Flug- oder Gleisnummer.',
        promptContent:
          'Start Deutsch 1 · Kandidatenblätter — Teil 1: Sich vorstellen.\nStichwörter: Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?\nZusatzaufgabe der Prüfungsperson: Bitte buchstabieren Sie Ihren Nachnamen. Wie ist Ihre Telefonnummer?',
        bulletPoints: [
          'Nennen Sie Name, Alter, Land, Wohnort, Sprachen, Beruf und Hobby sicher.',
          'Verwenden Sie „von Beruf“ oder „ich arbeite als“.',
          'Sprechen Sie die Ziffern der Telefonnummer getrennt.',
        ],
        usefulPhrases: [
          'Guten Tag! Ich heiße Elena Popescu.',
          'Ich bin 33 Jahre alt und komme aus Rumänien.',
          'Ich wohne in Frankfurt und arbeite als Krankenschwester.',
          'Ich spreche Rumänisch, Deutsch und Englisch.',
          'Meine Telefonnummer ist 0160 88 21 34.',
        ],
        sampleDialogueOrSpeech:
          'Kandidatin: Guten Tag! Ich heiße Elena Popescu. Ich bin 33 Jahre alt. Ich komme aus Rumänien, aus Bukarest, und wohne jetzt in Frankfurt. Ich spreche Rumänisch, Deutsch und Englisch. Von Beruf bin ich Krankenschwester. Meine Hobbys sind Schwimmen und Reisen.\nPrüfer: Bitte buchstabieren Sie Ihren Nachnamen.\nKandidatin: P-O-P-E-S-C-U.\nPrüfer: Wie ist Ihre Telefonnummer?\nKandidatin: 0160 88 21 34.',
        sampleDialogueOrSpeechEn:
          'Candidate: Hello! My name is Elena Popescu. I am 33 years old. I come from Romania, from Bucharest, and now I live in Frankfurt. I speak Romanian, German, and English. By profession I am a nurse. My hobbies are swimming and traveling.\nExaminer: Please spell your surname.\nCandidate: P-O-P-E-S-C-U.\nExaminer: What is your phone number?\nCandidate: 0160 88 21 34.',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Ziehen Sie eine Wortkarte zu „Bus, Bahn & Verspätung“ oder „Taxi & Flughafen“. Stellen Sie eine klare Reisefrage und antworten Sie.',
        promptContent:
          'Thema A: Bus, Bahn & Verspätung — Wortkarten: Verspätung, Gleis, Bus, Umsteigen, Fahrplan, Durchsage\nThema B: Taxi & Flughafen — Wortkarten: Taxi, Flughafen, Abflug, Koffer, Reisepass, Preis',
        bulletPoints: [
          'Fragen Sie nach Verspätung, Gleiswechsel oder Umsteigen.',
          'Bei „Taxi & Flughafen“: Fragen Sie nach Fahrzeit und Fahrpreis.',
          'Antworten Sie präzise mit Zahlen und Uhrzeiten.',
        ],
        usefulPhrases: [
          'Hat der Zug nach Berlin Verspätung?',
          'Muss ich in Kassel umsteigen?',
          'Wie lange fährt das Taxi zum Flughafen?',
          'Wann ist der Abflug nach Rom?',
          'Wo steht mein Koffer?',
        ],
        sampleDialogueOrSpeech:
          'Thema Bus, Bahn & Verspätung (Karten: Verspätung, Gleis, Umsteigen):\nKandidat A: Entschuldigung, hat der Zug Verspätung?\nKandidat B: Ja, leider zwanzig Minuten. Und er fährt heute von Gleis 9.\nKandidat A: Muss ich dann noch umsteigen?\nKandidat B: Nein, das ist ein direkter Zug.\n\nThema Taxi & Flughafen (Karten: Taxi, Flughafen, Preis):\nKandidat B: Wie viel kostet ein Taxi vom Bahnhof zum Flughafen?\nKandidat A: Ungefähr 35 Euro. Die Fahrt dauert etwa 25 Minuten.',
        sampleDialogueOrSpeechEn:
          'Topic Bus, Train & Delay (Cards: Verspätung, Gleis, Umsteigen):\nCandidate A: Excuse me, is the train delayed?\nCandidate B: Yes, unfortunately twenty minutes. And it leaves today from platform 9.\nCandidate A: Do I still have to transfer then?\nCandidate B: No, it is a direct train.\n\nTopic Taxi & Airport (Cards: Taxi, Flughafen, Preis):\nCandidate B: How much does a taxi from the station to the airport cost?\nCandidate A: Around 35 euros. The ride takes about 25 minutes.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Ziehen Sie eine Bildkarte aus Set 37 und formulieren Sie eine höfliche Bitte auf Reisen.',
        promptContent:
          'Bildkarten (1–6): Zug / Fahrplan, Bushaltestelle, Taxi, Flughafen, Bahnhof, Fahrkarte\nBildkarten (7–12): Koffer, Reisepass, Uhr, Rucksack, Stadtplan, Münzen / Geld',
        bulletPoints: [
          'Bitten Sie höflich um Auskunft, Hilfe mit dem Gepäck oder ein Taxi.',
          'Verwenden Sie „Können Sie bitte…?“, „Darf ich…?“, „Wissen Sie…?“. ',
          'Antworten Sie verständlich und freundlich.',
        ],
        usefulPhrases: [
          'Können Sie mich bitte zum Flughafen fahren?',
          'Entschuldigung, wo ist die nächste Bushaltestelle?',
          'Haben Sie bitte meine Fahrkarte gesehen?',
          'Können Sie mir bitte beim Koffer helfen?',
          'Ja, gern! Steigen Sie bitte ein.',
        ],
        sampleDialogueOrSpeech:
          'Bildkarte „Taxi“:\nKandidat A: Guten Tag! Können Sie mich bitte schnell zum Flughafen bringen? Mein Flug geht um 18 Uhr.\nKandidat B: Ja, natürlich! Steigen Sie ein, wir sind in 20 Minuten da.\n\nBildkarte „Bushaltestelle“:\nKandidat B: Entschuldigung, können Sie mir bitte sagen, wo die Bushaltestelle ist?\nKandidat A: Gehen Sie geradeaus bis zum Bahnhof, dort halten die Busse.\n\nBildkarte „Fahrkarte“:\nKandidat A: Kannst du bitte am Automaten eine Fahrkarte für mich mitkaufen?\nKandidat B: Ja, klar! Gib mir bitte das Geld.',
        sampleDialogueOrSpeechEn:
          'Picture card "Taxi":\nCandidate A: Hello! Could you please take me quickly to the airport? My flight leaves at 6 p.m.\nCandidate B: Yes, of course! Get in, we will be there in 20 minutes.\n\nPicture card "Bus stop":\nCandidate B: Excuse me, can you please tell me where the bus stop is?\nCandidate A: Go straight ahead to the station, the buses stop there.\n\nPicture card "Ticket":\nCandidate A: Can you please buy a ticket for me at the machine too?\nCandidate B: Yes, sure! Please give me the money.',
        durationMinutes: 6,
      },
    ],
  },
  {
    serialNumber: 'DE-A1-SP-38',
    title: 'GOETHE A1 PRÜFUNG — Exam Set 38: Krankenhaus & Gesundheit · Schwimmen & Sport',
    subtitle: 'Start Deutsch 1 · Kandidatenblätter · Sprechen (circa 15 Minuten)',
    examBoard: 'Goethe-Institut · GOETHE A1 PRÜFUNG (Start Deutsch 1)',
    theme: 'Teil 2: Krankenhaus & Gesundheit / Schwimmen & Sport · Teil 3: Arzt, Apotheke / Tabletten, Schwimmbad, Fußball, Wasserflasche, Turnschuhe u. a.',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich mit allen 7 Stichwörtern vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Buchstabieren Sie Ihren Nachnamen und nennen Sie Ihr Alter.',
        promptContent:
          'Start Deutsch 1 · Kandidatenblätter — Teil 1: Sich vorstellen.\nStichwörter: Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?\nZusatzaufgabe der Prüfungsperson: Bitte buchstabieren Sie Ihren Nachnamen. Wie ist Ihre Hausnummer?',
        bulletPoints: [
          'Nennen Sie alle 7 Punkte ruhig und deutlich.',
          'Verwenden Sie „von Beruf“ für Ihren Beruf.',
          'Üben Sie Umlaute (Ü/Ö/Ä) beim Buchstabieren.',
        ],
        usefulPhrases: [
          'Guten Tag! Ich heiße Yusuf Yılmaz.',
          'Ich bin 35 Jahre alt und komme aus der Türkei.',
          'Ich wohne in Hannover und arbeite als Physiotherapeut.',
          'Meine Hobbys sind Schwimmen und Fußball.',
          'Meine Hausnummer ist neun (9).',
        ],
        sampleDialogueOrSpeech:
          'Kandidat: Guten Tag! Ich heiße Yusuf Yılmaz. Ich bin 35 Jahre alt. Ich komme aus der Türkei, aus Ankara, und wohne jetzt in Hannover. Ich spreche Türkisch, Deutsch und etwas Englisch. Von Beruf bin ich Physiotherapeut. Meine Hobbys sind Schwimmen und Fußball spielen.\nPrüferin: Buchstabieren Sie bitte Ihren Nachnamen.\nKandidat: Y-I-L-M-A-Z.\nPrüferin: Und wie ist Ihre Hausnummer?\nKandidat: Neun (9).',
        sampleDialogueOrSpeechEn:
          'Candidate: Hello! My name is Yusuf Yılmaz. I am 35 years old. I come from Turkey, from Ankara, and now I live in Hanover. I speak Turkish, German, and some English. By profession I am a physiotherapist. My hobbies are swimming and playing soccer.\nExaminer: Please spell your surname.\nCandidate: Y-I-L-M-A-Z.\nExaminer: And what is your house number?\nCandidate: Nine (9).',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Ziehen Sie eine Wortkarte zu „Krankenhaus & Gesundheit“ oder „Schwimmen & Sport“. Formulieren Sie eine Frage und antworten Sie passend.',
        promptContent:
          'Thema A: Krankenhaus & Gesundheit — Wortkarten: Termin, Fieber, Schmerzen, Medikament, Rezept, Pause\nThema B: Schwimmen & Sport — Wortkarten: Schwimmbad, Eintritt, Training, Wasser, Fahrrad, Uhrzeit',
        bulletPoints: [
          'Fragen Sie bei „Gesundheit“ nach Terminen oder Beschwerden.',
          'Fragen Sie bei „Sport“ nach Trainingszeiten und Eintrittspreis.',
          'Geben Sie kurze, hilfreiche Antworten.',
        ],
        usefulPhrases: [
          'Haben Sie starke Schmerzen oder Fieber?',
          'Wo bekomme ich das Medikament mit diesem Rezept?',
          'Wann öffnet das Schwimmbad am Sonntag?',
          'Wie viel kostet der Eintritt?',
          'Wann beginnt dein Fußballtraining?',
        ],
        sampleDialogueOrSpeech:
          'Thema Krankenhaus & Gesundheit (Karten: Fieber, Rezept, Medikament):\nKandidat A: Ich habe Fieber und Kopfschmerzen. Was soll ich tun?\nKandidat B: Gehen Sie bitte zum Arzt. Er gibt Ihnen ein Rezept für ein Medikament.\nKandidat A: Danke, das mache ich sofort.\n\nThema Schwimmen & Sport (Karten: Schwimmbad, Eintritt, Uhrzeit):\nKandidat B: Wann gehst du ins Schwimmbad?\nKandidat A: Um 16 Uhr. Der Eintritt kostet nur 4 Euro.',
        sampleDialogueOrSpeechEn:
          'Topic Hospital & Health (Cards: Fieber, Rezept, Medikament):\nCandidate A: I have a fever and a headache. What should I do?\nCandidate B: Please go to the doctor. He will give you a prescription for a medication.\nCandidate A: Thanks, I will do that right away.\n\nTopic Swimming & Sport (Cards: Schwimmbad, Eintritt, Uhrzeit):\nCandidate B: When are you going to the swimming pool?\nCandidate A: At 4 p.m. The admission costs only 4 euros.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Ziehen Sie eine Bildkarte aus Set 38 und formulieren Sie eine höfliche Bitte.',
        promptContent:
          'Bildkarten (1–6): Arzt, Apotheke / Tabletten, Schwimmbad, Fußball, Wasserflasche, Turnschuhe\nBildkarten (7–12): Handtücher, Salat, Äpfel, Bett, Uhr, Kalender',
        bulletPoints: [
          'Bei „Arzt“ oder „Apotheke“: Bitten Sie um einen Termin oder Tabletten.',
          'Bei „Wasserflasche“ oder „Handtücher“: Bitten Sie freundlich beim Sport.',
          'Reagieren Sie einfühlsam („Gute Besserung!“ oder „Ja, gern!“).',
        ],
        usefulPhrases: [
          'Können Sie mir bitte einen Termin beim Arzt geben?',
          'Können Sie mir bitte Tabletten in der Apotheke kaufen?',
          'Wollen wir am Freitag ins Schwimmbad gehen?',
          'Kannst du mir bitte ein Handtuch und Wasser mitbringen?',
          'Ja, natürlich! Gute Besserung!',
        ],
        sampleDialogueOrSpeech:
          'Bildkarte „Apotheke / Tabletten“:\nKandidat A: Mir geht es nicht gut. Kannst du mir bitte Tabletten aus der Apotheke holen?\nKandidat B: Ja, sofort! Ruh dich aus und gute Besserung!\n\nBildkarte „Schwimmbad“:\nKandidat B: Hast du Lust, am Samstag ins Schwimmbad zu gehen?\nKandidat A: Ja, super! Ich bringe meine Handtücher mit.\n\nBildkarte „Wasserflasche“:\nKandidat A: Darf ich bitte kurz deine Wasserflasche haben? Ich habe großen Durst.\nKandidat B: Klar, hier bitte!',
        sampleDialogueOrSpeechEn:
          'Picture card "Pharmacy / Tablets":\nCandidate A: I am not feeling well. Can you please get me tablets from the pharmacy?\nCandidate B: Yes, right away! Rest and get well soon!\n\nPicture card "Swimming pool":\nCandidate B: Do you feel like going to the swimming pool on Saturday?\nCandidate A: Yes, great! I will bring my towels.\n\nPicture card "Water bottle":\nCandidate A: May I please have your water bottle for a moment? I am very thirsty.\nCandidate B: Sure, here you go!',
        durationMinutes: 6,
      },
    ],
  },
  {
    serialNumber: 'DE-A1-SP-39',
    title: 'GOETHE A1 PRÜFUNG — Exam Set 39: Postamt, Pakete & Briefe · Zeitungen & Lesen',
    subtitle: 'Start Deutsch 1 · Kandidatenblätter · Sprechen (circa 15 Minuten)',
    examBoard: 'Goethe-Institut · GOETHE A1 PRÜFUNG (Start Deutsch 1)',
    theme: 'Teil 2: Postamt & Pakete / Zeitungen & Lesen · Teil 3: Post / Briefumschlag, Paket, Zeitung, Buch, Bibliothek, Brille u. a.',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich in der Gruppe vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Buchstabieren Sie Ihren Nachnamen und nennen Sie Ihre Telefonnummer.',
        promptContent:
          'Start Deutsch 1 · Kandidatenblätter — Teil 1: Sich vorstellen.\nStichwörter: Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?\nZusatzaufgabe der Prüfungsperson: Bitte buchstabieren Sie Ihren Nachnamen. Wie ist Ihre Telefonnummer?',
        bulletPoints: [
          'Sprechen Sie klar und nicht zu schnell.',
          'Nennen Sie bei „Hobby“ Aktivitäten wie Lesen oder Schreiben.',
          'Sprechen Sie jede Ziffer der Telefonnummer einzeln.',
        ],
        usefulPhrases: [
          'Guten Tag! Ich heiße Claire Dubois.',
          'Ich bin 32 Jahre alt und komme aus Frankreich.',
          'Ich wohne in Freiburg und bin Journalistin.',
          'Ich spreche Französisch, Deutsch und Englisch.',
          'Meine Telefonnummer ist 0176 55 10 29.',
        ],
        sampleDialogueOrSpeech:
          'Kandidatin: Guten Tag! Ich heiße Claire Dubois. Ich bin 32 Jahre alt. Ich komme aus Frankreich, aus Lyon, und wohne jetzt in Freiburg. Ich spreche Französisch, Deutsch und Englisch. Von Beruf bin ich Journalistin. Meine Hobbys sind Bücher lesen und fotografieren.\nPrüfer: Bitte buchstabieren Sie Ihren Nachnamen.\nKandidatin: D-U-B-O-I-S.\nPrüfer: Wie ist Ihre Telefonnummer?\nKandidatin: 0176 55 10 29.',
        sampleDialogueOrSpeechEn:
          'Candidate: Hello! My name is Claire Dubois. I am 32 years old. I come from France, from Lyon, and now I live in Freiburg. I speak French, German, and English. By profession I am a journalist. My hobbies are reading books and photography.\nExaminer: Please spell your surname.\nCandidate: D-U-B-O-I-S.\nExaminer: What is your phone number?\nCandidate: 0176 55 10 29.',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Ziehen Sie eine Wortkarte zu „Postamt, Pakete & Briefe“ oder „Zeitungen & Lesen“. Stellen Sie eine Frage und antworten Sie.',
        promptContent:
          'Thema A: Postamt & Pakete — Wortkarten: Briefmarke, Adresse, Paket, Schalter, Gewicht, Preis\nThema B: Zeitungen & Lesen — Wortkarten: Zeitung, Buch, Bibliothek, ausleihen, öffnen, Lieblingsbuch',
        bulletPoints: [
          'Bei „Postamt“: Fragen Sie nach Briefmarke, Preis oder Öffnungszeit.',
          'Bei „Lesen“: Fragen Sie, was der Partner liest oder wo die Bibliothek ist.',
          'Antworten Sie präzise und freundlich.',
        ],
        usefulPhrases: [
          'Wie viel kostet eine Briefmarke nach Frankreich?',
          'Wo ist der Schalter für Pakete?',
          'Was ist dein Lieblingsbuch?',
          'Wie lange darf man ein Buch ausleihen?',
          'Wann öffnet die Bibliothek am Morgen?',
        ],
        sampleDialogueOrSpeech:
          'Thema Postamt & Pakete (Karten: Briefmarke, Paket, Preis):\nKandidat A: Entschuldigung, was kostet dieses Paket nach Frankreich?\nKandidat B: Das kostet 15 Euro. Brauchen Sie auch eine Briefmarke für einen Brief?\nKandidat A: Ja, bitte eine Briefmarke für 1,25 Euro.\n\nThema Zeitungen & Lesen (Karten: Bibliothek, ausleihen, Zeitung):\nKandidat B: Wo kann man eine deutsche Zeitung lesen?\nKandidat A: In der Bibliothek. Dort können Sie auch viele Bücher für vier Wochen ausleihen.',
        sampleDialogueOrSpeechEn:
          'Topic Post Office & Packages (Cards: Briefmarke, Paket, Preis):\nCandidate A: Excuse me, how much does this package to France cost?\nCandidate B: That costs 15 euros. Do you also need a stamp for a letter?\nCandidate A: Yes, please, a stamp for 1.25 euros.\n\nTopic Newspapers & Reading (Cards: Bibliothek, ausleihen, Zeitung):\nCandidate B: Where can one read a German newspaper?\nCandidate A: At the library. There you can also borrow many books for four weeks.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Ziehen Sie eine Bildkarte aus Set 39 und formulieren Sie eine höfliche Bitte.',
        promptContent:
          'Bildkarten (1–6): Post / Briefumschlag, Paket, Zeitung, Buch, Bibliothek, Brille\nBildkarten (7–12): Kugelschreiber, Bleistift, Wörterbuch, Münzen / Geld, Tischlampe, Stadtplan',
        bulletPoints: [
          'Bitten Sie jemanden, ein „Paket“ oder einen „Brief“ zur Post zu bringen.',
          'Bitten Sie um eine „Zeitung“, ein „Wörterbuch“ oder einen „Kugelschreiber“.',
          'Reagieren Sie hilfsbereit.',
        ],
        usefulPhrases: [
          'Können Sie bitte diesen Brief zur Post bringen?',
          'Darf ich kurz Ihre Zeitung lesen?',
          'Kannst du mir bitte ein Wörterbuch leihen?',
          'Ich brauche bitte einen Kugelschreiber für die Adresse.',
          'Ja, gern! Ich gebe sie Ihnen sofort.',
        ],
        sampleDialogueOrSpeech:
          'Bildkarte „Post / Briefumschlag“:\nKandidat A: Du gehst in die Stadt. Kannst du bitte diesen Brief zur Post bringen?\nKandidat B: Ja, natürlich! Gib ihn mir bitte, ich werfe ihn sofort ein.\n\nBildkarte „Zeitung“:\nKandidat B: Entschuldigung, lesen Sie die Zeitung noch? Darf ich sie kurz haben?\nKandidat A: Ich bin gerade fertig. Hier, bitte schön!\n\nBildkarte „Wörterbuch“:\nKandidat A: Ich verstehe dieses Wort nicht. Kannst du mir bitte dein Wörterbuch geben?\nKandidat B: Ja, gern. Schau mal auf Seite vierzig.',
        sampleDialogueOrSpeechEn:
          'Picture card "Post / Envelope":\nCandidate A: You are going into town. Can you please take this letter to the post office?\nCandidate B: Yes, of course! Give it to me please, I will drop it off right away.\n\nPicture card "Newspaper":\nCandidate B: Excuse me, are you still reading the newspaper? May I have it for a moment?\nCandidate A: I just finished. Here you go!\n\nPicture card "Dictionary":\nCandidate A: I do not understand this word. Can you please give me your dictionary?\nCandidate B: Yes, gladly. Look on page forty.',
        durationMinutes: 6,
      },
    ],
  },
  {
    serialNumber: 'DE-A1-SP-40',
    title: 'GOETHE A1 PRÜFUNG — Exam Set 40: Camping, Strand & Meer · Reisewetter',
    subtitle: 'Start Deutsch 1 · Kandidatenblätter · Sprechen (circa 15 Minuten)',
    examBoard: 'Goethe-Institut · GOETHE A1 PRÜFUNG (Start Deutsch 1)',
    theme: 'Teil 2: Camping, Strand & Meer / Reisewetter · Teil 3: Sonne, Hafen & Schiff, Berge, Fluss, Regenschirm, Kamera u. a.',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich in der Gruppe anhand der 7 Stichwörter vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Buchstabieren Sie Ihren Nachnamen und nennen Sie Ihr Alter.',
        promptContent:
          'Start Deutsch 1 · Kandidatenblätter — Teil 1: Sich vorstellen.\nStichwörter: Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?\nZusatzaufgabe der Prüfungsperson: Bitte buchstabieren Sie Ihren Nachnamen. Wie ist Ihre Postleitzahl?',
        bulletPoints: [
          'Verwenden Sie klare Sätze im Präsens.',
          'Nennen Sie Land, Wohnort und Sprachen mit korrekten Präpositionen.',
          'Sprechen Sie die Postleitzahl Ziffer für Ziffer aus.',
        ],
        usefulPhrases: [
          'Guten Tag! Ich heiße Mateo Silva.',
          'Ich bin 28 Jahre alt und komme aus Brasilien.',
          'Ich wohne in Bremen und bin Fotograf.',
          'Meine Hobbys sind Schwimmen und Fotografieren.',
          'Meine Postleitzahl ist 28195.',
        ],
        sampleDialogueOrSpeech:
          'Kandidat: Guten Tag! Ich heiße Mateo Silva. Ich bin 28 Jahre alt. Ich komme aus Brasilien, aus Recife, und wohne jetzt in Bremen. Ich spreche Portugiesisch, Englisch und Deutsch. Von Beruf bin ich Fotograf. Meine Hobbys sind Reisen und Schwimmen.\nPrüferin: Buchstabieren Sie bitte Ihren Nachnamen.\nKandidat: S-I-L-V-A.\nPrüferin: Und wie ist Ihre Postleitzahl?\nKandidat: Zwei-acht-eins-neun-fünf (28195).',
        sampleDialogueOrSpeechEn:
          'Candidate: Hello! My name is Mateo Silva. I am 28 years old. I come from Brazil, from Recife, and now I live in Bremen. I speak Portuguese, English, and German. By profession I am a photographer. My hobbies are traveling and swimming.\nExaminer: Please spell your surname.\nCandidate: S-I-L-V-A.\nExaminer: And what is your postal code?\nCandidate: Two-eight-one-nine-five (28195).',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Ziehen Sie eine Wortkarte zu „Camping, Strand & Meer“ oder „Reisewetter“. Stellen Sie eine Frage und antworten Sie.',
        promptContent:
          'Thema A: Camping, Strand & Meer — Wortkarten: Strand, Meer, Urlaub, Schwimmen, Boot, Rucksack\nThema B: Reisewetter — Wortkarten: Sonne, Regen, Wind, warm, kalt, Sommer',
        bulletPoints: [
          'Fragen Sie nach Urlaubszielen („Fahren Sie ans Meer oder in die Berge?“).',
          'Fragen Sie nach dem Wetter („Wie ist das Wetter im Sommer?“).',
          'Verwenden Sie einfache Adjektive wie „warm“, „kalt“, „sonnig“.',
        ],
        usefulPhrases: [
          'Fahren Sie im Urlaub lieber ans Meer oder in die Berge?',
          'Ist das Wasser im Meer warm?',
          'Scheint am Strand die Sonne?',
          'Gibt es im Sommer viel Regen?',
          'Was nehmen Sie im Rucksack mit?',
        ],
        sampleDialogueOrSpeech:
          'Thema Camping, Strand & Meer (Karten: Strand, Boot, Rucksack):\nKandidat A: Fährst du im August an den Strand?\nKandidat B: Ja, wir fahren ans Meer und machen eine Tour mit dem Boot.\nKandidat A: Toll! Vergiss deinen Rucksack und die Kamera nicht.\n\nThema Reisewetter (Karten: Sonne, warm, Wind):\nKandidat B: Wie ist das Wetter am Meer?\nKandidat A: Sehr schön! Die Sonne scheint, es ist warm, aber es gibt ein bisschen Wind.',
        sampleDialogueOrSpeechEn:
          'Topic Camping, Beach & Sea (Cards: Strand, Boot, Rucksack):\nCandidate A: Are you going to the beach in August?\nCandidate B: Yes, we are going to the sea and taking a boat tour.\nCandidate A: Great! Do not forget your backpack and the camera.\n\nTopic Travel Weather (Cards: Sonne, warm, Wind):\nCandidate B: How is the weather at the sea?\nCandidate A: Very nice! The sun is shining, it is warm, but there is a bit of wind.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Ziehen Sie eine Bildkarte aus Set 40 und formulieren Sie eine höfliche Bitte im Urlaub.',
        promptContent:
          'Bildkarten (1–6): Sonne, Hafen & Schiff, Berge, Fluss, Regenschirm, Kamera\nBildkarten (7–12): Rucksack, Brille, Mütze, Wasserflasche, Eiswaffel, Baum im Wind',
        bulletPoints: [
          'Bei „Regenschirm“: Bitten Sie bei Regen um einen Schirm.',
          'Bei „Eiswaffel“ oder „Wasserflasche“: Laden Sie den Partner freundlich ein.',
          'Bei „Kamera“: Bitten Sie um ein Urlaubsfoto vor dem Schiff oder den Bergen.',
        ],
        usefulPhrases: [
          'Es regnet! Kannst du mir bitte deinen Regenschirm leihen?',
          'Machen Sie bitte ein Foto von uns vor dem Schiff?',
          'Wollen wir zusammen ein Eis essen?',
          'Gib mir bitte die Wasserflasche aus dem Rucksack.',
          'Ja, gern! Hier ist sie.',
        ],
        sampleDialogueOrSpeech:
          'Bildkarte „Regenschirm“:\nKandidat A: Oh, es fängt an zu regnen! Hast du vielleicht einen Regenschirm für mich?\nKandidat B: Ja, komm mit unter meinen Regenschirm!\n\nBildkarte „Eiswaffel“:\nKandidat B: Die Sonne ist heute sehr warm. Wollen wir eine Eiswaffel kaufen?\nKandidat A: Ja, super Idee! Ich nehme Schokolade und Zitrone.\n\nBildkarte „Kamera“:\nKandidat A: Entschuldigung, können Sie bitte ein Foto von uns am Hafen machen?\nKandidat B: Sehr gern! Das Schiff im Hintergrund sieht toll aus.',
        sampleDialogueOrSpeechEn:
          'Picture card "Umbrella":\nCandidate A: Oh, it is starting to rain! Do you perhaps have an umbrella for me?\nCandidate B: Yes, come under my umbrella!\n\nPicture card "Ice cream cone":\nCandidate B: The sun is very warm today. Shall we buy an ice cream cone?\nCandidate A: Yes, great idea! I will take chocolate and lemon.\n\nPicture card "Camera":\nCandidate A: Excuse me, could you please take a photo of us at the harbor?\nCandidate B: Very gladly! The ship in the background looks great.',
        durationMinutes: 6,
      },
    ],
  },
];
