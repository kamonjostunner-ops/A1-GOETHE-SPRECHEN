export type BildkarteShape =
  | {
      type: 'rect';
      x: number;
      y: number;
      w: number;
      h: number;
      rx?: number;
      fill?: string;
      stroke?: string;
      sw?: number;
    }
  | {
      type: 'circle';
      cx: number;
      cy: number;
      r: number;
      fill?: string;
      stroke?: string;
      sw?: number;
    }
  | {
      type: 'ellipse';
      cx: number;
      cy: number;
      rx: number;
      ry: number;
      fill?: string;
      stroke?: string;
      sw?: number;
    }
  | {
      type: 'line';
      x1: number;
      y1: number;
      x2: number;
      y2: number;
      stroke?: string;
      sw?: number;
    }
  | {
      type: 'poly';
      pts: [number, number][];
      close?: boolean;
      fill?: string;
      stroke?: string;
      sw?: number;
    }
  | {
      type: 'path';
      d: string;
      fill?: string;
      stroke?: string;
      sw?: number;
    }
  | {
      type: 'text';
      x: number;
      y: number;
      text: string;
      size?: number;
      bold?: boolean;
      color?: string;
      align?: 'center' | 'left';
    };

export interface ParsedBildkarteLabel {
  title: string;
  code: string;
}

export function parseBildkarteLabel(raw: string): ParsedBildkarteLabel {
  const trimmed = raw.trim();
  const codeMatch = trimmed.match(/^(.*?)\s*\(([A-Za-z0-9]{4,10})\)\s*$/);
  if (codeMatch && codeMatch[1] && codeMatch[2]) {
    return {
      title: codeMatch[1].trim(),
      code: codeMatch[2].trim(),
    };
  }
  return {
    title: trimmed,
    code: 'Modellsatz',
  };
}

/**
 * Exact hand-inked outer rounded-square border path matching the authentic
 * Goethe Start Deutsch 1 Teil 3 illustrations (viewBox 0 0 120 120).
 */
export const BILDKARTE_INK_FRAME_PATH =
  'M20,10.5 C44,8.5 76,8.8 100,10.6 C108.5,11.5 110.5,20 109.8,56 C110.6,92 108.4,106.8 99.6,108.8 C75,111.2 44,111 20.2,109 C11.2,107 9.4,93 10.2,57 C9.5,22 11.4,11.8 20,10.5 Z';

/**
 * All 84 authentic cropped Teil 3 illustrations extracted directly from
 * the uploaded Goethe Start Deutsch 1 PDFs (Sets 1–7, cards 01–12).
 */
export const ALL_AUTHENTIC_TEIL3_IMAGE_PATHS: string[] = Array.from(
  { length: 7 },
  (_, sIdx) =>
    Array.from(
      { length: 12 },
      (__, cIdx) => `/assets/teil3/set${sIdx + 1}_${String(cIdx + 1).padStart(2, '0')}.png`
    )
).flat();

/**
 * Resolve an authentic PDF-extracted PNG path when available:
 * - Sets 1–7 use their exact 1:1 extracted card artwork from the uploaded PDFs.
 * - Sets 8–10 reuse exact matching authentic PDF artwork where applicable
 *   (e.g. Handy, Wasserflasche, Kalender, Uhr, Bus, Rucksack, etc.).
 */
export function getBildkarteImagePath(
  rawLabel: string,
  setNumber?: number,
  cardIndex?: number
): string | null {
  if (
    typeof setNumber === 'number' &&
    setNumber >= 1 &&
    setNumber <= 7 &&
    typeof cardIndex === 'number' &&
    cardIndex >= 0 &&
    cardIndex < 12
  ) {
    return `/assets/teil3/set${setNumber}_${String(cardIndex + 1).padStart(2, '0')}.png`;
  }

  const s = rawLabel.toLowerCase();

  // Direct label matches to authentic PDF cards (covers Sets 1–7 + shared cards in Sets 8–10)
  if (s.includes('bier') || s.includes('getränk')) return '/assets/teil3/set1_01.png';
  if (s.includes('kino')) return '/assets/teil3/set1_02.png';
  if (s.includes('blumen')) return '/assets/teil3/set1_03.png';
  if (s.includes('waschmaschine')) return '/assets/teil3/set1_05.png';
  if (s.includes('messer')) return '/assets/teil3/set1_06.png';
  if (s.includes('mais')) return '/assets/teil3/set1_07.png';
  if (s.includes('kleid')) return '/assets/teil3/set1_08.png';
  if (s.includes('zebra')) return '/assets/teil3/set1_09.png';
  if (s.includes('radio')) return '/assets/teil3/set1_10.png';
  if (s.includes('hafen') || s.includes('schiff')) return '/assets/teil3/set1_11.png';
  if (s.includes('spiegel')) return '/assets/teil3/set1_12.png';
  if (s.includes('sonne')) return '/assets/teil3/set1_04.png';

  if (s.includes('wlan') || s.includes('e-mail')) return '/assets/teil3/set7_12.png';
  if (s.includes('laptop')) return '/assets/teil3/set2_01.png';
  if (s.includes('kaffeetasse') || s.includes('pause / kaffee') || s.includes('tasse tee'))
    return '/assets/teil3/set2_02.png';
  if (s.includes('banan')) return '/assets/teil3/set2_03.png';
  if (s.includes('haus')) return '/assets/teil3/set2_04.png';
  if (s.includes('telefon')) return '/assets/teil3/set2_05.png';
  if (s.includes('auto')) return '/assets/teil3/set2_06.png';
  if (s.includes('milch')) return '/assets/teil3/set2_07.png';
  if (s.includes('tasche') && !s.includes('taschenuhr')) return '/assets/teil3/set2_08.png';
  if (s.includes('bleistift')) return '/assets/teil3/set2_09.png';

  if (s.includes('fußball')) return '/assets/teil3/set3_01.png';
  if (s.includes('bushaltestelle') || (s.includes('bus') && !s.includes('fluss')))
    return '/assets/teil3/set3_02.png';
  if (s.includes('socken')) return '/assets/teil3/set3_03.png';
  if (s.includes('taschenuhr')) return '/assets/teil3/set6_12.png';
  if (s.includes('uhr')) return '/assets/teil3/set3_04.png';
  if (s.includes('bett')) return '/assets/teil3/set3_05.png';
  if (s.includes('vogel')) return '/assets/teil3/set3_06.png';
  if (s.includes('weintrauben')) return '/assets/teil3/set3_07.png';
  if (s.includes('baum im wind')) return '/assets/teil3/set3_08.png';
  if (s.includes('löwe')) return '/assets/teil3/set3_09.png';
  if (s.includes('toilette')) return '/assets/teil3/set3_10.png';
  if (s.includes('berge')) return '/assets/teil3/set3_11.png';

  if (s.includes('smartphone') || s.includes('handy')) return '/assets/teil3/set4_01.png';
  if (s.includes('zitrone') || s.includes('eis &')) return '/assets/teil3/set4_02.png';
  if (s.includes('äpfel') || s.includes('obst')) return '/assets/teil3/set4_03.png';
  if (s.includes('schreibtisch')) return '/assets/teil3/set4_04.png';
  if (s.includes('turnschuhe')) return '/assets/teil3/set4_05.png';
  if (s.includes('fahrrad mit korb') || s.includes('fahrradweg'))
    return '/assets/teil3/set4_06.png';
  if (s.includes('fahrrad')) return '/assets/teil3/set7_07.png';
  if (s.includes('rock')) return '/assets/teil3/set4_08.png';
  if (s.includes('ente')) return '/assets/teil3/set4_09.png';
  if (s.includes('toaster')) return '/assets/teil3/set4_10.png';
  if (s.includes('fluss')) return '/assets/teil3/set4_11.png';
  if (s.includes('glühbirne')) return '/assets/teil3/set4_12.png';

  if (s.includes('flughafen')) return '/assets/teil3/set5_01.png';
  if (s.includes('halskette')) return '/assets/teil3/set5_02.png';
  if (s.includes('gürtel')) return '/assets/teil3/set5_03.png';
  if (s.includes('vorhang')) return '/assets/teil3/set5_04.png';
  if (s.includes('arzt')) return '/assets/teil3/set5_05.png';
  if (s.includes('steak') || s.includes('fleisch')) return '/assets/teil3/set5_06.png';
  if (s.includes('brötchen')) return '/assets/teil3/set5_07.png';
  if (s.includes('flaschen') && !s.includes('wasserflasche') && !s.includes('öffner'))
    return '/assets/teil3/set5_08.png';
  if (s.includes('münzen') || s.includes('geld')) return '/assets/teil3/set5_09.png';
  if (s.includes('kalender')) return '/assets/teil3/set5_10.png';
  if (s.includes('verboten')) return '/assets/teil3/set5_11.png';
  if (s.includes('bahnhof')) return '/assets/teil3/set5_12.png';

  if (s.includes('eiswaffel')) return '/assets/teil3/set6_01.png';
  if (s.includes('mütze') || s.includes('cap')) return '/assets/teil3/set6_02.png';
  if (s.includes('kuh')) return '/assets/teil3/set6_03.png';
  if (s.includes('backofen') || s.includes('herd')) return '/assets/teil3/set6_04.png';
  if (s.includes('post') || s.includes('briefumschlag')) return '/assets/teil3/set6_05.png';
  if (s.includes('klassenzimmer')) return '/assets/teil3/set6_06.png';
  if (s.includes('gitarrenheft') || s.includes('cd')) return '/assets/teil3/set6_07.png';
  if (s.includes('buch / heft') || s.includes('wörterbuch')) return '/assets/teil3/set6_08.png';
  if (s.includes('kellner') || s.includes('flaschenöffner')) return '/assets/teil3/set6_09.png';
  if (s.includes('stuhl')) return '/assets/teil3/set6_11.png';

  if (s.includes('tomate')) return '/assets/teil3/set7_01.png';
  if (s.includes('baum')) return '/assets/teil3/set7_02.png';
  if (s.includes('schal')) return '/assets/teil3/set7_03.png';
  if (s.includes('löffel')) return '/assets/teil3/set7_04.png';
  if (s.includes('handtücher')) return '/assets/teil3/set7_05.png';
  if (s.includes('katze')) return '/assets/teil3/set7_06.png';
  if (s.includes('buch')) return '/assets/teil3/set7_08.png';
  if (s.includes('wasserflasche')) return '/assets/teil3/set7_09.png';
  if (s.includes('fernseher')) return '/assets/teil3/set7_10.png';
  if (s.includes('rucksack')) return '/assets/teil3/set7_11.png';

  return null;
}

const INK = '#181c22';
const WHITE = '#ffffff';
const LIGHT = '#edf0f3';
const MID = '#c4c9d0';
const DARK = '#7c838d';
const CHARCOAL = '#424852';

/**
 * Hand-inked grayscale vector illustrations for Sets 8–10 cards that do not
 * have scanned originals in the uploaded PDFs, styled to match the Goethe
 * Start Deutsch 1 Teil 3 visual language (organic line weight, multi-tone grays,
 * highlights, shadows, and 3D perspective).
 */
export function getBildkarteShapes(rawLabel: string): BildkarteShape[] {
  const s = rawLabel.toLowerCase();

  // Set 8 #1: Regenschirm (Open umbrella with striped canopy, ribs, curved handle & raindrop accents)
  if (s.includes('regenschirm')) {
    return [
      { type: 'ellipse', cx: 60, cy: 96, rx: 28, ry: 4.5, fill: CHARCOAL, sw: 0 },
      { type: 'line', x1: 60, y1: 19, x2: 60, y2: 26, stroke: INK, sw: 2.5 },
      // Canopy left, center, right panels
      { type: 'path', d: 'M20,56 C22,33 40,24 60,24 C80,24 98,33 100,56 C92,52 84,52 78,56 C70,52 64,52 60,56 C56,52 50,52 42,56 C36,52 28,52 20,56 Z', fill: MID, stroke: INK, sw: 2.3 },
      { type: 'path', d: 'M42,56 C44,35 51,25 60,24 C69,25 76,35 78,56 C71,52 65,52 60,56 C55,52 49,52 42,56 Z', fill: LIGHT, stroke: INK, sw: 1.8 },
      { type: 'path', d: 'M60,24 L60,56', stroke: INK, sw: 1.6 },
      { type: 'path', d: 'M60,24 C45,30 34,42 30,54', stroke: INK, sw: 1.3 },
      { type: 'path', d: 'M60,24 C75,30 86,42 90,54', stroke: INK, sw: 1.3 },
      // Shaft & hooked J-handle
      { type: 'line', x1: 60, y1: 56, x2: 60, y2: 86, stroke: INK, sw: 2.6 },
      { type: 'path', d: 'M60,84 L60,91 C60,97 50,97 50,90 C50,88 52,87 54,88', fill: 'none', stroke: INK, sw: 3.4 },
      // Raindrop strokes
      { type: 'line', x1: 24, y1: 24, x2: 20, y2: 32, stroke: DARK, sw: 1.5 },
      { type: 'line', x1: 96, y1: 22, x2: 92, y2: 30, stroke: DARK, sw: 1.5 },
      { type: 'line', x1: 86, y1: 18, x2: 83, y2: 24, stroke: DARK, sw: 1.5 },
    ];
  }

  // Set 8 #2: Brille (3D perspective eyeglasses on tabletop)
  if (s.includes('brille')) {
    return [
      { type: 'ellipse', cx: 60, cy: 84, rx: 36, ry: 5, fill: DARK, sw: 0 },
      // Temple arms going back
      { type: 'path', d: 'M24,54 L42,36 C44,34 48,35 48,39', fill: 'none', stroke: INK, sw: 2.6 },
      { type: 'path', d: 'M96,54 L80,36 C78,34 74,35 74,39', fill: 'none', stroke: INK, sw: 2.6 },
      // Left & Right thick frames + lenses
      { type: 'path', d: 'M20,52 C20,46 50,46 52,54 C52,66 46,74 35,74 C24,74 20,65 20,52 Z', fill: LIGHT, stroke: INK, sw: 3.2 },
      { type: 'path', d: 'M68,54 C70,46 100,46 100,52 C100,65 96,74 85,74 C74,74 68,66 68,54 Z', fill: LIGHT, stroke: INK, sw: 3.2 },
      // Nose bridge
      { type: 'path', d: 'M51,54 C55,49 65,49 69,54', fill: 'none', stroke: INK, sw: 3 },
      // Glint reflections
      { type: 'line', x1: 28, y1: 66, x2: 36, y2: 53, stroke: WHITE, sw: 2.4 },
      { type: 'line', x1: 35, y1: 68, x2: 41, y2: 58, stroke: WHITE, sw: 1.6 },
      { type: 'line', x1: 76, y1: 66, x2: 84, y2: 53, stroke: WHITE, sw: 2.4 },
      { type: 'line', x1: 83, y1: 68, x2: 89, y2: 58, stroke: WHITE, sw: 1.6 },
    ];
  }

  // Set 8 #3: Salzstreuer (Faceted glass salt shaker with metal perforated dome cap)
  if (s.includes('salzstreuer')) {
    return [
      { type: 'ellipse', cx: 60, cy: 93, rx: 22, ry: 5, fill: DARK, sw: 0 },
      // Glass body
      { type: 'path', d: 'M44,44 L76,44 L82,88 C82,92 38,92 38,88 Z', fill: LIGHT, stroke: INK, sw: 2.4 },
      // Salt inside lower half
      { type: 'path', d: 'M41,65 C49,62 71,68 79,64 L81,88 C81,91 39,91 39,88 Z', fill: WHITE, stroke: INK, sw: 1.5 },
      // Glass facets
      { type: 'line', x1: 52, y1: 45, x2: 49, y2: 88, stroke: MID, sw: 1.8 },
      { type: 'line', x1: 68, y1: 45, x2: 71, y2: 88, stroke: MID, sw: 1.8 },
      // Metal collar & dome cap
      { type: 'rect', x: 43, y: 36, w: 34, h: 9, rx: 2, fill: MID, stroke: INK, sw: 2 },
      { type: 'path', d: 'M43,36 C43,23 77,23 77,36 Z', fill: DARK, stroke: INK, sw: 2.2 },
      // Holes on cap
      { type: 'circle', cx: 52, cy: 30, r: 1.3, fill: INK },
      { type: 'circle', cx: 60, cy: 28, r: 1.3, fill: INK },
      { type: 'circle', cx: 68, cy: 30, r: 1.3, fill: INK },
      { type: 'circle', cx: 56, cy: 33, r: 1.2, fill: INK },
      { type: 'circle', cx: 64, cy: 33, r: 1.2, fill: INK },
      // Spilled salt dots on table
      { type: 'circle', cx: 28, cy: 91, r: 1.2, fill: WHITE, stroke: INK, sw: 0.8 },
      { type: 'circle', cx: 33, cy: 94, r: 1.1, fill: WHITE, stroke: INK, sw: 0.8 },
    ];
  }

  // Set 8 #4: Suppe / Schüssel (Steaming soup bowl on saucer with spoon)
  if (s.includes('suppe') || s.includes('schüssel')) {
    return [
      // Saucer
      { type: 'ellipse', cx: 60, cy: 84, rx: 40, ry: 10, fill: LIGHT, stroke: INK, sw: 2.2 },
      { type: 'ellipse', cx: 60, cy: 83, rx: 28, ry: 6, fill: MID, stroke: INK, sw: 1.2 },
      // Bowl exterior
      { type: 'path', d: 'M28,53 C28,78 42,84 60,84 C78,84 92,78 92,53 Z', fill: MID, stroke: INK, sw: 2.4 },
      // Bowl rim & soup inside
      { type: 'ellipse', cx: 60, cy: 53, rx: 32, ry: 9, fill: LIGHT, stroke: INK, sw: 2.2 },
      { type: 'ellipse', cx: 60, cy: 54, rx: 26, ry: 6.5, fill: DARK, stroke: INK, sw: 1.4 },
      // Spoon sticking out right
      { type: 'path', d: 'M69,55 L92,36 C95,34 98,37 95,40 L74,56', fill: LIGHT, stroke: INK, sw: 2 },
      // Steam waves
      { type: 'path', d: 'M46,42 C43,36 49,31 46,24', fill: 'none', stroke: DARK, sw: 1.8 },
      { type: 'path', d: 'M59,40 C56,33 62,28 59,20', fill: 'none', stroke: DARK, sw: 1.8 },
      { type: 'path', d: 'M71,42 C68,36 74,31 71,24', fill: 'none', stroke: DARK, sw: 1.8 },
    ];
  }

  // Set 8 #5: Zug / Fahrplan (Modern high-speed train on tracks in 3/4 view)
  if (s.includes('zug') || s.includes('fahrplan')) {
    return [
      // Track bed
      { type: 'path', d: 'M12,92 L95,74 L108,82 L26,105 Z', fill: CHARCOAL, stroke: INK, sw: 1.6 },
      { type: 'line', x1: 14, y1: 95, x2: 100, y2: 76, stroke: LIGHT, sw: 1.6 },
      // Train side body
      { type: 'path', d: 'M36,42 L104,35 L104,68 L44,86 Z', fill: LIGHT, stroke: INK, sw: 2.2 },
      // Nose / front cab
      { type: 'path', d: 'M20,76 C19,60 27,45 38,42 L48,46 L46,85 L23,86 C20,83 20,79 20,76 Z', fill: MID, stroke: INK, sw: 2.4 },
      // Windshield & stripe
      { type: 'path', d: 'M25,62 C27,53 33,48 41,47 L44,59 L25,64 Z', fill: CHARCOAL, stroke: INK, sw: 1.6 },
      { type: 'path', d: 'M46,66 L104,54 L104,60 L46,74 Z', fill: DARK, stroke: INK, sw: 1.2 },
      // Passenger windows
      { type: 'rect', x: 52, y: 47, w: 12, h: 10, rx: 1.5, fill: CHARCOAL, stroke: INK, sw: 1.4 },
      { type: 'rect', x: 68, y: 45, w: 12, h: 10, rx: 1.4, fill: CHARCOAL, stroke: INK, sw: 1.4 },
      { type: 'rect', x: 84, y: 43, w: 12, h: 10, rx: 1.4, fill: CHARCOAL, stroke: INK, sw: 1.4 },
      // Headlights
      { type: 'circle', cx: 28, cy: 74, r: 2.4, fill: WHITE, stroke: INK, sw: 1.2 },
      { type: 'circle', cx: 38, cy: 76, r: 2.4, fill: WHITE, stroke: INK, sw: 1.2 },
    ];
  }

  // Set 8 #6 & Set 9 #10: Kuchen / Dessert (Cake on stand with frosting, cherry, and cake slice)
  if (s.includes('kuchen') || s.includes('dessert')) {
    return [
      // Pedestal stand
      { type: 'ellipse', cx: 60, cy: 93, rx: 22, ry: 4.5, fill: MID, stroke: INK, sw: 1.8 },
      { type: 'rect', x: 55, y: 80, w: 10, h: 13, fill: MID, stroke: INK, sw: 1.8 },
      { type: 'ellipse', cx: 60, cy: 79, rx: 36, ry: 8, fill: LIGHT, stroke: INK, sw: 2.2 },
      // Cake cylinder
      { type: 'path', d: 'M32,48 L32,74 C32,81 88,81 88,74 L88,48 Z', fill: MID, stroke: INK, sw: 2.2 },
      // Cake filling stripe
      { type: 'path', d: 'M32,62 C44,67 76,67 88,62', fill: 'none', stroke: INK, sw: 2 },
      // Frosting top & drips
      { type: 'path', d: 'M31,48 C31,41 89,41 89,48 C89,54 83,58 79,53 C75,58 68,58 65,53 C60,59 53,58 49,53 C45,58 37,57 31,48 Z', fill: WHITE, stroke: INK, sw: 2 },
      // Whipped cream & cherry
      { type: 'circle', cx: 60, cy: 39, r: 5.5, fill: LIGHT, stroke: INK, sw: 1.8 },
      { type: 'circle', cx: 60, cy: 31, r: 4, fill: CHARCOAL, stroke: INK, sw: 1.6 },
      { type: 'path', d: 'M61,28 C64,22 68,20 71,21', fill: 'none', stroke: INK, sw: 1.5 },
    ];
  }

  // Set 8 #7: Wecker (Classic twin-bell alarm clock)
  if (s.includes('wecker')) {
    return [
      // Feet
      { type: 'line', x1: 42, y1: 82, x2: 36, y2: 92, stroke: INK, sw: 3.4 },
      { type: 'line', x1: 78, y1: 82, x2: 84, y2: 92, stroke: INK, sw: 3.4 },
      // Twin bells & hammer
      { type: 'path', d: 'M31,38 C26,28 38,20 46,27 Z', fill: MID, stroke: INK, sw: 2.2 },
      { type: 'path', d: 'M89,38 C94,28 82,20 74,27 Z', fill: MID, stroke: INK, sw: 2.2 },
      { type: 'line', x1: 60, y1: 24, x2: 60, y2: 34, stroke: INK, sw: 2.4 },
      { type: 'circle', cx: 60, cy: 23, r: 3, fill: DARK, stroke: INK, sw: 1.6 },
      // Clock body & dial
      { type: 'circle', cx: 60, cy: 60, r: 27, fill: DARK, stroke: INK, sw: 2.4 },
      { type: 'circle', cx: 60, cy: 60, r: 22, fill: WHITE, stroke: INK, sw: 1.8 },
      // Hands & ticks
      { type: 'line', x1: 60, y1: 41, x2: 60, y2: 44, stroke: INK, sw: 1.6 },
      { type: 'line', x1: 60, y1: 76, x2: 60, y2: 79, stroke: INK, sw: 1.6 },
      { type: 'line', x1: 41, y1: 60, x2: 44, y2: 60, stroke: INK, sw: 1.6 },
      { type: 'line', x1: 76, y1: 60, x2: 79, y2: 60, stroke: INK, sw: 1.6 },
      { type: 'line', x1: 60, y1: 60, x2: 60, y2: 47, stroke: INK, sw: 2.6 },
      { type: 'line', x1: 60, y1: 60, x2: 71, y2: 53, stroke: INK, sw: 2.2 },
      { type: 'circle', cx: 60, cy: 60, r: 2.2, fill: INK },
      // Ringing lines
      { type: 'path', d: 'M24,26 C21,29 21,34 24,38', fill: 'none', stroke: INK, sw: 1.6 },
      { type: 'path', d: 'M96,26 C99,29 99,34 96,38', fill: 'none', stroke: INK, sw: 1.6 },
    ];
  }

  // Set 8 #8: Kamera (Detailed camera with protruding lens, viewfinder, flash & grip)
  if (s.includes('kamera')) {
    return [
      { type: 'ellipse', cx: 60, cy: 87, rx: 34, ry: 5, fill: CHARCOAL, sw: 0 },
      // Top prism / flash & shutter button
      { type: 'path', d: 'M42,38 L47,29 L73,29 L78,38 Z', fill: MID, stroke: INK, sw: 2 },
      { type: 'rect', x: 52, y: 31, w: 16, h: 5, fill: LIGHT, stroke: INK, sw: 1.2 },
      { type: 'rect', x: 29, y: 33, w: 9, h: 5, rx: 1, fill: DARK, stroke: INK, sw: 1.6 },
      // Main camera body
      { type: 'rect', x: 22, y: 38, w: 76, h: 46, rx: 6, fill: MID, stroke: INK, sw: 2.4 },
      { type: 'rect', x: 22, y: 49, w: 76, h: 28, fill: CHARCOAL, stroke: INK, sw: 1.6 },
      // Viewfinder window
      { type: 'rect', x: 80, y: 41, w: 12, h: 6, rx: 1, fill: LIGHT, stroke: INK, sw: 1.4 },
      // Protruding lens
      { type: 'circle', cx: 58, cy: 62, r: 19, fill: LIGHT, stroke: INK, sw: 2.4 },
      { type: 'circle', cx: 58, cy: 62, r: 14, fill: DARK, stroke: INK, sw: 1.8 },
      { type: 'circle', cx: 58, cy: 62, r: 9, fill: INK, stroke: LIGHT, sw: 1.2 },
      { type: 'circle', cx: 54, cy: 58, r: 2.6, fill: WHITE },
    ];
  }

  // Set 8 #9: Jacke (Tailored jacket with collar, zipper, sleeves & pockets)
  if (s.includes('jacke')) {
    return [
      // Main jacket silhouette with sleeves
      { type: 'path', d: 'M44,24 L31,32 L18,68 L29,73 L38,47 L38,91 L82,91 L82,47 L91,73 L102,68 L89,32 L76,24 L60,29 Z', fill: MID, stroke: INK, sw: 2.3 },
      // Collar lapels
      { type: 'path', d: 'M44,24 L60,34 L76,24 L72,38 L60,41 L48,38 Z', fill: DARK, stroke: INK, sw: 1.8 },
      // Center zipper line
      { type: 'line', x1: 60, y1: 34, x2: 60, y2: 91, stroke: INK, sw: 2.2 },
      // Pockets
      { type: 'rect', x: 43, y: 65, w: 12, h: 14, rx: 1.5, fill: LIGHT, stroke: INK, sw: 1.6 },
      { type: 'rect', x: 65, y: 65, w: 12, h: 14, rx: 1.5, fill: LIGHT, stroke: INK, sw: 1.6 },
      // Cuffs & bottom hem
      { type: 'line', x1: 38, y1: 85, x2: 82, y2: 85, stroke: INK, sw: 1.5 },
    ];
  }

  // Set 8 #10: Paket (Isometric taped parcel box with shipping label)
  if (s.includes('paket')) {
    return [
      { type: 'ellipse', cx: 60, cy: 93, rx: 32, ry: 5, fill: CHARCOAL, sw: 0 },
      // Isometric faces: top, left, right
      { type: 'path', d: 'M24,42 L60,26 L96,42 L60,58 Z', fill: LIGHT, stroke: INK, sw: 2.2 },
      { type: 'path', d: 'M24,42 L60,58 L60,92 L24,76 Z', fill: MID, stroke: INK, sw: 2.2 },
      { type: 'path', d: 'M60,58 L96,42 L96,76 L60,92 Z', fill: DARK, stroke: INK, sw: 2.2 },
      // Packing tape stripe across top and down front
      { type: 'path', d: 'M40,35 L76,51 L81,49 L45,33 Z', fill: CHARCOAL, stroke: INK, sw: 1.2 },
      { type: 'path', d: 'M75,51 L82,48 L82,62 L75,65 Z', fill: CHARCOAL, stroke: INK, sw: 1.2 },
      // White address label on left face
      { type: 'path', d: 'M31,55 L52,65 L52,79 L31,69 Z', fill: WHITE, stroke: INK, sw: 1.4 },
      { type: 'line', x1: 35, y1: 61, x2: 48, y2: 67, stroke: INK, sw: 1.4 },
      { type: 'line', x1: 35, y1: 66, x2: 46, y2: 71, stroke: INK, sw: 1.4 },
    ];
  }

  // Set 8 #11: Einkaufswagen (3D supermarket shopping cart)
  if (s.includes('einkaufswagen')) {
    return [
      // Handle & rear frame
      { type: 'path', d: 'M20,34 L31,34 L42,74 L88,74', fill: 'none', stroke: INK, sw: 2.8 },
      { type: 'line', x1: 16, y1: 34, x2: 26, y2: 34, stroke: CHARCOAL, sw: 4.5 },
      // Wire basket
      { type: 'path', d: 'M34,42 L98,42 L89,68 L40,68 Z', fill: LIGHT, stroke: INK, sw: 2.2 },
      // Wire mesh bars
      { type: 'line', x1: 36, y1: 50, x2: 95, y2: 50, stroke: DARK, sw: 1.4 },
      { type: 'line', x1: 38, y1: 59, x2: 92, y2: 59, stroke: DARK, sw: 1.4 },
      { type: 'line', x1: 50, y1: 42, x2: 53, y2: 68, stroke: DARK, sw: 1.4 },
      { type: 'line', x1: 65, y1: 42, x2: 66, y2: 68, stroke: DARK, sw: 1.4 },
      { type: 'line', x1: 80, y1: 42, x2: 79, y2: 68, stroke: DARK, sw: 1.4 },
      // Lower chassis & wheels
      { type: 'line', x1: 42, y1: 74, x2: 38, y2: 84, stroke: INK, sw: 2.4 },
      { type: 'line', x1: 38, y1: 84, x2: 86, y2: 84, stroke: INK, sw: 2.4 },
      { type: 'circle', cx: 44, cy: 90, r: 5, fill: CHARCOAL, stroke: INK, sw: 2 },
      { type: 'circle', cx: 82, cy: 90, r: 5, fill: CHARCOAL, stroke: INK, sw: 2 },
    ];
  }

  // Set 8 #12: Tischlampe (Table lamp with conical shade, pull chain, glow & round base)
  if (s.includes('tischlampe') || s.includes('lampe')) {
    return [
      { type: 'ellipse', cx: 60, cy: 92, rx: 24, ry: 5, fill: DARK, sw: 0 },
      // Base & stem
      { type: 'ellipse', cx: 60, cy: 89, rx: 19, ry: 5, fill: MID, stroke: INK, sw: 2 },
      { type: 'rect', x: 57, y: 54, w: 6, h: 34, fill: CHARCOAL, stroke: INK, sw: 1.8 },
      // Pull chain
      { type: 'line', x1: 49, y1: 55, x2: 49, y2: 68, stroke: INK, sw: 1.4 },
      { type: 'circle', cx: 49, cy: 70, r: 2.2, fill: MID, stroke: INK, sw: 1.2 },
      // Lampshade
      { type: 'path', d: 'M42,26 L78,26 L90,54 L30,54 Z', fill: WHITE, stroke: INK, sw: 2.3 },
      { type: 'line', x1: 50, y1: 26, x2: 44, y2: 54, stroke: MID, sw: 1.4 },
      { type: 'line', x1: 60, y1: 26, x2: 60, y2: 54, stroke: MID, sw: 1.4 },
      { type: 'line', x1: 70, y1: 26, x2: 76, y2: 54, stroke: MID, sw: 1.4 },
      // Warm glow rays
      { type: 'line', x1: 23, y1: 40, x2: 17, y2: 40, stroke: INK, sw: 1.6 },
      { type: 'line', x1: 97, y1: 40, x2: 103, y2: 40, stroke: INK, sw: 1.6 },
      { type: 'line', x1: 35, y1: 61, x2: 29, y2: 67, stroke: DARK, sw: 1.5 },
      { type: 'line', x1: 85, y1: 61, x2: 91, y2: 67, stroke: DARK, sw: 1.5 },
    ];
  }

  // Set 9 #1: Speisekarte (Open two-page restaurant menu with cutlery emblem & itemized lines)
  if (s.includes('speisekarte')) {
    return [
      { type: 'path', d: 'M18,32 L60,36 L60,88 L18,84 Z', fill: MID, stroke: INK, sw: 2.2 },
      { type: 'path', d: 'M60,36 L102,32 L102,84 L60,88 Z', fill: LIGHT, stroke: INK, sw: 2.2 },
      // Left page lines
      { type: 'rect', x: 23, y: 37, w: 32, h: 43, fill: WHITE, stroke: INK, sw: 1.2 },
      { type: 'text', x: 39, y: 46, text: 'MENÜ', size: 6.8, bold: true, color: INK, align: 'center' },
      { type: 'line', x1: 27, y1: 53, x2: 51, y2: 54, stroke: INK, sw: 1.5 },
      { type: 'line', x1: 27, y1: 60, x2: 51, y2: 61, stroke: DARK, sw: 1.4 },
      { type: 'line', x1: 27, y1: 67, x2: 51, y2: 68, stroke: DARK, sw: 1.4 },
      { type: 'line', x1: 27, y1: 74, x2: 46, y2: 75, stroke: DARK, sw: 1.4 },
      // Right page prices
      { type: 'line', x1: 66, y1: 45, x2: 86, y2: 44, stroke: INK, sw: 1.5 },
      { type: 'text', x: 94, y: 46, text: '8€', size: 5.5, bold: true, color: INK, align: 'center' },
      { type: 'line', x1: 66, y1: 55, x2: 86, y2: 54, stroke: DARK, sw: 1.4 },
      { type: 'text', x: 94, y: 56, text: '5€', size: 5.5, bold: true, color: INK, align: 'center' },
      { type: 'line', x1: 66, y1: 65, x2: 86, y2: 64, stroke: DARK, sw: 1.4 },
      { type: 'text', x: 94, y: 66, text: '3€', size: 5.5, bold: true, color: INK, align: 'center' },
      { type: 'line', x1: 66, y1: 75, x2: 86, y2: 74, stroke: DARK, sw: 1.4 },
    ];
  }

  // Set 9 #2: Rechnung (Restaurant receipt with jagged edges, items & SUMME € + coin)
  if (s.includes('rechnung')) {
    return [
      { type: 'path', d: 'M34,22 L80,22 L80,86 L74,82 L68,87 L62,82 L56,87 L50,82 L44,87 L34,82 Z', fill: WHITE, stroke: INK, sw: 2.2 },
      { type: 'text', x: 57, y: 34, text: 'RECHNUNG', size: 6.5, bold: true, color: INK, align: 'center' },
      { type: 'line', x1: 40, y1: 40, x2: 74, y2: 40, stroke: INK, sw: 1.4 },
      { type: 'line', x1: 40, y1: 48, x2: 64, y2: 48, stroke: DARK, sw: 1.5 },
      { type: 'line', x1: 68, y1: 48, x2: 74, y2: 48, stroke: INK, sw: 1.5 },
      { type: 'line', x1: 40, y1: 55, x2: 64, y2: 55, stroke: DARK, sw: 1.5 },
      { type: 'line', x1: 68, y1: 55, x2: 74, y2: 55, stroke: INK, sw: 1.5 },
      { type: 'line', x1: 40, y1: 62, x2: 64, y2: 62, stroke: DARK, sw: 1.5 },
      { type: 'line', x1: 68, y1: 62, x2: 74, y2: 62, stroke: INK, sw: 1.5 },
      { type: 'line', x1: 40, y1: 69, x2: 74, y2: 69, stroke: INK, sw: 1.8 },
      { type: 'text', x: 57, y: 78, text: '14,50 €', size: 7.5, bold: true, color: INK, align: 'center' },
      { type: 'circle', cx: 84, cy: 84, r: 9.5, fill: MID, stroke: INK, sw: 2 },
      { type: 'text', x: 84, y: 87.5, text: '€', size: 9, bold: true, color: INK, align: 'center' },
    ];
  }

  // Set 9 #6: Salat (Bowl heaped with leafy lettuce, tomatoes & salad fork)
  if (s.includes('salat')) {
    return [
      { type: 'ellipse', cx: 60, cy: 88, rx: 32, ry: 6, fill: DARK, sw: 0 },
      // Leafy greens & tomatoes piling above rim
      { type: 'circle', cx: 43, cy: 49, r: 12, fill: MID, stroke: INK, sw: 1.9 },
      { type: 'circle', cx: 60, cy: 44, r: 13, fill: LIGHT, stroke: INK, sw: 1.9 },
      { type: 'circle', cx: 76, cy: 50, r: 11, fill: MID, stroke: INK, sw: 1.9 },
      { type: 'circle', cx: 52, cy: 52, r: 7, fill: DARK, stroke: INK, sw: 1.6 },
      { type: 'circle', cx: 70, cy: 53, r: 6.5, fill: CHARCOAL, stroke: INK, sw: 1.6 },
      // Salad bowl
      { type: 'path', d: 'M24,57 L96,57 C94,78 78,86 60,86 C42,86 26,78 24,57 Z', fill: WHITE, stroke: INK, sw: 2.3 },
      { type: 'path', d: 'M28,62 L92,62', stroke: MID, sw: 2 },
      // Wooden fork handle sticking up right
      { type: 'path', d: 'M74,47 L92,28 L96,32 L78,51', fill: MID, stroke: INK, sw: 1.8 },
    ];
  }

  // Set 9 #8: Taxi (3/4 German Taxi with roof TAXI sign, headlights & doors)
  if (s.includes('taxi')) {
    return [
      { type: 'ellipse', cx: 60, cy: 84, rx: 40, ry: 6, fill: CHARCOAL, sw: 0 },
      // Roof TAXI sign
      { type: 'rect', x: 47, y: 28, w: 26, h: 9, rx: 2, fill: WHITE, stroke: INK, sw: 2 },
      { type: 'text', x: 60, y: 35.2, text: 'TAXI', size: 6.5, bold: true, color: INK, align: 'center' },
      // Car roof & cabin
      { type: 'path', d: 'M34,53 L43,37 L77,37 L86,53 Z', fill: LIGHT, stroke: INK, sw: 2.2 },
      { type: 'path', d: 'M45,40 L59,40 L59,51 L38,51 Z', fill: CHARCOAL, stroke: INK, sw: 1.4 },
      { type: 'path', d: 'M62,40 L75,40 L82,51 L62,51 Z', fill: CHARCOAL, stroke: INK, sw: 1.4 },
      // Car body
      { type: 'path', d: 'M20,54 C20,51 96,51 98,55 L100,74 C100,77 20,77 20,74 Z', fill: MID, stroke: INK, sw: 2.3 },
      // Checker taxi stripe
      { type: 'rect', x: 24, y: 61, w: 72, h: 5, fill: WHITE, stroke: INK, sw: 1.2 },
      { type: 'rect', x: 30, y: 61, w: 8, h: 5, fill: INK },
      { type: 'rect', x: 46, y: 61, w: 8, h: 5, fill: INK },
      { type: 'rect', x: 62, y: 61, w: 8, h: 5, fill: INK },
      { type: 'rect', x: 78, y: 61, w: 8, h: 5, fill: INK },
      // Wheels
      { type: 'circle', cx: 36, cy: 77, r: 9.5, fill: CHARCOAL, stroke: INK, sw: 2.2 },
      { type: 'circle', cx: 36, cy: 77, r: 4.5, fill: LIGHT, stroke: INK, sw: 1.4 },
      { type: 'circle', cx: 84, cy: 77, r: 9.5, fill: CHARCOAL, stroke: INK, sw: 2.2 },
      { type: 'circle', cx: 84, cy: 77, r: 4.5, fill: LIGHT, stroke: INK, sw: 1.4 },
    ];
  }

  // Set 9 #9: Kaffeeautomat (Coffee vending machine with buttons & steaming cup)
  if (s.includes('kaffeeautomat') || s.includes('automat')) {
    return [
      { type: 'rect', x: 32, y: 22, w: 56, h: 72, rx: 4, fill: MID, stroke: INK, sw: 2.4 },
      { type: 'rect', x: 38, y: 28, w: 44, h: 16, rx: 2, fill: LIGHT, stroke: INK, sw: 1.6 },
      { type: 'text', x: 60, y: 39, text: 'KAFFEE', size: 7.5, bold: true, color: INK, align: 'center' },
      // Selection buttons
      { type: 'rect', x: 40, y: 48, w: 8, h: 6, fill: CHARCOAL, stroke: INK, sw: 1.2 },
      { type: 'rect', x: 51, y: 48, w: 8, h: 6, fill: CHARCOAL, stroke: INK, sw: 1.2 },
      { type: 'rect', x: 62, y: 48, w: 8, h: 6, fill: CHARCOAL, stroke: INK, sw: 1.2 },
      { type: 'circle', cx: 77, cy: 51, r: 3, fill: WHITE, stroke: INK, sw: 1.2 },
      // Dispensing recess & cup
      { type: 'rect', x: 41, y: 60, w: 38, h: 28, rx: 2, fill: CHARCOAL, stroke: INK, sw: 1.8 },
      { type: 'path', d: 'M53,72 L67,72 L65,86 L55,86 Z', fill: WHITE, stroke: INK, sw: 1.6 },
      { type: 'line', x1: 60, y1: 62, x2: 60, y2: 71, stroke: LIGHT, sw: 2 },
    ];
  }

  // Set 9 #12: Serviette (Neatly folded triangle napkin on dinner plate with fork)
  if (s.includes('serviette')) {
    return [
      { type: 'ellipse', cx: 64, cy: 76, rx: 32, ry: 14, fill: WHITE, stroke: INK, sw: 2.2 },
      { type: 'ellipse', cx: 64, cy: 76, rx: 23, ry: 9, fill: LIGHT, stroke: INK, sw: 1.2 },
      // Standing folded cloth napkin
      { type: 'path', d: 'M44,74 L63,31 L84,74 C70,79 58,79 44,74 Z', fill: MID, stroke: INK, sw: 2.2 },
      { type: 'path', d: 'M63,31 L63,77', stroke: INK, sw: 1.6 },
      // Fork beside plate
      { type: 'line', x1: 24, y1: 52, x2: 24, y2: 88, stroke: INK, sw: 2.6 },
      { type: 'line', x1: 20, y1: 42, x2: 20, y2: 53, stroke: INK, sw: 1.6 },
      { type: 'line', x1: 24, y1: 42, x2: 24, y2: 53, stroke: INK, sw: 1.6 },
      { type: 'line', x1: 28, y1: 42, x2: 28, y2: 53, stroke: INK, sw: 1.6 },
    ];
  }

  // Set 10 #1: Stadtplan (Folded accordion city map with roads, river & pin)
  if (s.includes('stadtplan')) {
    return [
      // 3 folded map panels
      { type: 'path', d: 'M20,34 L46,28 L46,84 L20,90 Z', fill: LIGHT, stroke: INK, sw: 2 },
      { type: 'path', d: 'M46,28 L74,34 L74,90 L46,84 Z', fill: WHITE, stroke: INK, sw: 2 },
      { type: 'path', d: 'M74,34 L100,28 L100,84 L74,90 Z', fill: LIGHT, stroke: INK, sw: 2 },
      // Streets & river curve
      { type: 'path', d: 'M24,62 C44,50 66,68 96,48', fill: 'none', stroke: DARK, sw: 3.5 },
      { type: 'line', x1: 26, y1: 44, x2: 96, y2: 72, stroke: INK, sw: 1.6 },
      { type: 'line', x1: 60, y1: 35, x2: 56, y2: 84, stroke: INK, sw: 1.6 },
      // Location pin
      { type: 'path', d: 'M60,55 C54,48 53,41 56,37 C58,34 62,34 64,37 C67,41 66,48 60,55 Z', fill: CHARCOAL, stroke: INK, sw: 1.8 },
      { type: 'circle', cx: 60, cy: 42, r: 2.3, fill: WHITE },
    ];
  }

  // Set 10 #4: Kugelschreiber (Diagonal ballpoint pen with clip & tip)
  if (s.includes('kugelschreiber')) {
    return [
      { type: 'path', d: 'M86,25 L94,33 L44,83 L36,75 Z', fill: MID, stroke: INK, sw: 2.2 },
      { type: 'path', d: 'M86,25 L92,19 L100,27 L94,33 Z', fill: CHARCOAL, stroke: INK, sw: 1.8 },
      { type: 'path', d: 'M36,75 L44,83 L28,91 Z', fill: LIGHT, stroke: INK, sw: 2 },
      { type: 'circle', cx: 27, cy: 92, r: 1.8, fill: INK },
      // Metal pocket clip
      { type: 'path', d: 'M81,28 L66,43', fill: 'none', stroke: INK, sw: 2.8 },
      { type: 'path', d: 'M32,94 C44,96 58,92 72,94', fill: 'none', stroke: INK, sw: 1.6 },
    ];
  }

  // Set 10 #5: Testbogen (Exam sheet with TEST header, checkboxes & pen)
  if (s.includes('testbogen') || s.includes('test')) {
    return [
      { type: 'rect', x: 30, y: 22, w: 54, h: 72, rx: 2, fill: WHITE, stroke: INK, sw: 2.2 },
      { type: 'rect', x: 30, y: 22, w: 54, h: 12, fill: MID, stroke: INK, sw: 2 },
      { type: 'text', x: 57, y: 31, text: 'TEST A1', size: 6.5, bold: true, color: INK, align: 'center' },
      // Checkboxes + question lines
      { type: 'rect', x: 37, y: 42, w: 6, h: 6, fill: LIGHT, stroke: INK, sw: 1.3 },
      { type: 'line', x1: 47, y1: 45, x2: 76, y2: 45, stroke: INK, sw: 1.5 },
      { type: 'rect', x: 37, y: 54, w: 6, h: 6, fill: LIGHT, stroke: INK, sw: 1.3 },
      { type: 'line', x1: 47, y1: 57, x2: 76, y2: 57, stroke: INK, sw: 1.5 },
      { type: 'rect', x: 37, y: 66, w: 6, h: 6, fill: LIGHT, stroke: INK, sw: 1.3 },
      { type: 'line', x1: 47, y1: 69, x2: 70, y2: 69, stroke: INK, sw: 1.5 },
      // Pencil crossing bottom right
      { type: 'path', d: 'M94,54 L99,59 L74,88 L69,83 Z', fill: DARK, stroke: INK, sw: 1.6 },
    ];
  }

  // Set 10 #6: Bibliothek (Bookshelf filled with books & reading sign)
  if (s.includes('bibliothek')) {
    return [
      { type: 'rect', x: 24, y: 23, w: 72, h: 69, rx: 2, fill: MID, stroke: INK, sw: 2.3 },
      { type: 'rect', x: 29, y: 29, w: 62, h: 25, fill: WHITE, stroke: INK, sw: 1.6 },
      { type: 'rect', x: 29, y: 60, w: 62, h: 25, fill: WHITE, stroke: INK, sw: 1.6 },
      // Top shelf books
      { type: 'rect', x: 32, y: 32, w: 8, h: 22, fill: DARK, stroke: INK, sw: 1.4 },
      { type: 'rect', x: 41, y: 35, w: 7, h: 19, fill: LIGHT, stroke: INK, sw: 1.4 },
      { type: 'rect', x: 49, y: 31, w: 9, h: 23, fill: CHARCOAL, stroke: INK, sw: 1.4 },
      { type: 'rect', x: 59, y: 34, w: 7, h: 20, fill: MID, stroke: INK, sw: 1.4 },
      { type: 'path', d: 'M69,34 L77,32 L82,53 L74,54 Z', fill: DARK, stroke: INK, sw: 1.4 },
      // Bottom shelf books
      { type: 'rect', x: 32, y: 63, w: 9, h: 22, fill: CHARCOAL, stroke: INK, sw: 1.4 },
      { type: 'rect', x: 42, y: 66, w: 7, h: 19, fill: MID, stroke: INK, sw: 1.4 },
      { type: 'rect', x: 50, y: 64, w: 8, h: 21, fill: LIGHT, stroke: INK, sw: 1.4 },
      { type: 'rect', x: 75, y: 63, w: 12, h: 22, fill: DARK, stroke: INK, sw: 1.4 },
    ];
  }

  // Set 10 #8: Fahrkarte (Transit ticket with notched ends, barcode & FAHRKARTE)
  if (s.includes('fahrkarte')) {
    return [
      { type: 'path', d: 'M20,42 L100,42 L100,54 C95,54 95,64 100,64 L100,78 L20,78 L20,64 C25,64 25,54 20,54 Z', fill: WHITE, stroke: INK, sw: 2.3 },
      { type: 'rect', x: 25, y: 46, w: 70, h: 10, fill: MID, stroke: INK, sw: 1.2 },
      { type: 'text', x: 60, y: 53.5, text: 'FAHRKARTE', size: 7, bold: true, color: INK, align: 'center' },
      { type: 'line', x1: 76, y1: 42, x2: 76, y2: 78, stroke: DARK, sw: 1.4 },
      { type: 'line', x1: 30, y1: 64, x2: 68, y2: 64, stroke: INK, sw: 1.6 },
      { type: 'line', x1: 30, y1: 70, x2: 56, y2: 70, stroke: DARK, sw: 1.6 },
      // Barcode lines on stub
      { type: 'line', x1: 82, y1: 61, x2: 82, y2: 73, stroke: INK, sw: 2 },
      { type: 'line', x1: 86, y1: 61, x2: 86, y2: 73, stroke: INK, sw: 1.2 },
      { type: 'line', x1: 90, y1: 61, x2: 90, y2: 73, stroke: INK, sw: 2.2 },
      { type: 'line', x1: 94, y1: 61, x2: 94, y2: 73, stroke: INK, sw: 1.2 },
    ];
  }

  // Set 10 #9: Kopfhörer (Over-ear padded headphones with coiled cord)
  if (s.includes('kopfhörer') || s.includes('hörer')) {
    return [
      // Cushioned arch headband
      { type: 'path', d: 'M30,62 C30,30 90,30 90,62', fill: 'none', stroke: INK, sw: 5.5 },
      { type: 'path', d: 'M36,42 C46,27 74,27 84,42', fill: 'none', stroke: DARK, sw: 3.5 },
      // Left earcup
      { type: 'rect', x: 24, y: 56, w: 13, h: 25, rx: 6, fill: CHARCOAL, stroke: INK, sw: 2 },
      { type: 'rect', x: 35, y: 58, w: 6, h: 21, rx: 3, fill: MID, stroke: INK, sw: 1.5 },
      // Right earcup
      { type: 'rect', x: 83, y: 56, w: 13, h: 25, rx: 6, fill: CHARCOAL, stroke: INK, sw: 2 },
      { type: 'rect', x: 79, y: 58, w: 6, h: 21, rx: 3, fill: MID, stroke: INK, sw: 1.5 },
      // Cord
      { type: 'path', d: 'M30,81 C30,93 48,93 52,86 C56,80 68,94 82,91', fill: 'none', stroke: INK, sw: 2 },
    ];
  }

  // Set 10 #12: Tafel (Classroom chalkboard with wooden tray, chalk & "Hallo!")
  if (s.includes('tafel')) {
    return [
      { type: 'rect', x: 22, y: 27, w: 76, h: 52, rx: 2, fill: MID, stroke: INK, sw: 2.2 },
      { type: 'rect', x: 27, y: 32, w: 66, h: 41, fill: CHARCOAL, stroke: INK, sw: 1.6 },
      { type: 'text', x: 60, y: 54, text: 'Hallo! A1', size: 9, bold: true, color: WHITE, align: 'center' },
      { type: 'line', x1: 37, y1: 63, x2: 83, y2: 63, stroke: LIGHT, sw: 1.4 },
      // Chalk ledge + eraser + chalk stick
      { type: 'rect', x: 20, y: 78, w: 80, h: 5, fill: LIGHT, stroke: INK, sw: 2 },
      { type: 'rect', x: 34, y: 73, w: 14, h: 5, fill: MID, stroke: INK, sw: 1.4 },
      { type: 'rect', x: 70, y: 75, w: 10, h: 3, fill: WHITE, stroke: INK, sw: 1.2 },
    ];
  }

  // Set 11+: Schlüssel (Brass-style classic key on metal ring)
  if (s.includes('schlüssel')) {
    return [
      { type: 'ellipse', cx: 60, cy: 90, rx: 32, ry: 5, fill: DARK, sw: 0 },
      { type: 'circle', cx: 34, cy: 48, r: 12, fill: 'none', stroke: INK, sw: 3 },
      { type: 'circle', cx: 48, cy: 52, r: 14, fill: MID, stroke: INK, sw: 2.3 },
      { type: 'circle', cx: 48, cy: 52, r: 5.5, fill: LIGHT, stroke: INK, sw: 1.6 },
      { type: 'path', d: 'M61,48 L96,48 L96,57 L90,57 L90,66 L83,66 L83,57 L77,57 L77,64 L71,64 L71,57 L61,57 Z', fill: LIGHT, stroke: INK, sw: 2.2 },
      { type: 'line', x1: 63, y1: 52, x2: 92, y2: 52, stroke: DARK, sw: 1.4 },
    ];
  }

  // Set 11+: Koffer (Hardshell travel suitcase with handle, straps & wheels)
  if (s.includes('koffer')) {
    return [
      { type: 'ellipse', cx: 60, cy: 94, rx: 30, ry: 4.5, fill: CHARCOAL, sw: 0 },
      // Telescoping handle
      { type: 'path', d: 'M48,34 L48,20 L72,20 L72,34', fill: 'none', stroke: INK, sw: 2.6 },
      { type: 'rect', x: 45, y: 18, w: 30, h: 5, rx: 2, fill: CHARCOAL, stroke: INK, sw: 1.6 },
      // Suitcase shell
      { type: 'rect', x: 32, y: 34, w: 56, h: 54, rx: 6, fill: MID, stroke: INK, sw: 2.4 },
      { type: 'rect', x: 38, y: 40, w: 44, h: 42, rx: 3, fill: LIGHT, stroke: INK, sw: 1.6 },
      // Vertical ribs & travel tag
      { type: 'line', x1: 48, y1: 40, x2: 48, y2: 82, stroke: DARK, sw: 1.6 },
      { type: 'line', x1: 60, y1: 40, x2: 60, y2: 82, stroke: DARK, sw: 1.6 },
      { type: 'line', x1: 72, y1: 40, x2: 72, y2: 82, stroke: DARK, sw: 1.6 },
      // Wheels
      { type: 'circle', cx: 40, cy: 90, r: 4, fill: CHARCOAL, stroke: INK, sw: 1.6 },
      { type: 'circle', cx: 80, cy: 90, r: 4, fill: CHARCOAL, stroke: INK, sw: 1.6 },
    ];
  }

  // Set 11+: Zeitung (Folded morning newspaper with ZEITUNG masthead & photo box)
  if (s.includes('zeitung')) {
    return [
      { type: 'path', d: 'M24,30 L88,24 L94,82 L30,88 Z', fill: LIGHT, stroke: INK, sw: 2.2 },
      { type: 'path', d: 'M30,88 L94,82 L98,86 L34,92 Z', fill: MID, stroke: INK, sw: 1.8 },
      { type: 'text', x: 56, y: 39, text: 'ZEITUNG', size: 7.2, bold: true, color: INK, align: 'center' },
      { type: 'line', x1: 32, y1: 43, x2: 82, y2: 39, stroke: INK, sw: 1.8 },
      // Photo block + text columns
      { type: 'rect', x: 34, y: 48, w: 22, h: 18, fill: DARK, stroke: INK, sw: 1.5 },
      { type: 'line', x1: 60, y1: 48, x2: 82, y2: 46, stroke: INK, sw: 1.5 },
      { type: 'line', x1: 60, y1: 54, x2: 82, y2: 52, stroke: DARK, sw: 1.4 },
      { type: 'line', x1: 60, y1: 60, x2: 82, y2: 58, stroke: DARK, sw: 1.4 },
      { type: 'line', x1: 34, y1: 72, x2: 84, y2: 68, stroke: DARK, sw: 1.5 },
      { type: 'line', x1: 35, y1: 78, x2: 78, y2: 74, stroke: DARK, sw: 1.5 },
    ];
  }

  // Set 11+: Apotheke / Tabletten (Medicine box with cross emblem & blister pack)
  if (s.includes('apotheke') || s.includes('tabletten') || s.includes('medizin')) {
    return [
      { type: 'ellipse', cx: 60, cy: 90, rx: 34, ry: 5, fill: DARK, sw: 0 },
      // Medicine bottle / box
      { type: 'rect', x: 24, y: 34, w: 40, h: 52, rx: 3, fill: WHITE, stroke: INK, sw: 2.3 },
      { type: 'rect', x: 24, y: 34, w: 40, h: 12, fill: MID, stroke: INK, sw: 1.8 },
      // Cross symbol
      { type: 'rect', x: 40, y: 54, w: 8, h: 22, fill: CHARCOAL, stroke: INK, sw: 1.2 },
      { type: 'rect', x: 33, y: 61, w: 22, h: 8, fill: CHARCOAL, stroke: INK, sw: 1.2 },
      // Blister pack of pills beside box
      { type: 'rect', x: 70, y: 46, w: 26, h: 40, rx: 3, fill: LIGHT, stroke: INK, sw: 2 },
      { type: 'circle', cx: 78, cy: 56, r: 3.6, fill: WHITE, stroke: INK, sw: 1.4 },
      { type: 'circle', cx: 88, cy: 56, r: 3.6, fill: WHITE, stroke: INK, sw: 1.4 },
      { type: 'circle', cx: 78, cy: 66, r: 3.6, fill: WHITE, stroke: INK, sw: 1.4 },
      { type: 'circle', cx: 88, cy: 66, r: 3.6, fill: WHITE, stroke: INK, sw: 1.4 },
      { type: 'circle', cx: 78, cy: 76, r: 3.6, fill: WHITE, stroke: INK, sw: 1.4 },
      { type: 'circle', cx: 88, cy: 76, r: 3.6, fill: WHITE, stroke: INK, sw: 1.4 },
    ];
  }

  // Set 11+: Hund (Sitting dog silhouette with collar, floppy ear & tail)
  if (s.includes('hund')) {
    return [
      { type: 'ellipse', cx: 62, cy: 90, rx: 30, ry: 5, fill: DARK, sw: 0 },
      // Tail
      { type: 'path', d: 'M80,76 C94,72 96,58 90,52', fill: 'none', stroke: INK, sw: 3.4 },
      // Body & hind leg
      { type: 'path', d: 'M42,54 C42,68 42,84 44,88 L54,88 L56,68 L68,72 L68,88 L82,88 C86,74 78,56 64,52 Z', fill: MID, stroke: INK, sw: 2.3 },
      // Head, snout & floppy ear
      { type: 'circle', cx: 42, cy: 40, r: 14, fill: LIGHT, stroke: INK, sw: 2.3 },
      { type: 'path', d: 'M29,40 L20,44 C19,48 22,52 29,51 L38,49', fill: LIGHT, stroke: INK, sw: 2 },
      { type: 'circle', cx: 21, cy: 44, r: 2.5, fill: INK },
      { type: 'circle', cx: 38, cy: 37, r: 2, fill: INK },
      { type: 'path', d: 'M47,33 C55,34 56,50 49,54 C45,54 44,44 47,33 Z', fill: CHARCOAL, stroke: INK, sw: 1.8 },
      // Collar
      { type: 'path', d: 'M37,53 L58,56', fill: 'none', stroke: CHARCOAL, sw: 4 },
    ];
  }

  // Set 11+: Fisch (Whole plated fish with fins, scales & lemon slice)
  if (s.includes('fisch')) {
    return [
      { type: 'ellipse', cx: 60, cy: 64, rx: 42, ry: 22, fill: WHITE, stroke: INK, sw: 2.2 },
      { type: 'ellipse', cx: 60, cy: 64, rx: 34, ry: 16, fill: LIGHT, stroke: INK, sw: 1.2 },
      // Tail fin
      { type: 'path', d: 'M80,62 L95,52 L92,62 L95,72 Z', fill: DARK, stroke: INK, sw: 2 },
      // Fish body
      { type: 'path', d: 'M26,62 C36,48 64,46 82,62 C64,78 36,76 26,62 Z', fill: MID, stroke: INK, sw: 2.3 },
      // Gill & eye
      { type: 'path', d: 'M42,52 C46,58 46,66 42,72', fill: 'none', stroke: INK, sw: 1.8 },
      { type: 'circle', cx: 35, cy: 59, r: 2.2, fill: INK },
      // Scale arcs
      { type: 'path', d: 'M54,56 C57,60 57,64 54,68', fill: 'none', stroke: INK, sw: 1.3 },
      { type: 'path', d: 'M64,56 C67,60 67,64 64,68', fill: 'none', stroke: INK, sw: 1.3 },
    ];
  }

  // Set 11+: Käse (Wedge of Swiss cheese with circular holes)
  if (s.includes('käse')) {
    return [
      { type: 'ellipse', cx: 60, cy: 86, rx: 36, ry: 6, fill: DARK, sw: 0 },
      // Top face
      { type: 'path', d: 'M24,52 L74,34 L96,56 L24,56 Z', fill: LIGHT, stroke: INK, sw: 2.2 },
      // Front wedge face
      { type: 'path', d: 'M24,52 L96,56 L96,80 L24,80 Z', fill: MID, stroke: INK, sw: 2.3 },
      // Holes
      { type: 'circle', cx: 42, cy: 66, r: 5.5, fill: WHITE, stroke: INK, sw: 1.6 },
      { type: 'circle', cx: 62, cy: 70, r: 4.2, fill: WHITE, stroke: INK, sw: 1.6 },
      { type: 'circle', cx: 79, cy: 63, r: 5, fill: WHITE, stroke: INK, sw: 1.6 },
      { type: 'circle', cx: 56, cy: 48, r: 3.4, fill: MID, stroke: INK, sw: 1.3 },
      { type: 'circle', cx: 74, cy: 49, r: 3, fill: MID, stroke: INK, sw: 1.3 },
    ];
  }

  // Set 11+: Gitarre (Acoustic guitar tilted with soundhole & fretboard)
  if (s.includes('gitarre') && !s.includes('heft')) {
    return [
      // Body
      { type: 'circle', cx: 46, cy: 74, r: 19, fill: MID, stroke: INK, sw: 2.3 },
      { type: 'circle', cx: 56, cy: 56, r: 13.5, fill: MID, stroke: INK, sw: 2.3 },
      // Soundhole & bridge
      { type: 'circle', cx: 53, cy: 61, r: 6.5, fill: CHARCOAL, stroke: INK, sw: 1.8 },
      { type: 'rect', x: 38, y: 74, w: 14, h: 4, rx: 1, fill: INK },
      // Neck & headstock
      { type: 'path', d: 'M62,46 L86,22 L91,27 L67,51 Z', fill: DARK, stroke: INK, sw: 2 },
      { type: 'path', d: 'M85,21 L94,14 L100,20 L92,28 Z', fill: CHARCOAL, stroke: INK, sw: 1.8 },
      // Strings
      { type: 'line', x1: 45, y1: 74, x2: 88, y2: 24, stroke: WHITE, sw: 1.1 },
      { type: 'line', x1: 48, y1: 76, x2: 90, y2: 26, stroke: WHITE, sw: 1.1 },
    ];
  }

  // Set 11+: Schwimmbad (Swimming pool lanes with ladder & water ripples)
  if (s.includes('schwimmbad') || s.includes('schwim')) {
    return [
      // Pool basin
      { type: 'path', d: 'M18,50 L102,50 L96,86 L24,86 Z', fill: LIGHT, stroke: INK, sw: 2.3 },
      { type: 'path', d: 'M24,56 L96,56 L92,82 L28,82 Z', fill: MID, stroke: INK, sw: 1.5 },
      // Wave lines
      { type: 'path', d: 'M32,64 C40,60 48,68 56,64 C64,60 72,68 88,64', fill: 'none', stroke: INK, sw: 1.7 },
      { type: 'path', d: 'M32,74 C40,70 48,78 56,74 C64,70 72,78 88,74', fill: 'none', stroke: INK, sw: 1.7 },
      // Chrome pool ladder
      { type: 'path', d: 'M34,54 L34,34 C34,29 41,29 41,34 L41,54', fill: 'none', stroke: INK, sw: 2.6 },
      { type: 'path', d: 'M48,54 L48,34 C48,29 55,29 55,34 L55,54', fill: 'none', stroke: INK, sw: 2.6 },
      { type: 'line', x1: 34, y1: 42, x2: 48, y2: 42, stroke: INK, sw: 2 },
      { type: 'line', x1: 34, y1: 49, x2: 48, y2: 49, stroke: INK, sw: 2 },
    ];
  }

  // Set 11+: Reisepass / Ausweis (Passport booklet with emblem & PASS label)
  if (s.includes('reisepass') || s.includes('ausweis') || s.includes('pass')) {
    return [
      { type: 'ellipse', cx: 60, cy: 91, rx: 28, ry: 4.5, fill: DARK, sw: 0 },
      { type: 'rect', x: 35, y: 24, w: 50, h: 64, rx: 4, fill: CHARCOAL, stroke: INK, sw: 2.4 },
      { type: 'rect', x: 39, y: 28, w: 42, h: 56, rx: 2, fill: 'none', stroke: LIGHT, sw: 1.2 },
      { type: 'text', x: 60, y: 41, text: 'PASS', size: 8.5, bold: true, color: WHITE, align: 'center' },
      { type: 'circle', cx: 60, cy: 58, r: 10, fill: MID, stroke: WHITE, sw: 1.6 },
      { type: 'ellipse', cx: 60, cy: 58, rx: 5, ry: 10, fill: 'none', stroke: INK, sw: 1.2 },
      { type: 'line', x1: 50, y1: 58, x2: 70, y2: 58, stroke: INK, sw: 1.2 },
      { type: 'rect', x: 52, y: 74, w: 16, h: 5, rx: 1, fill: WHITE },
    ];
  }

  // Set 11+: Mülleimer (Pedal trash bin with lid & vertical ribs)
  if (s.includes('mülleimer') || s.includes('abfall')) {
    return [
      { type: 'ellipse', cx: 60, cy: 91, rx: 24, ry: 4.5, fill: CHARCOAL, sw: 0 },
      // Lid & handle
      { type: 'path', d: 'M52,25 L68,25 L68,30 L52,30 Z', fill: DARK, stroke: INK, sw: 1.8 },
      { type: 'path', d: 'M34,34 C34,29 86,29 86,34 L86,40 L34,40 Z', fill: MID, stroke: INK, sw: 2.2 },
      // Bin body
      { type: 'path', d: 'M38,40 L82,40 L76,88 L44,88 Z', fill: LIGHT, stroke: INK, sw: 2.3 },
      { type: 'line', x1: 50, y1: 45, x2: 52, y2: 83, stroke: DARK, sw: 1.8 },
      { type: 'line', x1: 60, y1: 45, x2: 60, y2: 83, stroke: DARK, sw: 1.8 },
      { type: 'line', x1: 70, y1: 45, x2: 68, y2: 83, stroke: DARK, sw: 1.8 },
      // Foot pedal
      { type: 'rect', x: 54, y: 86, w: 12, h: 4, rx: 1, fill: CHARCOAL, stroke: INK, sw: 1.4 },
    ];
  }

  // Set 11+: Konzertkarte / Eintrittskarte (Event ticket with star & KINO/KONZERT)
  if (s.includes('konzertkarte') || s.includes('eintrittskarte')) {
    return [
      { type: 'path', d: 'M20,40 L100,40 L100,52 C95,52 95,62 100,62 L100,76 L20,76 L20,62 C25,62 25,52 20,52 Z', fill: LIGHT, stroke: INK, sw: 2.3 },
      { type: 'rect', x: 25, y: 45, w: 48, h: 26, fill: WHITE, stroke: INK, sw: 1.3 },
      { type: 'text', x: 49, y: 56, text: 'TICKET', size: 7.5, bold: true, color: INK, align: 'center' },
      { type: 'text', x: 49, y: 66, text: '19:30 UHR', size: 5.8, bold: true, color: DARK, align: 'center' },
      { type: 'line', x1: 78, y1: 40, x2: 78, y2: 76, stroke: INK, sw: 1.5 },
      { type: 'circle', cx: 88, cy: 58, r: 5.5, fill: MID, stroke: INK, sw: 1.5 },
    ];
  }

  // Fallback framed symbol
  const parsed = parseBildkarteLabel(rawLabel);
  const shortTag = parsed.title.slice(0, 12);
  return [
    { type: 'rect', x: 28, y: 35, w: 64, h: 44, rx: 5, fill: LIGHT, stroke: INK, sw: 2.2 },
    { type: 'text', x: 60, y: 60, text: shortTag, size: 8.5, bold: true, color: INK, align: 'center' },
  ];
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderBildkarteSvgString(rawLabel: string): string {
  const shapes = getBildkarteShapes(rawLabel);
  const shapesMarkup = shapes
    .map((sh) => {
      switch (sh.type) {
        case 'rect':
          return `<rect x="${sh.x}" y="${sh.y}" width="${sh.w}" height="${sh.h}"${
            sh.rx ? ` rx="${sh.rx}"` : ''
          } fill="${sh.fill || 'none'}" stroke="${sh.stroke || 'none'}" stroke-width="${
            sh.sw || 1.5
          }" />`;
        case 'circle':
          return `<circle cx="${sh.cx}" cy="${sh.cy}" r="${sh.r}" fill="${
            sh.fill || 'none'
          }" stroke="${sh.stroke || 'none'}" stroke-width="${sh.sw || 1.5}" />`;
        case 'ellipse':
          return `<ellipse cx="${sh.cx}" cy="${sh.cy}" rx="${sh.rx}" ry="${sh.ry}" fill="${
            sh.fill || 'none'
          }" stroke="${sh.stroke || 'none'}" stroke-width="${sh.sw || 1.5}" />`;
        case 'line':
          return `<line x1="${sh.x1}" y1="${sh.y1}" x2="${sh.x2}" y2="${sh.y2}" stroke="${
            sh.stroke || INK
          }" stroke-width="${sh.sw || 1.8}" stroke-linecap="round" />`;
        case 'poly': {
          const ptsStr = sh.pts.map((p) => `${p[0]},${p[1]}`).join(' ');
          return sh.close
            ? `<polygon points="${ptsStr}" fill="${sh.fill || 'none'}" stroke="${
                sh.stroke || 'none'
              }" stroke-width="${sh.sw || 1.5}" stroke-linejoin="round" />`
            : `<polyline points="${ptsStr}" fill="none" stroke="${
                sh.stroke || INK
              }" stroke-width="${sh.sw || 1.5}" stroke-linejoin="round" />`;
        }
        case 'path':
          return `<path d="${sh.d}" fill="${sh.fill || 'none'}" stroke="${
            sh.stroke || 'none'
          }" stroke-width="${sh.sw || 1.8}" stroke-linecap="round" stroke-linejoin="round" />`;
        case 'text':
          return `<text x="${sh.x}" y="${sh.y}" font-family="Arial, Helvetica, sans-serif" font-size="${
            sh.size || 9
          }" font-weight="${sh.bold ? 'bold' : 'normal'}" fill="${
            sh.color || INK
          }" text-anchor="${sh.align === 'center' ? 'middle' : 'start'}">${escapeXml(
            sh.text
          )}</text>`;
      }
    })
    .join('');

  return `<svg viewBox="0 0 120 120" width="96" height="96" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeXml(
    rawLabel
  )}">
    <defs>
      <clipPath id="bkClip">
        <path d="${BILDKARTE_INK_FRAME_PATH}" />
      </clipPath>
    </defs>
    <g clip-path="url(#bkClip)">
      <rect x="8" y="8" width="104" height="68" fill="#f7f8f9" />
      <rect x="8" y="76" width="104" height="36" fill="#9ea4ac" />
      <line x1="8" y1="76" x2="112" y2="76" stroke="#262b33" stroke-width="1.6" />
      ${shapesMarkup}
    </g>
    <path d="${BILDKARTE_INK_FRAME_PATH}" fill="none" stroke="#23272e" stroke-width="5.2" stroke-linejoin="round" />
  </svg>`;
}
