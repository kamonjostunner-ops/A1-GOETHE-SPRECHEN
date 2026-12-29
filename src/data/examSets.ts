import { ExamSet } from '../types/exam';
import { EXAM_SETS_BATCH_2 } from './examSetsBatch2';
import { EXAM_SETS_BATCH_3 } from './examSetsBatch3';
import { EXAM_SETS_BATCH_4 } from './examSetsBatch4';
import { EXAM_SETS_BATCH_5 } from './examSetsBatch5';

const BASE_EXAM_SETS: ExamSet[] = [
  {
    serialNumber: 'DE-A1-SP-01',
    title: 'GOETHE A1 PRÜFUNG — Exam Set 1: Essen & Trinken · Wohnen & Haushalt',
    subtitle: 'Start Deutsch 1 · Kandidatenblätter · Sprechen (circa 15 Minuten)',
    examBoard: 'Goethe-Institut · GOETHE A1 PRÜFUNG (Start Deutsch 1)',
    theme: 'Teil 2: Essen & Trinken / Wohnen & Haushalt · Teil 3: Bier, Kino, Blumen, Sonne, Waschmaschine, Messer u. a.',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich in der Gruppe anhand der 7 Stichwörter vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Buchstabieren Sie anschließend Ihren Namen oder Wohnort und nennen Sie eine Zahl (z. B. Telefonnummer oder Hausnummer).',
        promptContent:
          'Start Deutsch 1 · Kandidatenblätter — Teil 1: Sich vorstellen.\nStichwörter: Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?\nZusatzaufgabe der Prüfungsperson: Bitte buchstabieren Sie Ihren Nachnamen. Wie ist Ihre Telefonnummer / Hausnummer?',
        bulletPoints: [
          'Sprechen Sie zu allen 7 Stichwörtern einen klaren, kurzen Satz im Präsens.',
          'Nennen Sie bei „Alter“ und „Telefonnummer“ deutliche Zahlen (z. B. einundzwanzig, null-eins-sieben...).',
          'Üben Sie das deutsche Alphabet für das Buchstabieren (besonders Umlaute ä, ö, ü und ß).',
        ],
        usefulPhrases: [
          'Guten Tag! Ich heiße Anna Weber.',
          'Ich bin 26 Jahre alt und komme aus Österreich.',
          'Ich wohne jetzt in München, in der Gartenstraße 14.',
          'Ich spreche Deutsch und ein bisschen Englisch.',
          'Mein Nachname wird W-E-B-E-R buchstabiert.',
          'Meine Telefonnummer ist 0176 48 29 10.',
        ],
        sampleDialogueOrSpeech:
          'Kandidatin: Guten Tag! Ich heiße Anna Weber. Ich bin 26 Jahre alt. Ich komme aus Österreich, aber ich wohne jetzt in München. Ich spreche Deutsch und Englisch. Von Beruf bin ich Verkäuferin. Mein Hobby ist Kochen.\nPrüferin: Können Sie Ihren Nachnamen bitte buchstabieren?\nKandidatin: Ja, gern: W-E-B-E-R.\nPrüferin: Und wie ist Ihre Hausnummer?\nKandidatin: Meine Hausnummer ist vierzehn (14).',
        sampleDialogueOrSpeechEn:
          'Candidate: Hello! My name is Anna Weber. I am 26 years old. I come from Austria, but I live in Munich now. I speak German and English. By profession I am a saleswoman. My hobby is cooking.\nExaminer: Could you please spell your surname?\nCandidate: Yes, gladly: W-E-B-E-R.\nExaminer: And what is your house number?\nCandidate: My house number is fourteen (14).',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Ziehen Sie eine Wortkarte zum Thema „Essen & Trinken“ oder „Wohnen & Haushalt“. Stellen Sie Ihrem Partner / Ihrer Partnerin eine passende Frage zur Wortkarte und antworten Sie auf die Gegenfrage.',
        promptContent:
          'Thema A: Essen & Trinken — Wortkarten: Wasser, Brot, Kaffee, Tee, Apfel, Fleisch\nThema B: Wohnen & Haushalt — Wortkarten: Zimmer, Küche, Bad, Tisch, Stuhl, Bett',
        bulletPoints: [
          'Schauen Sie zuerst auf das Thema oben auf der Karte (z. B. „Essen & Trinken“).',
          'Formulieren Sie eine direkte W-Frage (Was…? Wo…? Wie teuer…?) oder Ja/Nein-Frage (Trinken Sie gern…?).',
          'Antworten Sie auf die Frage Ihres Partners mit einem vollständigen A1-Satz und bedanken Sie sich.',
        ],
        usefulPhrases: [
          'Trinken Sie morgens lieber Kaffee oder Tee?',
          'Wo kaufen Sie frisches Brot?',
          'Wie viele Zimmer hat Ihre Wohnung?',
          'Haben Sie einen Tisch und vier Stühle in der Küche?',
          'Das Zimmer ist sehr hell und ruhig.',
        ],
        sampleDialogueOrSpeech:
          'Thema Essen & Trinken (Karten: Kaffee, Brot, Apfel):\nKandidat A: Trinkst du morgens Kaffee oder Tee?\nKandidat B: Ich trinke morgens gern einen Kaffee mit Milch. Und was isst du zum Frühstück?\nKandidat A: Ich esse meistens Brot mit Käse und einen Apfel.\n\nThema Wohnen & Haushalt (Karten: Küche, Zimmer, Bett):\nKandidat B: Wie ist deine Küche zu Hause?\nKandidat A: Meine Küche ist klein, aber sehr gemütlich. Dort stehen ein Tisch und zwei Stühle. Wie viele Zimmer hat deine Wohnung?\nKandidat B: Meine Wohnung hat zwei Zimmer, eine Küche und ein Bad.',
        sampleDialogueOrSpeechEn:
          'Topic Food & Drink (Cards: Kaffee, Brot, Apfel):\nCandidate A: Do you drink coffee or tea in the morning?\nCandidate B: I like drinking a coffee with milk in the morning. And what do you eat for breakfast?\nCandidate A: I usually eat bread with cheese and an apple.\n\nTopic Living & Household (Cards: Küche, Zimmer, Bett):\nCandidate B: What is your kitchen like at home?\nCandidate A: My kitchen is small, but very cozy. There is a table and two chairs there. How many rooms does your apartment have?\nCandidate B: My apartment has two rooms, a kitchen, and a bathroom.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Nehmen Sie eine Bildkarte aus Set 1 und formulieren Sie eine höfliche Bitte für Ihren Partner / Ihre Partnerin. Ihr Partner reagiert positiv oder lehnt höflich ab.',
        promptContent:
          'Bildkarten (1–6): Bier & Getränk (TstBr12), Kino (TstKi13), Blumen (TstBl14), Sonne (TstSo15), Waschmaschine (TstWm16), Messer (TstMe17)\nBildkarten (7–12): Mais, Kleid, Zebra, Radio, Hafen & Schiff, Spiegel',
        bulletPoints: [
          'Nutzen Sie höfliche Bitten mit „Können Sie bitte…?“ oder „Kannst du mir bitte… geben?“.',
          'Reagieren Sie direkt mit „Ja, gern!“, „Hier, bitte!“ oder „Tut mir leid, das geht leider nicht.“.',
          'Bei Bildern wie „Kino“, „Sonne“ oder „Radio“ passt eine Bitte um Begleitung, Auskunft oder Einschalten.',
        ],
        usefulPhrases: [
          'Können Sie mir bitte das Messer geben?',
          'Gehen wir heute Abend zusammen ins Kino?',
          'Können Sie mir helfen? Die Waschmaschine funktioniert nicht.',
          'Können Sie bitte das Radio leiser machen?',
          'Ja, natürlich! Hier, bitte schön.',
        ],
        sampleDialogueOrSpeech:
          'Bildkarte „Messer“ (TstMe17):\nKandidat A: Entschuldigung, kannst du mir bitte das Messer geben? Ich möchte das Brot schneiden.\nKandidat B: Ja, gern! Hier, bitte.\n\nBildkarte „Kino“ (TstKi13):\nKandidat B: Möchtest du am Samstag mit mir ins Kino gehen?\nKandidat A: Ja, super Idee! Wann beginnt der Film?\n\nBildkarte „Radio“:\nKandidat A: Können Sie bitte das Radio einschalten? Ich möchte die Nachrichten hören.\nKandidat B: Ja, klar, einen Moment bitte.',
        sampleDialogueOrSpeechEn:
          'Picture card "Knife" (TstMe17):\nCandidate A: Excuse me, can you please pass me the knife? I want to cut the bread.\nCandidate B: Yes, gladly! Here you go.\n\nPicture card "Cinema" (TstKi13):\nCandidate B: Would you like to go to the cinema with me on Saturday?\nCandidate A: Yes, great idea! When does the film start?\n\nPicture card "Radio":\nCandidate A: Could you please turn on the radio? I would like to hear the news.\nCandidate B: Yes, sure, just a moment please.',
        durationMinutes: 6,
      },
    ],
  },
  {
    serialNumber: 'DE-A1-SP-02',
    title: 'GOETHE A1 PRÜFUNG — Exam Set 2: Freizeit & Hobbys · Gesundheit & Körper',
    subtitle: 'Start Deutsch 1 · Kandidatenblätter · Sprechen (circa 15 Minuten)',
    examBoard: 'Goethe-Institut · GOETHE A1 PRÜFUNG (Start Deutsch 1)',
    theme: 'Teil 2: Freizeit & Hobbys / Gesundheit & Körper · Teil 3: Laptop, Kaffeetasse, Bananen, Haus, Telefon, Auto u. a.',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich anhand der 7 Stichwörter vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Buchstabieren Sie anschließend Ihren Vornamen oder Ihr Herkunftsland und nennen Sie Ihre Postleitzahl oder Ihr Geburtsjahr.',
        promptContent:
          'Start Deutsch 1 · Kandidatenblätter — Teil 1: Sich vorstellen.\nStichwörter: Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?\nZusatzaufgabe der Prüfungsperson: Bitte buchstabieren Sie Ihren Vornamen. Wie ist Ihre Postleitzahl?',
        bulletPoints: [
          'Verbinden Sie „Name“, „Land“ und „Wohnort“ flüssig mit „und“ oder „aber“.',
          'Nennen Sie bei „Sprachen“ mindestens zwei Sprachen mit „gut“ oder „ein bisschen“.',
          'Sagen Sie Postleitzahlen Ziffer für Ziffer (z. B. acht-null-drei-drei-eins).',
        ],
        usefulPhrases: [
          'Hallo! Mein Name ist Lukas Novak.',
          'Ich bin 31 Jahre alt und komme aus Tschechien.',
          'Seit zwei Jahren wohne ich in Berlin.',
          'Ich arbeite als Mechaniker und mein Hobby ist Radfahren.',
          'Meine Postleitzahl ist 10115.',
        ],
        sampleDialogueOrSpeech:
          'Kandidat: Hallo! Mein Name ist Lukas Novak. Ich bin 31 Jahre alt. Ich komme aus Tschechien, aus Prag, und wohne jetzt in Berlin. Ich spreche Tschechisch, Deutsch und etwas Englisch. Ich bin Mechaniker von Beruf. In meiner Freizeit spiele ich gern Fußball.\nPrüfer: Buchstabieren Sie bitte Ihren Vornamen.\nKandidat: Gern: L-U-K-A-S.\nPrüfer: Wie ist Ihre Postleitzahl in Berlin?\nKandidat: Eins-null-eins-eins-fünf (10115).',
        sampleDialogueOrSpeechEn:
          'Candidate: Hello! My name is Lukas Novak. I am 31 years old. I come from the Czech Republic, from Prague, and now I live in Berlin. I speak Czech, German, and some English. I am a mechanic by profession. In my free time I like playing soccer.\nExaminer: Please spell your first name.\nCandidate: Gladly: L-U-K-A-S.\nExaminer: What is your postal code in Berlin?\nCandidate: One-zero-one-one-five (10115).',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Ziehen Sie eine Wortkarte zu „Freizeit & Hobbys“ oder „Gesundheit & Körper“. Fragen Sie Ihren Partner / Ihre Partnerin und geben Sie passende Informationen.',
        promptContent:
          'Thema A: Freizeit & Hobbys — Wortkarten: Sport, Musik, Buch, Film, Reise, Foto\nThema B: Gesundheit & Körper — Wortkarten: Arzt, Apotheke, Kopf, Bein, Schmerz, krank',
        bulletPoints: [
          'Bei „Freizeit & Hobbys“ eignen sich Fragen mit „Was für…?“, „Wie oft…?“ oder „Wann…?“. ',
          'Bei „Gesundheit & Körper“ können Sie fragen: „Wann hat die Apotheke offen?“ oder „Tut Ihr Bein weh?“. ',
          'Bleiben Sie bei einfachen, klaren A1-Sätzen mit einem Verb an Position 2.',
        ],
        usefulPhrases: [
          'Machen Sie am Wochenende gern Sport?',
          'Welche Musik hören Sie am liebsten?',
          'Wo ist hier eine Apotheke in der Nähe?',
          'Sind Sie krank? Haben Sie Kopfschmerzen?',
          'Sie müssen zum Arzt gehen und viel Tee trinken.',
        ],
        sampleDialogueOrSpeech:
          'Thema Freizeit & Hobbys (Karten: Sport, Musik, Film):\nKandidat A: Welchen Sport machst du gern?\nKandidat B: Ich gehe zweimal pro Woche schwimmen. Hörst du auch gern Musik?\nKandidat A: Ja, ich höre abends gern Popmusik oder sehe einen Film.\n\nThema Gesundheit & Körper (Karten: Arzt, Apotheke, Schmerz):\nKandidat B: Entschuldigung, wo ist hier eine Apotheke?\nKandidat A: Die Apotheke ist gleich neben der Post. Hast du Schmerzen?\nKandidat B: Ja, mein Kopf tut weh. Ich brauche Medikamente und gehe danach zum Arzt.',
        sampleDialogueOrSpeechEn:
          'Topic Free Time & Hobbies (Cards: Sport, Musik, Film):\nCandidate A: What sport do you like to do?\nCandidate B: I go swimming twice a week. Do you also like listening to music?\nCandidate A: Yes, in the evening I like listening to pop music or watching a film.\n\nTopic Health & Body (Cards: Arzt, Apotheke, Schmerz):\nCandidate B: Excuse me, where is a pharmacy around here?\nCandidate A: The pharmacy is right next to the post office. Are you in pain?\nCandidate B: Yes, my head hurts. I need medicine and will go to the doctor afterwards.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Wählen Sie eine Bildkarte aus Set 2 und formulieren Sie eine freundliche Bitte. Ihr Partner / Ihre Partnerin antwortet situationsgerecht.',
        promptContent:
          'Bildkarten (1–6): Laptop, Kaffeetasse, Bananen, Haus, Telefon, Auto\nBildkarten (7–12): Milch & Glas, Tasche, Bleistift, Sonne, Fahrrad, Messer',
        bulletPoints: [
          'Verwenden Sie bei Gegenständen (Bleistift, Tasche, Laptop): „Kannst du mir bitte… leihen / geben?“.',
          'Bei Transport oder Hilfe (Auto, Fahrrad, Telefon): „Darf ich kurz Ihr Telefon benutzen?“.',
          'Reagieren Sie höflich mit einer Begründung, wenn Sie nein sagen („Nein, sorry, ich brauche ihn selbst.“).',
        ],
        usefulPhrases: [
          'Kannst du mir bitte deinen Bleistift leihen?',
          'Darf ich bitte eine Banane nehmen?',
          'Können Sie mich heute mit dem Auto mitnehmen?',
          'Möchten Sie noch eine Tasse Kaffee oder etwas Milch?',
          'Ja, sehr gern! Moment, ich hole es sofort.',
        ],
        sampleDialogueOrSpeech:
          'Bildkarte „Bleistift“:\nKandidat A: Entschuldigung, kannst du mir bitte deinen Bleistift leihen? Ich habe keinen.\nKandidat B: Ja, klar! Hier ist mein Bleistift.\n\nBildkarte „Telefon“:\nKandidat B: Darf ich kurz Ihr Telefon benutzen? Mein Akku ist leer.\nKandidat A: Ja, natürlich, bitte schön.\n\nBildkarte „Milch & Glas“:\nKandidat A: Kannst du mir bitte ein Glas kalte Milch geben?\nKandidat B: Gern, sie steht im Kühlschrank!',
        sampleDialogueOrSpeechEn:
          'Picture card "Pencil":\nCandidate A: Excuse me, can you please lend me your pencil? I do not have one.\nCandidate B: Yes, sure! Here is my pencil.\n\nPicture card "Telephone":\nCandidate B: May I briefly use your telephone? My battery is empty.\nCandidate A: Yes, of course, here you are.\n\nPicture card "Milk & Glass":\nCandidate A: Can you please give me a glass of cold milk?\nCandidate B: Gladly, it is in the fridge!',
        durationMinutes: 6,
      },
    ],
  },
  {
    serialNumber: 'DE-A1-SP-03',
    title: 'GOETHE A1 PRÜFUNG — Exam Set 3: Schule & Ausbildung · Reisen & Verkehr',
    subtitle: 'Start Deutsch 1 · Kandidatenblätter · Sprechen (circa 15 Minuten)',
    examBoard: 'Goethe-Institut · GOETHE A1 PRÜFUNG (Start Deutsch 1)',
    theme: 'Teil 2: Schule & Ausbildung / Reisen & Verkehr · Teil 3: Fußball, Bus, Socken, Uhr, Bett, Vogel u. a.',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich mit allen 7 Stichwörtern vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Buchstabieren Sie ein Wort auf Bitte des Prüfers und nennen Sie eine Zahl.',
        promptContent:
          'Start Deutsch 1 · Kandidatenblätter — Teil 1: Sich vorstellen.\nStichwörter: Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?\nZusatzaufgabe der Prüfungsperson: Bitte buchstabieren Sie Ihren Wohnort. Wie ist Ihre Telefonnummer?',
        bulletPoints: [
          'Nennen Sie Ihren Beruf oder Ihr Studium („Ich bin Student / Lehrerin / Ingenieur“).',
          'Wenn der Prüfer nach dem Wohnort fragt, sprechen Sie ihn deutlich aus und buchstabieren langsam.',
          'Halten Sie Blickkontakt zur Prüfungsgruppe.',
        ],
        usefulPhrases: [
          'Guten Tag! Ich heiße Sara Al-Mansoor.',
          'Ich bin 22 Jahre alt und komme aus Jordanien.',
          'Ich wohne in Köln und studiere Informatik.',
          'Meine Muttersprache ist Arabisch und ich lerne Deutsch.',
          'Köln buchstabiert man K-Ö-L-N.',
        ],
        sampleDialogueOrSpeech:
          'Kandidatin: Guten Tag! Ich heiße Sara Al-Mansoor. Ich bin 22 Jahre alt und komme aus Jordanien. Jetzt wohne ich in Köln. Ich spreche Arabisch, Englisch und ein wenig Deutsch. Ich bin Studentin und mein Hobby ist Lesen.\nPrüfer: Können Sie Ihren Wohnort bitte buchstabieren?\nKandidatin: Ja: K-Ö-L-N.\nPrüfer: Und wie ist Ihre Telefonnummer?\nKandidatin: 0152 34 88 910.',
        sampleDialogueOrSpeechEn:
          'Candidate: Hello! My name is Sara Al-Mansoor. I am 22 years old and come from Jordan. Now I live in Cologne. I speak Arabic, English, and a little German. I am a student and my hobby is reading.\nExaminer: Could you please spell your place of residence?\nCandidate: Yes: K-Ö-L-N.\nExaminer: And what is your phone number?\nCandidate: 0152 34 88 910.',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Ziehen Sie eine Wortkarte zu „Schule & Ausbildung“ oder „Reisen & Verkehr“. Stellen Sie Ihrem Partner eine präzise Frage und beantworten Sie seine Frage.',
        promptContent:
          'Thema A: Schule & Ausbildung — Wortkarten: Lehrer, Pause, Hausaufgaben, Universität, Klasse, lernen\nThema B: Reisen & Verkehr — Wortkarten: Zug, Fahrkarte, Bahnhof, Flugzeug, Auto, Urlaub',
        bulletPoints: [
          'Bei „Schule & Ausbildung“: Fragen Sie nach Uhrzeiten („Wann ist die Pause?“), Personen („Wie heißt Ihr Lehrer?“) oder Orten.',
          'Bei „Reisen & Verkehr“: Fragen Sie nach Abfahrt, Preis der Fahrkarte oder Reiseziel im Urlaub.',
          'Nutzen Sie Präpositionen wie „mit dem Zug“, „am Bahnhof“, „in der Pause“.',
        ],
        usefulPhrases: [
          'Wann beginnt und endet die Pause in der Schule?',
          'Wie viele Personen sind in Ihrer Klasse?',
          'Wo kann man am Bahnhof eine Fahrkarte kaufen?',
          'Fahren Sie im Urlaub lieber mit dem Zug oder mit dem Auto?',
          'Mein Zug fährt um 14 Uhr ab.',
        ],
        sampleDialogueOrSpeech:
          'Thema Schule & Ausbildung (Karten: Pause, Hausaufgaben, lernen):\nKandidat A: Wann habt ihr im Kurs Pause?\nKandidat B: Wir haben von 10:30 bis 10:45 Uhr Pause. Und machst du abends viele Hausaufgaben?\nKandidat A: Ja, ich lerne jeden Abend eine Stunde Deutsch und mache die Hausaufgaben.\n\nThema Reisen & Verkehr (Karten: Zug, Fahrkarte, Urlaub):\nKandidat B: Wohin fährst du im Urlaub?\nKandidat A: Ich fahre nach Hamburg. Ich reise mit dem Zug, weil das bequem ist.\nKandidat B: Wo hast du die Fahrkarte gekauft?\nKandidat A: Direkt am Bahnhof am Automaten.',
        sampleDialogueOrSpeechEn:
          'Topic School & Education (Cards: Pause, Hausaufgaben, lernen):\nCandidate A: When do you have a break in class?\nCandidate B: We have a break from 10:30 to 10:45. And do you do a lot of homework in the evening?\nCandidate A: Yes, I study German for an hour every evening and do the homework.\n\nTopic Travel & Transport (Cards: Zug, Fahrkarte, Urlaub):\nCandidate B: Where are you going on vacation?\nCandidate A: I am going to Hamburg. I travel by train because that is comfortable.\nCandidate B: Where did you buy the ticket?\nCandidate A: Directly at the train station at the ticket machine.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Wählen Sie eine Bildkarte aus Set 3, formulieren Sie eine höfliche Bitte und reagieren Sie auf die Bitte Ihres Partners.',
        promptContent:
          'Bildkarten (1–6): Fußball (ModckT), Bus (Mudciv), Socken (MudchH), Uhr (Mudels), Bett (MudioID), Vogel (MudelioS)\nBildkarten (7–12): Weintrauben, Baum im Wind, Löwe, Toilette, Berge, Radio',
        bulletPoints: [
          'Bei „Uhr“: Bitten Sie um die Uhrzeit („Können Sie mir sagen, wie spät es ist?“).',
          'Bei „Bus“ oder „Toilette“: Fragen Sie höflich nach dem Weg oder wann der Bus fährt.',
          'Bei „Fußball“ oder „Weintrauben“: Laden Sie ein oder bitten Sie um etwas.',
        ],
        usefulPhrases: [
          'Entschuldigung, können Sie mir sagen, wie spät es ist?',
          'Wann fährt der nächste Bus ins Zentrum, bitte?',
          'Darf ich bitte kurz auf die Toilette gehen?',
          'Wollen wir am Sonntag zusammen Fußball spielen?',
          'Tut mir leid, ich habe leider keine Uhr dabei.',
        ],
        sampleDialogueOrSpeech:
          'Bildkarte „Uhr“ (Mudels):\nKandidat A: Entschuldigung, wie spät ist es bitte?\nKandidat B: Es ist genau Viertel vor elf (10:45 Uhr).\n\nBildkarte „Bus“ (Mudciv):\nKandidat B: Können Sie mir bitte helfen? Welcher Bus fährt zum Bahnhof?\nKandidat A: Nehmen Sie bitte die Buslinie 5. Die Haltestelle ist da drüben.\n\nBildkarte „Weintrauben“:\nKandidat A: Möchten Sie ein paar Weintrauben essen? Nehmen Sie gern!\nKandidat B: Oh, danke schön, sehr gern!',
        sampleDialogueOrSpeechEn:
          'Picture card "Watch" (Mudels):\nCandidate A: Excuse me, what time is it please?\nCandidate B: It is exactly quarter to eleven (10:45).\n\nPicture card "Bus" (Mudciv):\nCandidate B: Can you please help me? Which bus goes to the train station?\nCandidate A: Please take bus line 5. The stop is over there.\n\nPicture card "Grapes":\nCandidate A: Would you like to eat some grapes? Please take some!\nCandidate B: Oh, thank you very much, gladly!',
        durationMinutes: 6,
      },
    ],
  },
  {
    serialNumber: 'DE-A1-SP-04',
    title: 'GOETHE A1 PRÜFUNG — Exam Set 4: Reisen & Urlaub · Feste & Einladungen',
    subtitle: 'Start Deutsch 1 · Kandidatenblätter · Sprechen (circa 15 Minuten)',
    examBoard: 'Goethe-Institut · GOETHE A1 PRÜFUNG (Start Deutsch 1)',
    theme: 'Teil 2: Reisen & Urlaub / Feste & Einladungen · Teil 3: Smartphone, Limonade, Äpfel, Schreibtisch, Turnschuhe, Fahrrad u. a.',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich in der Gruppe anhand der 7 Stichwörter vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Reagieren Sie anschließend auf die Nachfragen zu Buchstabieren und Zahlen.',
        promptContent:
          'Start Deutsch 1 · Kandidatenblätter — Teil 1: Sich vorstellen.\nStichwörter: Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?\nZusatzaufgabe der Prüfungsperson: Bitte buchstabieren Sie Ihren Familiennamen. Wie ist Ihr Geburtsjahr?',
        bulletPoints: [
          'Sprechen Sie deutlich und nicht zu schnell.',
          'Nennen Sie bei Ihrem Hobby gern konkrete Aktivitäten („Ich koche gern“, „Ich reise gern“).',
          'Zahlen wie Jahreszahlen sagt man z. B. „neunzehnhundertfünfundneunzig“ (1995).',
        ],
        usefulPhrases: [
          'Guten Tag! Ich heiße Marco Rossi.',
          'Ich bin 29 Jahre alt und komme aus Italien.',
          'Ich wohne jetzt in Frankfurt am Main.',
          'Ich spreche Italienisch, Deutsch und Französisch.',
          'Mein Geburtsjahr ist 1996.',
        ],
        sampleDialogueOrSpeech:
          'Kandidat: Guten Tag! Ich heiße Marco Rossi. Ich bin 29 Jahre alt. Ich komme aus Italien und wohne jetzt in Frankfurt. Ich spreche Italienisch, Deutsch und etwas Französisch. Ich arbeite als Koch in einem Restaurant. Mein Hobby ist Fotografieren.\nPrüferin: Wie schreibt man Ihren Familiennamen? Bitte buchstabieren Sie.\nKandidat: R-O-S-S-I.\nPrüferin: Und wie ist Ihre Hausnummer?\nKandidat: Zweiundzwanzig (22).',
        sampleDialogueOrSpeechEn:
          'Candidate: Hello! My name is Marco Rossi. I am 29 years old. I come from Italy and live in Frankfurt now. I speak Italian, German, and some French. I work as a chef in a restaurant. My hobby is photography.\nExaminer: How do you spell your last name? Please spell it.\nCandidate: R-O-S-S-I.\nExaminer: And what is your house number?\nCandidate: Twenty-two (22).',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Ziehen Sie eine Wortkarte zu „Reisen & Urlaub“ oder „Feste & Einladungen“. Stellen Sie eine klare A1-Frage und beantworten Sie die Frage Ihres Partners.',
        promptContent:
          'Thema A: Reisen & Urlaub — Wortkarten: Hotel, Zug, Ticket, Bahnhof, Strand, Meer\nThema B: Feste & Einladungen — Wortkarten: Geburtstag, Party, Geschenk, Blumen, Musik, Tanz',
        bulletPoints: [
          'Bei „Reisen & Urlaub“: Fragen Sie nach Hotelpreisen, dem Weg zum Bahnhof oder Urlaub am Meer.',
          'Bei „Feste & Einladungen“: Fragen Sie, wann die Party beginnt oder welches Geschenk man mitbringen kann.',
          'Nutzen Sie Zeitangaben mit „am“ (am Samstag) und „um“ (um 19 Uhr).',
        ],
        usefulPhrases: [
          'Wie viel kostet ein Zimmer im Hotel pro Nacht?',
          'Fahren Sie im Sommer gern ans Meer oder an den Strand?',
          'Wann feierst du deinen Geburtstag?',
          'Soll ich Blumen oder ein Geschenk zur Party mitbringen?',
          'Die Party beginnt am Samstag um 20 Uhr.',
        ],
        sampleDialogueOrSpeech:
          'Thema Reisen & Urlaub (Karten: Hotel, Strand, Meer):\nKandidat A: Wohnst du im Urlaub lieber im Hotel oder in einer Ferienwohnung?\nKandidat B: Ich schlafe gern im Hotel direkt am Meer. Und gehst du gern an den Strand?\nKandidat A: Ja, am Strand kann ich schwimmen und lesen.\n\nThema Feste & Einladungen (Karten: Geburtstag, Party, Geschenk):\nKandidat B: Wann hast du Geburtstag?\nKandidat A: Ich habe am 12. Mai Geburtstag und mache am Samstag eine Party.\nKandidat B: Super! Welches Geschenk wünschst du dir?\nKandidat A: Ich wünsche mir ein Buch oder schöne Blumen.',
        sampleDialogueOrSpeechEn:
          'Topic Travel & Vacation (Cards: Hotel, Strand, Meer):\nCandidate A: On vacation, do you prefer staying in a hotel or a vacation apartment?\nCandidate B: I like sleeping in a hotel right by the sea. And do you like going to the beach?\nCandidate A: Yes, at the beach I can swim and read.\n\nTopic Parties & Invitations (Cards: Geburtstag, Party, Geschenk):\nCandidate B: When is your birthday?\nCandidate A: My birthday is on May 12th and I am having a party on Saturday.\nCandidate B: Great! What present would you like?\nCandidate A: I would like a book or nice flowers.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Wählen Sie eine Bildkarte aus Set 4. Formulieren Sie eine höfliche Bitte und antworten Sie auf die Bitte Ihres Partners.',
        promptContent:
          'Bildkarten (1–6): Smartphone / Handy, Glas mit Eis & Zitrone, Äpfel / Obst auf Teller, Schreibtisch & Stuhl mit Büchern, Turnschuhe, Fahrrad mit Korb\nBildkarten (7–12): Weintrauben, Rock, Ente, Toaster, Fluss mit Boot, Glühbirne',
        bulletPoints: [
          'Bei „Smartphone / Handy“: „Kannst du mir bitte ein Foto schicken?“ oder „Darf ich kurz anrufen?“.',
          'Bei „Glas mit Eis & Zitrone“ oder „Äpfel“: „Könnten Sie mir bitte ein kaltes Getränk bringen?“.',
          'Bei „Glühbirne“ oder „Toaster“: Bitten Sie um Licht einschalten oder beim Frühstück helfen.',
        ],
        usefulPhrases: [
          'Kannst du mir bitte ein Glas Wasser mit Zitrone bringen?',
          'Darf ich bitte kurz dein Handy benutzen?',
          'Können Sie mir bitte das Licht anmachen?',
          'Kannst du mir bitte den Toaster geben?',
          'Ja, natürlich, ich mache das sofort!',
        ],
        sampleDialogueOrSpeech:
          'Bildkarte „Glas mit Eis & Zitrone“:\nKandidat A: Entschuldigung, können Sie mir bitte ein Glas Wasser mit Eis und Zitrone bringen?\nKandidat B: Ja, sehr gern! Kommt sofort.\n\nBildkarte „Smartphone / Handy“:\nKandidat B: Kannst du mir bitte deine Handynummer schreiben?\nKandidat A: Ja, klar, ich gebe sie dir gleich.\n\nBildkarte „Glühbirne“:\nKandidat A: Es ist hier etwas dunkel. Kannst du bitte das Licht anmachen?\nKandidat B: Ja, natürlich, kein Problem!',
        sampleDialogueOrSpeechEn:
          'Picture card "Glass with ice & lemon":\nCandidate A: Excuse me, could you please bring me a glass of water with ice and lemon?\nCandidate B: Yes, gladly! Coming right away.\n\nPicture card "Smartphone":\nCandidate B: Can you please write down your mobile number for me?\nCandidate A: Yes, sure, I will give it to you right away.\n\nPicture card "Light bulb":\nCandidate A: It is a bit dark here. Can you please turn on the light?\nCandidate B: Yes, of course, no problem!',
        durationMinutes: 6,
      },
    ],
  },
  {
    serialNumber: 'DE-A1-SP-05',
    title: 'GOETHE A1 PRÜFUNG — Exam Set 5: Familie & Verwandte · Alltag & Routine',
    subtitle: 'Start Deutsch 1 · Kandidatenblätter · Sprechen (circa 15 Minuten)',
    examBoard: 'Goethe-Institut · GOETHE A1 PRÜFUNG (Start Deutsch 1)',
    theme: 'Teil 2: Familie & Verwandte / Alltag & Routine · Teil 3: Flughafen, Halskette, Gürtel, Vorhang, Arzt, Steak, Geld u. a.',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich mit den 7 Stichwörtern vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Buchstabieren Sie ein Wort und nennen Sie eine Zahl auf Nachfrage.',
        promptContent:
          'Start Deutsch 1 · Kandidatenblätter — Teil 1: Sich vorstellen.\nStichwörter: Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?\nZusatzaufgabe der Prüfungsperson: Bitte buchstabieren Sie Ihren Nachnamen. Wie ist Ihre Telefonnummer?',
        bulletPoints: [
          'Bereiten Sie 7 kurze Standardsätze vor, damit Sie sicher beginnen.',
          'Achten Sie bei „Beruf“ auf korrekte Berufsbezeichnungen (z. B. Krankenschwester, Bürokaufmann).',
          'Nennen Sie Zahlen langsam und deutlich.',
        ],
        usefulPhrases: [
          'Guten Tag! Ich heiße Elena Petrova.',
          'Ich bin 34 Jahre alt und komme aus Bulgarien.',
          'Ich wohne in Hamburg mit meiner Familie.',
          'Ich spreche Bulgarisch, Deutsch und Russisch.',
          'Mein Hobby ist Schwimmen und Wandern.',
        ],
        sampleDialogueOrSpeech:
          'Kandidatin: Guten Tag! Ich heiße Elena Petrova. Ich bin 34 Jahre alt und komme aus Bulgarien. Jetzt wohne ich in Hamburg. Ich spreche Bulgarisch, Russisch und Deutsch. Ich arbeite im Büro. Meine Hobbys sind Schwimmen und Kochen.\nPrüfer: Buchstabieren Sie bitte Ihren Nachnamen.\nKandidatin: P-E-T-R-O-V-A.\nPrüfer: Und wie ist Ihre Telefonnummer?\nKandidatin: Null-eins-sieben-neun, fünf-zwei-eins, vier-vier-drei.',
        sampleDialogueOrSpeechEn:
          'Candidate: Hello! My name is Elena Petrova. I am 34 years old and come from Bulgaria. Now I live in Hamburg. I speak Bulgarian, Russian, and German. I work in an office. My hobbies are swimming and cooking.\nExaminer: Please spell your surname.\nCandidate: P-E-T-R-O-V-A.\nExaminer: And what is your phone number?\nCandidate: Zero-one-seven-nine, five-two-one, four-four-three.',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Ziehen Sie eine Wortkarte zu „Familie & Verwandte“ oder „Alltag & Routine“. Stellen Sie eine passende Frage und geben Sie Antwort.',
        promptContent:
          'Thema A: Familie & Verwandte — Wortkarten: Oma, Onkel, Opa, Tante, Kinder, heiraten\nThema B: Alltag & Routine — Wortkarten: aufstehen, arbeiten, Mittagspause, fernsehen, schlafen, einkaufen',
        bulletPoints: [
          'Bei „Familie & Verwandte“: Fragen Sie „Haben Sie Kinder?“, „Wo wohnt Ihre Oma?“ oder „Wann heiratet Ihre Schwester?“.',
          'Bei „Alltag & Routine“: Nutzen Sie trennbare Verben korrekt („Wann stehst du auf?“, „Wann kaufst du ein?“).',
          'Verwenden Sie Uhrzeiten wie „um halb sieben“ oder „um zwölf Uhr“.',
        ],
        usefulPhrases: [
          'Haben Sie Kinder? Wie alt sind sie?',
          'Besuchen Sie am Wochenende Ihre Oma und Ihren Opa?',
          'Um wie viel Uhr stehen Sie morgens auf?',
          'Wann machen Sie Mittagspause bei der Arbeit?',
          'Abends sehe ich gern fern oder gehe früh schlafen.',
        ],
        sampleDialogueOrSpeech:
          'Thema Familie & Verwandte (Karten: Kinder, Oma, Opa):\nKandidat A: Hast du Kinder?\nKandidat B: Ja, ich habe zwei Kinder, einen Sohn und eine Tochter. Wohnen deine Oma und dein Opa in der Nähe?\nKandidat A: Nein, meine Großeltern wohnen in einem Dorf bei Salzburg.\n\nThema Alltag & Routine (Karten: aufstehen, arbeiten, einkaufen):\nKandidat B: Wann stehst du am Montag auf?\nKandidat A: Ich stehe um 6:30 Uhr auf und arbeite von 8 bis 16 Uhr.\nKandidat B: Und wann gehst du einkaufen?\nKandidat A: Ich kaufe meistens nach der Arbeit um 17 Uhr im Supermarkt ein.',
        sampleDialogueOrSpeechEn:
          'Topic Family & Relatives (Cards: Kinder, Oma, Opa):\nCandidate A: Do you have children?\nCandidate B: Yes, I have two children, a son and a daughter. Do your grandma and grandpa live nearby?\nCandidate A: No, my grandparents live in a village near Salzburg.\n\nTopic Daily Routine (Cards: aufstehen, arbeiten, einkaufen):\nCandidate B: When do you get up on Monday?\nCandidate A: I get up at 6:30 and work from 8 to 4.\nCandidate B: And when do you go shopping?\nCandidate A: I usually shop at the supermarket after work at 5 p.m.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Ziehen Sie eine Bildkarte aus Set 5 und stellen Sie eine höfliche Bitte. Reagieren Sie angemessen auf das Verbotsschild oder Alltagsobjekt.',
        promptContent:
          'Bildkarten (1–6): Flughafen / Flugzeug (TstFh1), Halskette (TstHs2), Gürtel (TstGr3), Vorhang (TstVh4), Arzt (TstAz5), Fleisch / Steak (TstFl6)\nBildkarten (7–12): Brötchen & Butter, Flaschen, Münzen / Geld (2€, 1€, 50¢, 20¢), Kalender „18.00 Uhr“, Essen & Trinken verboten, Bahnhof',
        bulletPoints: [
          'Beim Schild „Essen & Trinken verboten“: Formulieren Sie ein höfliches Hinweisen oder eine Bitte („Entschuldigung, hier darf man leider nicht essen und trinken.“).',
          'Bei „Geld / Münzen“: Bitten Sie um Geld wechseln („Können Sie mir bitte 2 Euro wechseln?“).',
          'Bei „Vorhang“ oder „Kalender 18.00 Uhr“: Bitten Sie um Vorhang schließen oder einen Termin um 18 Uhr.',
        ],
        usefulPhrases: [
          'Können Sie bitte den Vorhang zumachen? Die Sonne scheint stark.',
          'Entschuldigung, können Sie mich zum Flughafen fahren?',
          'Können Sie mir bitte Geld wechseln?',
          'Entschuldigung, hier ist Essen und Trinken leider verboten.',
          'Können wir uns am Freitag um 18 Uhr treffen?',
        ],
        sampleDialogueOrSpeech:
          'Bildkarte „Kalender 18.00 Uhr“:\nKandidat A: Haben Sie morgen Zeit? Können wir uns um 18 Uhr treffen?\nKandidat B: Ja, 18 Uhr passt mir sehr gut!\n\nBildkarte „Essen & Trinken verboten“:\nKandidat B: Entschuldigung, hier im Kursraum darf man leider nichts essen und trinken.\nKandidat A: Oh, tut mir leid! Ich packe meine Flasche sofort wieder ein.\n\nBildkarte „Münzen / Geld“:\nKandidat A: Können Sie mir bitte zehn Euro in Münzen wechseln?\nKandidat B: Moment, ich schaue in meine Tasche. Ja, hier sind zwei Zweieurostücke!',
        sampleDialogueOrSpeechEn:
          'Picture card "Calendar 18:00":\nCandidate A: Do you have time tomorrow? Can we meet at 6 p.m.?\nCandidate B: Yes, 6 p.m. suits me very well!\n\nPicture card "No food & drink":\nCandidate B: Excuse me, eating and drinking are unfortunately not allowed here in the classroom.\nCandidate A: Oh, I am sorry! I will put my bottle away right now.\n\nPicture card "Coins / Money":\nCandidate A: Could you please change ten euros into coins for me?\nCandidate B: One moment, I will check my bag. Yes, here are two two-euro coins!',
        durationMinutes: 6,
      },
    ],
  },
  {
    serialNumber: 'DE-A1-SP-06',
    title: 'GOETHE A1 PRÜFUNG — Exam Set 6: Wohnen & Haushalt · Essen & Trinken',
    subtitle: 'Start Deutsch 1 · Kandidatenblätter · Sprechen (circa 15 Minuten)',
    examBoard: 'Goethe-Institut · GOETHE A1 PRÜFUNG (Start Deutsch 1)',
    theme: 'Teil 2: Wohnen & Haushalt / Essen & Trinken · Teil 3: Eiswaffel, Mütze, Kuh, Backofen, Post, Klassenzimmer u. a.',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich in der Gruppe mit allen 7 Stichwörtern vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Beantworten Sie anschließend die Fragen zu Buchstabieren und Zahlen.',
        promptContent:
          'Start Deutsch 1 · Kandidatenblätter — Teil 1: Sich vorstellen.\nStichwörter: Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?\nZusatzaufgabe der Prüfungsperson: Bitte buchstabieren Sie Ihre Straße oder Ihren Namen. Wie ist Ihre Hausnummer?',
        bulletPoints: [
          'Nennen Sie Ihren Wohnort und wenn möglich Ihren Stadtteil.',
          'Halten Sie beim Buchstabieren ein gleichmäßiges Tempo ein.',
          'Verwechseln Sie bei Zahlen nicht „dreizehn“ (13) und „dreißig“ (30).',
        ],
        usefulPhrases: [
          'Hallo, ich heiße Daniel Kim.',
          'Ich bin 24 Jahre alt und komme aus Südkorea.',
          'Ich wohne in Stuttgart in einer Wohngemeinschaft.',
          'Ich spreche Koreanisch, Englisch und Deutsch.',
          'Meine Hausnummer ist achtunddreißig (38).',
        ],
        sampleDialogueOrSpeech:
          'Kandidat: Guten Tag! Ich heiße Daniel Kim. Ich bin 24 Jahre alt. Ich komme aus Südkorea, aus Seoul, aber jetzt wohne ich in Stuttgart. Ich spreche Koreanisch, Englisch und ein bisschen Deutsch. Ich studiere Musik. Mein Hobby ist Gitarre spielen.\nPrüferin: Können Sie Ihren Wohnort bitte buchstabieren?\nKandidat: Ja, gern: S-T-U-T-T-G-A-R-T.\nPrüferin: Und welche Hausnummer haben Sie?\nKandidat: Achtunddreißig (38).',
        sampleDialogueOrSpeechEn:
          'Candidate: Hello! My name is Daniel Kim. I am 24 years old. I come from South Korea, from Seoul, but now I live in Stuttgart. I speak Korean, English, and a little German. I study music. My hobby is playing the guitar.\nExaminer: Could you please spell your place of residence?\nCandidate: Yes, gladly: S-T-U-T-T-G-A-R-T.\nExaminer: And what is your house number?\nCandidate: Thirty-eight (38).',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Ziehen Sie eine Wortkarte zu „Wohnen & Haushalt“ oder „Essen & Trinken“. Fragen Sie Ihren Partner / Ihre Partnerin und antworten Sie freundlich.',
        promptContent:
          'Thema A: Wohnen & Haushalt — Wortkarten: Wohnung, Zimmer, Miete, Möbel, Küche, Bad\nThema B: Essen & Trinken — Wortkarten: Essen, Wasser, Kaffee, Restaurant, Obst, Supermarkt',
        bulletPoints: [
          'Bei „Miete“ und „Wohnung“: Fragen Sie „Wie hoch ist die Miete?“ oder „Ist Ihre Wohnung möbliert?“.',
          'Bei „Restaurant“ und „Essen“: Fragen Sie „Welches Restaurant finden Sie gut?“ oder „Was essen Sie gern?“.',
          'Sprechen Sie klar über Preise in Euro („650 Euro kalt“).',
        ],
        usefulPhrases: [
          'Wie viel Miete zahlen Sie im Monat?',
          'Sind in Ihrer Wohnung schon Möbel oder kaufen Sie neue Möbel?',
          'Welches Obst kaufen Sie im Supermarkt am liebsten?',
          'Gehen Sie am Wochenende oft ins Restaurant?',
          'Trinken Sie Wasser mit oder ohne Kohlensäure?',
        ],
        sampleDialogueOrSpeech:
          'Thema Wohnen & Haushalt (Karten: Wohnung, Miete, Möbel):\nKandidat A: Wie groß ist deine Wohnung und wie hoch ist die Miete?\nKandidat B: Meine Wohnung hat 50 Quadratmeter und die Miete kostet 650 Euro. Hast du schon alle Möbel?\nKandidat A: Fast alle, ich brauche nur noch ein neues Sofa fürs Wohnzimmer.\n\nThema Essen & Trinken (Karten: Restaurant, Obst, Supermarkt):\nKandidat B: Wo kaufst du frisches Obst ein?\nKandidat A: Ich kaufe Äpfel und Bananen meistens im Supermarkt um die Ecke. Gehst du auch gern ins Restaurant?\nKandidat B: Ja, am Freitagabend gehe ich oft mit Freunden italienisch essen.',
        sampleDialogueOrSpeechEn:
          'Topic Living & Household (Cards: Wohnung, Miete, Möbel):\nCandidate A: How big is your apartment and how much is the rent?\nCandidate B: My apartment is 50 square meters and the rent costs 650 euros. Do you already have all the furniture?\nCandidate A: Almost all of it, I just need a new sofa for the living room.\n\nTopic Food & Drink (Cards: Restaurant, Obst, Supermarkt):\nCandidate B: Where do you buy fresh fruit?\nCandidate A: I usually buy apples and bananas at the supermarket around the corner. Do you also like going to restaurants?\nCandidate B: Yes, on Friday evenings I often go out for Italian food with friends.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Wählen Sie eine Bildkarte aus Set 6 und formulieren Sie eine höfliche Bitte an Ihren Partner / Ihre Partnerin.',
        promptContent:
          'Bildkarten (1–6): Eiswaffel, Mütze / Cap, Kuh, Backofen / Herd, Post / Briefumschlag, Klassenzimmer\nBildkarten (7–12): CD & Gitarrenheft, Buch / Heft, Kellner / Flaschenöffner, Bleistift, Stuhl, Taschenuhr',
        bulletPoints: [
          'Bei „Post / Briefumschlag“: „Können Sie diesen Brief bitte zur Post bringen?“.',
          'Bei „Stuhl“: „Ist dieser Stuhl noch frei? Darf ich ihn nehmen?“.',
          'Bei „Backofen / Herd“ oder „Kellner“: Formulieren Sie alltagsnahe Bitten im Haus oder Café.',
        ],
        usefulPhrases: [
          'Entschuldigung, ist dieser Stuhl noch frei?',
          'Können Sie diesen Brief bitte für mich einwerfen?',
          'Können Sie mir bitte beim Backofen helfen?',
          'Kannst du mir dein Gitarrenheft bis morgen leihen?',
          'Ja, natürlich, nehmen Sie den Stuhl gern!',
        ],
        sampleDialogueOrSpeech:
          'Bildkarte „Post / Briefumschlag“:\nKandidat A: Gehen Sie heute noch in die Stadt? Können Sie bitte diesen Brief zur Post bringen?\nKandidat B: Ja, sehr gern, ich komme an der Post vorbei.\n\nBildkarte „Stuhl“:\nKandidat B: Entschuldigung, ist dieser Stuhl noch frei? Darf ich mich hierher setzen?\nKandidat A: Ja, natürlich, bitte setzen Sie sich!\n\nBildkarte „Eiswaffel“:\nKandidat A: Ich hätte gern ein Eis mit Schokolade, bitte.\nKandidat B: Gern, eine Kugel oder zwei Kugeln?',
        sampleDialogueOrSpeechEn:
          'Picture card "Post / Envelope":\nCandidate A: Are you going into town today? Could you please take this letter to the post office?\nCandidate B: Yes, gladly, I pass by the post office.\n\nPicture card "Chair":\nCandidate B: Excuse me, is this chair still free? May I sit here?\nCandidate A: Yes, of course, please sit down!\n\nPicture card "Ice cream cone":\nCandidate A: I would like a chocolate ice cream, please.\nCandidate B: Gladly, one scoop or two scoops?',
        durationMinutes: 6,
      },
    ],
  },
  {
    serialNumber: 'DE-A1-SP-07',
    title: 'GOETHE A1 PRÜFUNG — Exam Set 7: Einkaufen & Kleidung · Post & Bank',
    subtitle: 'Start Deutsch 1 · Kandidatenblätter · Sprechen (circa 15 Minuten)',
    examBoard: 'Goethe-Institut · GOETHE A1 PRÜFUNG (Start Deutsch 1)',
    theme: 'Teil 2: Einkaufen & Kleidung / Post & Bank · Teil 3: Tomate, Baum, Schal, Löffel, Handtücher, Katze, Rucksack, Laptop u. a.',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich mit allen 7 Stichwörtern vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Buchstabieren Sie anschließend Ihren Namen und nennen Sie eine Zahl.',
        promptContent:
          'Start Deutsch 1 · Kandidatenblätter — Teil 1: Sich vorstellen.\nStichwörter: Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?\nZusatzaufgabe der Prüfungsperson: Bitte buchstabieren Sie Ihren Namen. Wie alt sind Sie / wie ist Ihre Telefonnummer?',
        bulletPoints: [
          'Sprechen Sie klar über Herkunft, Wohnort, Sprachen und Beruf.',
          'Buchstabieren Sie jeden Buchstaben deutlich (Vokal-Umlaute wie Ü oder Ä klar aussprechen).',
          'Antworten Sie auf die Zahlenfrage mit einem ganzen Satz.',
        ],
        usefulPhrases: [
          'Guten Tag! Ich heiße Fatima Yilmaz.',
          'Ich bin 28 Jahre alt und komme aus der Türkei.',
          'Seit einem Jahr wohne ich in Nürnberg.',
          'Ich spreche Türkisch, Deutsch und etwas Englisch.',
          'Mein Hobby ist Backen und Spazierengehen.',
        ],
        sampleDialogueOrSpeech:
          'Kandidatin: Guten Tag! Ich heiße Fatima Yilmaz. Ich bin 28 Jahre alt und komme aus der Türkei. Ich wohne jetzt in Nürnberg. Ich spreche Türkisch und Deutsch. Von Beruf bin ich Friseurin. Mein Hobby ist Spazierengehen.\nPrüfer: Können Sie Ihren Nachnamen bitte buchstabieren?\nKandidatin: Ja: Y-I-L-M-A-Z.\nPrüfer: Wie ist Ihre Telefonnummer?\nKandidatin: 0171 66 20 519.',
        sampleDialogueOrSpeechEn:
          'Candidate: Hello! My name is Fatima Yilmaz. I am 28 years old and come from Turkey. I live in Nuremberg now. I speak Turkish and German. By profession I am a hairdresser. My hobby is going for walks.\nExaminer: Could you please spell your surname?\nCandidate: Yes: Y-I-L-M-A-Z.\nExaminer: What is your phone number?\nCandidate: 0171 66 20 519.',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Ziehen Sie eine Wortkarte zu „Einkaufen & Kleidung“ oder „Post & Bank“. Stellen Sie Ihrem Partner / Ihrer Partnerin eine klare Frage und antworten Sie.',
        promptContent:
          'Thema A: Einkaufen & Kleidung — Wortkarten: Kleidung, Preis, Kasse, Schuhe, Größe, bezahlen\nThema B: Post & Bank — Wortkarten: Brief, Geld, Briefmarke, Konto, Formular, Schalter',
        bulletPoints: [
          'Bei „Einkaufen & Kleidung“: Fragen Sie nach Größe („Welche Größe haben Sie?“), Preis („Was kosten die Schuhe?“) oder Kasse.',
          'Bei „Post & Bank“: Fragen Sie nach Öffnungszeiten vom Schalter, dem Preis einer Briefmarke oder dem Formular.',
          'Verwenden Sie „möchten“ und „bezahlen mit Karte / bar“.',
        ],
        usefulPhrases: [
          'Welche Schuhgröße haben Sie?',
          'Wo ist hier die Kasse? Kann ich mit Karte bezahlen?',
          'Was kostet eine Briefmarke für einen Brief nach Deutschland?',
          'Wo bekomme ich das Formular für das Konto?',
          'An Schalter 2 können Sie Geld abheben.',
        ],
        sampleDialogueOrSpeech:
          'Thema Einkaufen & Kleidung (Karten: Schuhe, Größe, bezahlen):\nKandidat A: Entschuldigung, welche Größe haben diese Schuhe?\nKandidat B: Die Schuhe sind in Größe 41. Möchten Sie anprobieren?\nKandidat A: Ja, sie passen gut! Kann ich an der Kasse mit Kreditkarte bezahlen?\nKandidat B: Ja, natürlich, mit Karte oder bar.\n\nThema Post & Bank (Karten: Briefmarke, Formular, Schalter):\nKandidat B: Wo bekomme ich Briefmarken für diesen Brief?\nKandidat A: Gehen Sie bitte zu Schalter 3. Dort bekommen Sie Briefmarken.\nKandidat B: Und brauche ich für ein Konto ein Formular?\nKandidat A: Ja, Sie füllen bitte das Formular aus und zeigen Ihren Pass.',
        sampleDialogueOrSpeechEn:
          'Topic Shopping & Clothes (Cards: Schuhe, Größe, bezahlen):\nCandidate A: Excuse me, what size are these shoes?\nCandidate B: The shoes are size 41. Would you like to try them on?\nCandidate A: Yes, they fit well! Can I pay by credit card at the checkout?\nCandidate B: Yes, of course, by card or in cash.\n\nTopic Post & Bank (Cards: Briefmarke, Formular, Schalter):\nCandidate B: Where do I get stamps for this letter?\nCandidate A: Please go to counter 3. You can get stamps there.\nCandidate B: And do I need a form for an account?\nCandidate A: Yes, please fill out the form and show your passport.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Wählen Sie eine Bildkarte aus Set 7. Formulieren Sie eine höfliche Bitte und reagieren Sie auf die Bitte Ihres Partners.',
        promptContent:
          'Bildkarten (1–6): Tomate, Baum, Schal, Löffel, Handtücher, Katze\nBildkarten (7–12): Fahrrad, Buch, Wasserflasche, Fernseher & Fernbedienung, Rucksack, Laptop mit E-Mail / WLAN',
        bulletPoints: [
          'Bei „Schal“ oder „Handtücher“: „Können Sie mir bitte ein frisches Handtuch geben?“.',
          'Bei „Laptop mit E-Mail / WLAN“: „Können Sie mir bitte das WLAN-Passwort geben?“.',
          'Bei „Löffel“ oder „Wasserflasche“: Bitten Sie höflich am Tisch.',
        ],
        usefulPhrases: [
          'Können Sie mir bitte das WLAN-Passwort geben?',
          'Kannst du mir bitte einen Löffel bringen?',
          'Können Sie mir bitte mit dem Rucksack helfen? Er ist schwer.',
          'Machst du bitte den Fernseher etwas leiser?',
          'Gern, hier ist die Fernbedienung!',
        ],
        sampleDialogueOrSpeech:
          'Bildkarte „Laptop mit E-Mail / WLAN“:\nKandidat A: Entschuldigung, können Sie mir bitte das WLAN-Passwort sagen? Ich muss eine E-Mail schreiben.\nKandidat B: Ja, gern! Ich schreibe es Ihnen auf einen Zettel.\n\nBildkarte „Löffel“:\nKandidat B: Können Sie mir bitte einen Löffel für meine Suppe geben?\nKandidat A: Tut mir leid, hier liegt keiner, ich hole sofort einen aus der Küche.\n\nBildkarte „Schal“:\nKandidat A: Es ist kalt draußen. Kannst du mir bitte meinen Schal geben?\nKandidat B: Hier ist er, bitte schön!',
        sampleDialogueOrSpeechEn:
          'Picture card "Laptop with Email / Wi-Fi":\nCandidate A: Excuse me, could you please tell me the Wi-Fi password? I have to write an email.\nCandidate B: Yes, gladly! I will write it down on a note for you.\n\nPicture card "Spoon":\nCandidate B: Could you please give me a spoon for my soup?\nCandidate A: Sorry, there isn’t one here, I will fetch one from the kitchen right away.\n\nPicture card "Scarf":\nCandidate A: It is cold outside. Can you please hand me my scarf?\nCandidate B: Here it is, you’re welcome!',
        durationMinutes: 6,
      },
    ],
  },
  {
    serialNumber: 'DE-A1-SP-08',
    title: 'GOETHE A1 PRÜFUNG — Exam Set 8: Wetter & Jahreszeiten · Einkaufen & Lebensmittel',
    subtitle: 'Start Deutsch 1 · Kandidatenblätter · Sprechen (circa 15 Minuten)',
    examBoard: 'Goethe-Institut · GOETHE A1 PRÜFUNG (Start Deutsch 1)',
    theme: 'Teil 2: Wetter & Jahreszeiten / Einkaufen & Lebensmittel · Teil 3: Regenschirm, Brille, Salzstreuer, Suppe, Fahrplan, Kuchen u. a.',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich anhand der 7 Stichwörter aus Set 8 vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Buchstabieren Sie auf Nachfrage ein Wort und nennen Sie eine Zahl.',
        promptContent:
          'Start Deutsch 1 · Kandidatenblätter — Teil 1: Sich vorstellen.\nStichwörter: Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?\nZusatzaufgabe der Prüfungsperson: Bitte buchstabieren Sie Ihren Vornamen. Wie ist Ihre Postleitzahl?',
        bulletPoints: [
          'Halten Sie jeden Satz einfach und grammatisch sauber (Subjekt + Verb).',
          'Nennen Sie bei „Land“ Artikel nur, wenn nötig (aus der Schweiz, aus Brasilien, aus Polen).',
          'Üben Sie schnelle Reaktionen auf „Wie bitte?“, „Buchstabieren Sie bitte!“.',
        ],
        usefulPhrases: [
          'Guten Tag! Ich heiße Mateusz Kowalski.',
          'Ich bin 30 Jahre alt und komme aus Polen.',
          'Ich wohne in Leipzig und arbeite als Techniker.',
          'Ich spreche Polnisch, Deutsch und Englisch.',
          'Meine Postleitzahl ist 04109.',
        ],
        sampleDialogueOrSpeech:
          'Kandidat: Guten Tag! Ich heiße Mateusz Kowalski. Ich bin 30 Jahre alt. Ich komme aus Polen, aber ich wohne jetzt in Leipzig. Ich spreche Polnisch, Deutsch und ein bisschen Englisch. Ich bin Techniker von Beruf. Mein Hobby ist Radfahren.\nPrüferin: Bitte buchstabieren Sie Ihren Vornamen.\nKandidat: M-A-T-E-U-S-Z.\nPrüferin: Wie ist Ihre Postleitzahl?\nKandidat: Null-vier-eins-null-neun (04109).',
        sampleDialogueOrSpeechEn:
          'Candidate: Hello! My name is Mateusz Kowalski. I am 30 years old. I come from Poland, but I live in Leipzig now. I speak Polish, German, and a little English. I am a technician by profession. My hobby is cycling.\nExaminer: Please spell your first name.\nCandidate: M-A-T-E-U-S-Z.\nExaminer: What is your postal code?\nCandidate: Zero-four-one-zero-nine (04109).',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Ziehen Sie eine Wortkarte zu „Wetter & Jahreszeiten“ oder „Einkaufen & Lebensmittel“. Stellen Sie Ihrem Partner eine Frage und beantworten Sie die Gegenfrage.',
        promptContent:
          'Thema A: Wetter & Jahreszeiten — Wortkarten: Sonne, Regen, Winter, Sommer, kalt, Wetter\nThema B: Einkaufen & Lebensmittel — Wortkarten: Supermarkt, Bäckerei, Gemüse, Milch, Käse, bezahlen',
        bulletPoints: [
          'Bei „Wetter & Jahreszeiten“: Fragen Sie mit „Wie ist…?“, „Scheint heute…?“, „Regnet es oft…?“.',
          'Bei „Einkaufen & Lebensmittel“: Fragen Sie nach Öffnungszeiten der Bäckerei oder Preisen für Käse und Gemüse.',
          'Nutzen Sie Mengenwörter wie „ein Liter Milch“, „200 Gramm Käse“.',
        ],
        usefulPhrases: [
          'Wie ist das Wetter heute in Ihrer Stadt?',
          'Mögen Sie den Sommer oder den Winter lieber?',
          'Wann öffnet die Bäckerei am Morgen?',
          'Wo kaufen Sie frisches Gemüse und Käse?',
          'Im Winter ist es oft kalt und es schneit.',
        ],
        sampleDialogueOrSpeech:
          'Thema Wetter & Jahreszeiten (Karten: Sommer, Winter, kalt):\nKandidat A: Magst du den Winter oder den Sommer lieber?\nKandidat B: Ich mag den Sommer lieber, weil die Sonne scheint. Im Winter ist es mir zu kalt. Und wie ist das Wetter heute?\nKandidat A: Heute scheint die Sonne und es regnet nicht.\n\nThema Einkaufen & Lebensmittel (Karten: Bäckerei, Käse, Milch):\nKandidat B: Wann öffnet die Bäckerei hier in der Straße?\nKandidat A: Die Bäckerei öffnet schon um 6:30 Uhr. Kaufst du dort auch Milch und Käse?\nKandidat B: Nein, Milch und Käse kaufe ich immer im Supermarkt.',
        sampleDialogueOrSpeechEn:
          'Topic Weather & Seasons (Cards: Sommer, Winter, kalt):\nCandidate A: Do you prefer winter or summer?\nCandidate B: I prefer summer because the sun shines. In winter it is too cold for me. And how is the weather today?\nCandidate A: Today the sun is shining and it is not raining.\n\nTopic Shopping & Groceries (Cards: Bäckerei, Käse, Milch):\nCandidate B: When does the bakery here on the street open?\nCandidate A: The bakery opens as early as 6:30 a.m. Do you also buy milk and cheese there?\nCandidate B: No, I always buy milk and cheese at the supermarket.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Wählen Sie eine Bildkarte aus Set 8, formulieren Sie eine höfliche Bitte und reagieren Sie auf die Bitte Ihres Partners.',
        promptContent:
          'Bildkarten (1–6): Regenschirm, Brille, Salzstreuer, Suppe / Schüssel, Zug / Fahrplan, Kuchen\nBildkarten (7–12): Wecker, Kamera, Jacke, Paket, Einkaufswagen, Tischlampe',
        bulletPoints: [
          'Bei „Regenschirm“ oder „Jacke“: „Es regnet! Kannst du mir bitte deinen Regenschirm leihen?“.',
          'Bei „Salzstreuer“: „Können Sie mir bitte das Salz reichen?“.',
          'Bei „Kamera“: „Könnten Sie bitte ein Foto von uns machen?“.',
        ],
        usefulPhrases: [
          'Es regnet draußen — kannst du mir bitte deinen Regenschirm leihen?',
          'Können Sie mir bitte das Salz geben?',
          'Entschuldigung, können Sie bitte ein Foto von mir machen?',
          'Können Sie bitte dieses Paket für mich annehmen?',
          'Ja, sehr gern! Stellen Sie sich einfach vor die Kamera.',
        ],
        sampleDialogueOrSpeech:
          'Bildkarte „Salzstreuer“:\nKandidat A: Entschuldigung, können Sie mir bitte das Salz geben?\nKandidat B: Ja, natürlich, hier ist der Salzstreuer.\n\nBildkarte „Regenschirm“:\nKandidat B: Oh, es regnet! Darf ich bitte deinen Regenschirm mitnehmen?\nKandidat A: Ja, nimm ihn ruhig mit, ich brauche ihn heute nicht.\n\nBildkarte „Kamera“:\nKandidat A: Entschuldigung, könnten Sie bitte ein Foto von uns machen?\nKandidat B: Gern! Bitte lächeln!',
        sampleDialogueOrSpeechEn:
          'Picture card "Salt shaker":\nCandidate A: Excuse me, could you please pass me the salt?\nCandidate B: Yes, of course, here is the salt shaker.\n\nPicture card "Umbrella":\nCandidate B: Oh, it is raining! May I please take your umbrella?\nCandidate A: Yes, feel free to take it, I do not need it today.\n\nPicture card "Camera":\nCandidate A: Excuse me, could you please take a photo of us?\nCandidate B: Gladly! Please smile!',
        durationMinutes: 6,
      },
    ],
  },
  {
    serialNumber: 'DE-A1-SP-09',
    title: 'GOETHE A1 PRÜFUNG — Exam Set 9: Tagesablauf & Termine · Restaurant & Café',
    subtitle: 'Start Deutsch 1 · Kandidatenblätter · Sprechen (circa 15 Minuten)',
    examBoard: 'Goethe-Institut · GOETHE A1 PRÜFUNG (Start Deutsch 1)',
    theme: 'Teil 2: Tagesablauf & Termine / Restaurant & Café · Teil 3: Speisekarte, Rechnung, Tee, Kalender, Taxi, Kaffeeautomat u. a.',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich mit allen 7 Stichwörtern aus Set 9 vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Buchstabieren Sie anschließend Ihren Familiennamen und nennen Sie eine Zahl.',
        promptContent:
          'Start Deutsch 1 · Kandidatenblätter — Teil 1: Sich vorstellen.\nStichwörter: Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?\nZusatzaufgabe der Prüfungsperson: Bitte buchstabieren Sie Ihren Familiennamen. Wie ist Ihre Telefonnummer?',
        bulletPoints: [
          'Üben Sie klare Antworten zu „Sprachen“ und „Beruf“.',
          'Nennen Sie bei „Wohnort“ auch gern das Land („in Wien, in Österreich“).',
          'Bei Telefonnummern einfach Zweiergruppen oder einzelne Ziffern sprechen.',
        ],
        usefulPhrases: [
          'Hallo, mein Name ist Priya Nair.',
          'Ich bin 27 Jahre alt und komme aus Indien.',
          'Ich wohne seit drei Jahren in Düsseldorf.',
          'Ich spreche Malayalam, Hindi, Englisch und Deutsch.',
          'Mein Familienname wird N-A-I-R buchstabiert.',
        ],
        sampleDialogueOrSpeech:
          'Kandidatin: Guten Tag! Mein Name ist Priya Nair. Ich bin 27 Jahre alt. Ich komme aus Indien und wohne jetzt in Düsseldorf. Ich spreche Hindi, Englisch und Deutsch. Von Beruf bin ich Informatikerin. Mein Hobby ist Yoga.\nPrüfer: Buchstabieren Sie bitte Ihren Familiennamen.\nKandidatin: N-A-I-R.\nPrüfer: Und wie ist Ihre Telefonnummer?\nKandidatin: Null-eins-sechs-zwei, sieben-vier-neun, eins-acht-null.',
        sampleDialogueOrSpeechEn:
          'Candidate: Hello! My name is Priya Nair. I am 27 years old. I come from India and now live in Düsseldorf. I speak Hindi, English, and German. By profession I am a computer scientist. My hobby is yoga.\nExaminer: Please spell your surname.\nCandidate: N-A-I-R.\nExaminer: And what is your phone number?\nCandidate: Zero-one-six-two, seven-four-nine, one-eight-zero.',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Ziehen Sie eine Wortkarte zu „Tagesablauf & Termine“ oder „Restaurant & Café“. Fragen Sie Ihren Partner / Ihre Partnerin und beantworten Sie die Gegenfrage.',
        promptContent:
          'Thema A: Tagesablauf & Termine — Wortkarten: Uhrzeit, Montag, Termin, Frühstück, Feierabend, Wochenende\nThema B: Restaurant & Café — Wortkarten: Speisekarte, Kellner, Rechnung, Suppe, Salat, Getränk',
        bulletPoints: [
          'Bei „Tagesablauf & Termine“: Fragen Sie nach Terminen („Wann hast du am Montag einen Termin?“) und dem Wochenende.',
          'Bei „Restaurant & Café“: Fragen Sie nach der Speisekarte, der Rechnung oder Lieblingsgetränken.',
          'Nutzen Sie „am Montag“, „am Wochenende“, „zum Frühstück“ korrekt.',
        ],
        usefulPhrases: [
          'Wann machen Sie normalerweise Feierabend?',
          'Was machen Sie gern am Wochenende?',
          'Was essen Sie morgens zum Frühstück?',
          'Haben Sie die Speisekarte schon gesehen?',
          'Herr Ober, können wir bitte die Rechnung haben?',
        ],
        sampleDialogueOrSpeech:
          'Thema Tagesablauf & Termine (Karten: Frühstück, Feierabend, Wochenende):\nKandidat A: Wann hast du am Freitag Feierabend?\nKandidat B: Am Freitag arbeite ich bis 15 Uhr. Und was machst du am Wochenende?\nKandidat A: Am Samstag schlafe ich lange und mache ein großes Frühstück mit Kaffee und Brötchen.\n\nThema Restaurant & Café (Karten: Speisekarte, Suppe, Getränk):\nKandidat B: Möchtest du eine Suppe oder einen Salat bestellen?\nKandidat A: Ich nehme heute die Tomatensuppe. Und welches Getränk bestellst du?\nKandidat B: Ich trinke ein Mineralwasser und danach einen Espresso.',
        sampleDialogueOrSpeechEn:
          'Topic Daily Routine & Appointments (Cards: Frühstück, Feierabend, Wochenende):\nCandidate A: When do you finish work on Friday?\nCandidate B: On Friday I work until 3 p.m. And what do you do on the weekend?\nCandidate A: On Saturday I sleep in and make a big breakfast with coffee and rolls.\n\nTopic Restaurant & Café (Cards: Speisekarte, Suppe, Getränk):\nCandidate B: Would you like to order a soup or a salad?\nCandidate A: I will have the tomato soup today. And which drink are you ordering?\nCandidate B: I will drink sparkling water and an espresso afterwards.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Wählen Sie eine Bildkarte aus Set 9, formulieren Sie eine höfliche Bitte im Café oder Alltag und reagieren Sie direkt.',
        promptContent:
          'Bildkarten (1–6): Speisekarte, Rechnung, Tasse Tee, Kalender, Uhr / Termin, Salat\nBildkarten (7–12): Wasserflasche, Taxi, Kaffeeautomat, Dessert / Kuchen, Handy, Serviette',
        bulletPoints: [
          'Bei „Speisekarte“ oder „Rechnung“: „Entschuldigung, können Sie mir bitte die Speisekarte / die Rechnung bringen?“.',
          'Bei „Taxi“: „Können Sie bitte ein Taxi für mich rufen?“.',
          'Bei „Serviette“ oder „Tasse Tee“: „Hätten Sie bitte noch eine Serviette?“.',
        ],
        usefulPhrases: [
          'Entschuldigung, können Sie uns bitte die Speisekarte bringen?',
          'Zahlen bitte! Bringen Sie mir bitte die Rechnung?',
          'Können Sie mir bitte ein Taxi zum Hauptbahnhof rufen?',
          'Hätten Sie bitte noch eine Serviette für mich?',
          'Selbstverständlich, ich bringe sie Ihnen sofort.',
        ],
        sampleDialogueOrSpeech:
          'Bildkarte „Speisekarte“:\nKandidat A: Entschuldigung, können Sie uns bitte die Speisekarte bringen?\nKandidat B: Ja, sehr gern! Hier sind zwei Speisekarten.\n\nBildkarte „Rechnung“:\nKandidat B: Entschuldigung, wir möchten gern zahlen. Bringen Sie bitte die Rechnung?\nKandidat A: Gern! Zahlen Sie zusammen oder getrennt?\n\nBildkarte „Taxi“:\nKandidat A: Können Sie mir bitte ein Taxi bestellen? Ich muss zum Bahnhof.\nKandidat B: Ja, klar, das Taxi kommt in fünf Minuten.',
        sampleDialogueOrSpeechEn:
          'Picture card "Menu":\nCandidate A: Excuse me, could you please bring us the menu?\nCandidate B: Yes, gladly! Here are two menus.\n\nPicture card "Bill":\nCandidate B: Excuse me, we would like to pay. Could you please bring the bill?\nCandidate A: Gladly! Are you paying together or separately?\n\nPicture card "Taxi":\nCandidate A: Could you please order a taxi for me? I have to go to the train station.\nCandidate B: Yes, sure, the taxi will arrive in five minutes.',
        durationMinutes: 6,
      },
    ],
  },
  {
    serialNumber: 'DE-A1-SP-10',
    title: 'GOETHE A1 PRÜFUNG — Exam Set 10: Stadt & Verkehr · Deutschkurs & Lernen',
    subtitle: 'Start Deutsch 1 · Kandidatenblätter · Sprechen (circa 15 Minuten)',
    examBoard: 'Goethe-Institut · GOETHE A1 PRÜFUNG (Start Deutsch 1)',
    theme: 'Teil 2: Stadt, Weg & Verkehr / Deutschkurs & Lernen · Teil 3: Stadtplan, Bushaltestelle, Wörterbuch, Kugelschreiber, Bibliothek u. a.',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich in der Gruppe mit allen 7 Stichwörtern vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Buchstabieren Sie anschließend Ihren Namen oder Wohnort und nennen Sie eine Zahl.',
        promptContent:
          'Start Deutsch 1 · Kandidatenblätter — Teil 1: Sich vorstellen.\nStichwörter: Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?\nZusatzaufgabe der Prüfungsperson: Bitte buchstabieren Sie Ihren Nachnamen. Wie ist Ihre Hausnummer / Telefonnummer?',
        bulletPoints: [
          'Sprechen Sie ruhig, freundlich und in vollständigen A1-Sätzen.',
          'Nennen Sie bei „Hobby“ mindestens eine Aktivität (z. B. Musik hören, kochen, reisen).',
          'Achten Sie beim Buchstabieren auf deutliche Unterscheidung zwischen E und I, B und P.',
        ],
        usefulPhrases: [
          'Guten Tag! Ich heiße Carlos Mendoza.',
          'Ich bin 25 Jahre alt und komme aus Mexiko.',
          'Jetzt wohne ich in Bonn und mache einen Deutschkurs.',
          'Ich spreche Spanisch, Englisch und etwas Deutsch.',
          'Meine Hausnummer ist neun (9).',
        ],
        sampleDialogueOrSpeech:
          'Kandidat: Guten Tag! Ich heiße Carlos Mendoza. Ich bin 25 Jahre alt. Ich komme aus Mexiko und wohne jetzt in Bonn. Ich spreche Spanisch, Englisch und ein wenig Deutsch. Ich bin Architekt von Beruf. Mein Hobby ist Zeichnen und Musik.\nPrüferin: Können Sie Ihren Nachnamen bitte buchstabieren?\nKandidat: Gern: M-E-N-D-O-Z-A.\nPrüferin: Und wie ist Ihre Telefonnummer?\nKandidat: 0170 91 33 405.',
        sampleDialogueOrSpeechEn:
          'Candidate: Hello! My name is Carlos Mendoza. I am 25 years old. I come from Mexico and now I live in Bonn. I speak Spanish, English, and a little German. I am an architect by profession. My hobby is drawing and music.\nExaminer: Could you please spell your surname?\nCandidate: Gladly: M-E-N-D-O-Z-A.\nExaminer: And what is your phone number?\nCandidate: 0170 91 33 405.',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Ziehen Sie eine Wortkarte zu „Stadt, Weg & Verkehr“ oder „Deutschkurs & Lernen“. Fragen Sie Ihren Partner / Ihre Partnerin und geben Sie passende Informationen.',
        promptContent:
          'Thema A: Stadt, Weg & Verkehr — Wortkarten: Straße, Haltestelle, Zentrum, Plan, Brücke, Park\nThema B: Deutschkurs & Lernen — Wortkarten: Kurs, Wörterbuch, Prüfung, Übung, Kurspartner, schreiben',
        bulletPoints: [
          'Bei „Stadt, Weg & Verkehr“: Fragen Sie „Wie komme ich ins Zentrum?“, „Wo ist die nächste Haltestelle?“.',
          'Bei „Deutschkurs & Lernen“: Fragen Sie nach Kurszeiten, dem Prüfungstermin oder dem Wörterbuch.',
          'Geben Sie kurze Wegbeschreibungen („geradeaus“, „links“, „über die Brücke“).',
        ],
        usefulPhrases: [
          'Wie komme ich von hier ins Zentrum?',
          'Wo ist die nächste Bushaltestelle, bitte?',
          'Wann beginnt unser Deutschkurs morgen?',
          'Wann machen Sie die A1-Prüfung?',
          'Benutzen Sie im Kurs ein Wörterbuch?',
        ],
        sampleDialogueOrSpeech:
          'Thema Stadt, Weg & Verkehr (Karten: Haltestelle, Zentrum, Brücke):\nKandidat A: Entschuldigung, wo ist hier die Haltestelle für den Bus ins Zentrum?\nKandidat B: Gehen Sie hier geradeaus und dann über die Brücke nach links. Dort ist die Haltestelle.\nKandidat A: Vielen Dank! Ist der Park auch dort in der Nähe?\nKandidat B: Ja, der Park ist direkt neben dem Zentrum.\n\nThema Deutschkurs & Lernen (Karten: Kurs, Prüfung, Wörterbuch):\nKandidat B: Wie lange dauert dein Deutschkurs jeden Tag?\nKandidat A: Unser Kurs dauert drei Stunden, von 9 bis 12 Uhr. Wann hast du deine Prüfung?\nKandidat B: Meine Prüfung ist nächsten Freitag. Ich übe jeden Abend mit meinem Wörterbuch.',
        sampleDialogueOrSpeechEn:
          'Topic City, Directions & Transport (Cards: Haltestelle, Zentrum, Brücke):\nCandidate A: Excuse me, where is the stop for the bus to the city center?\nCandidate B: Go straight ahead here and then across the bridge to the left. The stop is there.\nCandidate A: Thank you very much! Is the park nearby too?\nCandidate B: Yes, the park is right next to the city center.\n\nTopic German Course & Learning (Cards: Kurs, Prüfung, Wörterbuch):\nCandidate B: How long does your German course last every day?\nCandidate A: Our course lasts three hours, from 9 to 12. When is your exam?\nCandidate B: My exam is next Friday. I practice every evening with my dictionary.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Ziehen Sie eine Bildkarte aus Set 10, formulieren Sie eine höfliche Bitte und reagieren Sie auf Ihren Gesprächspartner.',
        promptContent:
          'Bildkarten (1–6): Stadtplan, Bushaltestelle, Wörterbuch, Kugelschreiber, Testbogen, Bibliothek\nBildkarten (7–12): Fahrradweg, Fahrkarte, Kopfhörer, Pause / Kaffee, Tafel, Rucksack',
        bulletPoints: [
          'Bei „Stadtplan“: „Können Sie mir auf dem Stadtplan zeigen, wo der Bahnhof ist?“.',
          'Bei „Kugelschreiber“ oder „Wörterbuch“: „Kannst du mir bitte kurz deinen Kugelschreiber leihen?“.',
          'Bei „Tafel“: „Können Sie das Wort bitte an die Tafel schreiben?“.',
        ],
        usefulPhrases: [
          'Können Sie mir das bitte auf dem Stadtplan zeigen?',
          'Kannst du mir bitte deinen Kugelschreiber leihen?',
          'Können Sie das neue Wort bitte an die Tafel schreiben?',
          'Machen wir jetzt kurz Pause und trinken einen Kaffee?',
          'Gern! Ich zeige es Ihnen sofort auf der Karte.',
        ],
        sampleDialogueOrSpeech:
          'Bildkarte „Stadtplan“:\nKandidat A: Entschuldigung, können Sie mir bitte auf dem Stadtplan zeigen, wo die Bibliothek ist?\nKandidat B: Ja, gern! Sehen Sie, hier ist die Bibliothek in der Bahnhofstraße.\n\nBildkarte „Kugelschreiber“:\nKandidat B: Kannst du mir bitte deinen Kugelschreiber leihen? Meiner schreibt nicht.\nKandidat A: Ja, natürlich! Hier, nimm diesen Kugelschreiber.\n\nBildkarte „Tafel“:\nKandidat A: Entschuldigung, können Sie das Wort bitte noch einmal an die Tafel schreiben?\nKandidat B: Ja, sehr gern, ich schreibe es groß an die Tafel.',
        sampleDialogueOrSpeechEn:
          'Picture card "City map":\nCandidate A: Excuse me, could you please show me on the city map where the library is?\nCandidate B: Yes, gladly! Look, here is the library on Bahnhofstraße.\n\nPicture card "Ballpoint pen":\nCandidate B: Can you please lend me your pen? Mine is not writing.\nCandidate A: Yes, of course! Here, take this pen.\n\nPicture card "Chalkboard":\nCandidate A: Excuse me, could you please write the word on the board once more?\nCandidate B: Yes, very gladly, I will write it big on the board.',
        durationMinutes: 6,
      },
    ],
  },
];

export const EXAM_SETS: ExamSet[] = [
  ...BASE_EXAM_SETS,
  ...EXAM_SETS_BATCH_2,
  ...EXAM_SETS_BATCH_3,
  ...EXAM_SETS_BATCH_4,
  ...EXAM_SETS_BATCH_5,
];

export const ALL_EXAM_SETS: ExamSet[] = [...EXAM_SETS];
