import { jsPDF } from 'jspdf';
import { getBildkarteShapes, parseBildkarteLabel } from '../data/bildkarteArtwork';
import {
  extractTeil2ThemeBlocks,
  extractTeil3PictureCards,
  SPRECHEN_RUBRIC_ROWS,
  SPRECHEN_TEIL1_STICHWOERTER,
  SPRECHEN_TIMING,
} from '../data/sprechenSpec';
import { getCachedBildkarteDataUrl } from './teil3ImageCache';
import { AppExamSettings, ExamSet, ExportScope } from '../types/exam';

interface GoetheFooterMeta {
  versionCode: string;
  serial: string;
  centerNote: string;
}

export class PdfGenerator {
  private static readonly PAGE_WIDTH = 210;
  private static readonly PAGE_HEIGHT = 297;
  private static readonly MARGIN_LEFT = 15;
  private static readonly MARGIN_RIGHT = 195;
  private static readonly USABLE_WIDTH = 180;
  private static readonly BOTTOM_MARGIN = 278;

  private static drawTricolorBar(doc: jsPDF, y: number = 8): void {
    const segmentWidth = this.USABLE_WIDTH / 3;
    doc.setFillColor(0, 0, 0);
    doc.rect(this.MARGIN_LEFT, y, segmentWidth, 2, 'F');
    doc.setFillColor(221, 0, 0);
    doc.rect(this.MARGIN_LEFT + segmentWidth, y, segmentWidth, 2, 'F');
    doc.setFillColor(255, 206, 0);
    doc.rect(this.MARGIN_LEFT + segmentWidth * 2, y, segmentWidth, 2, 'F');
  }

  private static drawCornerMarks(doc: jsPDF): void {
    const size = 3.2;
    const inset = 6.5;
    doc.setFillColor(15, 23, 42);
    doc.rect(inset, inset, size, size, 'F');
    doc.rect(this.PAGE_WIDTH - inset - size, inset, size, size, 'F');
    doc.rect(inset, this.PAGE_HEIGHT - inset - size, size, size, 'F');
    doc.rect(this.PAGE_WIDTH - inset - size, this.PAGE_HEIGHT - inset - size, size, size, 'F');
  }

  private static drawDarkCardHeader(doc: jsPDF, y: number, title: string): number {
    const headerH = 7.5;
    doc.setFillColor(15, 23, 42);
    doc.rect(this.MARGIN_LEFT, y, this.USABLE_WIDTH, headerH, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.1);
    doc.setTextColor(255, 255, 255);
    doc.text(title, this.MARGIN_LEFT + 3.5, y + 5.1);
    return y + headerH;
  }

  private static addFooter(
    doc: jsPDF,
    pageNum: number,
    totalPages: number,
    serial: string,
    meta?: GoetheFooterMeta
  ): void {
    if (meta) {
      doc.setDrawColor(203, 213, 225);
      doc.setLineWidth(0.25);
      doc.line(this.MARGIN_LEFT, 281.5, this.MARGIN_RIGHT, 281.5);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.2);
      doc.setTextColor(100, 116, 139);
      doc.text(`${meta.versionCode} · ${meta.serial}`, this.MARGIN_LEFT, 286.2);

      doc.setFont('helvetica', 'italic');
      doc.text(meta.centerNote, 105, 286.2, { align: 'center' });

      doc.setFont('helvetica', 'bold');
      doc.setTextColor(51, 65, 85);
      doc.text(`Seite ${pageNum} von ${totalPages}`, this.MARGIN_RIGHT, 286.2, {
        align: 'right',
      });
      return;
    }

    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.2);
    doc.line(this.MARGIN_LEFT, 287, this.MARGIN_RIGHT, 287);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(148, 163, 184);
    doc.text(`GOETHE A1 PRÜFUNG (Start Deutsch 1) • ${serial}`, this.MARGIN_LEFT, 292);
    doc.text(`Seite ${pageNum} von ${totalPages}`, this.MARGIN_RIGHT - 18, 292);
  }

  private static hexToRgb(hex?: string): [number, number, number] {
    if (!hex || hex === 'none') return [255, 255, 255];
    const clean = hex.replace('#', '');
    if (clean.length !== 6) return [31, 41, 55];
    return [
      parseInt(clean.slice(0, 2), 16),
      parseInt(clean.slice(2, 4), 16),
      parseInt(clean.slice(4, 6), 16),
    ];
  }

  private static drawSvgPathPdf(
    doc: jsPDF,
    d: string,
    px: (x: number) => number,
    py: (y: number) => number,
    style: string
  ): void {
    const tokens = d.match(/[a-zA-Z]|[-+]?(?:\d*\.\d+|\d+)/g);
    if (!tokens || tokens.length === 0) return;

    const ops: Array<{ op: string; c: number[] }> = [];
    let i = 0;
    let cmd = '';
    let curX = 0;
    let curY = 0;
    let startX = 0;
    let startY = 0;

    const num = () => {
      const val = parseFloat(tokens[i] || '0');
      i++;
      return Number.isFinite(val) ? val : 0;
    };

    while (i < tokens.length) {
      if (/^[a-zA-Z]$/.test(tokens[i])) {
        cmd = tokens[i++];
        if (cmd === 'Z' || cmd === 'z') {
          ops.push({ op: 'h', c: [] });
          curX = startX;
          curY = startY;
          continue;
        }
      }

      if (cmd === 'M' || cmd === 'm') {
        const nx = num() + (cmd === 'm' ? curX : 0);
        const ny = num() + (cmd === 'm' ? curY : 0);
        curX = nx;
        curY = ny;
        startX = nx;
        startY = ny;
        ops.push({ op: 'm', c: [px(curX), py(curY)] });
        cmd = cmd === 'm' ? 'l' : 'L';
      } else if (cmd === 'L' || cmd === 'l') {
        const nx = num() + (cmd === 'l' ? curX : 0);
        const ny = num() + (cmd === 'l' ? curY : 0);
        curX = nx;
        curY = ny;
        ops.push({ op: 'l', c: [px(curX), py(curY)] });
      } else if (cmd === 'H' || cmd === 'h') {
        curX = num() + (cmd === 'h' ? curX : 0);
        ops.push({ op: 'l', c: [px(curX), py(curY)] });
      } else if (cmd === 'V' || cmd === 'v') {
        curY = num() + (cmd === 'v' ? curY : 0);
        ops.push({ op: 'l', c: [px(curX), py(curY)] });
      } else if (cmd === 'C' || cmd === 'c') {
        const rel = cmd === 'c';
        const x1 = num() + (rel ? curX : 0);
        const y1 = num() + (rel ? curY : 0);
        const x2 = num() + (rel ? curX : 0);
        const y2 = num() + (rel ? curY : 0);
        const x = num() + (rel ? curX : 0);
        const y = num() + (rel ? curY : 0);
        ops.push({
          op: 'c',
          c: [px(x1), py(y1), px(x2), py(y2), px(x), py(y)],
        });
        curX = x;
        curY = y;
      } else if (cmd === 'Q' || cmd === 'q') {
        const rel = cmd === 'q';
        const qx = num() + (rel ? curX : 0);
        const qy = num() + (rel ? curY : 0);
        const x = num() + (rel ? curX : 0);
        const y = num() + (rel ? curY : 0);
        const c1x = curX + (2 / 3) * (qx - curX);
        const c1y = curY + (2 / 3) * (qy - curY);
        const c2x = x + (2 / 3) * (qx - x);
        const c2y = y + (2 / 3) * (qy - y);
        ops.push({
          op: 'c',
          c: [px(c1x), py(c1y), px(c2x), py(c2y), px(x), py(y)],
        });
        curX = x;
        curY = y;
      } else {
        i++;
      }
    }

    if (ops.length > 0) {
      doc.path(ops, style);
    }
  }

  private static drawBildkarteArtworkPdf(
    doc: jsPDF,
    boxX: number,
    boxY: number,
    size: number,
    rawLabel: string,
    setNumber?: number,
    cardIndex?: number
  ): void {
    const cachedPngDataUrl = getCachedBildkarteDataUrl(rawLabel, setNumber, cardIndex);
    if (cachedPngDataUrl) {
      try {
        doc.addImage(cachedPngDataUrl, 'PNG', boxX, boxY, size, size);
        return;
      } catch {
        // Fallback to vector drawing if image decode fails
      }
    }

    const scale = size / 120;
    const px = (x: number) => boxX + x * scale;
    const py = (y: number) => boxY + y * scale;

    const frameX = px(10);
    const frameY = py(10);
    const frameSize = 100 * scale;
    const frameR = 16 * scale;

    // Paper upper sky & gray lower ground inside frame
    doc.setFillColor(247, 248, 249);
    doc.roundedRect(frameX, frameY, frameSize, frameSize, frameR, frameR, 'F');
    doc.setFillColor(158, 164, 172);
    doc.rect(frameX + 1.2, py(76), frameSize - 2.4, py(108) - py(76), 'F');
    doc.setDrawColor(38, 43, 51);
    doc.setLineWidth(0.32);
    doc.line(frameX + 1.0, py(76), frameX + frameSize - 1.0, py(76));

    // Render all vector primitives
    const shapes = getBildkarteShapes(rawLabel);
    shapes.forEach((sh) => {
      switch (sh.type) {
        case 'rect': {
          const hasFill = sh.fill && sh.fill !== 'none';
          const hasStroke = sh.stroke && sh.stroke !== 'none';
          if (hasFill) doc.setFillColor(...this.hexToRgb(sh.fill));
          if (hasStroke) {
            doc.setDrawColor(...this.hexToRgb(sh.stroke));
            doc.setLineWidth((sh.sw || 1.5) * scale);
          }
          const style = hasFill && hasStroke ? 'FD' : hasFill ? 'F' : 'D';
          if (sh.rx) {
            doc.roundedRect(
              px(sh.x),
              py(sh.y),
              sh.w * scale,
              sh.h * scale,
              sh.rx * scale,
              sh.rx * scale,
              style
            );
          } else {
            doc.rect(px(sh.x), py(sh.y), sh.w * scale, sh.h * scale, style);
          }
          break;
        }
        case 'circle': {
          const hasFill = sh.fill && sh.fill !== 'none';
          const hasStroke = sh.stroke && sh.stroke !== 'none';
          if (hasFill) doc.setFillColor(...this.hexToRgb(sh.fill));
          if (hasStroke) {
            doc.setDrawColor(...this.hexToRgb(sh.stroke));
            doc.setLineWidth((sh.sw || 1.5) * scale);
          }
          const style = hasFill && hasStroke ? 'FD' : hasFill ? 'F' : 'D';
          doc.circle(px(sh.cx), py(sh.cy), sh.r * scale, style);
          break;
        }
        case 'ellipse': {
          const hasFill = sh.fill && sh.fill !== 'none';
          const hasStroke = sh.stroke && sh.stroke !== 'none';
          if (hasFill) doc.setFillColor(...this.hexToRgb(sh.fill));
          if (hasStroke) {
            doc.setDrawColor(...this.hexToRgb(sh.stroke));
            doc.setLineWidth((sh.sw || 1.5) * scale);
          }
          const style = hasFill && hasStroke ? 'FD' : hasFill ? 'F' : 'D';
          doc.ellipse(px(sh.cx), py(sh.cy), sh.rx * scale, sh.ry * scale, style);
          break;
        }
        case 'line': {
          doc.setDrawColor(...this.hexToRgb(sh.stroke || '#181c22'));
          doc.setLineWidth((sh.sw || 1.8) * scale);
          doc.line(px(sh.x1), py(sh.y1), px(sh.x2), py(sh.y2));
          break;
        }
        case 'poly': {
          if (sh.pts.length < 2) break;
          const hasFill = sh.fill && sh.fill !== 'none';
          const hasStroke = sh.stroke && sh.stroke !== 'none';
          if (hasFill) doc.setFillColor(...this.hexToRgb(sh.fill));
          if (hasStroke) {
            doc.setDrawColor(...this.hexToRgb(sh.stroke));
            doc.setLineWidth((sh.sw || 1.5) * scale);
          }
          const vectors: [number, number][] = [];
          for (let i = 1; i < sh.pts.length; i++) {
            vectors.push([
              (sh.pts[i][0] - sh.pts[i - 1][0]) * scale,
              (sh.pts[i][1] - sh.pts[i - 1][1]) * scale,
            ]);
          }
          const style = hasFill && hasStroke ? 'FD' : hasFill ? 'F' : 'D';
          doc.lines(vectors, px(sh.pts[0][0]), py(sh.pts[0][1]), [1, 1], style, Boolean(sh.close));
          break;
        }
        case 'path': {
          const hasFill = sh.fill && sh.fill !== 'none';
          const hasStroke = sh.stroke && sh.stroke !== 'none';
          if (!hasFill && !hasStroke) break;
          if (hasFill) doc.setFillColor(...this.hexToRgb(sh.fill));
          if (hasStroke) {
            doc.setDrawColor(...this.hexToRgb(sh.stroke));
            doc.setLineWidth((sh.sw || 1.8) * scale);
          }
          const style = hasFill && hasStroke ? 'FD' : hasFill ? 'F' : 'D';
          this.drawSvgPathPdf(doc, sh.d, px, py, style);
          break;
        }
        case 'text': {
          doc.setFont('helvetica', sh.bold ? 'bold' : 'normal');
          doc.setFontSize((sh.size || 9) * scale * 2.5);
          doc.setTextColor(...this.hexToRgb(sh.color || '#181c22'));
          doc.text(sh.text, px(sh.x), py(sh.y), {
            align: sh.align === 'center' ? 'center' : 'left',
          });
          break;
        }
      }
    });

    // Outer thick rounded charcoal ink frame
    doc.setDrawColor(35, 39, 46);
    doc.setLineWidth(4.8 * scale);
    doc.roundedRect(frameX, frameY, frameSize, frameSize, frameR, frameR, 'D');
  }

  private static renderCoverPage(
    doc: jsPDF,
    exam: ExamSet,
    setIndex: number = 1,
    footerMap?: Map<number, GoetheFooterMeta>
  ): void {
    // Page 1: Clean Start Deutsch 1 Cover matching the attached Exam Set PDFs
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14.5);
    doc.setTextColor(15, 23, 42);
    doc.text('GOETHE A1 PRÜFUNG', 105, 24, { align: 'center' });

    doc.setDrawColor(15, 23, 42);
    doc.setLineWidth(0.7);
    doc.line(this.MARGIN_LEFT, 29, this.MARGIN_RIGHT, 29);

    // Subheader row: EXAM SET N + Start Deutsch 1 / Kandidatenblätter badge
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(30, 41, 59);
    doc.text(`EXAM SET ${setIndex}`, this.MARGIN_LEFT, 41);

    const badgeW = 42;
    const badgeX = this.MARGIN_RIGHT - badgeW;
    doc.setFillColor(30, 41, 59);
    doc.roundedRect(badgeX, 34, badgeW, 7.2, 1.2, 1.2, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(255, 255, 255);
    doc.text('Start Deutsch 1', badgeX + badgeW / 2, 39, { align: 'center' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(100, 116, 139);
    doc.text('Kandidatenblätter', this.MARGIN_RIGHT, 45.8, { align: 'right' });

    // Candidate Identification Table (PRÜFUNGSFELD | IHRE ANGABEN)
    let ty = 53;
    const rowH = 10.2;
    const col1W = 68;
    const rows = [
      ['PRÜFUNGSFELD', 'IHRE ANGABEN'],
      ['FAMILIENNAME:', ''],
      ['VORNAME:', ''],
      ['GEBURTSDATUM:', ''],
      ['TEILNEHMERNUMMER:', ''],
      ['PRÜFUNGSORT:', ''],
      ['DATUM:', ''],
    ];

    rows.forEach((row, idx) => {
      const ry = ty + idx * rowH;
      if (idx === 0) {
        doc.setFillColor(241, 245, 249);
        doc.rect(this.MARGIN_LEFT, ry, this.USABLE_WIDTH, rowH, 'F');
      }
      doc.setDrawColor(51, 65, 85);
      doc.setLineWidth(0.35);
      doc.rect(this.MARGIN_LEFT, ry, col1W, rowH);
      doc.rect(this.MARGIN_LEFT + col1W, ry, this.USABLE_WIDTH - col1W, rowH);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.2);
      doc.setTextColor(30, 41, 59);
      doc.text(row[0], this.MARGIN_LEFT + 3.5, ry + 6.5);
      if (row[1]) {
        doc.text(row[1], this.MARGIN_LEFT + col1W + 3.5, ry + 6.5);
      }
    });

    // Dotted divider below candidate table
    const divY = ty + rows.length * rowH + 18;
    doc.setDrawColor(148, 163, 184);
    doc.setLineWidth(0.35);
    doc.setLineDashPattern([1, 1.5], 0);
    doc.line(this.MARGIN_LEFT, divY, this.MARGIN_RIGHT, divY);
    doc.setLineDashPattern([], 0);

    // Centered Sprechen Hero Block
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(26);
    doc.setTextColor(15, 23, 42);
    doc.text('Sprechen', 105, divY + 24, { align: 'center' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    doc.setTextColor(100, 116, 139);
    doc.text('circa 15 Minuten', 105, divY + 32, { align: 'center' });

    doc.setFont('times', 'normal');
    doc.setFontSize(11);
    doc.setTextColor(51, 65, 85);
    doc.text('Dieser Test hat drei Teile.', 105, divY + 49, { align: 'center' });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11.5);
    doc.setTextColor(15, 23, 42);
    doc.text('Sprechen Sie bitte in der Gruppe.', 105, divY + 58, { align: 'center' });

    if (footerMap) {
      footerMap.set(doc.getNumberOfPages(), {
        versionCode: SPRECHEN_TIMING.versionCode,
        serial: exam.serialNumber,
        centerNote: `GOETHE A1 PRÜFUNG · Start Deutsch 1 · ${exam.serialNumber}`,
      });
    }
  }

  private static renderSprechen(
    doc: jsPDF,
    exam: ExamSet,
    footerMap?: Map<number, GoetheFooterMeta>
  ): void {
    const recordFooter = (centerNote: string) => {
      if (footerMap) {
        footerMap.set(doc.getNumberOfPages(), {
          versionCode: SPRECHEN_TIMING.versionCode,
          serial: exam.serialNumber,
          centerNote,
        });
      }
    };

    // =========================================================================
    // PAGE 2: TEIL 1 — SICH VORSTELLEN (Matches Screenshot 1c0e8783)
    // =========================================================================
    const badgeW = 54;
    const badgeX = (this.PAGE_WIDTH - badgeW) / 2;
    doc.setFillColor(75, 78, 83);
    doc.rect(badgeX, 18, badgeW, 8.2, 'F');
    doc.setFillColor(212, 214, 217);
    doc.rect(badgeX, 26.2, badgeW, 6.0, 'F');
    doc.setDrawColor(107, 114, 128);
    doc.setLineWidth(0.3);
    doc.rect(badgeX, 18, badgeW, 14.2);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(255, 255, 255);
    doc.text('Start Deutsch 1', 105, 23.5, { align: 'center' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(31, 41, 55);
    doc.text('Kandidatenblätter', 105, 30.5, { align: 'center' });

    // Heading: Teil 1  Sich vorstellen.
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13.5);
    doc.setTextColor(15, 23, 42);
    doc.text('Teil 1', this.MARGIN_LEFT + 4, 51);
    doc.setFont('times', 'normal');
    doc.setFontSize(13.5);
    doc.text('Sich vorstellen.', this.MARGIN_LEFT + 22, 51);

    // Centered 7 Stichwörter with crisp horizontal rules only
    const lineW = 132;
    const lineX = (this.PAGE_WIDTH - lineW) / 2;
    let wy = 70;
    const wordRowH = 19.5;
    SPRECHEN_TEIL1_STICHWOERTER.forEach((word) => {
      doc.setDrawColor(209, 213, 219);
      doc.setLineWidth(0.35);
      doc.line(lineX, wy, lineX + lineW, wy);

      doc.setFont('times', 'bolditalic');
      doc.setFontSize(18);
      doc.setTextColor(15, 23, 42);
      doc.text(word, 105, wy + 12.8, { align: 'center' });
      wy += wordRowH;
    });
    doc.setDrawColor(209, 213, 219);
    doc.setLineWidth(0.35);
    doc.line(lineX, wy, lineX + lineW, wy);

    recordFooter('Teil 1 · Sich vorstellen');

    // =========================================================================
    // PAGES 3 & 4: TEIL 2 — THEME 1 (6 CARDS) & THEME 2 (6 CARDS)
    // Matches Screenshots 9a73a98a & 183359e3
    // =========================================================================
    const teil2 = exam.sprechenTeile[1];
    const themeBlocks = teil2 ? extractTeil2ThemeBlocks(teil2.promptContent) : [];

    themeBlocks.forEach((block, bIdx) => {
      doc.addPage();
      if (bIdx === 0) {
        doc.setFont('times', 'normal');
        doc.setFontSize(11.5);
        doc.setTextColor(82, 82, 91);
        doc.text('Teil 2 – Um Informationen bitten und Informationen geben', 105, 19, {
          align: 'center',
        });
      }

      const startY = bIdx === 0 ? 29 : 22;
      const cols = 2;
      const colGap = 11;
      const rowGap = 10;
      const cardW = (this.USABLE_WIDTH - colGap) / cols;
      const cardH = 66;

      block.cards.slice(0, 6).forEach((word, wIdx) => {
        const col = wIdx % cols;
        const row = Math.floor(wIdx / cols);
        const cx = this.MARGIN_LEFT + col * (cardW + colGap);
        const cyCard = startY + row * (cardH + rowGap);

        // Card outer frame
        doc.setFillColor(255, 255, 255);
        doc.setDrawColor(17, 24, 39);
        doc.setLineWidth(0.45);
        doc.rect(cx, cyCard, cardW, cardH, 'FD');

        // Band 1: Dark gray header (Start Deutsch - 1 | Sprechen Teil 2)
        doc.setFillColor(108, 111, 115);
        doc.rect(cx, cyCard, cardW, 6.8, 'F');
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.2);
        doc.setTextColor(255, 255, 255);
        doc.text('Start Deutsch - 1', cx + 3, cyCard + 4.8);
        doc.text('Sprechen Teil 2', cx + cardW - 3, cyCard + 4.8, { align: 'right' });

        // Band 2: Light gray sub-bar (Modellsatz | Kandidatenblätter)
        doc.setFillColor(232, 234, 237);
        doc.rect(cx, cyCard + 6.8, cardW, 4.8, 'F');
        doc.setDrawColor(156, 163, 175);
        doc.setLineWidth(0.2);
        doc.line(cx, cyCard + 11.6, cx + cardW, cyCard + 11.6);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(6.2);
        doc.setTextColor(55, 65, 81);
        doc.text('Modellsatz', cx + 3, cyCard + 10.1);
        doc.text('Kandidatenblätter', cx + cardW - 3, cyCard + 10.1, { align: 'right' });

        // Band 3: Medium gray theme bar
        doc.setFillColor(203, 208, 212);
        doc.rect(cx, cyCard + 11.6, cardW, 7.6, 'F');
        doc.setDrawColor(17, 24, 39);
        doc.setLineWidth(0.35);
        doc.line(cx, cyCard + 19.2, cx + cardW, cyCard + 19.2);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.8);
        doc.setTextColor(17, 24, 39);
        const themeLine = doc.splitTextToSize(`Thema: ${block.theme}`, cardW - 6)[0];
        doc.text(themeLine, cx + cardW / 2, cyCard + 16.8, { align: 'center' });

        // Card Word Body
        doc.setFont('times', 'bold');
        doc.setFontSize(22);
        doc.setTextColor(17, 24, 39);
        const wordLines = doc.splitTextToSize(word, cardW - 10);
        const textBaseY =
          wordLines.length > 1 ? cyCard + 41 : cyCard + 45;
        doc.text(wordLines, cx + cardW / 2, textBaseY, { align: 'center' });
      });

      recordFooter(`Teil 2 · Thema: ${block.theme}`);
    });

    // =========================================================================
    // PAGES 5 & 6: TEIL 3 — BILDKARTEN 1–6 & 7–12 (Joined 2x3 Grid)
    // Matches Screenshots 183359e3 / ab4348b8 & 7a7ec66c
    // =========================================================================
    const teil3 = exam.sprechenTeile[2];
    const allPictureCards = teil3 ? extractTeil3PictureCards(teil3.promptContent) : [];
    const cardPages = [allPictureCards.slice(0, 6), allPictureCards.slice(6, 12)].filter(
      (grp) => grp.length > 0
    );

    cardPages.forEach((cardsGroup, pageIdx) => {
      doc.addPage();

      if (pageIdx === 0) {
        // Centered Sprechen / Modellsatz badge
        const hdrW = 68;
        const hdrX = (this.PAGE_WIDTH - hdrW) / 2;
        doc.setFillColor(197, 199, 201);
        doc.rect(hdrX, 14, hdrW, 8.8, 'F');
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(12.5);
        doc.setTextColor(17, 24, 39);
        doc.text('Sprechen', 105, 20.4, { align: 'center' });

        doc.setFillColor(226, 227, 229);
        doc.rect(hdrX, 23.4, hdrW, 6.2, 'F');
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.2);
        doc.setTextColor(55, 65, 81);
        doc.text('Modellsatz', 105, 27.9, { align: 'center' });

        // Left-aligned Teil 3 heading
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(13.5);
        doc.setTextColor(15, 23, 42);
        doc.text('Teil 3', this.MARGIN_LEFT + 4, 42);
        doc.setFont('times', 'normal');
        doc.setFontSize(11.5);
        doc.text('Bitten formulieren und darauf reagieren.', this.MARGIN_LEFT + 21, 42);
      }

      const gridTopY = pageIdx === 0 ? 54 : 30;
      const gridW = this.USABLE_WIDTH - 16;
      const gridX = this.MARGIN_LEFT + 8;
      const cols = 2;
      const cellW = gridW / cols;
      const cellH = pageIdx === 0 ? 68 : 74;

      cardsGroup.forEach((rawLabel, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const cx = gridX + col * cellW;
        const cyCard = gridTopY + row * cellH;
        const { code } = parseBildkarteLabel(rawLabel);

        // Joined table cell border
        doc.setFillColor(255, 255, 255);
        doc.setDrawColor(75, 85, 99);
        doc.setLineWidth(0.35);
        doc.rect(cx, cyCard, cellW, cellH, 'FD');

        // Header bar: Start Deutsch - 1 | Sprechen Teil 3
        doc.setFillColor(115, 117, 120);
        doc.rect(cx, cyCard, cellW, 6.4, 'F');
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.0);
        doc.setTextColor(255, 255, 255);
        doc.text('Start Deutsch - 1', cx + 3, cyCard + 4.5);
        doc.text('Sprechen Teil 3', cx + cellW - 3, cyCard + 4.5, { align: 'right' });

        // Sub-bar: Card Code (or Modellsatz) | Kandidatenblätter
        doc.setFillColor(216, 217, 219);
        doc.rect(cx, cyCard + 6.4, cellW, 5.4, 'F');
        doc.setDrawColor(107, 114, 128);
        doc.setLineWidth(0.25);
        doc.line(cx, cyCard + 11.8, cx + cellW, cyCard + 11.8);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7.2);
        doc.setTextColor(31, 41, 55);
        doc.text(code, cx + 10, cyCard + 10.2);
        doc.text('Kandidatenblätter', cx + cellW - 4, cyCard + 10.2, { align: 'right' });

        // Centered Monochrome Rounded-Ink-Frame Illustration (no text name below)
        const setNumMatch = exam.serialNumber.match(/(\d+)$/);
        const examSetNum = setNumMatch ? parseInt(setNumMatch[1], 10) : 1;
        const globalCardIdx = pageIdx * 6 + idx;
        const artSize = pageIdx === 0 ? 48 : 52;
        const artX = cx + (cellW - artSize) / 2;
        const artY = cyCard + 11.8 + (cellH - 11.8 - artSize) / 2;
        this.drawBildkarteArtworkPdf(
          doc,
          artX,
          artY,
          artSize,
          rawLabel,
          examSetNum,
          globalCardIdx
        );
      });

      recordFooter(`Teil 3 · Bildkarten ${pageIdx === 0 ? '1–6' : '7–12'}`);
    });
  }

  public static generateExamPdfBlob(
    exam: ExamSet,
    scope: ExportScope,
    settings: AppExamSettings,
    _includeAnswers: boolean = false
  ): Blob {
    if (scope === 'ANSWER_KEY') {
      return this.generateSolutionPdfBlob(exam, 'FULL_BOOKLET', settings);
    }

    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const footerMap = new Map<number, GoetheFooterMeta>();

    const setNumMatch = exam.serialNumber.match(/(\d+)$/);
    const setNum = setNumMatch ? parseInt(setNumMatch[1], 10) : 1;

    this.renderCoverPage(doc, exam, setNum, footerMap);

    doc.addPage();
    this.renderSprechen(doc, exam, footerMap);

    const totalPages = doc.getNumberOfPages();
    for (let p = 1; p <= totalPages; p++) {
      doc.setPage(p);
      this.addFooter(doc, p, totalPages, exam.serialNumber, footerMap.get(p));
    }

    return doc.output('blob');
  }

  private static renderSolutionContent(
    doc: jsPDF,
    exam: ExamSet,
    _scope: ExportScope
  ): void {
    this.drawCornerMarks(doc);
    this.drawTricolorBar(doc, 10);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(15, 23, 42);
    doc.text('GOETHE A1 PRÜFUNG — MUSTERLÖSUNGEN, TIPPS & BEWERTUNG', this.MARGIN_LEFT, 19);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(100, 116, 139);
    doc.text(
      `${exam.serialNumber} • ${exam.title}`,
      this.MARGIN_LEFT,
      24.2
    );

    doc.setDrawColor(15, 23, 42);
    doc.setLineWidth(0.35);
    doc.line(this.MARGIN_LEFT, 27.5, this.MARGIN_RIGHT, 27.5);

    let y = 33.5;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(15, 23, 42);
    doc.text(
      'Start Deutsch 1 (Sprechen) — Musterdialoge, Redemittel & Tipps (100 Punkte)',
      this.MARGIN_LEFT,
      y
    );
    y += 6;

    exam.sprechenTeile.forEach((teil) => {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      const sampleLines = doc.splitTextToSize(teil.sampleDialogueOrSpeech, this.USABLE_WIDTH - 8);
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(7.6);
      const enLines = teil.sampleDialogueOrSpeechEn
        ? doc.splitTextToSize(teil.sampleDialogueOrSpeechEn, this.USABLE_WIDTH - 8)
        : [];
      const phrasesText = `Redemittel: ${teil.usefulPhrases.join(' · ')}`;
      const phraseLines = doc.splitTextToSize(phrasesText, this.USABLE_WIDTH - 8);
      const tipsText = `Tipps: ${teil.bulletPoints.join(' | ')}`;
      const tipLines = doc.splitTextToSize(tipsText, this.USABLE_WIDTH - 8);

      const enHeight = enLines.length > 0 ? 7.5 + enLines.length * 3.5 : 0;
      const estimatedCardHeight =
        16 +
        sampleLines.length * 3.7 +
        phraseLines.length * 3.4 +
        tipLines.length * 3.4 +
        enHeight;

      if (y + estimatedCardHeight > this.BOTTOM_MARGIN) {
        doc.addPage();
        this.drawCornerMarks(doc);
        y = 20;
      }

      const headerStartY = y;
      let innerY = this.drawDarkCardHeader(doc, y, teil.title) + 4.5;

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.4);
      doc.setTextColor(11, 79, 138);
      doc.text(tipLines, this.MARGIN_LEFT + 4, innerY);
      innerY += tipLines.length * 3.4 + 2;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.4);
      doc.setTextColor(51, 65, 85);
      doc.text(phraseLines, this.MARGIN_LEFT + 4, innerY);
      innerY += phraseLines.length * 3.4 + 2.5;

      doc.setDrawColor(226, 232, 240);
      doc.line(this.MARGIN_LEFT + 4, innerY, this.MARGIN_RIGHT - 4, innerY);
      innerY += 3.8;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(15, 23, 42);
      doc.text(sampleLines, this.MARGIN_LEFT + 4, innerY);
      innerY += sampleLines.length * 3.7 + 2.5;

      if (enLines.length > 0) {
        doc.setDrawColor(203, 213, 225);
        doc.setLineWidth(0.2);
        doc.line(this.MARGIN_LEFT + 4, innerY, this.MARGIN_RIGHT - 4, innerY);
        innerY += 3.8;

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7.2);
        doc.setTextColor(71, 85, 105);
        doc.text('English Translation:', this.MARGIN_LEFT + 4, innerY);
        innerY += 3.6;

        doc.setFont('helvetica', 'italic');
        doc.setFontSize(7.6);
        doc.setTextColor(71, 85, 105);
        doc.text(enLines, this.MARGIN_LEFT + 4, innerY);
        innerY += enLines.length * 3.5 + 1.5;
      }

      innerY += 1.5;
      doc.setDrawColor(15, 23, 42);
      doc.setLineWidth(0.4);
      doc.rect(this.MARGIN_LEFT, headerStartY, this.USABLE_WIDTH, innerY - headerStartY);
      y = innerY + 5;
    });

    if (y + 42 > this.BOTTOM_MARGIN) {
      doc.addPage();
      this.drawCornerMarks(doc);
      y = 20;
    }
    const rStart = y;
    let ry =
      this.drawDarkCardHeader(
        doc,
        y,
        'BEWERTUNG GOETHE A1 PRÜFUNG · START DEUTSCH 1 (100 PUNKTE):'
      ) + 5;
    SPRECHEN_RUBRIC_ROWS.forEach((row) => {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.4);
      doc.setTextColor(15, 23, 42);
      doc.text(`${row.part}:`, this.MARGIN_LEFT + 4.5, ry);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.1);
      const crit = doc.splitTextToSize(row.criteria, 102)[0] || row.criteria;
      doc.text(crit, this.MARGIN_LEFT + 54, ry);
      doc.setFont('helvetica', 'bold');
      doc.text(`= ${row.total}`, this.MARGIN_RIGHT - 4.5, ry, { align: 'right' });
      ry += 5.4;
    });
    doc.setDrawColor(15, 23, 42);
    doc.setLineWidth(0.4);
    doc.rect(this.MARGIN_LEFT, rStart, this.USABLE_WIDTH, ry - rStart + 3);
  }

  public static generateSolutionPdfBlob(
    exam: ExamSet,
    scope: ExportScope,
    _settings: AppExamSettings
  ): Blob {
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    this.renderSolutionContent(doc, exam, scope);

    const totalPages = doc.getNumberOfPages();
    for (let p = 1; p <= totalPages; p++) {
      doc.setPage(p);
      this.addFooter(doc, p, totalPages, `${exam.serialNumber} (Lösungen & Tipps)`);
    }

    return doc.output('blob');
  }

  public static generateOmnibusBatchPdfBlob(
    examSets: ExamSet[],
    scope: ExportScope,
    _settings: AppExamSettings,
    includeAnswers: boolean = false
  ): Blob {
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const scopeLabel =
      scope === 'ANSWER_KEY' ? 'Loesungen_Tipps' : 'GOETHE_A1_PRUEFUNG';
    const footerMap = new Map<number, GoetheFooterMeta>();

    this.drawCornerMarks(doc);
    this.drawTricolorBar(doc, 15);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(15);
    doc.setTextColor(15, 23, 42);
    doc.text('GOETHE A1 PRÜFUNG — START DEUTSCH 1', 105, 42, { align: 'center' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139);
    doc.text('Gemeinsamer europäischer Referenzrahmen für Sprachen (CEFR A1)', 105, 49, {
      align: 'center',
    });

    doc.setFillColor(15, 23, 42);
    doc.rect(40, 66, 130, 26, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(15);
    doc.setTextColor(245, 158, 11);
    doc.text(
      `GESAMTAUSGABE • ${
        scope === 'ANSWER_KEY' ? 'LÖSUNGEN & TIPPS' : `${examSets.length} SPRECHEN-PRÜFUNGEN`
      }`,
      105,
      78,
      { align: 'center' }
    );
    const hasAnswersInOmnibus = scope === 'ANSWER_KEY' || includeAnswers;
    doc.setFontSize(9);
    doc.setTextColor(255, 255, 255);
    doc.text(
      hasAnswersInOmnibus
        ? `Alle ${examSets.length} Goethe-Prüfungssätze mit Musterdialogen & Tipps`
        : `Alle ${examSets.length} Goethe-Prüfungssätze · Kandidatenblätter (ohne Lösungen)`,
      105,
      85,
      { align: 'center' }
    );

    doc.setDrawColor(15, 23, 42);
    doc.setLineWidth(0.4);
    doc.rect(this.MARGIN_LEFT, 108, this.USABLE_WIDTH, 42);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    doc.text('Prüfungsmerkmale (GOETHE A1 PRÜFUNG · Start Deutsch 1):', this.MARGIN_LEFT + 4, 115);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.3);
    doc.text(
      `• Umfang: ${examSets.length} offizielle Prüfungssätze (${examSets[0]?.serialNumber || ''} bis ${
        examSets[examSets.length - 1]?.serialNumber || ''
      })`,
      this.MARGIN_LEFT + 4,
      122
    );
    doc.text(
      '• Struktur: Teil 1 (Sich vorstellen), Teil 2 (Wortkarten), Teil 3 (Bildkarten)',
      this.MARGIN_LEFT + 4,
      128
    );
    doc.text(
      '• Dauer & Form: circa 15 Minuten · Gruppenprüfung (Start Deutsch 1)',
      this.MARGIN_LEFT + 4,
      134
    );
    doc.text(
      hasAnswersInOmnibus
        ? '• Musterlösungen: Vollständige Musterdialoge (DE/EN), Tipps und Redemittel enthalten'
        : '• Kandidatenausgabe: Saubere Prüfungsblätter ohne Lösungen',
      this.MARGIN_LEFT + 4,
      140
    );
    doc.text('• Norm: DIN A4 (210 × 297 mm) druckfertig vorbereitet', this.MARGIN_LEFT + 4, 146);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.text(`Inhaltsverzeichnis der ${examSets.length} Prüfungssätze:`, this.MARGIN_LEFT, 163);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.1);
    doc.setTextColor(71, 85, 105);

    const useTwoColumns = examSets.length > 15;
    if (!useTwoColumns) {
      let tocY = 170;
      examSets.forEach((e, idx) => {
        const shortTitle = e.title.replace(/^GOETHE A1 PRÜFUNG\s*—\s*/i, '');
        doc.text(
          `Satz ${idx + 1} (${e.serialNumber}): ${shortTitle.slice(0, 68)}`,
          this.MARGIN_LEFT + 2,
          tocY
        );
        tocY += 5.4;
      });
    } else {
      const colWidth = 88;
      const col1X = this.MARGIN_LEFT + 1;
      const col2X = this.MARGIN_LEFT + 92;
      const rowsFirstPage = Math.ceil(Math.min(examSets.length, 32) / 2);
      const rowStep = 5.6;

      for (let idx = 0; idx < examSets.length; idx++) {
        const e = examSets[idx];
        const shortTitle = e.title
          .replace(/^GOETHE A1 PRÜFUNG\s*—\s*Exam Set \d+:\s*/i, '')
          .slice(0, 36);
        const label = `Satz ${String(idx + 1).padStart(2, '0')} · ${shortTitle}`;

        if (idx < rowsFirstPage * 2) {
          const isRightCol = idx >= rowsFirstPage;
          const row = isRightCol ? idx - rowsFirstPage : idx;
          const x = isRightCol ? col2X : col1X;
          const y = 170 + row * rowStep;
          const line = doc.splitTextToSize(label, colWidth)[0] || label;
          doc.text(line, x, y);
        } else {
          const extraIdx = idx - rowsFirstPage * 2;
          if (extraIdx % 64 === 0) {
            doc.addPage();
            this.drawCornerMarks(doc);
            doc.setFont('helvetica', 'bold');
            doc.setFontSize(8.8);
            doc.setTextColor(15, 23, 42);
            doc.text('Inhaltsverzeichnis (Fortsetzung):', this.MARGIN_LEFT, 22);
            doc.setFont('helvetica', 'normal');
            doc.setFontSize(7.1);
            doc.setTextColor(71, 85, 105);
          }
          const pageLocalIdx = extraIdx % 64;
          const isRightCol = pageLocalIdx >= 32;
          const row = isRightCol ? pageLocalIdx - 32 : pageLocalIdx;
          const x = isRightCol ? col2X : col1X;
          const y = 30 + row * 7.2;
          const line = doc.splitTextToSize(label, colWidth)[0] || label;
          doc.text(line, x, y);
        }
      }
    }

    examSets.forEach((exam, index) => {
      doc.addPage();
      if (scope === 'ANSWER_KEY') {
        this.renderSolutionContent(doc, exam, 'ANSWER_KEY');
        return;
      }

      this.renderCoverPage(doc, exam, index + 1, footerMap);

      doc.addPage();
      this.renderSprechen(doc, exam, footerMap);

      if (includeAnswers) {
        doc.addPage();
        this.renderSolutionContent(doc, exam, scope);
      }
    });

    const totalPages = doc.getNumberOfPages();
    for (let p = 1; p <= totalPages; p++) {
      doc.setPage(p);
      this.addFooter(
        doc,
        p,
        totalPages,
        `Gesamtausgabe ${scopeLabel}`,
        footerMap.get(p)
      );
    }

    return doc.output('blob');
  }
}
