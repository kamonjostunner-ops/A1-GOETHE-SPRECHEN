import { ExamSet } from '../types/exam';

export const EXAM_SETS_BATCH_2: ExamSet[] = [
  {
    serialNumber: 'DE-A1-SP-11',
    title: 'GOETHE A1 PRÜFUNG — Exam Set 11: Familie & Wohnung · Termine & Uhrzeit',
    subtitle: 'Start Deutsch 1 · Kandidatenblätter · Sprechen (circa 15 Minuten)',
    examBoard: 'Goethe-Institut · GOETHE A1 PRÜFUNG (Start Deutsch 1)',
    theme: 'Teil 2: Familie & Verwandte / Termine & Uhrzeit · Teil 3: Schlüssel, Wecker, Kalender, Telefon, Tischlampe, Blumen u. a.',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich in der Gruppe anhand der 7 Stichwörter vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Buchstabieren Sie anschließend Ihren Nachnamen und nennen Sie Ihre Hausnummer.',
        promptContent:
          'Start Deutsch 1 · Kandidatenblätter — Teil 1: Sich vorstellen.\nStichwörter: Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?\nZusatzaufgabe der Prüfungsperson: Bitte buchstabieren Sie Ihren Nachnamen. Wie ist Ihre Hausnummer?',
        bulletPoints: [
          'Beantworten Sie alle 7 Stichwörter ruhig und in einfachen Präsenssätzen.',
          'Nennen Sie bei „Wohnort“ Stadt und Straße deutlich.',
          'Buchstabieren Sie langsam, besonders doppelte Konsonanten wie S-S.',
        ],
        usefulPhrases: [
          'Guten Tag! Ich heiße Sofia Rossi.',
          'Ich bin 29 Jahre alt und komme aus Italien.',
          'Ich wohne seit einem Jahr in Hamburg.',
          'Ich spreche Italienisch, Deutsch und Englisch.',
          'Von Beruf bin ich Ärztin.',
          'Mein Nachname wird R-O-S-S-I buchstabiert.',
        ],
        sampleDialogueOrSpeech:
          'Kandidatin: Guten Tag! Ich heiße Sofia Rossi. Ich bin 29 Jahre alt. Ich komme aus Italien, aus Mailand, und wohne jetzt in Hamburg. Ich spreche Italienisch, Englisch und ein bisschen Deutsch. Von Beruf bin ich Ärztin. Meine Hobbys sind Joggen und Lesen.\nPrüfer: Können Sie Ihren Nachnamen bitte buchstabieren?\nKandidatin: Ja, gern: R-O-S-S-I.\nPrüfer: Und wie ist Ihre Hausnummer?\nKandidatin: Meine Hausnummer ist dreiundzwanzig (23).',
        sampleDialogueOrSpeechEn:
          'Candidate: Hello! My name is Sofia Rossi. I am 29 years old. I come from Italy, from Milan, and I live in Hamburg now. I speak Italian, English, and a little German. By profession I am a doctor. My hobbies are jogging and reading.\nExaminer: Could you please spell your surname?\nCandidate: Yes, gladly: R-O-S-S-I.\nExaminer: And what is your house number?\nCandidate: My house number is twenty-three (23).',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Ziehen Sie eine Wortkarte zum Thema „Familie & Verwandte“ oder „Termine & Uhrzeit“. Stellen Sie Ihrem Partner / Ihrer Partnerin eine Frage und reagieren Sie auf die Gegenfrage.',
        promptContent:
          'Thema A: Familie & Verwandte — Wortkarten: Eltern, Geschwister, Kinder, Großeltern, verheiratet, Besuch\nThema B: Termine & Uhrzeit — Wortkarten: Uhrzeit, Termin, Kalender, pünktlich, Woche, Wochenende',
        bulletPoints: [
          'Stellen Sie kurze W-Fragen („Wohnen Ihre Eltern…?“, „Wann haben wir…?“) oder Ja/Nein-Fragen.',
          'Verwenden Sie bei Uhrzeiten klare Ausdrücke wie „um halb neun“ oder „am Montag um 14 Uhr“.',
          'Antworten Sie direkt auf die Frage und fragen Sie freundlich zurück.',
        ],
        usefulPhrases: [
          'Haben Sie Geschwister?',
          'Wo wohnen Ihre Eltern jetzt?',
          'Wann hast du am Wochenende Zeit?',
          'Wie spät ist es bitte?',
          'Mein Termin beim Zahnarzt ist am Dienstag um 10 Uhr.',
        ],
        sampleDialogueOrSpeech:
          'Thema Familie & Verwandte (Karten: Eltern, Geschwister, Besuch):\nKandidat A: Hast du Geschwister?\nKandidat B: Ja, ich habe einen Bruder und eine Schwester. Wo wohnen deine Eltern?\nKandidat A: Meine Eltern wohnen in München. Am Sonntag bekommen wir Besuch von ihnen.\n\nThema Termine & Uhrzeit (Karten: Termin, Uhrzeit, Wochenende):\nKandidat B: Wann hast du nächste Woche einen Termin frei?\nKandidat A: Am Mittwoch um 15 Uhr habe ich Zeit. Und was machst du am Wochenende?\nKandidat B: Am Samstag besuche ich meine Großeltern.',
        sampleDialogueOrSpeechEn:
          'Topic Family & Relatives (Cards: Eltern, Geschwister, Besuch):\nCandidate A: Do you have siblings?\nCandidate B: Yes, I have one brother and one sister. Where do your parents live?\nCandidate A: My parents live in Munich. On Sunday they are coming to visit us.\n\nTopic Appointments & Time (Cards: Termin, Uhrzeit, Wochenende):\nCandidate B: When do you have a free appointment next week?\nCandidate A: I am free on Wednesday at 3 p.m. And what are you doing on the weekend?\nCandidate B: On Saturday I am visiting my grandparents.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Nehmen Sie eine Bildkarte aus Set 11 und formulieren Sie eine höfliche Bitte. Ihr Partner reagiert positiv oder lehnt freundlich mit kurzem Grund ab.',
        promptContent:
          'Bildkarten (1–6): Schlüssel, Wecker, Kalender, Telefon, Tischlampe, Blumen\nBildkarten (7–12): Vorhang, Bett, Spiegel, Handtücher, Waschmaschine, Mülleimer',
        bulletPoints: [
          'Formulieren Sie klare Bitten mit „Können Sie bitte…?“ oder „Kannst du mir bitte…?“.',
          'Benutzen Sie den richtigen Artikel im Akkusativ („den Schlüssel“, „die Tischlampe“, „das Telefon“).',
          'Reagieren Sie freundlich mit „Ja, sofort!“ oder „Tut mir leid, ich brauche ihn selbst.“.',
        ],
        usefulPhrases: [
          'Kannst du mir bitte den Hausschlüssel geben?',
          'Können Sie bitte die Tischlampe einschalten?',
          'Kannst du bitte den Wecker auf 7 Uhr stellen?',
          'Könnten Sie bitte den Mülleimer rausbringen?',
          'Ja, sehr gern, mache ich sofort!',
        ],
        sampleDialogueOrSpeech:
          'Bildkarte „Schlüssel“:\nKandidat A: Entschuldigung, kannst du mir bitte den Wohnungsschlüssel geben? Ich gehe kurz einkaufen.\nKandidat B: Ja, klar! Hier liegt er auf dem Tisch.\n\nBildkarte „Wecker“:\nKandidat B: Kannst du bitte den Wecker auf sechs Uhr dreißig stellen?\nKandidat A: Ja, gern, das mache ich.\n\nBildkarte „Tischlampe“:\nKandidat A: Es ist schon dunkel. Können Sie bitte die Tischlampe anmachen?\nKandidat B: Selbstverständlich, hier ist es gleich heller.',
        sampleDialogueOrSpeechEn:
          'Picture card "Key":\nCandidate A: Excuse me, can you please give me the apartment key? I am going shopping briefly.\nCandidate B: Yes, sure! Here it is on the table.\n\nPicture card "Alarm clock":\nCandidate B: Can you please set the alarm clock for 6:30?\nCandidate A: Yes, gladly, I will do that.\n\nPicture card "Table lamp":\nCandidate A: It is already dark. Could you please turn on the table lamp?\nCandidate B: Of course, it will be brighter here right away.',
        durationMinutes: 6,
      },
    ],
  },
  {
    serialNumber: 'DE-A1-SP-12',
    title: 'GOETHE A1 PRÜFUNG — Exam Set 12: Arbeit & Beruf · Einkaufen im Kaufhaus',
    subtitle: 'Start Deutsch 1 · Kandidatenblätter · Sprechen (circa 15 Minuten)',
    examBoard: 'Goethe-Institut · GOETHE A1 PRÜFUNG (Start Deutsch 1)',
    theme: 'Teil 2: Arbeit & Beruf / Einkaufen im Kaufhaus · Teil 3: Laptop, Schreibtisch, Stuhl, Kaffeeautomat, Einkaufswagen, Münzen / Geld u. a.',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich mit allen 7 Stichwörtern vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Buchstabieren Sie anschließend Ihren Vornamen und nennen Sie Ihre Telefonnummer.',
        promptContent:
          'Start Deutsch 1 · Kandidatenblätter — Teil 1: Sich vorstellen.\nStichwörter: Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?\nZusatzaufgabe der Prüfungsperson: Bitte buchstabieren Sie Ihren Vornamen. Wie ist Ihre Telefonnummer?',
        bulletPoints: [
          'Sprechen Sie in ganzen Sätzen über Ihren Beruf und Ihren Wohnort.',
          'Nennen Sie Zahlen bei Alter und Telefonnummer langsam und klar.',
          'Bitten Sie höflich um Wiederholung („Wie bitte?“), falls Sie etwas nicht verstehen.',
        ],
        usefulPhrases: [
          'Hallo! Mein Name ist Amir Mansour.',
          'Ich bin 33 Jahre alt und komme aus Ägypten.',
          'Ich wohne in Frankfurt am Main.',
          'Ich arbeite als Ingenieur.',
          'Meine Telefonnummer ist 0152 64 19 82.',
        ],
        sampleDialogueOrSpeech:
          'Kandidat: Guten Tag! Mein Name ist Amir Mansour. Ich bin 33 Jahre alt. Ich komme aus Ägypten, aus Kairo, und wohne jetzt in Frankfurt am Main. Ich spreche Arabisch, Deutsch und Englisch. Von Beruf bin ich Ingenieur. In meiner Freizeit spiele ich gern Schach und gehe schwimmen.\nPrüferin: Buchstabieren Sie bitte Ihren Vornamen.\nKandidat: Gern: A-M-I-R.\nPrüferin: Und wie ist Ihre Telefonnummer?\nKandidat: Null-eins-fünf-zwei, sechs-vier, eins-neun, acht-zwei.',
        sampleDialogueOrSpeechEn:
          'Candidate: Hello! My name is Amir Mansour. I am 33 years old. I come from Egypt, from Cairo, and now I live in Frankfurt am Main. I speak Arabic, German, and English. By profession I am an engineer. In my free time I like playing chess and swimming.\nExaminer: Please spell your first name.\nCandidate: Gladly: A-M-I-R.\nExaminer: And what is your phone number?\nCandidate: Zero-one-five-two, six-four, one-nine, eight-two.',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Ziehen Sie eine Wortkarte zu „Arbeit & Beruf“ oder „Einkaufen im Kaufhaus“. Stellen Sie eine konkrete Frage und beantworten Sie die Frage Ihres Partners.',
        promptContent:
          'Thema A: Arbeit & Beruf — Wortkarten: Büro, Arbeitszeit, Kollege, Pause, Beruf, Computer\nThema B: Einkaufen im Kaufhaus — Wortkarten: Preis, Kasse, Kreditkarte, Einkaufswagen, Angebot, Umtausch',
        bulletPoints: [
          'Bei „Arbeit & Beruf“: Fragen Sie nach Arbeitszeiten, Pausen oder Kollegen („Wann machen Sie Pause?“).',
          'Bei „Einkaufen im Kaufhaus“: Fragen Sie nach Preisen oder Bezahlarten („Kann ich mit Kreditkarte zahlen?“).',
          'Halten Sie Fragen und Antworten auf klarem A1-Niveau.',
        ],
        usefulPhrases: [
          'Wann beginnt Ihre Arbeitszeit am Morgen?',
          'Wie viele Kollegen arbeiten in Ihrem Büro?',
          'Wie hoch ist der Preis für die Jacke?',
          'Wo ist hier bitte die Kasse?',
          'Kann ich mit Kreditkarte bezahlen?',
        ],
        sampleDialogueOrSpeech:
          'Thema Arbeit & Beruf (Karten: Büro, Arbeitszeit, Pause):\nKandidat A: Wann beginnt Ihre Arbeitszeit jeden Tag?\nKandidat B: Ich arbeite von 8 Uhr bis 16 Uhr im Büro. Und wann machen Sie Mittagspause?\nKandidat A: Meine Pause ist immer um 12 Uhr dreißig.\n\nThema Einkaufen im Kaufhaus (Karten: Preis, Kasse, Kreditkarte):\nKandidat B: Entschuldigung, wo ist hier bitte die Kasse?\nKandidat A: Die Kasse ist dort links neben dem Ausgang. Möchten Sie mit Kreditkarte zahlen?\nKandidat B: Ja, gern. Ist heute ein Angebot auf Turnschuhe?',
        sampleDialogueOrSpeechEn:
          'Topic Work & Profession (Cards: Büro, Arbeitszeit, Pause):\nCandidate A: When do your working hours start every day?\nCandidate B: I work from 8 a.m. to 4 p.m. in the office. And when do you take your lunch break?\nCandidate A: My break is always at 12:30 p.m.\n\nTopic Shopping in a Department Store (Cards: Preis, Kasse, Kreditkarte):\nCandidate B: Excuse me, where is the checkout counter here?\nCandidate A: The checkout counter is on the left next to the exit. Would you like to pay by credit card?\nCandidate B: Yes, gladly. Is there a special offer on sneakers today?',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Wählen Sie eine Bildkarte aus Set 12 und formulieren Sie eine höfliche Bitte für den Büro- oder Einkaufsalltag. Ihr Partner reagiert darauf.',
        promptContent:
          'Bildkarten (1–6): Laptop, Schreibtisch, Stuhl, Kaffeeautomat, Einkaufswagen, Münzen / Geld\nBildkarten (7–12): Jacke, Kleid, Turnschuhe, Gürtel, Tasche, Rechnung',
        bulletPoints: [
          'Kombinieren Sie eine höfliche Frage („Könnten Sie mir bitte…?“) mit einem kurzen Wunsch.',
          'Bei Gegenständen wie „Einkaufswagen“ oder „Münzen / Geld“ eignet sich die Bitte ums Wechseln oder Bringen.',
          'Reagieren Sie höflich und passend auf die Situation.',
        ],
        usefulPhrases: [
          'Können Sie mir bitte einen Stuhl bringen?',
          'Hast du bitte eine Euro-Münze für den Einkaufswagen?',
          'Können Sie mir diese Jacke in Größe M zeigen?',
          'Können Sie bitte die Rechnung drucken?',
          'Ja, natürlich, einen kleinen Moment.',
        ],
        sampleDialogueOrSpeech:
          'Bildkarte „Einkaufswagen“:\nKandidat A: Entschuldigung, können Sie mir bitte einen Einkaufswagen holen? Ich habe viele Taschen.\nKandidat B: Ja, gern, ich bringe Ihnen gleich einen.\n\nBildkarte „Münzen / Geld“:\nKandidat B: Können Sie mir bitte zehn Euro in Münzen wechseln? Ich brauche Geld für den Kaffeeautomaten.\nKandidat A: Ja, kein Problem! Hier sind fünf 2-Euro-Münzen.\n\nBildkarte „Laptop“:\nKandidat A: Darf ich heute kurz deinen Laptop benutzen? Meiner ist leider kaputt.\nKandidat B: Tut mir leid, ich brauche den Laptop jetzt für die Arbeit.',
        sampleDialogueOrSpeechEn:
          'Picture card "Shopping cart":\nCandidate A: Excuse me, could you please get me a shopping cart? I have many bags.\nCandidate B: Yes, gladly, I will bring you one right away.\n\nPicture card "Coins / Money":\nCandidate B: Could you please change ten euros into coins for me? I need money for the coffee machine.\nCandidate A: Yes, no problem! Here are five 2-euro coins.\n\nPicture card "Laptop":\nCandidate A: May I briefly use your laptop today? Mine is unfortunately broken.\nCandidate B: I am sorry, I need the laptop for work right now.',
        durationMinutes: 6,
      },
    ],
  },
  {
    serialNumber: 'DE-A1-SP-13',
    title: 'GOETHE A1 PRÜFUNG — Exam Set 13: Gesundheit & Apotheke · Sport & Fitness',
    subtitle: 'Start Deutsch 1 · Kandidatenblätter · Sprechen (circa 15 Minuten)',
    examBoard: 'Goethe-Institut · GOETHE A1 PRÜFUNG (Start Deutsch 1)',
    theme: 'Teil 2: Gesundheit & Apotheke / Sport & Fitness · Teil 3: Arzt, Apotheke / Tabletten, Wasserflasche, Fußball, Schwimmbad, Fahrrad u. a.',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich in der Gruppe anhand der 7 Stichwörter vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Buchstabieren Sie Ihren Nachnamen und nennen Sie Ihr Geburtsjahr.',
        promptContent:
          'Start Deutsch 1 · Kandidatenblätter — Teil 1: Sich vorstellen.\nStichwörter: Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?\nZusatzaufgabe der Prüfungsperson: Bitte buchstabieren Sie Ihren Nachnamen. In welchem Jahr sind Sie geboren?',
        bulletPoints: [
          'Sprechen Sie klar zu jedem der 7 Stichwörter.',
          'Nennen Sie bei „Beruf“ Ihren aktuellen Beruf oder Ihre Ausbildung.',
          'Üben Sie Jahreszahlen (z. B. zweitausendzwei / neunzehnhundertneunundneunzig).',
        ],
        usefulPhrases: [
          'Hallo! Ich heiße Hanna Kowalska.',
          'Ich bin 24 Jahre alt und komme aus Polen.',
          'Ich wohne in Köln.',
          'Ich spreche Polnisch, Deutsch und Englisch.',
          'Ich bin Krankenschwester von Beruf.',
        ],
        sampleDialogueOrSpeech:
          'Kandidatin: Guten Tag! Ich heiße Hanna Kowalska. Ich bin 24 Jahre alt. Ich komme aus Polen und lebe jetzt in Köln. Ich spreche Polnisch, Deutsch und Englisch. Von Beruf bin ich Krankenschwester. Meine Hobbys sind Yoga und Radfahren.\nPrüfer: Können Sie Ihren Nachnamen bitte buchstabieren?\nKandidatin: Ja, gern: K-O-W-A-L-S-K-A.\nPrüfer: Und wann sind Sie geboren?\nKandidatin: Ich bin zweitausendzwei (2002) geboren.',
        sampleDialogueOrSpeechEn:
          'Candidate: Hello! My name is Hanna Kowalska. I am 24 years old. I come from Poland and now live in Cologne. I speak Polish, German, and English. By profession I am a nurse. My hobbies are yoga and cycling.\nExaminer: Could you please spell your surname?\nCandidate: Yes, gladly: K-O-W-A-L-S-K-A.\nExaminer: And when were you born?\nCandidate: I was born in two thousand two (2002).',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Ziehen Sie eine Wortkarte zum Thema „Gesundheit & Apotheke“ oder „Sport & Fitness“. Fragen Sie Ihren Partner und antworten Sie in einfachen Sätzen.',
        promptContent:
          'Thema A: Gesundheit & Apotheke — Wortkarten: Arzt, Rezept, Tabletten, Kopfschmerzen, Fieber, Krankenkasse\nThema B: Sport & Fitness — Wortkarten: Sport, Fußball, Schwimmbad, Training, Verein, Wochenende',
        bulletPoints: [
          'Fragen Sie bei „Gesundheit“ nach Sprechstunden oder Tipps („Wann hat der Arzt geöffnet?“).',
          'Fragen Sie bei „Sport“ nach Häufigkeit und Orten („Wie oft gehen Sie ins Schwimmbad?“).',
          'Antworten Sie konkret und geben Sie ein kleines Beispiel.',
        ],
        usefulPhrases: [
          'Wann hat die Apotheke heute geöffnet?',
          'Brauche ich für diese Tabletten ein Rezept?',
          'Welchen Sport machst du gern?',
          'Wie oft gehst du ins Schwimmbad?',
          'Ich spiele jeden Samstag im Verein Fußball.',
        ],
        sampleDialogueOrSpeech:
          'Thema Gesundheit & Apotheke (Karten: Arzt, Tabletten, Kopfschmerzen):\nKandidat A: Ich habe heute starke Kopfschmerzen. Was soll ich tun?\nKandidat B: Nimm am besten viel Wasser, ruh dich aus oder kauf in der Apotheke leichte Tabletten. Gehst du morgen zum Arzt?\nKandidat A: Ja, wenn das Fieber nicht weggeht, gehe ich morgen früh zum Arzt.\n\nThema Sport & Fitness (Karten: Sport, Schwimmbad, Training):\nKandidat B: Machst du regelmäßig Sport?\nKandidat A: Ja, ich gehe zweimal pro Woche ins Schwimmbad. Und wann hast du Training?\nKandidat B: Unser Fußball-Training ist immer am Donnerstagabend.',
        sampleDialogueOrSpeechEn:
          'Topic Health & Pharmacy (Cards: Arzt, Tabletten, Kopfschmerzen):\nCandidate A: I have a bad headache today. What should I do?\nCandidate B: Best drink lots of water, rest, or buy mild tablets at the pharmacy. Are you going to the doctor tomorrow?\nCandidate A: Yes, if the fever does not go away, I will go to the doctor tomorrow morning.\n\nTopic Sport & Fitness (Cards: Sport, Schwimmbad, Training):\nCandidate B: Do you do sports regularly?\nCandidate A: Yes, I go to the swimming pool twice a week. And when do you have practice?\nCandidate B: Our soccer practice is always on Thursday evening.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Ziehen Sie eine Bildkarte aus Set 13 und bitten Sie Ihren Gesprächspartner höflich um etwas. Reagieren Sie angemessen auf die Bitte.',
        promptContent:
          'Bildkarten (1–6): Arzt, Apotheke / Tabletten, Wasserflasche, Fußball, Schwimmbad, Fahrrad\nBildkarten (7–12): Turnschuhe, Äpfel / Obst, Suppe / Schüssel, Tasse Tee, Handtücher, Bett',
        bulletPoints: [
          'Bei „Arzt“ oder „Apotheke / Tabletten“: Bitten Sie um einen Termin oder Medikamente.',
          'Bei „Tasse Tee“ oder „Suppe / Schüssel“: Bitten Sie bei Krankheit höflich um warmen Tee oder Suppe.',
          'Reagieren Sie hilfsbereit („Gute Besserung! Ich bringe dir sofort…“).',
        ],
        usefulPhrases: [
          'Können Sie mir bitte einen Termin beim Arzt machen?',
          'Kannst du mir bitte Kopfschmerz-Tabletten aus der Apotheke mitbringen?',
          'Könnten Sie mir bitte eine Tasse heißen Tee machen?',
          'Gehen wir am Sonntag zusammen ins Schwimmbad?',
          'Ja, natürlich! Ich helfe dir gern.',
        ],
        sampleDialogueOrSpeech:
          'Bildkarte „Apotheke / Tabletten“:\nKandidat A: Entschuldigung, ich bin erkältet. Kannst du mir bitte Hustensaft und Tabletten aus der Apotheke mitbringen?\nKandidat B: Ja, natürlich! Ich gehe gleich hin. Gute Besserung!\n\nBildkarte „Wasserflasche“:\nKandidat B: Kannst du mir bitte die Wasserflasche geben? Nach dem Sport habe ich großen Durst.\nKandidat A: Ja, gern! Hier ist sie.\n\nBildkarte „Schwimmbad“:\nKandidat A: Möchtest du morgen Nachmittag mit mir ins Schwimmbad fahren?\nKandidat B: Ja, super! Treffen wir uns um 15 Uhr?',
        sampleDialogueOrSpeechEn:
          'Picture card "Pharmacy / Tablets":\nCandidate A: Excuse me, I have a cold. Can you please bring me cough syrup and tablets from the pharmacy?\nCandidate B: Yes, of course! I will go right there. Get well soon!\n\nPicture card "Water bottle":\nCandidate B: Can you please hand me the water bottle? After sports I am very thirsty.\nCandidate A: Yes, gladly! Here it is.\n\nPicture card "Swimming pool":\nCandidate A: Would you like to go to the swimming pool with me tomorrow afternoon?\nCandidate B: Yes, great! Shall we meet at 3 p.m.?',
        durationMinutes: 6,
      },
    ],
  },
  {
    serialNumber: 'DE-A1-SP-14',
    title: 'GOETHE A1 PRÜFUNG — Exam Set 14: Urlaub & Hotel · Reisen mit Zug & Bus',
    subtitle: 'Start Deutsch 1 · Kandidatenblätter · Sprechen (circa 15 Minuten)',
    examBoard: 'Goethe-Institut · GOETHE A1 PRÜFUNG (Start Deutsch 1)',
    theme: 'Teil 2: Urlaub & Hotel / Reisen & Verkehr · Teil 3: Koffer, Reisepass, Zug / Fahrplan, Fahrkarte, Bahnhof, Stadtplan u. a.',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich in der Gruppe anhand der 7 Stichwörter vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Buchstabieren Sie Ihren Vornamen und nennen Sie Ihre Postleitzahl.',
        promptContent:
          'Start Deutsch 1 · Kandidatenblätter — Teil 1: Sich vorstellen.\nStichwörter: Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?\nZusatzaufgabe der Prüfungsperson: Bitte buchstabieren Sie Ihren Vornamen. Wie ist Ihre Postleitzahl?',
        bulletPoints: [
          'Nennen Sie Land und aktuellen Wohnort sauber getrennt („aus Japan / in Düsseldorf“).',
          'Sprechen Sie beim Buchstabieren jeden Buchstaben einzeln.',
          'Nennen Sie die fünf Ziffern der Postleitzahl einzeln.',
        ],
        usefulPhrases: [
          'Guten Tag! Ich heiße Kenji Takahashi.',
          'Ich bin 27 Jahre alt und komme aus Japan.',
          'Ich wohne seit drei Monaten in Düsseldorf.',
          'Ich arbeite als Designer.',
          'Meine Postleitzahl ist 40210.',
        ],
        sampleDialogueOrSpeech:
          'Kandidat: Guten Tag! Ich heiße Kenji Takahashi. Ich bin 27 Jahre alt. Ich komme aus Japan, aus Osaka, und wohne jetzt in Düsseldorf. Ich spreche Japanisch, Englisch und ein wenig Deutsch. Ich bin Designer von Beruf. Meine Hobbys sind Fotografieren und Wandern.\nPrüferin: Können Sie Ihren Vornamen bitte buchstabieren?\nKandidat: Ja, gern: K-E-N-J-I.\nPrüferin: Und wie ist Ihre Postleitzahl in Düsseldorf?\nKandidat: Vier-null-zwei-eins-null (40210).',
        sampleDialogueOrSpeechEn:
          'Candidate: Hello! My name is Kenji Takahashi. I am 27 years old. I come from Japan, from Osaka, and now I live in Düsseldorf. I speak Japanese, English, and a little German. I am a designer by profession. My hobbies are photography and hiking.\nExaminer: Could you please spell your first name?\nCandidate: Yes, gladly: K-E-N-J-I.\nExaminer: And what is your postal code in Düsseldorf?\nCandidate: Four-zero-two-one-zero (40210).',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Ziehen Sie eine Wortkarte zum Thema „Urlaub & Hotel“ oder „Reisen & Verkehr“. Stellen Sie Ihrem Partner eine passende Informationsfrage und beantworten Sie die Gegenfrage.',
        promptContent:
          'Thema A: Urlaub & Hotel — Wortkarten: Hotel, Doppelzimmer, Frühstück, Meer, Koffer, Schlüssel\nThema B: Reisen & Verkehr — Wortkarten: Zug, Fahrkarte, Abfahrt, Gleis, Verspätung, Bushaltestelle',
        bulletPoints: [
          'Fragen Sie im Thema Hotel nach Preisen, Frühstückszeiten oder dem Zimmerschlüssel.',
          'Fragen Sie im Thema Reisen nach Abfahrtszeit, Gleis oder Ticketpreis.',
          'Geben Sie kurze, realistische Auskünfte (z. B. „Auf Gleis 4 um 10:15 Uhr“).',
        ],
        usefulPhrases: [
          'Was kostet ein Doppelzimmer mit Frühstück?',
          'Wohin fahren Sie im Sommer in den Urlaub?',
          'Wann fährt der nächste Zug nach Berlin?',
          'Auf welchem Gleis fährt der Zug ab?',
          'Wo kann ich eine Fahrkarte kaufen?',
        ],
        sampleDialogueOrSpeech:
          'Thema Urlaub & Hotel (Karten: Hotel, Doppelzimmer, Frühstück):\nKandidat A: Wohin fährst du im August in den Urlaub?\nKandidat B: Ich fahre ans Meer nach Spanien. Wir haben ein schönes Hotel mit Doppelzimmer.\nKandidat A: Ist das Frühstück im Hotel inklusive?\nKandidat B: Ja, das Frühstück ist von 7 bis 10 Uhr inklusive.\n\nThema Reisen & Verkehr (Karten: Zug, Gleis, Verspätung):\nKandidat B: Entschuldigung, von welchem Gleis fährt der Zug nach Köln ab?\nKandidat A: Der Zug fährt auf Gleis 5 ab, aber er hat heute leider zehn Minuten Verspätung.',
        sampleDialogueOrSpeechEn:
          'Topic Vacation & Hotel (Cards: Hotel, Doppelzimmer, Frühstück):\nCandidate A: Where are you going on vacation in August?\nCandidate B: I am going to the sea in Spain. We have a nice hotel with a double room.\nCandidate A: Is breakfast included at the hotel?\nCandidate B: Yes, breakfast is included from 7 to 10 a.m.\n\nTopic Travel & Transport (Cards: Zug, Gleis, Verspätung):\nCandidate B: Excuse me, from which platform does the train to Cologne depart?\nCandidate A: The train departs from platform 5, but unfortunately it is ten minutes late today.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Nehmen Sie eine Bildkarte aus Set 14 und stellen Sie eine freundliche Bitte rund ums Reisen. Ihr Partner antwortet passend.',
        promptContent:
          'Bildkarten (1–6): Koffer, Reisepass, Zug / Fahrplan, Fahrkarte, Bahnhof, Stadtplan\nBildkarten (7–12): Kamera, Sonne, Berge, Hafen / Schiff, Taxi, Regenschirm',
        bulletPoints: [
          'Bei „Koffer“: Bitten Sie um Hilfe beim Tragen oder Einsteigen.',
          'Bei „Kamera“: Bitten Sie jemanden, ein Urlaubsfoto von Ihnen zu machen.',
          'Bei „Reisepass“ oder „Fahrkarte“: Bitten Sie ums Zeigen oder Kontrollieren.',
        ],
        usefulPhrases: [
          'Können Sie mir bitte mit dem schweren Koffer helfen?',
          'Könntest du bitte ein Foto von uns mit meiner Kamera machen?',
          'Zeigen Sie mir bitte Ihren Reisepass und Ihre Fahrkarte!',
          'Können Sie mir auf dem Stadtplan den Bahnhof zeigen?',
          'Gern! Geben Sie mir bitte kurz den Koffer.',
        ],
        sampleDialogueOrSpeech:
          'Bildkarte „Koffer“:\nKandidat A: Entschuldigung, mein Koffer ist sehr schwer. Können Sie mir bitte im Zug helfen?\nKandidat B: Ja, sehr gern! Ich stelle ihn nach oben.\n\nBildkarte „Kamera“:\nKandidat B: Entschuldigung, könnten Sie bitte ein Foto von uns vor den Bergen machen?\nKandidat A: Klar, geben Sie mir bitte die Kamera! Bitte lächeln!\n\nBildkarte „Taxi“:\nKandidat A: Können Sie mir bitte an der Rezeption ein Taxi zum Bahnhof rufen?\nKandidat B: Ja, sofort, in fünf Minuten ist das Taxi vor der Tür.',
        sampleDialogueOrSpeechEn:
          'Picture card "Suitcase":\nCandidate A: Excuse me, my suitcase is very heavy. Could you please help me on the train?\nCandidate B: Yes, very gladly! I will put it up top.\n\nPicture card "Camera":\nCandidate B: Excuse me, could you please take a photo of us in front of the mountains?\nCandidate A: Sure, hand me the camera please! Smile please!\n\nPicture card "Taxi":\nCandidate A: Could you please call a taxi to the train station for me at reception?\nCandidate B: Yes, right away, the taxi will be at the door in five minutes.',
        durationMinutes: 6,
      },
    ],
  },
  {
    serialNumber: 'DE-A1-SP-15',
    title: 'GOETHE A1 PRÜFUNG — Exam Set 15: Essen im Restaurant · Kochen zu Hause',
    subtitle: 'Start Deutsch 1 · Kandidatenblätter · Sprechen (circa 15 Minuten)',
    examBoard: 'Goethe-Institut · GOETHE A1 PRÜFUNG (Start Deutsch 1)',
    theme: 'Teil 2: Im Restaurant / Kochen zu Hause · Teil 3: Speisekarte, Suppe / Schüssel, Fisch, Steak / Fleisch, Salat, Rechnung u. a.',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich mit den 7 Stichwörtern vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Buchstabieren Sie Ihren Nachnamen und nennen Sie eine Zahl.',
        promptContent:
          'Start Deutsch 1 · Kandidatenblätter — Teil 1: Sich vorstellen.\nStichwörter: Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?\nZusatzaufgabe der Prüfungsperson: Bitte buchstabieren Sie Ihren Nachnamen. Wie ist Ihre Telefonnummer?',
        bulletPoints: [
          'Benutzen Sie einfache Verben: „heißen“, „sein“, „kommen“, „wohnen“, „sprechen“, „arbeiten“.',
          'Nennen Sie bei „Sprachen“ Muttersprache und Deutsch.',
          'Achten Sie auf die Aussprache von E, A, U beim Buchstabieren.',
        ],
        usefulPhrases: [
          'Guten Tag! Ich heiße Camille Laurent.',
          'Ich bin 30 Jahre alt und komme aus Frankreich.',
          'Jetzt wohne ich in Stuttgart.',
          'Von Beruf bin ich Köchin.',
          'Meine Hobbys sind Backen und Kino.',
        ],
        sampleDialogueOrSpeech:
          'Kandidatin: Hallo! Ich heiße Camille Laurent. Ich bin 30 Jahre alt. Ich komme aus Frankreich, aus Lyon, und lebe jetzt in Stuttgart. Ich spreche Französisch, Spanisch und Deutsch. Ich bin Köchin von Beruf. Meine Hobbys sind Backen und ins Kino gehen.\nPrüfer: Bitte buchstabieren Sie Ihren Nachnamen.\nKandidatin: L-A-U-R-E-N-T.\nPrüfer: Und wie ist Ihre Telefonnummer?\nKandidatin: Null-eins-sieben-drei, fünf-eins, acht-null, zwei-neun.',
        sampleDialogueOrSpeechEn:
          'Candidate: Hello! My name is Camille Laurent. I am 30 years old. I come from France, from Lyon, and now I live in Stuttgart. I speak French, Spanish, and German. I am a chef by profession. My hobbies are baking and going to the cinema.\nExaminer: Please spell your surname.\nCandidate: L-A-U-R-E-N-T.\nExaminer: And what is your phone number?\nCandidate: Zero-one-seven-three, five-one, eight-zero, two-nine.',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Ziehen Sie eine Wortkarte zum Thema „Im Restaurant“ oder „Kochen zu Hause“. Fragen Sie Ihren Partner und antworten Sie freundlich.',
        promptContent:
          'Thema A: Im Restaurant — Wortkarten: Speisekarte, Vorspeise, Hauptgericht, Nachtisch, Trinkgeld, Rechnung\nThema B: Kochen zu Hause — Wortkarten: Rezept, Gemüse, Herd, Topf, Salz, Einkaufen',
        bulletPoints: [
          'Fragen Sie nach Lieblingsgerichten („Was essen Sie gern als Hauptgericht?“).',
          'Fragen Sie beim Kochen nach Zeiten, Zutaten oder Einkaufen („Wo kaufen Sie frisches Gemüse?“).',
          'Antworten Sie verständlich mit konkreten Lebensmitteln.',
        ],
        usefulPhrases: [
          'Was nehmen Sie als Vorspeise und Hauptgericht?',
          'Essen Sie gern Schokoladenkuchen als Nachtisch?',
          'Kochen Sie am Abend oft zu Hause?',
          'Wo kaufen Sie frisches Gemüse ein?',
          'Haben Sie ein gutes Rezept für Gemüsesuppe?',
        ],
        sampleDialogueOrSpeech:
          'Thema Im Restaurant (Karten: Hauptgericht, Nachtisch, Rechnung):\nKandidat A: Was isst du heute als Hauptgericht?\nKandidat B: Ich nehme gern gegrillten Fisch mit Salat. Und isst du einen Nachtisch?\nKandidat A: Ja, ich bestelle später ein Eis. Zahlen wir die Rechnung zusammen?\n\nThema Kochen zu Hause (Karten: Gemüse, Rezept, Einkaufen):\nKandidat B: Kochst du am Wochenende oft selbst?\nKandidat A: Ja, sehr gern! Am Samstag gehe ich auf den Markt einkaufen und kaufe viel frisches Gemüse für eine Suppe nach dem Rezept meiner Mutter.',
        sampleDialogueOrSpeechEn:
          'Topic At the Restaurant (Cards: Hauptgericht, Nachtisch, Rechnung):\nCandidate A: What are you having as a main dish today?\nCandidate B: I would like grilled fish with salad. And are you having dessert?\nCandidate A: Yes, I will order ice cream later. Shall we pay the bill together?\n\nTopic Cooking at Home (Cards: Gemüse, Rezept, Einkaufen):\nCandidate B: Do you often cook yourself on the weekend?\nCandidate A: Yes, very gladly! On Saturday I go shopping at the market and buy lots of fresh vegetables for a soup using my mother’s recipe.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Ziehen Sie eine Bildkarte aus Set 15 und formulieren Sie eine höfliche Bitte beim Essen oder Kochen. Ihr Partner reagiert passend.',
        promptContent:
          'Bildkarten (1–6): Speisekarte, Suppe / Schüssel, Fisch, Steak / Fleisch, Salat, Rechnung\nBildkarten (7–12): Serviette, Salzstreuer, Messer, Löffel, Backofen / Herd, Kuchen / Dessert',
        bulletPoints: [
          'Benutzen Sie im Restaurant Ausdrücke wie „Hätten Sie bitte…?“ oder „Bringen Sie mir bitte…?“.',
          'Bei Tisch („Salzstreuer“, „Serviette“, „Löffel“): „Kannst du mir bitte… reichen / geben?“.',
          'Reagieren Sie direkt und höflich.',
        ],
        usefulPhrases: [
          'Können Sie mir bitte den Salzstreuer geben?',
          'Entschuldigung, ich habe keinen Löffel für die Suppe.',
          'Könnten Sie mir bitte noch eine Serviette bringen?',
          'Schalten Sie bitte den Backofen auf 180 Grad ein?',
          'Sehr gern! Hier bitte schön.',
        ],
        sampleDialogueOrSpeech:
          'Bildkarte „Salzstreuer“:\nKandidat A: Entschuldigung, kannst du mir bitte den Salzstreuer geben?\nKandidat B: Ja, natürlich! Hier, bitte schön.\n\nBildkarte „Löffel“:\nKandidat B: Entschuldigung, Herr Ober, ich habe keinen Löffel. Bringen Sie mir bitte einen Löffel für die Suppe?\nKandidat A: Oh, entschuldigen Sie bitte! Ich bringe sofort einen frischen Löffel.\n\nBildkarte „Backofen / Herd“:\nKandidat A: Kannst du bitte nach dem Kuchen im Backofen schauen? Ich decke den Tisch.\nKandidat B: Ja, klar, mache ich gleich.',
        sampleDialogueOrSpeechEn:
          'Picture card "Salt shaker":\nCandidate A: Excuse me, can you please pass me the salt shaker?\nCandidate B: Yes, of course! Here you go.\n\nPicture card "Spoon":\nCandidate B: Excuse me, waiter, I don’t have a spoon. Could you please bring me a spoon for the soup?\nCandidate A: Oh, excuse me please! I will bring a clean spoon right away.\n\nPicture card "Oven / Stove":\nCandidate A: Can you please check the cake in the oven? I am setting the table.\nCandidate B: Yes, sure, I will do it right now.',
        durationMinutes: 6,
      },
    ],
  },
  {
    serialNumber: 'DE-A1-SP-16',
    title: 'GOETHE A1 PRÜFUNG — Exam Set 16: Kleidung & Mode · Wetter & Jahreszeiten',
    subtitle: 'Start Deutsch 1 · Kandidatenblätter · Sprechen (circa 15 Minuten)',
    examBoard: 'Goethe-Institut · GOETHE A1 PRÜFUNG (Start Deutsch 1)',
    theme: 'Teil 2: Kleidung & Mode / Wetter & Jahreszeiten · Teil 3: Jacke, Schal, Mütze / Cap, Socken, Rock, Halskette u. a.',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich in der Gruppe mit den 7 Stichwörtern vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Buchstabieren Sie Ihren Vornamen und nennen Sie Ihre Hausnummer.',
        promptContent:
          'Start Deutsch 1 · Kandidatenblätter — Teil 1: Sich vorstellen.\nStichwörter: Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?\nZusatzaufgabe der Prüfungsperson: Bitte buchstabieren Sie Ihren Vornamen. Wie ist Ihre Hausnummer?',
        bulletPoints: [
          'Decken Sie alle 7 Punkte ohne lange Pause ab.',
          'Nennen Sie bei „Sprachen“ drei Sprachen mit Niveauangabe.',
          'Sprechen Sie beim Buchstabieren jeden Buchstaben sauber aus.',
        ],
        usefulPhrases: [
          'Guten Tag! Ich heiße Marek Novak.',
          'Ich bin 35 Jahre alt und komme aus der Slowakei.',
          'Ich wohne in Nürnberg.',
          'Von Beruf bin ich Elektriker.',
          'Meine Hausnummer ist zwölf (12).',
        ],
        sampleDialogueOrSpeech:
          'Kandidat: Guten Tag! Ich heiße Marek Novak. Ich bin 35 Jahre alt. Ich komme aus der Slowakei, aus Bratislava, und wohne jetzt in Nürnberg. Ich spreche Slowakisch, Tschechisch und Deutsch. Ich arbeite als Elektriker. Meine Hobbys sind Musik hören und Wandern.\nPrüferin: Buchstabieren Sie bitte Ihren Vornamen.\nKandidat: M-A-R-E-K.\nPrüferin: Und wie ist Ihre Hausnummer?\nKandidat: Zwölf (12).',
        sampleDialogueOrSpeechEn:
          'Candidate: Hello! My name is Marek Novak. I am 35 years old. I come from Slovakia, from Bratislava, and now I live in Nuremberg. I speak Slovak, Czech, and German. I work as an electrician. My hobbies are listening to music and hiking.\nExaminer: Please spell your first name.\nCandidate: M-A-R-E-K.\nExaminer: And what is your house number?\nCandidate: Twelve (12).',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Ziehen Sie eine Wortkarte zu „Kleidung & Mode“ oder „Wetter & Jahreszeiten“. Formulieren Sie eine A1-Frage und geben Sie eine klare Antwort.',
        promptContent:
          'Thema A: Kleidung & Mode — Wortkarten: Größe, Farbe, anprobieren, Mantel, Schuhe, Angebot\nThema B: Wetter & Jahreszeiten — Wortkarten: Regen, Sonne, Wind, Winter, Sommer, Temperatur',
        bulletPoints: [
          'Fragen Sie im Thema Kleidung nach Größe, Farbe oder Preis („Welche Größe tragen Sie?“).',
          'Fragen Sie im Thema Wetter nach Jahreszeit und Vorlieben („Welche Jahreszeit mögen Sie?“).',
          'Benutzen Sie einfache Adjektive: „kalt“, „warm“, „sonnig“, „blau“, „schwarz“.',
        ],
        usefulPhrases: [
          'Welche Kleidergröße hast du?',
          'Welche Farbe gefällt dir am besten?',
          'Wo kann ich die Jacke anprobieren?',
          'Wie ist das Wetter heute bei euch?',
          'Magst du den Sommer oder den Winter lieber?',
        ],
        sampleDialogueOrSpeech:
          'Thema Kleidung & Mode (Karten: Größe, Farbe, anprobieren):\nKandidat A: Welche Farbe magst du bei einem Mantel?\nKandidat B: Ich mag Dunkelblau oder Schwarz. Welche Größe trägst du bei Schuhen?\nKandidat A: Ich trage Größe 42. Kann ich die Schuhe hier anprobieren?\n\nThema Wetter & Jahreszeiten (Karten: Sommer, Regen, Temperatur):\nKandidat B: Wie ist das Wetter heute draußen?\nKandidat A: Es ist kühl, die Temperatur ist nur 10 Grad und es gibt Regen. Ich mag den Sommer mit viel Sonne lieber!',
        sampleDialogueOrSpeechEn:
          'Topic Clothing & Fashion (Cards: Größe, Farbe, anprobieren):\nCandidate A: What color do you like for a coat?\nCandidate B: I like dark blue or black. What size do you wear in shoes?\nCandidate A: I wear size 42. Can I try the shoes on here?\n\nTopic Weather & Seasons (Cards: Sommer, Regen, Temperatur):\nCandidate B: What is the weather like outside today?\nCandidate A: It is cool, the temperature is only 10 degrees and there is rain. I prefer summer with lots of sun!',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Nehmen Sie eine Bildkarte aus Set 16 und bitten Sie Ihren Partner höflich um Kleidung, einen Schirm oder eine Hilfe im Geschäft.',
        promptContent:
          'Bildkarten (1–6): Jacke, Schal, Mütze / Cap, Socken, Rock, Halskette\nBildkarten (7–12): Regenschirm, Sonne, Baum im Wind, Brille, Kleid, Gürtel',
        bulletPoints: [
          'Bei Regen oder Wind („Regenschirm“, „Schal“, „Jacke“): Bitten Sie um Schutz gegen das Wetter.',
          'Bei „Brille“: „Kannst du mir bitte meine Brille geben?“.',
          'Bei „Kleid“ oder „Rock“: Bitten Sie im Laden um eine andere Größe.',
        ],
        usefulPhrases: [
          'Es regnet stark! Kannst du mir bitte deinen Regenschirm leihen?',
          'Mir ist kalt. Gibst du mir bitte meinen Schal?',
          'Haben Sie diesen Rock auch in Größe 38?',
          'Können Sie mir bitte meine Brille vom Tisch holen?',
          'Ja, natürlich! Hier ist sie schon.',
        ],
        sampleDialogueOrSpeech:
          'Bildkarte „Regenschirm“:\nKandidat A: Schau mal, draußen regnet es! Kannst du mir bitte deinen Regenschirm leihen?\nKandidat B: Ja, gern! Nimm ihn mit, ich bleibe heute zu Hause.\n\nBildkarte „Jacke“:\nKandidat B: Entschuldigung, haben Sie diese Jacke auch eine Nummer größer?\nKandidat A: Einen Moment, ich schaue gern im Lager nach.\n\nBildkarte „Brille“:\nKandidat A: Ich finde meine Brille nicht. Kannst du mir bitte beim Suchen helfen?\nKandidat B: Gern! Schau, sie liegt dort auf dem Schreibtisch.',
        sampleDialogueOrSpeechEn:
          'Picture card "Umbrella":\nCandidate A: Look, it is raining outside! Can you please lend me your umbrella?\nCandidate B: Yes, gladly! Take it with you, I am staying home today.\n\nPicture card "Jacket":\nCandidate B: Excuse me, do you also have this jacket one size larger?\nCandidate A: One moment, I will gladly check the stockroom.\n\nPicture card "Glasses":\nCandidate A: I cannot find my glasses. Can you please help me look for them?\nCandidate B: Gladly! Look, they are lying there on the desk.',
        durationMinutes: 6,
      },
    ],
  },
  {
    serialNumber: 'DE-A1-SP-17',
    title: 'GOETHE A1 PRÜFUNG — Exam Set 17: Post, Bank & Behörde · Nachbarschaft',
    subtitle: 'Start Deutsch 1 · Kandidatenblätter · Sprechen (circa 15 Minuten)',
    examBoard: 'Goethe-Institut · GOETHE A1 PRÜFUNG (Start Deutsch 1)',
    theme: 'Teil 2: Post & Bank / Nachbarschaft & Hilfe · Teil 3: Post / Briefumschlag, Paket, Reisepass, Münzen / Geld, Schlüssel, Mülleimer u. a.',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich anhand der 7 Stichwörter vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Buchstabieren Sie anschließend Ihren Nachnamen und nennen Sie Ihre Postleitzahl.',
        promptContent:
          'Start Deutsch 1 · Kandidatenblätter — Teil 1: Sich vorstellen.\nStichwörter: Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?\nZusatzaufgabe der Prüfungsperson: Bitte buchstabieren Sie Ihren Nachnamen. Wie ist Ihre Postleitzahl?',
        bulletPoints: [
          'Sprechen Sie selbstbewusst und klar über alle 7 Punkte.',
          'Nennen Sie bei „Sprachen“ auch Ihre Muttersprache.',
          'Sprechen Sie Zahlen einzeln oder in Zweierblöcken.',
        ],
        usefulPhrases: [
          'Guten Tag! Ich heiße Nadia Benali.',
          'Ich bin 28 Jahre alt und komme aus Marokko.',
          'Ich wohne seit vier Jahren in Bremen.',
          'Ich spreche Arabisch, Französisch und Deutsch.',
          'Meine Postleitzahl ist 28195.',
        ],
        sampleDialogueOrSpeech:
          'Kandidatin: Guten Tag! Ich heiße Nadia Benali. Ich bin 28 Jahre alt. Ich komme aus Marokko, aus Rabat, und wohne jetzt in Bremen. Ich spreche Arabisch, Französisch und Deutsch. Von Beruf bin ich Buchhalterin. In meiner Freizeit koche ich gern und lese Romane.\nPrüfer: Bitte buchstabieren Sie Ihren Nachnamen.\nKandidatin: B-E-N-A-L-I.\nPrüfer: Und wie ist Ihre Postleitzahl?\nKandidatin: Zwei-acht-eins-neun-fünf (28195).',
        sampleDialogueOrSpeechEn:
          'Candidate: Hello! My name is Nadia Benali. I am 28 years old. I come from Morocco, from Rabat, and now I live in Bremen. I speak Arabic, French, and German. By profession I am an accountant. In my free time I like cooking and reading novels.\nExaminer: Please spell your surname.\nCandidate: B-E-N-A-L-I.\nExaminer: And what is your postal code?\nCandidate: Two-eight-one-nine-five (28195).',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Ziehen Sie eine Wortkarte zu „Post & Bank“ oder „Nachbarschaft & Hilfe“. Stellen Sie eine höfliche Frage und antworten Sie auf die Frage Ihres Partners.',
        promptContent:
          'Thema A: Post & Bank — Wortkarten: Brief, Paket, Briefmarke, Konto, überweisen, Öffnungszeiten\nThema B: Nachbarschaft & Hilfe — Wortkarten: Nachbar, Hausordnung, Paket annehmen, Müll, Garten, Ruhezeit',
        bulletPoints: [
          'Fragen Sie bei „Post & Bank“ nach Öffnungszeiten, Porto oder Bankgeschäften.',
          'Fragen Sie bei „Nachbarschaft“ nach Hilfsbereitschaft, Mülltrennung oder Garten.',
          'Antworten Sie freundlich und konkret.',
        ],
        usefulPhrases: [
          'Wie sind die Öffnungszeiten von der Post?',
          'Was kostet eine Briefmarke nach Deutschland?',
          'Wo kann ich ein Paket abholen?',
          'Kennen Sie Ihre Nachbarn im Haus?',
          'Ab wie viel Uhr ist abends Ruhezeit?',
        ],
        sampleDialogueOrSpeech:
          'Thema Post & Bank (Karten: Paket, Öffnungszeiten, Briefmarke):\nKandidat A: Entschuldigung, wie lange hat die Post heute geöffnet?\nKandidat B: Die Post hat von 9 bis 18 Uhr geöffnet. Möchtest du ein Paket schicken?\nKandidat A: Nein, ich brauche nur drei Briefmarken für Postkarten.\n\nThema Nachbarschaft & Hilfe (Karten: Nachbar, Müll, Ruhezeit):\nKandidat B: Sind deine Nachbarn im Haus nett?\nKandidat A: Ja, sehr nett! Sie nehmen oft ein Paket für mich an. Wann beginnt bei euch die Ruhezeit?\nKandidat B: Ab 22 Uhr ist immer Ruhezeit.',
        sampleDialogueOrSpeechEn:
          'Topic Post Office & Bank (Cards: Paket, Öffnungszeiten, Briefmarke):\nCandidate A: Excuse me, how long is the post office open today?\nCandidate B: The post office is open from 9 a.m. to 6 p.m. Do you want to send a parcel?\nCandidate A: No, I only need three stamps for postcards.\n\nTopic Neighborhood & Help (Cards: Nachbar, Müll, Ruhezeit):\nCandidate B: Are your neighbors in the building nice?\nCandidate A: Yes, very nice! They often accept a parcel for me. When does quiet hours start in your building?\nCandidate B: Quiet hours always start at 10 p.m.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Ziehen Sie eine Bildkarte aus Set 17 und formulieren Sie eine höfliche Bitte auf der Post, bei der Bank oder mit Nachbarn. Ihr Partner reagiert darauf.',
        promptContent:
          'Bildkarten (1–6): Post / Briefumschlag, Paket, Reisepass, Münzen / Geld, Schlüssel, Mülleimer\nBildkarten (7–12): Hund, Katze, Blumen, Haus, Kugelschreiber, Zeitung',
        bulletPoints: [
          'Bei „Paket“ oder „Blumen“: Bitten Sie Ihren Nachbarn um Hilfe während Ihres Urlaubs.',
          'Bei „Kugelschreiber“: „Können Sie mir auf der Bank kurz Ihren Kugelschreiber leihen?“.',
          'Bei „Hund“ oder „Katze“: Bitten Sie um Hilfe beim Füttern oder Gassi gehen.',
        ],
        usefulPhrases: [
          'Könnten Sie bitte morgen mein Paket annehmen?',
          'Darf ich im Urlaub meinen Wohnungsschlüssel bei Ihnen lassen?',
          'Können Sie am Wochenende bitte meine Blumen gießen?',
          'Kann ich bitte kurz Ihren Kugelschreiber benutzen?',
          'Ja, sehr gern, darauf können Sie sich verlassen!',
        ],
        sampleDialogueOrSpeech:
          'Bildkarte „Paket“:\nKandidat A: Liebe Nachbarin, ich bin morgen nicht zu Hause. Können Sie bitte mein Paket annehmen?\nKandidat B: Ja, natürlich! Bringen Sie es mir abends einfach ab.\n\nBildkarte „Blumen“:\nKandidat B: Ich fahre vier Tage weg. Könntest du bitte meine Blumen gießen?\nKandidat A: Gern! Gib mir bitte einfach deinen Schlüssel.\n\nBildkarte „Hund“:\nKandidat A: Entschuldigung, können Sie den Hund bitte draußen anbinden? Im Laden sind Hunde leider nicht erlaubt.\nKandidat B: Oh, natürlich, das mache ich sofort!',
        sampleDialogueOrSpeechEn:
          'Picture card "Parcel":\nCandidate A: Dear neighbor, I am not home tomorrow. Could you please accept my parcel?\nCandidate B: Yes, of course! Just pick it up from me in the evening.\n\nPicture card "Flowers":\nCandidate B: I am going away for four days. Could you please water my flowers?\nCandidate A: Gladly! Just give me your key please.\n\nPicture card "Dog":\nCandidate A: Excuse me, could you please tie the dog outside? Dogs are unfortunately not allowed inside the shop.\nCandidate B: Oh, of course, I will do that right away!',
        durationMinutes: 6,
      },
    ],
  },
  {
    serialNumber: 'DE-A1-SP-18',
    title: 'GOETHE A1 PRÜFUNG — Exam Set 18: Deutschkurs & Prüfung · Bibliothek & Medien',
    subtitle: 'Start Deutsch 1 · Kandidatenblätter · Sprechen (circa 15 Minuten)',
    examBoard: 'Goethe-Institut · GOETHE A1 PRÜFUNG (Start Deutsch 1)',
    theme: 'Teil 2: Deutschkurs & Prüfung / Bibliothek & Medien · Teil 3: Bibliothek, Buch / Heft, Wörterbuch, Testbogen, Tafel, Bleistift u. a.',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich in der Gruppe anhand der 7 Stichwörter vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Buchstabieren Sie Ihren Vornamen und nennen Sie Ihre Telefonnummer.',
        promptContent:
          'Start Deutsch 1 · Kandidatenblätter — Teil 1: Sich vorstellen.\nStichwörter: Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?\nZusatzaufgabe der Prüfungsperson: Bitte buchstabieren Sie Ihren Vornamen. Wie ist Ihre Telefonnummer?',
        bulletPoints: [
          'Sprechen Sie deutlich über Studium/Beruf und Wohnort.',
          'Nennen Sie bei „Hobby“ 1–2 konkrete Aktivitäten.',
          'Reagieren Sie freundlich auf die Nachfrage der Prüfungsperson.',
        ],
        usefulPhrases: [
          'Hallo! Ich heiße Pedro Silva.',
          'Ich bin 23 Jahre alt und komme aus Brasilien.',
          'Ich wohne in Heidelberg und studiere hier.',
          'Ich spreche Portugiesisch, Englisch und Deutsch.',
          'Meine Hobbys sind Gitarre spielen und Fußball.',
        ],
        sampleDialogueOrSpeech:
          'Kandidat: Guten Tag! Ich heiße Pedro Silva. Ich bin 23 Jahre alt. Ich komme aus Brasilien, aus São Paulo, und wohne jetzt in Heidelberg. Ich spreche Portugiesisch, Englisch und ein bisschen Deutsch. Ich bin Student von Beruf. Meine Hobbys sind Gitarre spielen und Fußball.\nPrüferin: Buchstabieren Sie bitte Ihren Vornamen.\nKandidat: Gern: P-E-D-R-O.\nPrüferin: Wie ist Ihre Telefonnummer?\nKandidat: 0179 44 21 09.',
        sampleDialogueOrSpeechEn:
          'Candidate: Hello! My name is Pedro Silva. I am 23 years old. I come from Brazil, from São Paulo, and now I live in Heidelberg. I speak Portuguese, English, and a little German. I am a student. My hobbies are playing guitar and soccer.\nExaminer: Please spell your first name.\nCandidate: Gladly: P-E-D-R-O.\nExaminer: What is your phone number?\nCandidate: 0179 44 21 09.',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Ziehen Sie eine Wortkarte zu „Deutschkurs & Prüfung“ oder „Bibliothek & Medien“. Formulieren Sie eine klare Frage und antworten Sie.',
        promptContent:
          'Thema A: Deutschkurs & Prüfung — Wortkarten: Unterricht, Hausaufgaben, Lehrerin, Grammatik, Prüfung, Pause\nThema B: Bibliothek & Medien — Wortkarten: Ausweis, Buch ausleihen, Zeitung, Computer, Musik, Internet',
        bulletPoints: [
          'Fragen Sie nach Kurszeiten, Hausaufgaben oder dem Prüfungstag.',
          'Fragen Sie bei „Bibliothek“ nach Ausweis, Ausleihfrist oder WLAN.',
          'Antworten Sie in kurzen, verständlichen Sätzen.',
        ],
        usefulPhrases: [
          'Wie oft haben wir pro Woche Unterricht?',
          'Haben wir heute viele Hausaufgaben?',
          'Brauche ich für die Bibliothek einen Ausweis?',
          'Wie lange darf man ein Buch ausleihen?',
          'Gibt es hier kostenloses Internet?',
        ],
        sampleDialogueOrSpeech:
          'Thema Deutschkurs & Prüfung (Karten: Unterricht, Hausaufgaben, Prüfung):\nKandidat A: Wann haben wir morgen Unterricht?\nKandidat B: Von 9 Uhr bis 12 Uhr. Hast du alle Hausaufgaben schon gemacht?\nKandidat A: Ja, gestern Abend. Am Freitag schreiben wir die Prüfung!\n\nThema Bibliothek & Medien (Karten: Ausweis, Buch ausleihen, Internet):\nKandidat B: Brauche ich in der Stadtbibliothek einen Ausweis?\nKandidat A: Ja, mit dem Ausweis kannst du vier Wochen lang Bücher ausleihen und das Internet benutzen.',
        sampleDialogueOrSpeechEn:
          'Topic German Course & Exam (Cards: Unterricht, Hausaufgaben, Prüfung):\nCandidate A: When do we have class tomorrow?\nCandidate B: From 9 a.m. to 12 p.m. Have you done all the homework already?\nCandidate A: Yes, last night. On Friday we are taking the exam!\n\nTopic Library & Media (Cards: Ausweis, Buch ausleihen, Internet):\nCandidate B: Do I need an ID card in the city library?\nCandidate A: Yes, with the library card you can borrow books for four weeks and use the internet.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Ziehen Sie eine Bildkarte aus Set 18 und formulieren Sie eine höfliche Bitte im Unterricht oder in der Bibliothek. Ihr Partner reagiert.',
        promptContent:
          'Bildkarten (1–6): Bibliothek, Buch / Heft, Wörterbuch, Testbogen, Tafel, Bleistift\nBildkarten (7–12): Zeitung, Kopfhörer, Laptop mit E-Mail / WLAN, CD & Gitarrenheft, Rucksack, Kaffeetasse',
        bulletPoints: [
          'In der Bibliothek („Zeitung“, „Kopfhörer“): Bitten Sie um Ruhe oder um Ausleihe.',
          'Im Unterricht („Tafel“, „Testbogen“, „Bleistift“): Bitten Sie um Wiederholung oder Schreibzeug.',
          'Reagieren Sie höflich und hilfsbereit.',
        ],
        usefulPhrases: [
          'Können Sie mir bitte einen Bleistift leihen?',
          'Entschuldigung, können Sie das bitte an die Tafel schreiben?',
          'Darf ich bitte heute deine Zeitung lesen?',
          'Könntest du in der Bibliothek bitte Kopfhörer benutzen?',
          'Ja, tut mir leid, ich setze sofort meine Kopfhörer auf!',
        ],
        sampleDialogueOrSpeech:
          'Bildkarte „Kopfhörer“:\nKandidat A: Entschuldigung, wir lernen hier. Könntest du bitte Kopfhörer benutzen?\nKandidat B: Oh, entschuldige bitte! Ich mache die Musik sofort leise.\n\nBildkarte „Wörterbuch“:\nKandidat B: Kannst du mir bitte kurz dein Wörterbuch geben? Ich kenne dieses Wort nicht.\nKandidat A: Ja, gern! Hier ist es.\n\nBildkarte „Testbogen“:\nKandidat A: Entschuldigung, können Sie mir bitte noch einen Testbogen geben?\nKandidat B: Ja, natürlich! Hier, viel Erfolg bei der Übung.',
        sampleDialogueOrSpeechEn:
          'Picture card "Headphones":\nCandidate A: Excuse me, we are studying here. Could you please use headphones?\nCandidate B: Oh, excuse me please! I will turn the music down right away.\n\nPicture card "Dictionary":\nCandidate B: Can you please give me your dictionary briefly? I do not know this word.\nCandidate A: Yes, gladly! Here it is.\n\nPicture card "Exam sheet":\nCandidate A: Excuse me, could you please give me another exam sheet?\nCandidate B: Yes, of course! Here, good luck with the exercise.',
        durationMinutes: 6,
      },
    ],
  },
  {
    serialNumber: 'DE-A1-SP-19',
    title: 'GOETHE A1 PRÜFUNG — Exam Set 19: Feste & Geburtstag · Geschenke & Einladungen',
    subtitle: 'Start Deutsch 1 · Kandidatenblätter · Sprechen (circa 15 Minuten)',
    examBoard: 'Goethe-Institut · GOETHE A1 PRÜFUNG (Start Deutsch 1)',
    theme: 'Teil 2: Geburtstag & Party / Geschenke & Glückwünsche · Teil 3: Kuchen / Dessert, Blumen, Bier / Getränk, Gitarre, Kamera, Konzertkarte u. a.',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich mit den 7 Stichwörtern vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Buchstabieren Sie Ihren Nachnamen und nennen Sie Ihr Alter oder Ihre Hausnummer.',
        promptContent:
          'Start Deutsch 1 · Kandidatenblätter — Teil 1: Sich vorstellen.\nStichwörter: Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?\nZusatzaufgabe der Prüfungsperson: Bitte buchstabieren Sie Ihren Nachnamen. Wie ist Ihre Hausnummer?',
        bulletPoints: [
          'Sprechen Sie klar und freundlich über sich.',
          'Nennen Sie bei „Hobby“ Aktivitäten wie Tanzen oder Backen.',
          'Buchstabieren Sie langsam, Buchstabe für Buchstabe.',
        ],
        usefulPhrases: [
          'Hallo! Ich heiße Elena Popescu.',
          'Ich bin 26 Jahre alt und komme aus Rumänien.',
          'Ich wohne jetzt in Leipzig.',
          'Von Beruf bin ich Friseurin.',
          'Meine Hausnummer ist siebenundzwanzig (27).',
        ],
        sampleDialogueOrSpeech:
          'Kandidatin: Guten Tag! Ich heiße Elena Popescu. Ich bin 26 Jahre alt. Ich komme aus Rumänien und wohne jetzt in Leipzig. Ich spreche Rumänisch, Englisch und Deutsch. Von Beruf bin ich Friseurin. Meine Hobbys sind Tanzen und Kuchen backen.\nPrüferin: Können Sie Ihren Nachnamen bitte buchstabieren?\nKandidatin: Gern: P-O-P-E-S-C-U.\nPrüferin: Wie ist Ihre Hausnummer?\nKandidatin: Siebenundzwanzig (27).',
        sampleDialogueOrSpeechEn:
          'Candidate: Hello! My name is Elena Popescu. I am 26 years old. I come from Romania and now live in Leipzig. I speak Romanian, English, and German. By profession I am a hairdresser. My hobbies are dancing and baking cakes.\nExaminer: Could you please spell your surname?\nCandidate: Gladly: P-O-P-E-S-C-U.\nExaminer: What is your house number?\nCandidate: Twenty-seven (27).',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Ziehen Sie eine Wortkarte zu „Geburtstag & Party“ oder „Geschenke & Glückwünsche“. Stellen Sie eine passende Frage und antworten Sie.',
        promptContent:
          'Thema A: Geburtstag & Party — Wortkarten: Einladung, Party, Gäste, Torte, Musik, Uhrzeit\nThema B: Geschenke & Glückwünsche — Wortkarten: Geschenk, Blumen, Gutschein, Foto, Überraschung, Karte',
        bulletPoints: [
          'Fragen Sie nach Datum, Uhrzeit und Ort der Feier („Wann fängt die Party an?“).',
          'Fragen Sie nach Geschenkideen („Was schenken wir Maria zum Geburtstag?“).',
          'Reagieren Sie begeistert und nennen Sie konkrete Details.',
        ],
        usefulPhrases: [
          'Wann beginnt deine Geburtstagsparty am Samstag?',
          'Wie viele Gäste kommen zu der Feier?',
          'Bringst du Musik oder eine Torte mit?',
          'Was kaufen wir als Geschenk für Tim?',
          'Schenken wir ihm Blumen und einen Gutschein?',
        ],
        sampleDialogueOrSpeech:
          'Thema Geburtstag & Party (Karten: Party, Gäste, Uhrzeit):\nKandidat A: Wann feiern wir deine Geburtstagsparty?\nKandidat B: Am Samstagabend ab 19 Uhr bei mir zu Hause. Ich habe fünfzehn Gäste eingeladen.\nKandidat A: Toll! Soll ich eine Schokoladentorte mitbringen?\n\nThema Geschenke & Glückwünsche (Karten: Geschenk, Blumen, Karte):\nKandidat B: Was kaufen wir Anna zum Geburtstag?\nKandidat A: Sie liebt Pflanzen. Wir können ihr schöne Blumen schenken und alle unterschreiben auf einer Geburtstagskarte.',
        sampleDialogueOrSpeechEn:
          'Topic Birthday & Party (Cards: Party, Gäste, Uhrzeit):\nCandidate A: When are we celebrating your birthday party?\nCandidate B: On Saturday evening starting at 7 p.m. at my place. I invited fifteen guests.\nCandidate A: Great! Should I bring a chocolate cake?\n\nTopic Gifts & Wishes (Cards: Geschenk, Blumen, Karte):\nCandidate B: What should we buy Anna for her birthday?\nCandidate A: She loves plants. We can give her nice flowers and everyone can sign a birthday card.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Ziehen Sie eine Bildkarte aus Set 19 und formulieren Sie eine höfliche Bitte für eine Feier oder Einladung. Ihr Partner antwortet.',
        promptContent:
          'Bildkarten (1–6): Kuchen / Dessert, Blumen, Bier / Getränk, Gitarre, Kamera, Konzertkarte\nBildkarten (7–12): Halskette, Buch, Schal, Eiswaffel, Radio, Paket',
        bulletPoints: [
          'Bei „Kuchen / Dessert“ oder „Bier / Getränk“: Bitten Sie ums Mitbringen oder Servieren.',
          'Bei „Gitarre“ oder „Konzertkarte“: Bitten Sie ums Musizieren oder Begleiten.',
          'Antworten Sie freundlich („Sehr gern!“, „Prima Idee!“).',
        ],
        usefulPhrases: [
          'Kannst du für die Party bitte einen Kuchen backen?',
          'Spielst du heute Abend bitte ein Lied auf der Gitarre?',
          'Möchtest du am Freitag mit mir zum Konzert gehen? Hier ist eine Konzertkarte.',
          'Können Sie bitte die Blumen auf den Tisch stellen?',
          'Ja, super gern! Ich bringe noch kalte Getränke mit.',
        ],
        sampleDialogueOrSpeech:
          'Bildkarte „Gitarre“:\nKandidat A: Du spielst so gut! Kannst du auf meiner Party bitte ein bisschen Gitarre spielen?\nKandidat B: Ja, sehr gern! Ich bringe meine Gitarre mit.\n\nBildkarte „Kuchen / Dessert“:\nKandidat B: Möchtest du noch ein Stück Kuchen essen?\nKandidat A: Oh ja, bitte gern! Der Kuchen sieht sehr lecker aus.\n\nBildkarte „Konzertkarte“:\nKandidat A: Ich habe zwei Konzertkarten für Freitagabend. Kommst du bitte mit?\nKandidat B: Ja, klar! Vielen Dank für die Einladung!',
        sampleDialogueOrSpeechEn:
          'Picture card "Guitar":\nCandidate A: You play so well! Can you please play guitar a bit at my party?\nCandidate B: Yes, very gladly! I will bring my guitar.\n\nPicture card "Cake / Dessert":\nCandidate B: Would you like to eat another piece of cake?\nCandidate A: Oh yes, please gladly! The cake looks very delicious.\n\nPicture card "Concert ticket":\nCandidate A: I have two concert tickets for Friday evening. Will you please come with me?\nCandidate B: Yes, sure! Thank you very much for the invitation!',
        durationMinutes: 6,
      },
    ],
  },
  {
    serialNumber: 'DE-A1-SP-20',
    title: 'GOETHE A1 PRÜFUNG — Exam Set 20: Wochenende & Ausflug · Natur & Tiere',
    subtitle: 'Start Deutsch 1 · Kandidatenblätter · Sprechen (circa 15 Minuten)',
    examBoard: 'Goethe-Institut · GOETHE A1 PRÜFUNG (Start Deutsch 1)',
    theme: 'Teil 2: Wochenende & Ausflug / Natur & Tiere · Teil 3: Berge, Fluss, Baum, Fahrrad mit Korb / Fahrradweg, Rucksack, Sonne u. a.',
    sprechenTeile: [
      {
        teilNumber: 1,
        title: 'Teil 1: Sich vorstellen',
        instruction:
          'Stellen Sie sich in der Gruppe mit den 7 Stichwörtern vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Buchstabieren Sie Ihren Vornamen und nennen Sie Ihre Telefonnummer.',
        promptContent:
          'Start Deutsch 1 · Kandidatenblätter — Teil 1: Sich vorstellen.\nStichwörter: Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?\nZusatzaufgabe der Prüfungsperson: Bitte buchstabieren Sie Ihren Vornamen. Wie ist Ihre Telefonnummer?',
        bulletPoints: [
          'Sprechen Sie klar zu Name, Alter, Land, Wohnort, Sprachen, Beruf und Hobby.',
          'Nennen Sie bei „Hobby“ Outdoor-Aktivitäten passend zu Natur/Ausflug.',
          'Achten Sie beim Buchstabieren auf deutliche Aussprache von J, V, Q, Z.',
        ],
        usefulPhrases: [
          'Guten Tag! Ich heiße Jonas Lindqvist.',
          'Ich bin 32 Jahre alt und komme aus Schweden.',
          'Ich wohne in Hannover.',
          'Ich bin Fotograf von Beruf.',
          'Meine Hobbys sind Camping und Laufen.',
        ],
        sampleDialogueOrSpeech:
          'Kandidat: Guten Tag! Ich heiße Jonas Lindqvist. Ich bin 32 Jahre alt. Ich komme aus Schweden, aus Stockholm, und wohne jetzt in Hannover. Ich spreche Schwedisch, Englisch und Deutsch. Von Beruf bin ich Fotograf. Meine Hobbys sind Camping und Laufen im Wald.\nPrüfer: Buchstabieren Sie bitte Ihren Vornamen.\nKandidat: J-O-N-A-S.\nPrüfer: Und wie ist Ihre Telefonnummer?\nKandidat: 0160 88 12 74.',
        sampleDialogueOrSpeechEn:
          'Candidate: Hello! My name is Jonas Lindqvist. I am 32 years old. I come from Sweden, from Stockholm, and now I live in Hanover. I speak Swedish, English, and German. By profession I am a photographer. My hobbies are camping and running in the forest.\nExaminer: Please spell your first name.\nCandidate: J-O-N-A-S.\nExaminer: And what is your phone number?\nCandidate: 0160 88 12 74.',
        durationMinutes: 4,
      },
      {
        teilNumber: 2,
        title: 'Teil 2: Um Informationen bitten und Informationen geben',
        instruction:
          'Ziehen Sie eine Wortkarte zu „Wochenende & Ausflug“ oder „Natur & Tiere“. Stellen Sie Ihrem Partner eine passende Frage und geben Sie Antwort.',
        promptContent:
          'Thema A: Wochenende & Ausflug — Wortkarten: Ausflug, Wanderung, Picknick, See, Fahrrad, Wetter\nThema B: Natur & Tiere — Wortkarten: Wald, Berg, Haustier, Bauernhof, Fluss, Park',
        bulletPoints: [
          'Fragen Sie nach Plänen am Wochenende („Was machst du am Sonntag?“).',
          'Fragen Sie nach Tieren oder Natur („Hast du ein Haustier?“ / „Gehst du gern in die Berge?“).',
          'Antworten Sie mit einfachen Orts- und Zeitangaben.',
        ],
        usefulPhrases: [
          'Machen wir am Sonntag einen Ausflug an den See?',
          'Fährst du oft mit dem Fahrrad im Park?',
          'Hast du zu Hause ein Haustier?',
          'Magst du die Berge oder das Meer lieber?',
          'Bei schönem Wetter machen wir ein Picknick am Fluss.',
        ],
        sampleDialogueOrSpeech:
          'Thema Wochenende & Ausflug (Karten: Ausflug, See, Picknick):\nKandidat A: Was machst du am Samstag bei dem schönen Wetter?\nKandidat B: Wir machen einen Ausflug an den See und nehmen Essen für ein Picknick mit. Kommst du mit?\nKandidat A: Ja, sehr gern! Ich fahre mit dem Fahrrad hin.\n\nThema Natur & Tiere (Karten: Haustier, Wald, Park):\nKandidat B: Hast du ein Haustier?\nKandidat A: Ja, ich habe einen kleinen Hund. Wir gehen jeden Morgen im Park oder im Wald spazieren.',
        sampleDialogueOrSpeechEn:
          'Topic Weekend & Excursion (Cards: Ausflug, See, Picknick):\nCandidate A: What are you doing on Saturday in this nice weather?\nCandidate B: We are taking a trip to the lake and bringing food for a picnic. Will you join us?\nCandidate A: Yes, very gladly! I will ride my bicycle there.\n\nTopic Nature & Animals (Cards: Haustier, Wald, Park):\nCandidate B: Do you have a pet?\nCandidate A: Yes, I have a small dog. We go for a walk in the park or in the forest every morning.',
        durationMinutes: 5,
      },
      {
        teilNumber: 3,
        title: 'Teil 3: Bitten formulieren und darauf reagieren',
        instruction:
          'Wählen Sie eine Bildkarte aus Set 20 und formulieren Sie eine höfliche Bitte zum Thema Ausflug oder Tiere. Ihr Partner reagiert.',
        promptContent:
          'Bildkarten (1–6): Berge, Fluss, Baum, Fahrrad mit Korb / Fahrradweg, Rucksack, Sonne\nBildkarten (7–12): Hund, Katze, Kuh, Ente, Vogel, Zebra',
        bulletPoints: [
          'Bei „Rucksack“ oder „Fahrrad“: Bitten Sie um Hilfe beim Packen, Leihen oder Ausflug.',
          'Bei Tieren („Hund“, „Katze“, „Ente“): Bitten Sie ums Füttern, Aufpassen oder Fotografieren.',
          'Reagieren Sie freundlich und natürlich auf A1-Niveau.',
        ],
        usefulPhrases: [
          'Kannst du bitte die Wasserflasche in den Rucksack stecken?',
          'Können wir am Wochenende eine Wanderung in den Bergen machen?',
          'Bitte füttern Sie die Enten am Fluss nicht!',
          'Kannst du morgen bitte auf meine Katze aufpassen?',
          'Ja, klar, ich kümmere mich sehr gern um sie.',
        ],
        sampleDialogueOrSpeech:
          'Bildkarte „Rucksack“:\nKandidat A: Unser Ausflug startet bald. Kannst du mir bitte kurz deinen Rucksack leihen? Meiner ist zu klein.\nKandidat B: Ja, klar! Nimm ihn gern für das Wochenende.\n\nBildkarte „Katze“:\nKandidat B: Ich fahre bis Sonntag in die Berge. Kannst du bitte meine Katze füttern?\nKandidat A: Sehr gern! Ich komme morgens und abends vorbei.\n\nBildkarte „Ente“:\nKandidat A: Schau mal die Enten am Fluss! Wollen wir dort eine kurze Pause machen?\nKandidat B: Gute Idee! Aber bitte füttern wir die Enten nicht mit Brot.',
        sampleDialogueOrSpeechEn:
          'Picture card "Backpack":\nCandidate A: Our trip starts soon. Can you please lend me your backpack briefly? Mine is too small.\nCandidate B: Yes, sure! Feel free to take it for the weekend.\n\nPicture card "Cat":\nCandidate B: I am going to the mountains until Sunday. Can you please feed my cat?\nCandidate A: Very gladly! I will come by in the morning and evening.\n\nPicture card "Duck":\nCandidate A: Look at the ducks by the river! Shall we take a short break there?\nCandidate B: Good idea! But let’s please not feed the ducks bread.',
        durationMinutes: 6,
      },
    ],
  },
];
