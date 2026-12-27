import { SprechenTeil } from '../types/exam';

export interface SprechenStepSpec {
  stepNumber: number;
  title: string;
  cue: string;
}

export interface SprechenOverviewRow {
  part: string;
  taskFormat: string;
  focus: string;
  duration: string;
  maxPoints: string;
}

export interface Teil2ThemeBlock {
  theme: string;
  cards: string[];
}

export const SPRECHEN_TEIL1_STICHWOERTER: string[] = [
  'Name?',
  'Alter?',
  'Land?',
  'Wohnort?',
  'Sprachen?',
  'Beruf?',
  'Hobby?',
];

export const SPRECHEN_TEIL2_STEPS: SprechenStepSpec[] = [
  {
    stepNumber: 1,
    title: 'Thema & Wortkarte erkennen',
    cue: 'Schauen Sie auf das Thema oben auf der Karte (z. B. „Essen & Trinken“) und das Stichwort.',
  },
  {
    stepNumber: 2,
    title: 'Klare A1-Frage stellen',
    cue: 'Stellen Sie Ihrem Partner eine direkte W-Frage (Was…? Wann…? Wo…?) oder Ja/Nein-Frage.',
  },
  {
    stepNumber: 3,
    title: 'Kurz & konkret antworten',
    cue: 'Antworten Sie in einem einfachen, vollständigen Satz auf die Frage Ihres Partners.',
  },
  {
    stepNumber: 4,
    title: 'Höflich nachfragen & danken',
    cue: 'Wenn Sie etwas nicht verstehen, fragen Sie nach („Wie bitte?“) und bedanken Sie sich kurz.',
  },
];

export const SPRECHEN_TIMING = {
  versionCode: 'SD1-Spr-2025',
  board: 'GOETHE A1 PRÜFUNG · Start Deutsch 1',
  examTitle: 'GOETHE A1 PRÜFUNG',
  prepMinutes: 0,
  examMinutes: 15,
  totalPoints: 100,
  passingPoints: 60,
  prepTimeLabel: 'Dieser Test hat drei Teile. Sprechen Sie bitte in der Gruppe.',
  examDurationLabel: 'circa 15 Minuten',
  candidateMode: 'Gruppenprüfung (Start Deutsch 1)',
};

export const SPRECHEN_OVERVIEW_ROWS: SprechenOverviewRow[] = [
  {
    part: 'Teil 1',
    taskFormat: 'Sich vorstellen',
    focus: '7 Stichwörter (Name, Alter, Land, Wohnort, Sprachen, Beruf, Hobby) + Buchstabieren & Zahlen',
    duration: 'ca. 4 Min.',
    maxPoints: '30 Punkte',
  },
  {
    part: 'Teil 2',
    taskFormat: 'Um Informationen bitten & Informationen geben',
    focus: '2 Alltagsthemen mit jeweils 6 Wortkarten (Frage & Antwort im Partnerdialog)',
    duration: 'ca. 5 Min.',
    maxPoints: '35 Punkte',
  },
  {
    part: 'Teil 3',
    taskFormat: 'Bitten formulieren und darauf reagieren',
    focus: '12 Bildkarten aus dem Alltag (höfliche Bitte + passende Reaktion)',
    duration: 'ca. 6 Min.',
    maxPoints: '35 Punkte',
  },
];

export const SPRECHEN_REGLEMENT_ITEMS: string[] = [
  'Teil 1: Stellen Sie sich anhand der 7 Stichwörter (Name, Alter, Land, Wohnort, Sprachen, Beruf, Hobby) vor. Danach bittet die Prüfungsperson um Buchstabieren und eine Zahl.',
  'Teil 2: Ziehen Sie zu zwei Alltagsthemen jeweils eine Wortkarte. Stellen Sie Ihrem Partner eine passende Frage zum Thema und beantworten Sie die Gegenfrage.',
  'Teil 3: Ziehen Sie eine Bildkarte und formulieren Sie eine höfliche Bitte („Können Sie bitte…?“ / „Darf ich bitte…?“). Ihr Partner reagiert direkt darauf.',
  'Dieser Test hat drei Teile (circa 15 Minuten). Sprechen Sie bitte in der Gruppe deutlich, freundlich und in kurzen A1-Sätzen.',
];

export const SPRECHEN_RUBRIC_ROWS = [
  {
    part: 'Teil 1 (Sich vorstellen)',
    criteria: 'Erfüllung der 7 Stichwörter, Buchstabieren, Zahlen & Aussprache',
    maxPts: 30,
    total: '30 Punkte',
  },
  {
    part: 'Teil 2 (Informationen erfragen & geben)',
    criteria: 'Passende Frage zur Wortkarte & verständliche Antwort im Dialog',
    maxPts: 35,
    total: '35 Punkte',
  },
  {
    part: 'Teil 3 (Bitten & Reaktionen)',
    criteria: 'Höfliche Bitte zur Bildkarte & angemessene Reaktion in der Gruppe',
    maxPts: 35,
    total: '35 Punkte',
  },
];

export const SPRECHEN_TEIL1_TEMPLATE_TEXT =
  'Stellen Sie sich kurz vor (Name?, Alter?, Land?, Wohnort?, Sprachen?, Beruf?, Hobby?). Buchstabieren Sie anschließend Ihren Namen oder Wohnort und nennen Sie eine Telefonnummer, Hausnummer oder Postleitzahl.';

export function getTeil2TopicLabel(teil: SprechenTeil | undefined, fallbackTheme: string): string {
  if (!teil) return fallbackTheme;
  const blocks = extractTeil2ThemeBlocks(teil.promptContent);
  if (blocks.length > 0) {
    return blocks.map((b) => b.theme).join(' / ');
  }
  const themeMatch = teil.promptContent.match(/Thema(?:karte)?\s*[:„"]\s*([^"\n“]+)/i);
  if (themeMatch && themeMatch[1]) {
    return themeMatch[1].trim();
  }
  return fallbackTheme;
}

function splitOutsideParens(text: string): string[] {
  const result: string[] = [];
  let current = '';
  let depth = 0;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '(') {
      depth++;
      current += ch;
    } else if (ch === ')' && depth > 0) {
      depth--;
      current += ch;
    } else if ((ch === ',' || ch === ';') && depth === 0) {
      const trimmed = current.trim();
      if (trimmed) result.push(trimmed);
      current = '';
    } else {
      current += ch;
    }
  }

  const tail = current.trim();
  if (tail) result.push(tail);
  return result;
}

export function extractTeil2ThemeBlocks(promptContent: string): Teil2ThemeBlock[] {
  const blocks: Teil2ThemeBlock[] = [];
  const lines = promptContent
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  for (const line of lines) {
    const match = line.match(/Thema(?:\s*[A-Z0-9])?\s*:\s*([^|—\n]+?)(?:\s*[—|]\s*Wortkarten\s*:\s*(.+))?$/i);
    if (match) {
      const theme = match[1].trim();
      const rawCards = match[2] || '';
      const cards = splitOutsideParens(rawCards);
      if (theme) {
        blocks.push({ theme, cards });
      }
    }
  }
  return blocks;
}

export function extractTeil3PictureCards(promptContent: string): string[] {
  const cards: string[] = [];
  const lines = promptContent
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  for (const line of lines) {
    const match = line.match(/Bildkarten(?:\s*\([^)]+\))?\s*:\s*(.+)$/i);
    if (match && match[1]) {
      cards.push(...splitOutsideParens(match[1]));
    }
  }
  return cards;
}
