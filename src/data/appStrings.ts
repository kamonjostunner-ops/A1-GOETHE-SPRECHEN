import { AppLanguage } from '../types/exam';

export const AppStrings = {
  appTitle: (_lang: AppLanguage) => 'GOETHE A1 PRÜFUNG',
  appSubtitle: (lang: AppLanguage) =>
    lang === 'en' ? 'Start Deutsch 1 · 10 Speaking Exams' : 'Start Deutsch 1 · 10 Sprechen-Prüfungen',
  heroTitle: (_lang: AppLanguage) => 'GOETHE A1 PRÜFUNG — Sprechen',
  heroDescription: (lang: AppLanguage) =>
    lang === 'en'
      ? 'Master the Goethe Start Deutsch 1 oral exam with 10 official-format Sprechen sets, Wortkarten & Bildkarten, model dialogues, audio pronunciation, and printable A4 PDFs.'
      : 'Bereiten Sie sich mit 10 offiziellen GOETHE A1 PRÜFUNG (Start Deutsch 1) Sprechen-Sätzen, Wort- und Bildkarten, Musterdialogen, Audio-Wiedergabe und druckfertigen A4-PDFs vor.',
  searchPlaceholder: (lang: AppLanguage) =>
    lang === 'en' ? 'Search exam sets, topics, or serial...' : 'Prüfungssatz, Thema oder Seriennummer suchen...',
  noResultsTitle: (lang: AppLanguage) =>
    lang === 'en' ? 'No exam sets found' : 'Keine Prüfungssätze gefunden',
  startExamBtn: (lang: AppLanguage) =>
    lang === 'en' ? 'Start Exam' : 'Prüfung starten',
  viewSolutionsBtn: (lang: AppLanguage) =>
    lang === 'en' ? 'Solutions' : 'Lösungen',
  moduleSprechen: (_lang: AppLanguage) => 'GOETHE A1 PRÜFUNG',
  selectModulePrompt: (lang: AppLanguage) =>
    lang === 'en'
      ? 'Goethe Start Deutsch 1 · 10 Official Speaking Exam Sets'
      : 'Goethe Start Deutsch 1 · 10 Sprechen-Prüfungssätze',
  dashboardCountLabel: (count: number, lang: AppLanguage) =>
    lang === 'en' ? `${count} Sets` : `${count} Sätze`,
  officialSolutionsTitle: (lang: AppLanguage) =>
    lang === 'en' ? 'GOETHE A1 PRÜFUNG — Solutions & Notes' : 'GOETHE A1 PRÜFUNG — Lösungen & Hinweise',
  modelAnswerLabel: (lang: AppLanguage) =>
    lang === 'en' ? 'Model Dialogue (Teil 1–3)' : 'Musterdialog (Teil 1–3)',
  englishTranslationLabel: (lang: AppLanguage) =>
    lang === 'en' ? 'English Translation' : 'Englische Übersetzung',
  navHome: (lang: AppLanguage) => (lang === 'en' ? 'Exams' : 'Prüfungen'),
  navSolutions: (lang: AppLanguage) => (lang === 'en' ? 'Solutions' : 'Lösungen'),
  navSpeakingTopics: (lang: AppLanguage) => (lang === 'en' ? 'Topics' : 'Themen'),
  navDownload: (lang: AppLanguage) => (lang === 'en' ? 'PDF Export' : 'PDF Export'),
  navSettings: (lang: AppLanguage) => (lang === 'en' ? 'Settings' : 'Einstellung'),
  downloadTitle: (lang: AppLanguage) =>
    lang === 'en' ? 'GOETHE A1 PRÜFUNG — PDF Center' : 'GOETHE A1 PRÜFUNG — PDF-Exportzentrum',
  downloadSubtitle: (lang: AppLanguage) =>
    lang === 'en' ? 'A4 Candidate Booklets & Answer Key PDFs' : 'A4 Kandidatenblätter & Lösungs-PDFs',
  settingsTitle: (lang: AppLanguage) => (lang === 'en' ? 'Settings' : 'Einstellungen'),
  settingsSubtitle: (lang: AppLanguage) =>
    lang === 'en' ? 'Language, Theme, A4 & Agents' : 'Sprache, Design, A4 & Agenten',
  appLanguageSection: (lang: AppLanguage) =>
    lang === 'en' ? 'App Interface Language' : 'App-Sprache',
  appLanguageDesc: (lang: AppLanguage) =>
    lang === 'en'
      ? 'Switch interface controls between English and German.'
      : 'Steuerelemente zwischen Englisch und Deutsch umschalten.',
  themeSection: (lang: AppLanguage) =>
    lang === 'en' ? 'Appearance & Color Palette' : 'Erscheinungsbild & Farbschema',
  themeDesc: (lang: AppLanguage) =>
    lang === 'en'
      ? 'Choose Day/Dark mode and your preferred academic color scheme.'
      : 'Wählen Sie Tag-/Nachtmodus und Ihr akademisches Farbschema.',
  displayModeLabel: (lang: AppLanguage) =>
    lang === 'en' ? 'Display Mode' : 'Anzeigemodus',
  dayMode: (lang: AppLanguage) => (lang === 'en' ? 'Day' : 'Tag'),
  darkMode: (lang: AppLanguage) => (lang === 'en' ? 'Dark' : 'Dunkel'),
  systemMode: (lang: AppLanguage) => (lang === 'en' ? 'System' : 'System'),
  colorPaletteLabel: (lang: AppLanguage) =>
    lang === 'en' ? 'Academic Color Scheme' : 'Farbschema',
  activeThemeBadge: (lang: AppLanguage) => (lang === 'en' ? 'Active' : 'Aktiv'),
  fontSizeSection: (lang: AppLanguage) =>
    lang === 'en' ? 'Typography & Font Size' : 'Schriftgröße & Typografie',
  chooseFontSize: (lang: AppLanguage) =>
    lang === 'en' ? 'UI Font Scaling' : 'Schriftgrößen-Skalierung',
  fontStyleSection: (lang: AppLanguage) =>
    lang === 'en' ? 'Preferred Font Family' : 'Schriftart',
  a4Section: (lang: AppLanguage) =>
    lang === 'en' ? 'A4 Print & PDF Settings' : 'A4-Druck- & PDF-Einstellungen',
  a4Margins: (lang: AppLanguage) =>
    lang === 'en' ? 'Page Margin Width' : 'Seitenrand (mm)',
  strictTimerSwitch: (lang: AppLanguage) =>
    lang === 'en' ? 'Strict Exam Timer' : 'Strenger Prüfungs-Timer',
  strictTimerDesc: (lang: AppLanguage) =>
    lang === 'en'
      ? 'Count down official 15-minute Start Deutsch 1 speaking timer during simulation.'
      : 'Zählt die offizielle 15-Minuten-Prüfungszeit (Start Deutsch 1) während der Simulation herunter.',
  replicatorTitle: (lang: AppLanguage) =>
    lang === 'en' ? 'GOETHE A1 Format Replicator' : 'GOETHE A1 Prüfungs-Generator',
  replicatorSubtitle: (lang: AppLanguage) =>
    lang === 'en' ? 'Create Start Deutsch 1 Sprechen Sets' : 'Start Deutsch 1 Sprechen-Aufgaben generieren',
  replicatorBannerTitle: (lang: AppLanguage) =>
    lang === 'en' ? 'Replicate GOETHE A1 PRÜFUNG Structure' : 'GOETHE A1 PRÜFUNG Struktur replizieren',
  replicatorBannerDesc: (lang: AppLanguage) =>
    lang === 'en'
      ? 'Paste any Start Deutsch 1 theme or card list and generate a complete new Goethe A1 speaking set.'
      : 'Fügen Sie ein Start-Deutsch-1-Thema oder Wortkarten ein und erstellen Sie einen neuen Goethe-A1-Prüfungssatz.',
  quickTemplateLabel: (lang: AppLanguage) =>
    lang === 'en' ? 'Quick Sample Templates' : 'Schnellvorlagen',
  pasteExampleLabel: (lang: AppLanguage) =>
    lang === 'en' ? 'Paste Exam Task or Topic Card' : 'Prüfungsaufgabe oder Themenkarte einfügen',
  replicateBtn: (lang: AppLanguage) =>
    lang === 'en' ? 'Generate New Goethe A1 Set' : 'Neuen Goethe-A1-Satz erstellen',
  replicatingProgress: (lang: AppLanguage) =>
    lang === 'en' ? 'Generating Goethe A1 Exam...' : 'Goethe-A1-Prüfung wird erstellt...',
  replicatedExamTitle: (lang: AppLanguage) =>
    lang === 'en' ? 'Generated GOETHE A1 Practice Set' : 'Generierter GOETHE A1 Prüfungssatz',
  resultTitle: (lang: AppLanguage) =>
    lang === 'en' ? 'GOETHE A1 PRÜFUNG — Evaluation' : 'GOETHE A1 PRÜFUNG — Auswertung',
  passingMarkNote: (pct: number, lang: AppLanguage) =>
    lang === 'en'
      ? `${pct}% achieved (Passing threshold: 60%)`
      : `${pct}% erreicht (Bestehensgrenze: 60 %)`,
  criteriaBreakdownTitle: (lang: AppLanguage) =>
    lang === 'en' ? 'Start Deutsch 1 Criteria Breakdown' : 'Start Deutsch 1 Bewertungskriterien',
  errorAnalysisTitle: (lang: AppLanguage) =>
    lang === 'en' ? 'Language Corrections' : 'Sprachliche Korrekturen',
  ruleLabel: (lang: AppLanguage) => (lang === 'en' ? 'Tip / Rule:' : 'Regel / Hinweis:'),
  tipsTitle: (lang: AppLanguage) =>
    lang === 'en' ? 'Tips for GOETHE A1 PRÜFUNG' : 'Tipps für die GOETHE A1 PRÜFUNG',
  speakingReferenceTitle: (lang: AppLanguage) =>
    lang === 'en' ? 'Speaking Reference Topics' : 'Mündliche Themen & Redemittel',
  speakingReferenceSubtitle: (lang: AppLanguage) =>
    lang === 'en' ? 'A1 Reference Outlines & Phrases' : 'A1 Gliederungen & Redemittel',
  vocabularyTitle: (lang: AppLanguage) =>
    lang === 'en' ? 'A1 Core Vocabulary' : 'A1 Kernwortschatz',
  vocabularySubtitle: (lang: AppLanguage) =>
    lang === 'en' ? 'Essential Words & Example Sentences' : 'Wichtige Wörter & Beispielsätze',
  cancel: (lang: AppLanguage) => (lang === 'en' ? 'Cancel' : 'Abbrechen'),
  close: (lang: AppLanguage) => (lang === 'en' ? 'Close' : 'Schließen'),
  confirmSubmitBtn: (lang: AppLanguage) =>
    lang === 'en' ? 'Submit & Evaluate' : 'Abgeben & Bewerten',
  submitExamBtn: (lang: AppLanguage) =>
    lang === 'en' ? 'Finish & Evaluate' : 'Abschließen & Bewerten',
  submitDialogTitle: (lang: AppLanguage) =>
    lang === 'en' ? 'Submit GOETHE A1 PRÜFUNG?' : 'GOETHE A1 PRÜFUNG abschließen?',
  submitDialogBody: (lang: AppLanguage) =>
    lang === 'en'
      ? 'Your speaking responses will be evaluated using Goethe-Institut Start Deutsch 1 A1 criteria.'
      : 'Ihre mündlichen Antworten werden anhand der Goethe-Institut Start Deutsch 1 A1 Kriterien bewertet.',
  evaluatingMsg: (lang: AppLanguage) =>
    lang === 'en' ? 'Evaluating your Goethe A1 speaking performance...' : 'Ihre Goethe-A1-Leistung wird bewertet...',
  officialModelAnswerLabel: (lang: AppLanguage) =>
    lang === 'en' ? 'Official Model Solution' : 'Offizielle Musterlösung',
  aiTutorEvaluateBtn: (lang: AppLanguage) =>
    lang === 'en' ? 'Evaluate This Part (AI)' : 'Diesen Teil bewerten (KI)',
  speakingTranscriptLabel: (lang: AppLanguage) =>
    lang === 'en' ? 'Your Spoken Transcript / Practice Notes' : 'Ihr gesprochener Text / Übungsnotizen',
  speakingTranscriptHint: (lang: AppLanguage) =>
    lang === 'en'
      ? 'Type what you would say in German or use the microphone to practice...'
      : 'Geben Sie Ihre deutsche Antwort ein oder nutzen Sie das Mikrofon zum Üben...',
  usefulPhrasesLabel: (lang: AppLanguage) =>
    lang === 'en' ? 'Useful Redemittel (Phrases)' : 'Nützliche Redemittel',
};
