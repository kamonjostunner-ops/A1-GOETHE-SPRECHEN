import { ExamSet } from '../types/exam';

export const EXAM_SETS_BATCH_3: ExamSet[] = [
  {
    serialNumber: 'DE-A1-SP-21',
    title: 'GOETHE A1 PRÜFUNG — Exam Set 21: Bahnreise & Bahnhof · Wegbeschreibung',
    subtitle: 'Start Deutsch 1 · Kandidatenblätter · Sprechen (circa 15 Minuten)',
    examBoard: 'Goethe-Institut · GOETHE A1 PRÜFUNG (Start Deutsch 1)',
    theme: 'Teil 2: Bahnreise & Bahnhof / Wegbeschreibung · Teil 3: Bahnhof, Zug / Fahrplan, Fahrkarte, Koffer, Stadtplan, Bushaltestelle u. a.',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich in der Gruppe anhand der 7 Stichwörter vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Buchstabieren Sie anschließend Ihren Nachnamen und nennen Sie Ihre Hausnummer.',
        promptContent:
          'Start Deutsch 1 · Kandidatenblätter — Teil 1: Sich vorstellen.\nStichwörter: Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?\nZusatzaufgabe der Prüfungsperson: Bitte buchstabieren Sie Ihren Nachnamen. Wie ist Ihre Hausnummer?',
        bulletPoints: [
          'Nennen Sie alle 7 Angaben flüssig und verständlich im Präsens.',
          'Verwenden Sie bei „Land“ und „Wohnort“ die richtigen Präpositionen („aus“, „in“).',
          'Buchstabieren Sie langsam, besonders Umlaute oder Doppelbuchstaben.',
        ],
        usefulPhrases: [
          'Guten Tag! Ich heiße Tomás García.',
          'Ich bin 28 Jahre alt und komme aus Spanien.',
          'Jetzt wohne ich in Frankfurt.',
          'Ich spreche Spanisch, Englisch und Deutsch.',
          'Meine Hausnummer ist achtzehn (18).',
        ],
        sampleDialogueOrSpeech:
          'Kandidat: Guten Tag! Ich heiße Tomás García. Ich bin 28 Jahre alt. Ich komme aus Spanien, aus Valencia, und wohne jetzt in Frankfurt. Ich spreche Spanisch, Englisch und etwas Deutsch. Von Beruf bin ich Koch. Meine Hobbys sind Radfahren und Kochen.\nPrüferin: Buchstabieren Sie bitte Ihren Nachnamen.\nKandidat: G-A-R-C-I-A.\nPrüferin: Und wie ist Ihre Hausnummer?\nKandidat: Achtzehn (18).',
        sampleDialogueOrSpeechEn:
          'Candidate: Hello! My name is Tomás García. I am 28 years old. I come from Spain, from Valencia, and now I live in Frankfurt. I speak Spanish, English, and some German. By profession I am a chef. My hobbies are cycling and cooking.\nExaminer: Please spell your surname.\nCandidate: G-A-R-C-I-A.\nExaminer: And what is your house number?\nCandidate: Eighteen (18).',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Ziehen Sie eine Wortkarte zu „Bahnreise & Bahnhof“ oder „Wegbeschreibung“. Stellen Sie Ihrem Partner eine präzise Frage und beantworten Sie die Gegenfrage.',
        promptContent:
          'Thema A: Bahnreise & Bahnhof — Wortkarten: Fahrkarte, Gleis, Abfahrt, Ankunft, Gepäck, Schalter\nThema B: Wegbeschreibung — Wortkarten: links, rechts, geradeaus, Kreuzung, Ampel, Nähe',
        bulletPoints: [
          'Bei „Bahnreise“: Fragen Sie nach Abfahrt, Ankunft, Gleis oder dem Fahrkartenschalter.',
          'Bei „Wegbeschreibung“: Fragen Sie mit „Wo ist…?“, „Wie komme ich…?“.',
          'Antworten Sie mit klaren Richtungswörtern („immer geradeaus, dann links“).',
        ],
        usefulPhrases: [
          'Wann ist die Ankunft des Zuges in Berlin?',
          'Wo ist bitte der Fahrkartenschalter?',
          'Wie komme ich vom Bahnhof zum Rathaus?',
          'Gehe ich an der Kreuzung rechts oder links?',
          'Gehen Sie bis zur Ampel und dann geradeaus.',
        ],
        sampleDialogueOrSpeech:
          'Thema Bahnreise & Bahnhof (Karten: Fahrkarte, Abfahrt, Gleis):\nKandidat A: Entschuldigung, wann ist die Abfahrt nach Hamburg?\nKandidat B: Der Zug fährt um 11:20 Uhr auf Gleis 3 ab. Hast du schon eine Fahrkarte?\nKandidat A: Nein, ich kaufe sie jetzt am Schalter.\n\nThema Wegbeschreibung (Karten: links, Ampel, Nähe):\nKandidat B: Ist hier in der Nähe eine Bank?\nKandidat A: Ja! Gehen Sie geradeaus bis zur Ampel und dann nach links. Nach 100 Metern ist die Bank.',
        sampleDialogueOrSpeechEn:
          'Topic Train Travel & Station (Cards: Fahrkarte, Abfahrt, Gleis):\nCandidate A: Excuse me, when is the departure to Hamburg?\nCandidate B: The train departs at 11:20 a.m. on platform 3. Do you already have a ticket?\nCandidate A: No, I am buying it at the counter now.\n\nTopic Directions (Cards: links, Ampel, Nähe):\nCandidate B: Is there a bank nearby?\nCandidate A: Yes! Go straight ahead to the traffic light and then turn left. After 100 meters is the bank.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Ziehen Sie eine Bildkarte aus Set 21 und formulieren Sie eine höfliche Bitte rund um Bahnhof und Stadtweg. Ihr Partner reagiert darauf.',
        promptContent:
          'Bildkarten (1–6): Bahnhof, Zug / Fahrplan, Fahrkarte, Koffer, Stadtplan, Bushaltestelle\nBildkarten (7–12): Taxi, Uhr, Telefon, Rucksack, Pause / Kaffee, Kaffeeautomat',
        bulletPoints: [
          'Bitten Sie höflich um Orientierung („Können Sie mir auf dem Stadtplan zeigen…?“).',
          'Bei „Telefon“ oder „Uhr“: Fragen Sie nach einem kurzen Anruf oder der genauen Uhrzeit.',
          'Reagieren Sie hilfsbereit und verständlich.',
        ],
        usefulPhrases: [
          'Können Sie mir bitte auf dem Stadtplan den Weg zum Bahnhof zeigen?',
          'Entschuldigung, können Sie mir bitte sagen, wie spät es ist?',
          'Kann ich bitte kurz mit Ihrem Telefon anrufen?',
          'Wollen wir vor der Abfahrt noch einen Kaffee am Automaten holen?',
          'Ja, natürlich! Hier, bitte schön.',
        ],
        sampleDialogueOrSpeech:
          'Bildkarte „Zug / Fahrplan“:\nKandidat A: Entschuldigung, können Sie mir bitte am Fahrplan helfen? Wann fährt der nächste Zug nach Köln?\nKandidat B: Ja, gern! Schauen Sie hier: Um 14:05 Uhr auf Gleis 7.\n\nBildkarte „Uhr“:\nKandidat B: Entschuldigung, wie spät ist es bitte? Meine Uhr steht.\nKandidat A: Es ist genau Viertel vor drei.\n\nBildkarte „Kaffeeautomat“:\nKandidat A: Unser Zug hat noch Zeit. Holen wir uns bitte schnell zwei Kaffee am Automaten?\nKandidat B: Ja, tolle Idee, ich nehme einen schwarzen Kaffee!',
        sampleDialogueOrSpeechEn:
          'Picture card "Train / Timetable":\nCandidate A: Excuse me, could you please help me with the timetable? When does the next train to Cologne leave?\nCandidate B: Yes, gladly! Look here: At 2:05 p.m. on platform 7.\n\nPicture card "Watch":\nCandidate B: Excuse me, what time is it please? My watch stopped.\nCandidate A: It is exactly quarter to three.\n\nPicture card "Coffee machine":\nCandidate A: Our train still has time. Shall we quickly get two coffees from the machine?\nCandidate B: Yes, great idea, I will take a black coffee!',
        durationMinutes: 6,
      },
    ],
  },
  {
    serialNumber: 'DE-A1-SP-22',
    title: 'GOETHE A1 PRÜFUNG — Exam Set 22: Supermarkt & Preise · Frühstück & Getränke',
    subtitle: 'Start Deutsch 1 · Kandidatenblätter · Sprechen (circa 15 Minuten)',
    examBoard: 'Goethe-Institut · GOETHE A1 PRÜFUNG (Start Deutsch 1)',
    theme: 'Teil 2: Supermarkt & Preise / Frühstück & Getränke · Teil 3: Einkaufswagen, Äpfel / Obst, Tomate, Brötchen & Butter, Käse, Milch u. a.',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich in der Gruppe mit allen 7 Stichwörtern vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Buchstabieren Sie Ihren Vornamen und nennen Sie Ihre Telefonnummer.',
        promptContent:
          'Start Deutsch 1 · Kandidatenblätter — Teil 1: Sich vorstellen.\nStichwörter: Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?\nZusatzaufgabe der Prüfungsperson: Bitte buchstabieren Sie Ihren Vornamen. Wie ist Ihre Telefonnummer?',
        bulletPoints: [
          'Sprechen Sie in ganzen, einfachen A1-Sätzen.',
          'Nennen Sie bei „Sprachen“ Muttersprache und Deutsch.',
          'Nennen Sie die Telefonnummer deutlich Ziffer für Ziffer.',
        ],
        usefulPhrases: [
          'Guten Tag! Ich heiße Aylin Demir.',
          'Ich bin 25 Jahre alt und komme aus der Türkei.',
          'Ich wohne in Berlin und arbeite als Kassiererin.',
          'Meine Hobbys sind Backen und Schwimmen.',
          'Mein Vorname wird A-Y-L-I-N geschrieben.',
        ],
        sampleDialogueOrSpeech:
          'Kandidatin: Guten Tag! Ich heiße Aylin Demir. Ich bin 25 Jahre alt. Ich komme aus der Türkei, aus Izmir, und wohne jetzt in Berlin. Ich spreche Türkisch, Deutsch und Englisch. Von Beruf bin ich Kassiererin. Meine Hobbys sind Backen und Schwimmen.\nPrüfer: Bitte buchstabieren Sie Ihren Vornamen.\nKandidatin: A-Y-L-I-N.\nPrüfer: Wie ist Ihre Telefonnummer?\nKandidatin: 0174 39 50 12.',
        sampleDialogueOrSpeechEn:
          'Candidate: Hello! My name is Aylin Demir. I am 25 years old. I come from Turkey, from Izmir, and now I live in Berlin. I speak Turkish, German, and English. By profession I am a cashier. My hobbies are baking and swimming.\nExaminer: Please spell your first name.\nCandidate: A-Y-L-I-N.\nExaminer: What is your phone number?\nCandidate: 0174 39 50 12.',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Ziehen Sie eine Wortkarte zu „Supermarkt & Preise“ oder „Frühstück & Getränke“. Fragen Sie Ihren Partner und antworten Sie freundlich.',
        promptContent:
          'Thema A: Supermarkt & Preise — Wortkarten: Obst, Gemüse, Kasse, Preis, Tüte, Sonderangebot\nThema B: Frühstück & Getränke — Wortkarten: Brötchen, Butter, Käse, Kaffee, Milch, Orangensaft',
        bulletPoints: [
          'Fragen Sie nach Preisen („Was kostet ein Kilo Tomaten?“).',
          'Fragen Sie nach Frühstücksgewohnheiten („Essen Sie Brötchen mit Käse?“).',
          'Nennen Sie Mengenangaben wie „ein Liter Milch“, „zwei Brötchen“.',
        ],
        usefulPhrases: [
          'Was kostet heute das Obst im Sonderangebot?',
          'Wo stehen im Supermarkt Milch und Butter?',
          'Was isst du morgens gern zum Frühstück?',
          'Trinkst du lieber Kaffee oder Orangensaft?',
          'Brauchen Sie eine Tüte für den Einkauf?',
        ],
        sampleDialogueOrSpeech:
          'Thema Supermarkt & Preise (Karten: Preis, Kasse, Tüte):\nKandidat A: Entschuldigung, wie hoch ist der Preis für die Äpfel?\nKandidat B: Ein Kilo Äpfel kostet heute 2,49 Euro im Sonderangebot. Brauchen Sie an der Kasse eine Tüte?\nKandidat A: Nein, danke, ich habe meine eigene Tasche.\n\nThema Frühstück & Getränke (Karten: Brötchen, Käse, Orangensaft):\nKandidat B: Was isst du am Sonntag gern zum Frühstück?\nKandidat A: Ich esse zwei frische Brötchen mit Butter und Käse und trinke ein Glas Orangensaft.',
        sampleDialogueOrSpeechEn:
          'Topic Supermarket & Prices (Cards: Preis, Kasse, Tüte):\nCandidate A: Excuse me, what is the price of the apples?\nCandidate B: One kilo of apples costs 2.49 euros on special offer today. Do you need a bag at the checkout?\nCandidate A: No, thank you, I have my own bag.\n\nTopic Breakfast & Drinks (Cards: Brötchen, Käse, Orangensaft):\nCandidate B: What do you like to eat for breakfast on Sunday?\nCandidate A: I eat two fresh bread rolls with butter and cheese and drink a glass of orange juice.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Ziehen Sie eine Bildkarte aus Set 22 und bitten Sie Ihren Partner beim Einkaufen oder Frühstück um etwas. Reagieren Sie höflich.',
        promptContent:
          'Bildkarten (1–6): Einkaufswagen, Äpfel / Obst, Tomate, Brötchen & Butter, Käse, Milch\nBildkarten (7–12): Kaffeetasse, Tasse Tee, Wasserflasche, Bier / Getränk, Münzen / Geld, Tasche',
        bulletPoints: [
          'Bei „Käse“, „Tomate“ oder „Milch“: Bitten Sie im Laden oder am Tisch ums Reichen/Kaufen.',
          'Bei „Tasche“ oder „Einkaufswagen“: Bitten Sie um Hilfe beim Tragen oder Einpacken.',
          'Antworten Sie klar und freundlich.',
        ],
        usefulPhrases: [
          'Kannst du mir bitte ein Stück Käse geben?',
          'Bringst du mir aus dem Supermarkt bitte einen Liter Milch mit?',
          'Können Sie mir bitte ein Kilo rote Tomaten einpacken?',
          'Hilfst du mir bitte mit der schweren Einkaufstasche?',
          'Ja, sehr gern! Ich nehme gleich zwei Tüten Milch.',
        ],
        sampleDialogueOrSpeech:
          'Bildkarte „Milch“:\nKandidat A: Du gehst doch einkaufen. Kannst du bitte eine Flasche Milch mitbringen?\nKandidat B: Ja, klar! Brauchst du noch etwas?\n\nBildkarte „Käse“:\nKandidat B: Kannst du mir bitte den Käse und die Butter reichen?\nKandidat A: Gern! Hier, bitte schön.\n\nBildkarte „Tasche“:\nKandidat A: Die Tasche mit den Getränken ist schwer. Kannst du sie bitte kurz halten?\nKandidat B: Ja, natürlich, gib sie mir gern!',
        sampleDialogueOrSpeechEn:
          'Picture card "Milk":\nCandidate A: You are going shopping, right? Can you please bring a bottle of milk?\nCandidate B: Yes, sure! Do you need anything else?\n\nPicture card "Cheese":\nCandidate B: Can you please pass me the cheese and the butter?\nCandidate A: Gladly! Here you go.\n\nPicture card "Bag":\nCandidate A: The bag with the drinks is heavy. Can you please hold it briefly?\nCandidate B: Yes, of course, hand it to me!',
        durationMinutes: 6,
      },
    ],
  },
  {
    serialNumber: 'DE-A1-SP-23',
    title: 'GOETHE A1 PRÜFUNG — Exam Set 23: Technik, Handy & Internet · Musik & Kino',
    subtitle: 'Start Deutsch 1 · Kandidatenblätter · Sprechen (circa 15 Minuten)',
    examBoard: 'Goethe-Institut · GOETHE A1 PRÜFUNG (Start Deutsch 1)',
    theme: 'Teil 2: Technik & Medien / Musik & Kino · Teil 3: Smartphone / Handy, Laptop mit E-Mail / WLAN, Kamera, Kopfhörer, Radio, Fernseher & Fernbedienung u. a.',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich mit allen 7 Stichwörtern vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Buchstabieren Sie Ihren Nachnamen und nennen Sie Ihr Alter.',
        promptContent:
          'Start Deutsch 1 · Kandidatenblätter — Teil 1: Sich vorstellen.\nStichwörter: Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?\nZusatzaufgabe der Prüfungsperson: Bitte buchstabieren Sie Ihren Nachnamen. Wie ist Ihre Postleitzahl?',
        bulletPoints: [
          'Sprechen Sie klar zu Beruf, Sprachen und Freizeit.',
          'Buchstabieren Sie Ihren Namen ruhig und deutlich.',
          'Nennen Sie Zahlen deutlich.',
        ],
        usefulPhrases: [
          'Hallo! Ich heiße Lukas Kovács.',
          'Ich bin 22 Jahre alt und komme aus Ungarn.',
          'Ich wohne in München und arbeite als Informatiker.',
          'Ich spreche Ungarisch, Englisch und Deutsch.',
          'Meine Postleitzahl ist 80331.',
        ],
        sampleDialogueOrSpeech:
          'Kandidat: Guten Tag! Ich heiße Lukas Kovács. Ich bin 22 Jahre alt. Ich komme aus Ungarn, aus Budapest, und wohne jetzt in München. Ich spreche Ungarisch, Englisch und etwas Deutsch. Von Beruf bin ich Informatiker. Meine Hobbys sind Musik hören und Gitarre spielen.\nPrüferin: Buchstabieren Sie bitte Ihren Nachnamen.\nKandidat: K-O-V-A-C-S.\nPrüferin: Wie ist Ihre Postleitzahl?\nKandidat: Acht-null-drei-drei-eins (80331).',
        sampleDialogueOrSpeechEn:
          'Candidate: Hello! My name is Lukas Kovács. I am 22 years old. I come from Hungary, from Budapest, and now I live in Munich. I speak Hungarian, English, and a little German. By profession I am an IT specialist. My hobbies are listening to music and playing guitar.\nExaminer: Please spell your surname.\nCandidate: K-O-V-A-C-S.\nExaminer: What is your postal code?\nCandidate: Eight-zero-three-three-one (80331).',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Ziehen Sie eine Wortkarte zu „Technik & Medien“ oder „Musik & Kino“. Stellen Sie Ihrem Partner eine Frage und antworten Sie kurz.',
        promptContent:
          'Thema A: Technik & Medien — Wortkarten: Handy, Laptop, E-Mail, Passwort, Foto, Anruf\nThema B: Musik & Kino — Wortkarten: Film, Konzert, Musik, Eintrittskarte, Gitarre, Abend',
        bulletPoints: [
          'Fragen Sie nach Gewohnheiten („Wie oft schreiben Sie E-Mails?“, „Welchen Film mögen Sie?“).',
          'Fragen Sie nach Uhrzeiten oder Preisen für Kino und Konzert.',
          'Antworten Sie freundlich in ganzen A1-Sätzen.',
        ],
        usefulPhrases: [
          'Hast du einen Laptop für deinen Deutschkurs?',
          'Schreibst du mir heute eine E-Mail?',
          'Wie heißt das WLAN-Passwort hier im Café?',
          'Wann beginnt der Film im Kino heute Abend?',
          'Welche Musik hörst du am liebsten?',
        ],
        sampleDialogueOrSpeech:
          'Thema Technik & Medien (Karten: Laptop, Passwort, E-Mail):\nKandidat A: Entschuldigung, wie ist hier im Hotel das Passwort für das WLAN?\nKandidat B: Das Passwort steht auf dem Zettel an der Rezeption. Arbeitest du oft am Laptop?\nKandidat A: Ja, ich muss jeden Morgen viele E-Mails schreiben.\n\nThema Musik & Kino (Karten: Film, Eintrittskarte, Abend):\nKandidat B: Was machst du heute Abend?\nKandidat A: Ich gehe ins Kino und sehe einen deutschen Film. Eine Eintrittskarte kostet nur 9 Euro.',
        sampleDialogueOrSpeechEn:
          'Topic Technology & Media (Cards: Laptop, Passwort, E-Mail):\nCandidate A: Excuse me, what is the Wi-Fi password here at the hotel?\nCandidate B: The password is on the slip at reception. Do you often work on your laptop?\nCandidate A: Yes, I have to write many emails every morning.\n\nTopic Music & Cinema (Cards: Film, Eintrittskarte, Abend):\nCandidate B: What are you doing this evening?\nCandidate A: I am going to the cinema to watch a German movie. A ticket costs only 9 euros.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Nehmen Sie eine Bildkarte aus Set 23 und formulieren Sie eine höfliche Bitte zu Technik, Musik oder Kino. Ihr Partner reagiert.',
        promptContent:
          'Bildkarten (1–6): Smartphone / Handy, Laptop mit E-Mail / WLAN, Kamera, Kopfhörer, Radio, Fernseher & Fernbedienung\nBildkarten (7–12): Kino, Konzertkarte, Gitarre, CD & Gitarrenheft, Tischlampe, Wecker',
        bulletPoints: [
          'Bei „Smartphone / Handy“ oder „WLAN“: Bitten Sie ums Aufladen, Anrufen oder das Passwort.',
          'Bei „Fernseher“ oder „Radio“: Bitten Sie ums Ein- oder Ausschalten bzw. Leisermachen.',
          'Reagieren Sie höflich („Ja, sofort!“, „Gern, hier ist das Passwort.“).',
        ],
        usefulPhrases: [
          'Können Sie mir bitte das WLAN-Passwort für meinen Laptop geben?',
          'Könntest du bitte den Fernseher etwas leiser machen?',
          'Darf ich bitte kurz mit deinem Handy telefonieren?',
          'Gehen wir heute Abend zusammen ins Kino?',
          'Ja, klar, hier hast du mein Handy!',
        ],
        sampleDialogueOrSpeech:
          'Bildkarte „Laptop mit E-Mail / WLAN“:\nKandidat A: Entschuldigung, können Sie mir bitte helfen? Mein Laptop hat kein WLAN.\nKandidat B: Ja, gern! Hier ist der Code für das Internet.\n\nBildkarte „Fernseher & Fernbedienung“:\nKandidat B: Kannst du bitte den Fernseher leiser machen? Ich möchte telefonieren.\nKandidat A: Oh, natürlich, entschuldige bitte!\n\nBildkarte „CD & Gitarrenheft“:\nKandidat A: Darf ich mir übers Wochenende deine CD und das Gitarrenheft ausleihen?\nKandidat B: Ja, sehr gern! Bring sie mir am Montag wieder mit.',
        sampleDialogueOrSpeechEn:
          'Picture card "Laptop with Email / Wi-Fi":\nCandidate A: Excuse me, could you please help me? My laptop has no Wi-Fi.\nCandidate B: Yes, gladly! Here is the code for the internet.\n\nPicture card "TV & Remote":\nCandidate B: Can you please turn down the TV? I would like to make a phone call.\nCandidate A: Oh, of course, sorry about that!\n\nPicture card "CD & Guitar Book":\nCandidate A: May I borrow your CD and the guitar book over the weekend?\nCandidate B: Yes, very gladly! Just bring them back to me on Monday.',
        durationMinutes: 6,
      },
    ],
  },
  {
    serialNumber: 'DE-A1-SP-24',
    title: 'GOETHE A1 PRÜFUNG — Exam Set 24: Wohnung & Miete · Möbel & Haushalt',
    subtitle: 'Start Deutsch 1 · Kandidatenblätter · Sprechen (circa 15 Minuten)',
    examBoard: 'Goethe-Institut · GOETHE A1 PRÜFUNG (Start Deutsch 1)',
    theme: 'Teil 2: Wohnung & Miete / Möbel & Haushalt · Teil 3: Haus, Schlüssel, Bett, Stuhl, Schreibtisch, Tischlampe u. a.',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich in der Gruppe mit den 7 Stichwörtern vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Buchstabieren Sie Ihren Vornamen und nennen Sie Ihre Hausnummer.',
        promptContent:
          'Start Deutsch 1 · Kandidatenblätter — Teil 1: Sich vorstellen.\nStichwörter: Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?\nZusatzaufgabe der Prüfungsperson: Bitte buchstabieren Sie Ihren Vornamen. Wie ist Ihre Hausnummer?',
        bulletPoints: [
          'Sprechen Sie klar über Ihre Herkunft, Ihren Wohnort und Beruf.',
          'Nennen Sie mindestens ein Hobby.',
          'Buchstabieren Sie Ihren Vornamen deutlich.',
        ],
        usefulPhrases: [
          'Guten Tag! Ich heiße Mei Lin Chen.',
          'Ich bin 27 Jahre alt und komme aus Taiwan.',
          'Ich wohne in Hamburg.',
          'Von Beruf bin ich Architektin.',
          'Meine Hausnummer ist fünfundvierzig (45).',
        ],
        sampleDialogueOrSpeech:
          'Kandidatin: Guten Tag! Ich heiße Mei Lin Chen. Ich bin 27 Jahre alt. Ich komme aus Taiwan und wohne jetzt in Hamburg. Ich spreche Chinesisch, Englisch und Deutsch. Von Beruf bin ich Architektin. Meine Hobbys sind Zeichnen und Joggen.\nPrüfer: Können Sie Ihren Vornamen bitte buchstabieren?\nKandidatin: Gern: M-E-I.\nPrüfer: Und wie ist Ihre Hausnummer?\nKandidatin: Fünfundvierzig (45).',
        sampleDialogueOrSpeechEn:
          'Candidate: Hello! My name is Mei Lin Chen. I am 27 years old. I come from Taiwan and now I live in Hamburg. I speak Chinese, English, and German. By profession I am an architect. My hobbies are drawing and jogging.\nExaminer: Could you please spell your first name?\nCandidate: Gladly: M-E-I.\nExaminer: And what is your house number?\nCandidate: Forty-five (45).',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Ziehen Sie eine Wortkarte zu „Wohnung & Miete“ oder „Möbel & Haushalt“. Formulieren Sie eine Informationsfrage und beantworten Sie die Frage Ihres Partners.',
        promptContent:
          'Thema A: Wohnung & Miete — Wortkarten: Miete, Balkon, Erdgeschoss, Kaution, Nachbar, ruhig\nThema B: Möbel & Haushalt — Wortkarten: Sofa, Schrank, Lampe, Fenster, Teppich, Küche',
        bulletPoints: [
          'Fragen Sie nach der Miete, der Etage oder einem Balkon.',
          'Fragen Sie nach Möbeln in Wohnzimmer und Küche.',
          'Beschreiben Sie kurz mit Adjektiven („hell“, „groß“, „ruhig“, „modern“).',
        ],
        usefulPhrases: [
          'Wie hoch ist die Miete pro Monat?',
          'Hat Ihre Wohnung einen Balkon?',
          'Wohnen Sie im Erdgeschoss oder im zweiten Stock?',
          'Ist die Straße vor Ihrem Haus ruhig?',
          'Steht in Ihrem Wohnzimmer ein großes Sofa?',
        ],
        sampleDialogueOrSpeech:
          'Thema Wohnung & Miete (Karten: Miete, Balkon, ruhig):\nKandidat A: Hat deine neue Wohnung einen Balkon?\nKandidat B: Ja, sie hat einen sonnigen Balkon zum Garten. Die Lage ist sehr ruhig!\nKandidat A: Und wie hoch ist die Miete?\nKandidat B: Ich bezahle 750 Euro warm.\n\nThema Möbel & Haushalt (Karten: Sofa, Fenster, Lampe):\nKandidat B: Welche Möbel stehen in deinem Wohnzimmer?\nKandidat A: Dort stehen ein bequemes Sofa, ein Schrank und eine schöne Lampe am Fenster.',
        sampleDialogueOrSpeechEn:
          'Topic Apartment & Rent (Cards: Miete, Balkon, ruhig):\nCandidate A: Does your new apartment have a balcony?\nCandidate B: Yes, it has a sunny balcony facing the garden. The location is very quiet!\nCandidate A: And how much is the rent?\nCandidate B: I pay 750 euros including utilities.\n\nTopic Furniture & Household (Cards: Sofa, Fenster, Lampe):\nCandidate B: What furniture is in your living room?\nCandidate A: There is a comfortable sofa, a wardrobe, and a nice lamp by the window.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Ziehen Sie eine Bildkarte aus Set 24 und stellen Sie eine höfliche Bitte im Haushalt oder beim Umzug. Ihr Partner reagiert.',
        promptContent:
          'Bildkarten (1–6): Haus, Schlüssel, Bett, Stuhl, Schreibtisch, Tischlampe\nBildkarten (7–12): Vorhang, Spiegel, Waschmaschine, Backofen / Herd, Toaster, Glühbirne',
        bulletPoints: [
          'Bei „Glühbirne“ oder „Schreibtisch“: Bitten Sie beim Umzug oder Montieren um Hilfe.',
          'Bei „Toaster“ oder „Waschmaschine“: Bitten Sie ums Einschalten oder Erklären.',
          'Reagieren Sie höflich und direkt.',
        ],
        usefulPhrases: [
          'Kannst du mir morgen helfen, den Schreibtisch zu tragen?',
          'Könntest du bitte die neue Glühbirne in die Lampe drehen?',
          'Können Sie mir zeigen, wie der Toaster funktioniert?',
          'Machen wir heute Abend bitte die Vorhänge zu?',
          'Ja, natürlich, ich helfe dir sehr gern beim Umzug!',
        ],
        sampleDialogueOrSpeech:
          'Bildkarte „Glühbirne“:\nKandidat A: Die Lampe im Flur ist kaputt. Kannst du mir bitte eine neue Glühbirne geben?\nKandidat B: Ja, gern! Hier ist eine, ich wechsle sie dir gleich.\n\nBildkarte „Schreibtisch“:\nKandidat B: Ich ziehe am Samstag um. Kannst du mir bitte helfen, den Schreibtisch ins Zimmer zu tragen?\nKandidat A: Klar, um 10 Uhr bin ich bei dir!\n\nBildkarte „Toaster“:\nKandidat A: Kannst du bitte den Toaster anmachen? Wir wollen frühstücken.\nKandidat B: Sofort! Wie dunkel möchtest du dein Toastbrot?',
        sampleDialogueOrSpeechEn:
          'Picture card "Light bulb":\nCandidate A: The lamp in the hallway is broken. Can you please give me a new light bulb?\nCandidate B: Yes, gladly! Here is one, I will change it for you right away.\n\nPicture card "Desk":\nCandidate B: I am moving on Saturday. Can you please help me carry the desk into the room?\nCandidate A: Sure, I will be at your place at 10 a.m.!\n\nPicture card "Toaster":\nCandidate A: Can you please turn on the toaster? We want to have breakfast.\nCandidate B: Right away! How dark do you want your toast?',
        durationMinutes: 6,
      },
    ],
  },
  {
    serialNumber: 'DE-A1-SP-25',
    title: 'GOETHE A1 PRÜFUNG — Exam Set 25: Flughafen & Reisen · Koffer packen',
    subtitle: 'Start Deutsch 1 · Kandidatenblätter · Sprechen (circa 15 Minuten)',
    examBoard: 'Goethe-Institut · GOETHE A1 PRÜFUNG (Start Deutsch 1)',
    theme: 'Teil 2: Flughafen & Flug / Reisevorbereitung · Teil 3: Flughafen / Flugzeug, Reisepass, Koffer, Rucksack, Fahrkarte, Taschenuhr u. a.',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich mit den 7 Stichwörtern vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Buchstabieren Sie Ihren Nachnamen und nennen Sie Ihre Telefonnummer.',
        promptContent:
          'Start Deutsch 1 · Kandidatenblätter — Teil 1: Sich vorstellen.\nStichwörter: Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?\nZusatzaufgabe der Prüfungsperson: Bitte buchstabieren Sie Ihren Nachnamen. Wie ist Ihre Telefonnummer?',
        bulletPoints: [
          'Stellen Sie alle 7 Angaben in vollständigen A1-Sätzen vor.',
          'Nennen Sie bei „Sprachen“ alle Sprachen, die Sie sprechen.',
          'Buchstabieren Sie Ihren Nachnamen deutlich.',
        ],
        usefulPhrases: [
          'Guten Tag! Ich heiße David Okafor.',
          'Ich bin 34 Jahre alt und komme aus Nigeria.',
          'Ich wohne seit fünf Jahren in Stuttgart.',
          'Von Beruf bin ich Logistiker.',
          'Meine Telefonnummer ist 0171 22 65 89.',
        ],
        sampleDialogueOrSpeech:
          'Kandidat: Guten Tag! Ich heiße David Okafor. Ich bin 34 Jahre alt. Ich komme aus Nigeria, aus Lagos, und wohne jetzt in Stuttgart. Ich spreche Englisch, Igbo und Deutsch. Von Beruf bin ich Logistiker. Meine Hobbys sind Reisen und Fußball.\nPrüferin: Buchstabieren Sie bitte Ihren Nachnamen.\nKandidat: O-K-A-F-O-R.\nPrüferin: Wie ist Ihre Telefonnummer?\nKandidat: 0171 22 65 89.',
        sampleDialogueOrSpeechEn:
          'Candidate: Hello! My name is David Okafor. I am 34 years old. I come from Nigeria, from Lagos, and now I live in Stuttgart. I speak English, Igbo, and German. By profession I am a logistics specialist. My hobbies are traveling and soccer.\nExaminer: Please spell your surname.\nCandidate: O-K-A-F-O-R.\nExaminer: What is your phone number?\nCandidate: 0171 22 65 89.',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Ziehen Sie eine Wortkarte zu „Flughafen & Flug“ oder „Reisevorbereitung“. Fragen Sie Ihren Partner und antworten Sie passend.',
        promptContent:
          'Thema A: Flughafen & Flug — Wortkarten: Flughafen, Flug, Pass, Boarding, Abflug, Koffer\nThema B: Reisevorbereitung — Wortkarten: Wetter, Hotel, Kamera, Kleidung, Geld, Medikamente',
        bulletPoints: [
          'Fragen Sie nach Abflugzeit, Gepäckgewicht oder Dokumenten.',
          'Fragen Sie bei „Reisevorbereitung“, was man in den Koffer packt.',
          'Antworten Sie verständlich mit konkreten Reise-Details.',
        ],
        usefulPhrases: [
          'Wann ist der Abflug nach London?',
          'Wie komme ich am besten zum Flughafen?',
          'Wie viel Kilo darf mein Koffer wiegen?',
          'Hast du deinen Pass und Geld dabei?',
          'Welche Kleidung nimmst du für das Wetter mit?',
        ],
        sampleDialogueOrSpeech:
          'Thema Flughafen & Flug (Karten: Flughafen, Abflug, Koffer):\nKandidat A: Wann geht dein Flug morgen?\nKandidat B: Mein Abflug ist um 9:30 Uhr. Deshalb fahre ich schon um 7 Uhr zum Flughafen.\nKandidat A: Darf dein Koffer 20 Kilo wiegen?\nKandidat B: Ja, bis 23 Kilo sind erlaubt.\n\nThema Reisevorbereitung (Karten: Wetter, Kleidung, Medikamente):\nKandidat B: Hast du schon alles gepackt?\nKandidat A: Fast! Für das kühle Wetter nehme ich eine Jacke mit und für den Notfall ein paar Medikamente.',
        sampleDialogueOrSpeechEn:
          'Topic Airport & Flight (Cards: Flughafen, Abflug, Koffer):\nCandidate A: When is your flight tomorrow?\nCandidate B: My departure is at 9:30 a.m. That is why I am going to the airport at 7 a.m.\nCandidate A: Is your suitcase allowed to weigh 20 kilos?\nCandidate B: Yes, up to 23 kilos are allowed.\n\nTopic Travel Preparation (Cards: Wetter, Kleidung, Medikamente):\nCandidate B: Have you packed everything already?\nCandidate A: Almost! For the cool weather I am taking a jacket and some medicine just in case.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Ziehen Sie eine Bildkarte aus Set 25 und formulieren Sie eine höfliche Bitte vor oder während der Reise. Ihr Partner reagiert.',
        promptContent:
          'Bildkarten (1–6): Flughafen / Flugzeug, Reisepass, Koffer, Rucksack, Fahrkarte, Taschenuhr\nBildkarten (7–12): Jacke, Turnschuhe, Regenschirm, Brille, Apotheke / Tabletten, Münzen / Geld',
        bulletPoints: [
          'Am Flughafen („Reisepass“, „Koffer“, „Flughafen“): Bitten Sie ums Zeigen oder Begleiten.',
          'Beim Packen („Jacke“, „Turnschuhe“, „Tabletten“): Bitten Sie ums Mitbringen oder Einpacken.',
          'Reagieren Sie höflich und klar.',
        ],
        usefulPhrases: [
          'Zeigen Sie mir am Schalter bitte Ihren Reisepass!',
          'Können Sie mich bitte morgen früh zum Flughafen fahren?',
          'Kannst du bitte meine Brille in den Rucksack legen?',
          'Können Sie mir bitte helfen, den Koffer zu wiegen?',
          'Ja, natürlich! Hier ist mein Reisepass.',
        ],
        sampleDialogueOrSpeech:
          'Bildkarte „Flughafen / Flugzeug“:\nKandidat A: Mein Flug geht früh um 6 Uhr. Können Sie mich bitte zum Flughafen fahren?\nKandidat B: Ja, sehr gern! Ich hole dich um halb fünf ab.\n\nBildkarte „Reisepass“:\nKandidat B: Guten Tag, bitte zeigen Sie mir Ihren Reisepass und Ihr Ticket.\nKandidat A: Ja, natürlich! Hier sind beide Dokumente.\n\nBildkarte „Turnschuhe“:\nKandidat A: Vergiss bitte deine Turnschuhe nicht! Wir wollen viel spazieren gehen.\nKandidat B: Danke für den Tipp, ich packe sie gleich in den Koffer!',
        sampleDialogueOrSpeechEn:
          'Picture card "Airport / Airplane":\nCandidate A: My flight leaves early at 6 a.m. Could you please drive me to the airport?\nCandidate B: Yes, very gladly! I will pick you up at 4:30.\n\nPicture card "Passport":\nCandidate B: Good morning, please show me your passport and your ticket.\nCandidate A: Yes, of course! Here are both documents.\n\nPicture card "Sneakers":\nCandidate A: Please don’t forget your sneakers! We want to go for lots of walks.\nCandidate B: Thanks for the tip, I will pack them in the suitcase right away!',
        durationMinutes: 6,
      },
    ],
  },
  {
    serialNumber: 'DE-A1-SP-26',
    title: 'GOETHE A1 PRÜFUNG — Exam Set 26: Schule, Studium & Kinder · Alltag & Tagesablauf',
    subtitle: 'Start Deutsch 1 · Kandidatenblätter · Sprechen (circa 15 Minuten)',
    examBoard: 'Goethe-Institut · GOETHE A1 PRÜFUNG (Start Deutsch 1)',
    theme: 'Teil 2: Schule & Kinder / Alltag & Tagesablauf · Teil 3: Klassenzimmer, Tafel, Buch / Heft, Bleistift, Kugelschreiber, Tasche u. a.',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich in der Gruppe mit allen 7 Stichwörtern vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Buchstabieren Sie Ihren Nachnamen und nennen Sie eine Zahl.',
        promptContent:
          'Start Deutsch 1 · Kandidatenblätter — Teil 1: Sich vorstellen.\nStichwörter: Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?\nZusatzaufgabe der Prüfungsperson: Bitte buchstabieren Sie Ihren Nachnamen. Wie ist Ihre Postleitzahl?',
        bulletPoints: [
          'Sprechen Sie klar und freundlich über Herkunft, Beruf und Hobby.',
          'Nennen Sie bei „Sprachen“ mindestens zwei Sprachen.',
          'Buchstabieren Sie Ihren Namen deutlich.',
        ],
        usefulPhrases: [
          'Guten Tag! Ich heiße Klara Lindner.',
          'Ich bin 31 Jahre alt und komme aus Österreich.',
          'Ich wohne in Salzburg und bin Lehrerin.',
          'Ich spreche Deutsch, Englisch und Französisch.',
          'Meine Postleitzahl ist 5020.',
        ],
        sampleDialogueOrSpeech:
          'Kandidatin: Guten Tag! Ich heiße Klara Lindner. Ich bin 31 Jahre alt. Ich komme aus Österreich und wohne in Salzburg. Ich spreche Deutsch, Englisch und ein bisschen Französisch. Von Beruf bin ich Lehrerin. Meine Hobbys sind Lesen und Wandern.\nPrüfer: Können Sie Ihren Nachnamen bitte buchstabieren?\nKandidatin: Ja, gern: L-I-N-D-N-E-R.\nPrüfer: Und wie ist Ihre Postleitzahl?\nKandidatin: Fünf-null-zwei-null (5020).',
        sampleDialogueOrSpeechEn:
          'Candidate: Hello! My name is Klara Lindner. I am 31 years old. I come from Austria and live in Salzburg. I speak German, English, and a little French. By profession I am a teacher. My hobbies are reading and hiking.\nExaminer: Could you please spell your surname?\nCandidate: Yes, gladly: L-I-N-D-N-E-R.\nExaminer: And what is your postal code?\nCandidate: Five-zero-two-zero (5020).',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Ziehen Sie eine Wortkarte zu „Schule & Kinder“ oder „Alltag & Tagesablauf“. Stellen Sie eine klare A1-Frage und antworten Sie.',
        promptContent:
          'Thema A: Schule & Kinder — Wortkarten: Kindergarten, Schule, Hausaufgaben, Pause, Lehrer, Ferien\nThema B: Alltag & Tagesablauf — Wortkarten: aufstehen, frühstücken, arbeiten, einkaufen, kochen, schlafen',
        bulletPoints: [
          'Bei „Schule & Kinder“: Fragen Sie nach Schulbeginn, Ferien oder Hausaufgaben.',
          'Bei „Tagesablauf“: Fragen Sie mit „Wann…?“ („Wann stehen Sie morgens auf?“).',
          'Verwenden Sie trennbare Verben im Präsens richtig („Ich stehe um 7 Uhr auf.“).',
        ],
        usefulPhrases: [
          'Wann beginnt für die Kinder die Schule?',
          'Wann haben die Schüler Sommerferien?',
          'Um wie viel Uhr stehst du morgens auf?',
          'Wann frühstückst du unter der Woche?',
          'Wann gehst du abends schlafen?',
        ],
        sampleDialogueOrSpeech:
          'Thema Schule & Kinder (Karten: Schule, Pause, Ferien):\nKandidat A: Wann haben die Kinder in Deutschland Sommerferien?\nKandidat B: Meistens im Juli und August für sechs Wochen. Wann hat deine Tochter in der Schule Pause?\nKandidat A: Um 10 Uhr hat sie 20 Minuten Pause.\n\nThema Alltag & Tagesablauf (Karten: aufstehen, frühstücken, arbeiten):\nKandidat B: Wann stehst du morgens auf?\nKandidat A: Ich stehe um 6:30 Uhr auf, frühstücke kurz und fange um 8 Uhr an zu arbeiten.',
        sampleDialogueOrSpeechEn:
          'Topic School & Children (Cards: Schule, Pause, Ferien):\nCandidate A: When do children have summer holidays in Germany?\nCandidate B: Mostly in July and August for six weeks. When does your daughter have recess at school?\nCandidate A: At 10 a.m. she has a 20-minute break.\n\nTopic Everyday Life & Daily Routine (Cards: aufstehen, frühstücken, arbeiten):\nCandidate B: When do you get up in the morning?\nCandidate A: I get up at 6:30 a.m., have a quick breakfast, and start working at 8 a.m.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Ziehen Sie eine Bildkarte aus Set 26 und formulieren Sie eine höfliche Bitte im Schul- oder Familienalltag. Ihr Partner reagiert.',
        promptContent:
          'Bildkarten (1–6): Klassenzimmer, Tafel, Buch / Heft, Bleistift, Kugelschreiber, Tasche\nBildkarten (7–12): Wecker, Kalender, Brötchen & Butter, Fahrrad, Mülleimer, Handtücher',
        bulletPoints: [
          'Im Klassenzimmer („Tafel“, „Bleistift“, „Buch / Heft“): Bitten Sie ums Schreiben, Leihen oder Öffnen.',
          'Im Alltag („Wecker“, „Mülleimer“, „Handtücher“): Bitten Sie um kleine Hilfen zu Hause.',
          'Antworten Sie höflich mit kurzem Bestätigungssatz.',
        ],
        usefulPhrases: [
          'Könnten Sie bitte das Datum an die Tafel schreiben?',
          'Kannst du mir bitte ein Heft und einen Bleistift geben?',
          'Bitte werfen Sie das Papier in den Mülleimer!',
          'Können Sie mir bitte morgen früh ein frisches Handtuch geben?',
          'Ja, gern! Ich lege es gleich ins Bad.',
        ],
        sampleDialogueOrSpeech:
          'Bildkarte „Klassenzimmer“:\nKandidat A: Entschuldigung, können wir im Klassenzimmer bitte das Fenster aufmachen? Es ist warm hier.\nKandidat B: Ja, natürlich! Ich öffne es sofort.\n\nBildkarte „Mülleimer“:\nKandidat B: Kannst du bitte das alte Papier in den Mülleimer werfen?\nKandidat A: Ja, klar, mache ich gleich.\n\nBildkarte „Bleistift“:\nKandidat A: Mein Bleistift ist weg! Kannst du mir bitte deinen zweiten Bleistift leihen?\nKandidat B: Gern, hier hast du ihn!',
        sampleDialogueOrSpeechEn:
          'Picture card "Classroom":\nCandidate A: Excuse me, can we please open the window in the classroom? It is warm here.\nCandidate B: Yes, of course! I will open it right away.\n\nPicture card "Trash bin":\nCandidate B: Can you please throw the old paper in the trash bin?\nCandidate A: Yes, sure, I will do it right away.\n\nPicture card "Pencil":\nCandidate A: My pencil is gone! Can you please lend me your second pencil?\nCandidate B: Gladly, here you go!',
        durationMinutes: 6,
      },
    ],
  },
  {
    serialNumber: 'DE-A1-SP-27',
    title: 'GOETHE A1 PRÜFUNG — Exam Set 27: Café, Bäckerei & Dessert · Freundschaft',
    subtitle: 'Start Deutsch 1 · Kandidatenblätter · Sprechen (circa 15 Minuten)',
    examBoard: 'Goethe-Institut · GOETHE A1 PRÜFUNG (Start Deutsch 1)',
    theme: 'Teil 2: Café & Bäckerei / Freunde treffen · Teil 3: Kaffeetasse, Tasse Tee, Kuchen / Dessert, Eiswaffel, Zitrone / Eis & Zitrone, Brötchen & Butter u. a.',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich mit den 7 Stichwörtern vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Buchstabieren Sie Ihren Vornamen und nennen Sie Ihre Hausnummer.',
        promptContent:
          'Start Deutsch 1 · Kandidatenblätter — Teil 1: Sich vorstellen.\nStichwörter: Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?\nZusatzaufgabe der Prüfungsperson: Bitte buchstabieren Sie Ihren Vornamen. Wie ist Ihre Hausnummer?',
        bulletPoints: [
          'Sprechen Sie klar und sympathisch zu allen 7 Stichwörtern.',
          'Nennen Sie bei „Beruf“ und „Hobby“ passende deutsche Wörter.',
          'Buchstabieren Sie Ihren Vornamen langsam.',
        ],
        usefulPhrases: [
          'Hallo! Ich heiße Yuki Sato.',
          'Ich bin 26 Jahre alt und komme aus Japan.',
          'Ich wohne jetzt in Berlin und bin Bäckerin.',
          'Meine Hobbys sind Backen und Fotografie.',
          'Meine Hausnummer ist vierunddreißig (34).',
        ],
        sampleDialogueOrSpeech:
          'Kandidatin: Guten Tag! Ich heiße Yuki Sato. Ich bin 26 Jahre alt. Ich komme aus Japan, aus Kyoto, und wohne jetzt in Berlin. Ich spreche Japanisch, Englisch und Deutsch. Von Beruf bin ich Bäckerin. Meine Hobbys sind Kuchen backen und Fotografieren.\nPrüferin: Buchstabieren Sie bitte Ihren Vornamen.\nKandidatin: Y-U-K-I.\nPrüferin: Wie ist Ihre Hausnummer?\nKandidatin: Vierunddreißig (34).',
        sampleDialogueOrSpeechEn:
          'Candidate: Hello! My name is Yuki Sato. I am 26 years old. I come from Japan, from Kyoto, and now I live in Berlin. I speak Japanese, English, and German. By profession I am a baker. My hobbies are baking cakes and photography.\nExaminer: Please spell your first name.\nCandidate: Y-U-K-I.\nExaminer: What is your house number?\nCandidate: Thirty-four (34).',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Ziehen Sie eine Wortkarte zu „Café & Bäckerei“ oder „Freunde treffen“. Stellen Sie Ihrem Partner eine Frage und beantworten Sie die Gegenfrage.',
        promptContent:
          'Thema A: Café & Bäckerei — Wortkarten: Bäckerei, Kuchen, Eis, Tasse, Bedienung, bar zahlen\nThema B: Freunde treffen — Wortkarten: Einladung, Treffpunkt, Café, Gespräch, Wochenende, Zeit',
        bulletPoints: [
          'Fragen Sie nach Öffnungszeiten, Lieblingssorten („Welches Eis essen Sie gern?“).',
          'Fragen Sie nach Ort und Zeit für ein Treffen mit Freunden.',
          'Antworten Sie natürlich und freundlich.',
        ],
        usefulPhrases: [
          'Wann öffnet die Bäckerei am Sonntag?',
          'Welchen Kuchen isst du im Café am liebsten?',
          'Kann ich hier mit Karte oder nur bar zahlen?',
          'Wo ist unser Treffpunkt am Samstag?',
          'Hast du morgen Nachmittag Zeit für einen Kaffee?',
        ],
        sampleDialogueOrSpeech:
          'Thema Café & Bäckerei (Karten: Bäckerei, Kuchen, bar zahlen):\nKandidat A: Wann öffnet die Bäckerei hier an der Ecke?\nKandidat B: Schon um 6:30 Uhr morgens! Dort gibt es leckeren Apfelkuchen. Kann man mit Karte zahlen?\nKandidat A: Nein, leider muss man unter 10 Euro bar zahlen.\n\nThema Freunde treffen (Karten: Treffpunkt, Café, Wochenende):\nKandidat B: Wo treffen wir uns am Wochenende?\nKandidat A: Unser Treffpunkt ist das kleine Café am Marktplatz um 15 Uhr.',
        sampleDialogueOrSpeechEn:
          'Topic Café & Bakery (Cards: Bäckerei, Kuchen, bar zahlen):\nCandidate A: When does the bakery here on the corner open?\nCandidate B: Already at 6:30 a.m.! They have delicious apple cake there. Can you pay by card?\nCandidate A: No, unfortunately under 10 euros you have to pay cash.\n\nTopic Meeting Friends (Cards: Treffpunkt, Café, Wochenende):\nCandidate B: Where are we meeting on the weekend?\nCandidate A: Our meeting point is the little café at the market square at 3 p.m.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Ziehen Sie eine Bildkarte aus Set 27 und formulieren Sie eine höfliche Bitte im Café oder in der Bäckerei. Ihr Partner reagiert.',
        promptContent:
          'Bildkarten (1–6): Kaffeetasse, Tasse Tee, Kuchen / Dessert, Eiswaffel, Zitrone / Eis & Zitrone, Brötchen & Butter\nBildkarten (7–12): Speisekarte, Rechnung, Kellner / Flaschenöffner, Serviette, Löffel, Essen & Trinken verboten',
        bulletPoints: [
          'Bei Bestellungen („Eiswaffel“, „Kaffeetasse“, „Kuchen“): „Ich hätte gern…“ oder „Bringen Sie mir bitte…?“.',
          'Bei Verbotsschildern („Essen & Trinken verboten“): Bitten Sie freundlich um Beachtung der Regel.',
          'Reagieren Sie höflich und verständnisvoll.',
        ],
        usefulPhrases: [
          'Können Sie mir bitte eine Tasse grünen Tee bringen?',
          'Ich hätte gern zwei Kugeln Vanille-Eis in einer Eiswaffel, bitte!',
          'Entschuldigung, hier ist Essen und Trinken leider verboten.',
          'Bringen Sie uns bitte die Rechnung zusammen?',
          'Sehr gern! Zahlen Sie bar oder mit Karte?',
        ],
        sampleDialogueOrSpeech:
          'Bildkarte „Tasse Tee“:\nKandidat A: Entschuldigung, können Sie mir bitte eine Tasse heißen Tee mit Zitrone bringen?\nKandidat B: Ja, sehr gern! Ich bringe ihn in zwei Minuten.\n\nBildkarte „Eiswaffel“:\nKandidat B: Guten Tag! Ich hätte bitte gern eine Eiswaffel mit Schokolade und Erdbeere.\nKandidat A: Gern! Möchten Sie auch Sahne dazu?\n\nBildkarte „Essen & Trinken verboten“:\nKandidat A: Entschuldigung, im Bus ist Essen und Trinken verboten. Könnten Sie das Eis bitte erst draußen essen?\nKandidat B: Oh, danke für den Hinweis, das habe ich nicht gesehen!',
        sampleDialogueOrSpeechEn:
          'Picture card "Cup of tea":\nCandidate A: Excuse me, could you please bring me a cup of hot tea with lemon?\nCandidate B: Yes, very gladly! I will bring it in two minutes.\n\nPicture card "Ice cream cone":\nCandidate B: Hello! I would like an ice cream cone with chocolate and strawberry please.\nCandidate A: Gladly! Would you also like whipped cream with that?\n\nPicture card "No Food & Drink":\nCandidate A: Excuse me, eating and drinking is prohibited on the bus. Could you please eat the ice cream outside first?\nCandidate B: Oh, thank you for pointing that out, I didn’t see that!',
        durationMinutes: 6,
      },
    ],
  },
  {
    serialNumber: 'DE-A1-SP-28',
    title: 'GOETHE A1 PRÜFUNG — Exam Set 28: Fahrrad, Park & Umwelt · Hobbys am Abend',
    subtitle: 'Start Deutsch 1 · Kandidatenblätter · Sprechen (circa 15 Minuten)',
    examBoard: 'Goethe-Institut · GOETHE A1 PRÜFUNG (Start Deutsch 1)',
    theme: 'Teil 2: Fahrrad & Umwelt / Hobbys am Abend · Teil 3: Fahrrad mit Korb / Fahrradweg, Fahrrad, Baum, Baum im Wind, Fluss, Mülleimer u. a.',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich in der Gruppe mit den 7 Stichwörtern vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Buchstabieren Sie Ihren Nachnamen und nennen Sie Ihre Telefonnummer.',
        promptContent:
          'Start Deutsch 1 · Kandidatenblätter — Teil 1: Sich vorstellen.\nStichwörter: Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?\nZusatzaufgabe der Prüfungsperson: Bitte buchstabieren Sie Ihren Nachnamen. Wie ist Ihre Telefonnummer?',
        bulletPoints: [
          'Decken Sie alle 7 Stichwörter in kurzen Sätzen ab.',
          'Sprechen Sie klar bei Nachnamen und Ziffern.',
          'Nennen Sie bei „Hobby“ 1–2 Freizeitaktivitäten.',
        ],
        usefulPhrases: [
          'Guten Tag! Ich heiße Henrik Bakker.',
          'Ich bin 29 Jahre alt und komme aus den Niederlanden.',
          'Jetzt wohne ich in Münster.',
          'Ich arbeite als Fahrradmechaniker.',
          'Meine Telefonnummer ist 0157 60 44 12.',
        ],
        sampleDialogueOrSpeech:
          'Kandidat: Guten Tag! Ich heiße Henrik Bakker. Ich bin 29 Jahre alt. Ich komme aus den Niederlanden und wohne jetzt in Münster. Ich spreche Niederländisch, Deutsch und Englisch. Von Beruf bin ich Mechaniker. Meine Hobbys sind Radfahren und Kochen.\nPrüfer: Buchstabieren Sie bitte Ihren Nachnamen.\nKandidat: B-A-K-K-E-R.\nPrüfer: Wie ist Ihre Telefonnummer?\nKandidat: 0157 60 44 12.',
        sampleDialogueOrSpeechEn:
          'Candidate: Hello! My name is Henrik Bakker. I am 29 years old. I come from the Netherlands and now I live in Münster. I speak Dutch, German, and English. By profession I am a mechanic. My hobbies are cycling and cooking.\nExaminer: Please spell your surname.\nCandidate: B-A-K-K-E-R.\nExaminer: What is your phone number?\nCandidate: 0157 60 44 12.',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Ziehen Sie eine Wortkarte zu „Fahrrad & Umwelt“ oder „Hobbys am Abend“. Stellen Sie eine Informationsfrage und antworten Sie freundlich.',
        promptContent:
          'Thema A: Fahrrad & Umwelt — Wortkarten: Fahrrad, Helm, Fahrradweg, Müll, Park, Natur\nThema B: Hobbys am Abend — Wortkarten: lesen, kochen, Sport, Musik, Fernsehen, spazieren',
        bulletPoints: [
          'Fragen Sie nach Verkehrsmitteln („Fahren Sie mit dem Fahrrad zur Arbeit?“).',
          'Fragen Sie nach Abendaktivitäten („Was machen Sie nach der Arbeit?“).',
          'Antworten Sie präzise mit Zeit- oder Ortsangaben.',
        ],
        usefulPhrases: [
          'Fahren Sie jeden Tag mit dem Fahrrad?',
          'Tragen Sie beim Radfahren einen Helm?',
          'Gibt es in Ihrer Stadt viele Fahrradwege?',
          'Was machen Sie abends in Ihrer Freizeit?',
          'Gehen Sie nach dem Essen oft spazieren?',
        ],
        sampleDialogueOrSpeech:
          'Thema Fahrrad & Umwelt (Karten: Fahrrad, Fahrradweg, Park):\nKandidat A: Fährst du oft mit dem Fahrrad durch den Park?\nKandidat B: Ja, jeden Morgen fahre ich auf dem Fahrradweg zur Arbeit. Das ist gut für die Natur!\n\nThema Hobbys am Abend (Karten: lesen, kochen, spazieren):\nKandidat B: Was machst du abends nach der Arbeit gern?\nKandidat A: Ich koche meistens warmes Essen, gehe dann kurz spazieren und lese später noch ein Buch.',
        sampleDialogueOrSpeechEn:
          'Topic Bicycle & Environment (Cards: Fahrrad, Fahrradweg, Park):\nCandidate A: Do you often ride your bicycle through the park?\nCandidate B: Yes, every morning I ride on the bike path to work. That is good for nature!\n\nTopic Evening Hobbies (Cards: lesen, kochen, spazieren):\nCandidate B: What do you like to do in the evening after work?\nCandidate A: I usually cook a warm meal, then go for a short walk, and later read a book.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Wählen Sie eine Bildkarte aus Set 28 und formulieren Sie eine höfliche Bitte im Alltag oder in der Natur. Ihr Partner reagiert.',
        promptContent:
          'Bildkarten (1–6): Fahrrad mit Korb / Fahrradweg, Fahrrad, Baum, Baum im Wind, Fluss, Mülleimer\nBildkarten (7–12): Blumen, Hund, Buch, Zeitung, Fernseher & Fernbedienung, Gitarre',
        bulletPoints: [
          'Bei „Fahrradweg“ oder „Fahrrad“: Bitten Sie ums Reparieren, Pumpen oder Vorsicht im Verkehr.',
          'Bei „Mülleimer“ oder „Blumen“: Bitten Sie um Sauberkeit und Umweltschutz im Park.',
          'Reagieren Sie freundlich und kooperativ.',
        ],
        usefulPhrases: [
          'Können Sie mir bitte Ihre Luftpumpe für mein Fahrrad leihen?',
          'Bitte fahren Sie vorsichtig auf dem Fahrradweg!',
          'Werfen wir die Flasche bitte dort in den Mülleimer!',
          'Gibst du mir bitte die Zeitung vom Tisch?',
          'Ja, natürlich, hier ist sie!',
        ],
        sampleDialogueOrSpeech:
          'Bildkarte „Fahrrad“:\nKandidat A: Entschuldigung, mein Fahrrad hat einen Platten. Kannst du mir bitte zur Werkstatt helfen?\nKandidat B: Ja, klar! Wir schieben es zusammen zur nächsten Straße.\n\nBildkarte „Mülleimer“:\nKandidat B: Wir gehen jetzt nach Hause. Kannst du die leeren Dosen bitte in den Mülleimer werfen?\nKandidat A: Selbstverständlich! Den Park lassen wir sauber.\n\nBildkarte „Zeitung“:\nKandidat A: Hast du die Zeitung von heute schon gelesen? Darf ich sie bitte kurz haben?\nKandidat B: Ja, gern! Nimm sie dir einfach.',
        sampleDialogueOrSpeechEn:
          'Picture card "Bicycle":\nCandidate A: Excuse me, my bike has a flat tire. Can you please help me to the repair shop?\nCandidate B: Yes, sure! Let’s push it together to the next street.\n\nPicture card "Trash bin":\nCandidate B: We are going home now. Can you please throw the empty cans into the trash bin?\nCandidate A: Of course! We will leave the park clean.\n\nPicture card "Newspaper":\nCandidate A: Have you read today’s newspaper yet? May I please have it for a moment?\nCandidate B: Yes, gladly! Just take it.',
        durationMinutes: 6,
      },
    ],
  },
  {
    serialNumber: 'DE-A1-SP-29',
    title: 'GOETHE A1 PRÜFUNG — Exam Set 29: Arzttermin, Ernährung & Fitness · Gesundheitstipps',
    subtitle: 'Start Deutsch 1 · Kandidatenblätter · Sprechen (circa 15 Minuten)',
    examBoard: 'Goethe-Institut · GOETHE A1 PRÜFUNG (Start Deutsch 1)',
    theme: 'Teil 2: Beim Arzt / Gesunde Ernährung · Teil 3: Arzt, Apotheke / Tabletten, Wasserflasche, Salat, Fisch, Äpfel / Obst u. a.',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich mit allen 7 Stichwörtern vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Buchstabieren Sie Ihren Vornamen und nennen Sie Ihr Geburtsjahr.',
        promptContent:
          'Start Deutsch 1 · Kandidatenblätter — Teil 1: Sich vorstellen.\nStichwörter: Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?\nZusatzaufgabe der Prüfungsperson: Bitte buchstabieren Sie Ihren Vornamen. Wann sind Sie geboren?',
        bulletPoints: [
          'Sprechen Sie klar und flüssig zu allen 7 Punkten.',
          'Nennen Sie bei „Sprachen“ mindestens drei Sprachen.',
          'Sprechen Sie das Geburtsjahr als deutliche Zahl aus.',
        ],
        usefulPhrases: [
          'Guten Tag! Ich heiße Priya Nair.',
          'Ich bin 30 Jahre alt und komme aus Indien.',
          'Ich wohne in Bonn und bin Physiotherapeutin.',
          'Ich spreche Hindi, Englisch und Deutsch.',
          'Ich bin 1996 geboren.',
        ],
        sampleDialogueOrSpeech:
          'Kandidatin: Guten Tag! Ich heiße Priya Nair. Ich bin 30 Jahre alt. Ich komme aus Indien und wohne jetzt in Bonn. Ich spreche Malayalam, Hindi, Englisch und Deutsch. Von Beruf bin ich Physiotherapeutin. Meine Hobbys sind Yoga und Kochen.\nPrüferin: Buchstabieren Sie bitte Ihren Vornamen.\nKandidatin: P-R-I-Y-A.\nPrüferin: Und in welchem Jahr sind Sie geboren?\nKandidatin: Neunzehnhundertsechsundneunzig (1996).',
        sampleDialogueOrSpeechEn:
          'Candidate: Hello! My name is Priya Nair. I am 30 years old. I come from India and now live in Bonn. I speak Malayalam, Hindi, English, and German. By profession I am a physiotherapist. My hobbies are yoga and cooking.\nExaminer: Please spell your first name.\nCandidate: P-R-I-Y-A.\nExaminer: And in what year were you born?\nCandidate: Nineteen ninety-six (1996).',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Ziehen Sie eine Wortkarte zu „Beim Arzt“ oder „Gesunde Ernährung“. Formulieren Sie eine direkte Frage und geben Sie eine klare Antwort.',
        promptContent:
          'Thema A: Beim Arzt — Wortkarten: Termin, Praxis, Wartezimmer, Fieber, Rezept, Krankmeldung\nThema B: Gesunde Ernährung — Wortkarten: Salat, Obst, Wasser, Fleisch, Fisch, Frühstück',
        bulletPoints: [
          'Bei „Beim Arzt“: Fragen Sie nach Terminen, Adresse der Praxis oder Krankmeldung.',
          'Bei „Gesunde Ernährung“: Fragen Sie nach Lieblingsgemüse, Obst oder Trinkgewohnheiten.',
          'Antworten Sie verständlich mit einfachen Hauptsätzen.',
        ],
        usefulPhrases: [
          'Wann habe ich morgen den Termin in der Praxis?',
          'Wo ist das Wartezimmer beim Hausarzt?',
          'Brauchen Sie für die Arbeit eine Krankmeldung?',
          'Essen Sie jeden Tag frisches Obst und Salat?',
          'Wie viel Wasser trinken Sie pro Tag?',
        ],
        sampleDialogueOrSpeech:
          'Thema Beim Arzt (Karten: Termin, Praxis, Krankmeldung):\nKandidat A: Wann öffnet morgen früh die Arzt-Praxis?\nKandidat B: Schon um 8 Uhr. Ruf aber vorher an für einen Termin, besonders wenn du eine Krankmeldung für die Firma brauchst.\n\nThema Gesunde Ernährung (Karten: Salat, Wasser, Fisch):\nKandidat B: Was isst du gern für deine Gesundheit?\nKandidat A: Ich esse viel frischen Salat, zweimal pro Woche Fisch und trinke zwei Liter Wasser am Tag.',
        sampleDialogueOrSpeechEn:
          'Topic At the Doctor (Cards: Termin, Praxis, Krankmeldung):\nCandidate A: When does the doctor’s office open tomorrow morning?\nCandidate B: Already at 8 a.m. But call beforehand for an appointment, especially if you need a sick note for your company.\n\nTopic Healthy Nutrition (Cards: Salat, Wasser, Fisch):\nCandidate B: What do you like to eat for your health?\nCandidate A: I eat lots of fresh salad, fish twice a week, and drink two liters of water a day.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Nehmen Sie eine Bildkarte aus Set 29 und bitten Sie Ihren Partner höflich um etwas Gesundes oder um Hilfe beim Arztbesuch.',
        promptContent:
          'Bildkarten (1–6): Arzt, Apotheke / Tabletten, Wasserflasche, Salat, Fisch, Äpfel / Obst\nBildkarten (7–12): Banane, Weintrauben, Mais, Suppe / Schüssel, Schwimmbad, Turnschuhe',
        bulletPoints: [
          'Bei Lebensmitteln („Äpfel / Obst“, „Banane“, „Weintrauben“): Bitten Sie ums Waschen, Schneiden oder Geben.',
          'Bei „Arzt“ oder „Wasserflasche“: Formulieren Sie höfliche Bitten bei Müdigkeit oder Durst.',
          'Reagieren Sie freundlich und natürlich.',
        ],
        usefulPhrases: [
          'Können Sie mir bitte eine Schüssel frische Suppe bringen?',
          'Kannst du bitte die Äpfel und Weintrauben waschen?',
          'Könnten Sie mich bitte zur Arztpraxis begleiten?',
          'Ziehst du heute Nachmittag bitte die Turnschuhe zum Joggen an?',
          'Ja, gern! In zehn Minuten gehen wir los.',
        ],
        sampleDialogueOrSpeech:
          'Bildkarte „Weintrauben“:\nKandidat A: Kannst du bitte die Weintrauben und die Äpfel abwaschen? Wir machen Obstsalat.\nKandidat B: Ja, natürlich! Ich mache das sofort.\n\nBildkarte „Fisch“:\nKandidat B: Entschuldigung, können Sie mir den gegrillten Fisch bitte ohne Salz bringen?\nKandidat A: Sehr gern! Ich sage es in der Küche Bescheid.\n\nBildkarte „Turnschuhe“:\nKandidat A: Wollen wir nachher im Park joggen? Bitte nimm deine Turnschuhe mit!\nKandidat B: Super Idee! Ich bin in fünf Minuten bereit.',
        sampleDialogueOrSpeechEn:
          'Picture card "Grapes":\nCandidate A: Can you please wash the grapes and the apples? We are making fruit salad.\nCandidate B: Yes, of course! I will do that right away.\n\nPicture card "Fish":\nCandidate B: Excuse me, could you please bring me the grilled fish without salt?\nCandidate A: Very gladly! I will let the kitchen know.\n\nPicture card "Sneakers":\nCandidate A: Shall we go jogging in the park later? Please bring your sneakers!\nCandidate B: Great idea! I will be ready in five minutes.',
        durationMinutes: 6,
      },
    ],
  },
  {
    serialNumber: 'DE-A1-SP-30',
    title: 'GOETHE A1 PRÜFUNG — Exam Set 30: Prüfungsvorbereitung & Gruppe · Stadtbesichtigung',
    subtitle: 'Start Deutsch 1 · Kandidatenblätter · Sprechen (circa 15 Minuten)',
    examBoard: 'Goethe-Institut · GOETHE A1 PRÜFUNG (Start Deutsch 1)',
    theme: 'Teil 2: Prüfungsvorbereitung / Stadtbesichtigung · Teil 3: Testbogen, Wörterbuch, Bibliothek, Kugelschreiber, Stadtplan, Kamera u. a.',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich in der Gruppe mit den 7 Stichwörtern vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Buchstabieren Sie Ihren Vornamen und nennen Sie Ihre Postleitzahl.',
        promptContent:
          'Start Deutsch 1 · Kandidatenblätter — Teil 1: Sich vorstellen.\nStichwörter: Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?\nZusatzaufgabe der Prüfungsperson: Bitte buchstabieren Sie Ihren Vornamen. Wie ist Ihre Postleitzahl?',
        bulletPoints: [
          'Sprechen Sie ruhig, deutlich und lächeln Sie Ihre Gruppenpartner an.',
          'Gehen Sie auf alle 7 Stichwörter ohne Zögern ein.',
          'Sprechen Sie beim Buchstabieren langsam und fehlerfrei.',
        ],
        usefulPhrases: [
          'Guten Tag! Ich heiße Mateusz Zieliński.',
          'Ich bin 24 Jahre alt und komme aus Polen.',
          'Ich wohne jetzt in Dresden.',
          'Von Beruf bin ich Grafikdesigner.',
          'Meine Postleitzahl ist 01067.',
        ],
        sampleDialogueOrSpeech:
          'Kandidat: Guten Tag! Ich heiße Mateusz Zieliński. Ich bin 24 Jahre alt. Ich komme aus Polen, aus Breslau, und wohne jetzt in Dresden. Ich spreche Polnisch, Englisch und Deutsch. Von Beruf bin ich Grafikdesigner. Meine Hobbys sind Architektur und Musik.\nPrüferin: Buchstabieren Sie bitte Ihren Vornamen.\nKandidat: M-A-T-E-U-S-Z.\nPrüferin: Und wie ist Ihre Postleitzahl?\nKandidat: Null-eins-null-sechs-sieben (01067).',
        sampleDialogueOrSpeechEn:
          'Candidate: Hello! My name is Mateusz Zieliński. I am 24 years old. I come from Poland, from Wrocław, and now I live in Dresden. I speak Polish, English, and German. By profession I am a graphic designer. My hobbies are architecture and music.\nExaminer: Please spell your first name.\nCandidate: M-A-T-E-U-S-Z.\nExaminer: And what is your postal code?\nCandidate: Zero-one-zero-six-seven (01067).',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Ziehen Sie eine Wortkarte zu „Prüfungsvorbereitung“ oder „Stadtbesichtigung“. Stellen Sie eine Informationsfrage und beantworten Sie die Gegenfrage.',
        promptContent:
          'Thema A: Prüfungsvorbereitung — Wortkarten: Wortkarte, Bildkarte, üben, fragen, antworten, bestehen\nThema B: Stadtbesichtigung — Wortkarten: Museum, Rathaus, Foto, Führung, Altstadt, Souvenir',
        bulletPoints: [
          'Bei „Prüfungsvorbereitung“: Fragen Sie nach Lerntipps und Lernpartnern.',
          'Bei „Stadtbesichtigung“: Fragen Sie nach Sehenswürdigkeiten, Öffnungszeiten und Fotos.',
          'Antworten Sie selbstbewusst und klar.',
        ],
        usefulPhrases: [
          'Wie oft übst du mit Wortkarten und Bildkarten?',
          'Wollen wir zusammen für die A1-Prüfung üben?',
          'Wann beginnt die Führung durch die Altstadt?',
          'Welches Museum in Dresden ist am schönsten?',
          'Wo kann man ein schönes Souvenir kaufen?',
        ],
        sampleDialogueOrSpeech:
          'Thema Prüfungsvorbereitung (Karten: üben, Wortkarte, bestehen):\nKandidat A: Wie übst du am liebsten für Teil 2 und Teil 3?\nKandidat B: Ich übe jeden Abend 20 Minuten mit einem Partner mit Wortkarten und Bildkarten. So bestehen wir bestimmt!\n\nThema Stadtbesichtigung (Karten: Führung, Altstadt, Museum):\nKandidat B: Um wie viel Uhr beginnt die Stadtführung durch die Altstadt?\nKandidat A: Um 11 Uhr vor dem Rathaus. Danach besuchen wir gemeinsam das Museum.',
        sampleDialogueOrSpeechEn:
          'Topic Exam Preparation (Cards: üben, Wortkarte, bestehen):\nCandidate A: How do you like to practice for Part 2 and Part 3?\nCandidate B: I practice 20 minutes every evening with a partner using word cards and picture cards. That way we will definitely pass!\n\nTopic Sightseeing (Cards: Führung, Altstadt, Museum):\nCandidate B: What time does the city tour through the old town start?\nCandidate A: At 11 a.m. in front of the town hall. Afterward we will visit the museum together.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Ziehen Sie eine Bildkarte aus Set 30, formulieren Sie eine höfliche Bitte und reagieren Sie auf die Bitte Ihres Partners.',
        promptContent:
          'Bildkarten (1–6): Testbogen, Wörterbuch, Bibliothek, Kugelschreiber, Stadtplan, Kamera\nBildkarten (7–12): Post / Briefumschlag, Paket, Hafen / Schiff, Berge, Auto, Taxi',
        bulletPoints: [
          'Bei „Testbogen“ oder „Bibliothek“: Bitten Sie ums Ausleihen, Prüfen oder gemeinsames Lernen.',
          'Bei „Kamera“, „Auto“ oder „Hafen / Schiff“: Bitten Sie um ein Erinnerungsfoto oder eine gemeinsame Fahrt.',
          'Reagieren Sie freundlich und schlagen Sie bei Bedarf eine Uhrzeit vor.',
        ],
        usefulPhrases: [
          'Können Sie bitte meinen Testbogen noch einmal kontrollieren?',
          'Lernen wir morgen Nachmittag zusammen in der Bibliothek?',
          'Könntest du bitte mit deiner Kamera ein Gruppenfoto machen?',
          'Fahren wir am Wochenende mit dem Auto in die Berge?',
          'Ja, sehr gern! Ich wünsche uns allen viel Erfolg!',
        ],
        sampleDialogueOrSpeech:
          'Bildkarte „Bibliothek“:\nKandidat A: Wollen wir morgen um 14 Uhr zusammen in der Bibliothek für die Prüfung üben?\nKandidat B: Ja, sehr gern! Ich bringe meine Wortkarten mit.\n\nBildkarte „Kamera“:\nKandidat B: Nach der Prüfung möchte ich eine Erinnerung. Können Sie bitte ein Foto von unserer Gruppe machen?\nKandidat A: Ja, klar! Alle bitte zusammenstehen und lächeln!\n\nBildkarte „Hafen / Schiff“:\nKandidat A: Am Sonntag nach der Prüfung machen wir eine Schiffsfahrt im Hafen. Kommst du mit?\nKandidat B: Auf jeden Fall! Das feiern wir zusammen.',
        sampleDialogueOrSpeechEn:
          'Picture card "Library":\nCandidate A: Shall we practice together for the exam in the library tomorrow at 2 p.m.?\nCandidate B: Yes, very gladly! I will bring my word cards.\n\nPicture card "Camera":\nCandidate B: After the exam I would like a keepsake. Could you please take a photo of our group?\nCandidate A: Yes, sure! Everyone please stand together and smile!\n\nPicture card "Harbor / Ship":\nCandidate A: On Sunday after the exam we are taking a boat ride in the harbor. Are you coming?\nCandidate B: Definitely! We will celebrate together.',
        durationMinutes: 6,
      },
    ],
  },
];
