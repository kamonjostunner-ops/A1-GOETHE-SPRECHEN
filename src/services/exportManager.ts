import JSZip from 'jszip';
import {
  getBildkarteImagePath,
  parseBildkarteLabel,
  renderBildkarteSvgString,
} from '../data/bildkarteArtwork';
import {
  extractTeil2ThemeBlocks,
  extractTeil3PictureCards,
  SPRECHEN_RUBRIC_ROWS,
  SPRECHEN_TEIL1_STICHWOERTER,
  SPRECHEN_TIMING,
} from '../data/sprechenSpec';
import { PdfGenerator } from './pdfGenerator';
import {
  getCachedBildkarteDataUrl,
  preloadTeil3ArtworkCache,
} from './teil3ImageCache';
import { AppExamSettings, DownloadResult, ExamSet, ExportScope } from '../types/exam';

export class ExamExportManager {
  private static readonly GOETHE_A4_CSS = `
    @page {
      size: A4 portrait;
      margin: 16mm 15mm;
    }
    @media print {
      body {
        margin: 0 !important;
        padding: 0 !important;
        background: #ffffff !important;
        color: #000000 !important;
      }
      .page-break-before {
        page-break-before: always !important;
        break-before: page !important;
      }
    }
    body {
      font-family: Arial, Helvetica, sans-serif;
      font-size: 10.5pt;
      line-height: 1.35;
      color: #0f172a;
      background: #f8fafc;
      margin: 0;
      padding: 16px;
    }
    .page-break-before {
      page-break-before: always;
      break-before: page;
      margin-top: 24px;
    }
    .goethe-page {
      position: relative;
      background: #ffffff;
      max-width: 780px;
      margin: 0 auto 28px auto;
      padding: 18px 20px;
      border: 1px solid #e2e8f0;
      color: #0f172a;
    }
    .reg-mark {
      position: absolute;
      width: 10px;
      height: 10px;
      background: #0f172a;
    }
    .reg-tl { top: 0; left: 0; }
    .reg-tr { top: 0; right: 0; }
    .reg-bl { bottom: 0; left: 0; }
    .reg-br { bottom: 0; right: 0; }
    .masthead-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 8px;
    }
    .masthead-table td {
      vertical-align: middle;
      padding: 2px 0;
    }
    .goethe-wordmark {
      font-size: 16pt;
      font-weight: 900;
      color: #0b4f8a;
      line-height: 1;
      letter-spacing: 0.4px;
    }
    .form-code {
      font-size: 7.5pt;
      color: #64748b;
      display: block;
      margin-top: 2px;
    }
    .center-bar {
      background: #0f172a;
      color: #ffffff;
      font-size: 9pt;
      font-weight: bold;
      text-align: center;
      padding: 6px 14px;
      letter-spacing: 0.3px;
    }
    .sd-brand {
      font-size: 10pt;
      font-weight: 900;
      color: #0f172a;
      text-align: right;
      line-height: 1.1;
    }
    .sd-sub {
      font-size: 7.5pt;
      font-weight: bold;
      color: #0d9488;
      text-align: right;
      letter-spacing: 0.4px;
      margin-top: 2px;
    }
    .breadcrumb {
      border-top: 1.5px solid #0f172a;
      padding-top: 6px;
      margin-bottom: 12px;
      font-size: 8.2pt;
      font-weight: bold;
      color: #334155;
      letter-spacing: 0.4px;
      text-transform: uppercase;
    }
    .hero-banner {
      background: #0f172a;
      color: #ffffff;
      padding: 12px 16px;
      margin-bottom: 12px;
    }
    .hero-title {
      font-size: 14.5pt;
      font-weight: 900;
      letter-spacing: 0.4px;
      margin: 0 0 3px 0;
    }
    .hero-meta {
      font-size: 8.6pt;
      font-weight: bold;
      color: #f59e0b;
      margin: 0;
    }
    .card {
      border: 1.5px solid #0f172a;
      background: #ffffff;
      margin-bottom: 12px;
      page-break-inside: avoid;
    }
    .card-header {
      background: #0f172a;
      color: #ffffff;
      padding: 6px 12px;
      font-size: 9pt;
      font-weight: bold;
      letter-spacing: 0.3px;
    }
    .card-body {
      padding: 12px 14px;
      font-size: 9.2pt;
      line-height: 1.4;
      color: #1e293b;
    }
    .candidate-table {
      width: 100%;
      border-collapse: collapse;
    }
    .candidate-table td {
      width: 50%;
      padding: 6px 8px;
      border-bottom: 1px solid #e2e8f0;
      vertical-align: top;
    }
    .candidate-table tr:last-child td {
      border-bottom: none;
    }
    .cand-label {
      font-size: 8pt;
      font-weight: bold;
      color: #334155;
      margin-bottom: 6px;
      display: block;
    }
    .cand-line {
      border-bottom: 1px solid #64748b;
      height: 14px;
    }
    .char-box {
      display: inline-block;
      width: 16px;
      height: 19px;
      border: 1.2px solid #0f172a;
      background: #ffffff;
      margin-right: 3px;
      vertical-align: middle;
    }
    .char-dot {
      display: inline-block;
      font-weight: bold;
      font-size: 10pt;
      color: #0f172a;
      margin: 0 3px 0 0;
    }
    .timing-table {
      width: 100%;
      border-collapse: collapse;
      border: 1.5px solid #0f172a;
      background: #f8fafc;
      margin-bottom: 12px;
    }
    .timing-table td {
      border-right: 1px solid #cbd5e1;
      padding: 7px 10px;
      width: 33.33%;
      vertical-align: top;
    }
    .timing-table td:last-child {
      border-right: none;
    }
    .timing-kicker {
      font-size: 7.2pt;
      font-weight: bold;
      color: #64748b;
      text-transform: uppercase;
      margin-bottom: 2px;
    }
    .timing-val {
      font-size: 8.8pt;
      font-weight: bold;
      color: #0f172a;
    }
    .overview-box {
      border: 1px solid #cbd5e1;
      background: #f8fafc;
      padding: 10px 12px;
      margin-bottom: 12px;
      page-break-inside: avoid;
    }
    .section-label {
      font-size: 8.2pt;
      font-weight: bold;
      color: #0f172a;
      text-transform: uppercase;
      letter-spacing: 0.3px;
      margin: 0 0 6px 0;
    }
    .overview-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 8.3pt;
    }
    .overview-table th {
      background: #f1f5f9;
      border-bottom: 1px solid #cbd5e1;
      padding: 5px 6px;
      text-align: left;
      font-weight: bold;
    }
    .overview-table td {
      border-bottom: 1px solid #e2e8f0;
      padding: 5px 6px;
    }
    .seal-warning {
      border: 1.5px solid #0f172a;
      background: #fffbeb;
      padding: 10px 14px;
      text-align: center;
      margin-top: 8px;
    }
    .stichwort-table {
      width: 72%;
      margin: 32px auto 24px auto;
      border-collapse: collapse;
    }
    .stichwort-table td {
      border-top: 1px solid #d1d5db;
      border-bottom: 1px solid #d1d5db;
      padding: 15px 12px;
      text-align: center;
      font-family: Georgia, 'Times New Roman', serif;
      font-size: 18pt;
      font-weight: bold;
      font-style: italic;
      color: #0f172a;
    }
    .sd1-badge {
      width: 190px;
      margin: 8px auto 34px auto;
      border: 1px solid #6b7280;
      text-align: center;
    }
    .sd1-badge-top {
      background: #4b4e53;
      color: #ffffff;
      font-size: 10pt;
      font-weight: bold;
      padding: 6px 10px;
    }
    .sd1-badge-bottom {
      background: #d4d6d9;
      color: #1f2937;
      font-size: 8.2pt;
      padding: 4px 10px;
    }
    .teil-heading {
      margin: 0 0 28px 16px;
      font-size: 13.5pt;
      color: #0f172a;
    }
    .teil-heading strong {
      font-family: Arial, Helvetica, sans-serif;
      margin-right: 12px;
    }
    .teil-heading span {
      font-family: Georgia, 'Times New Roman', serif;
    }
    .teil2-subtitle {
      text-align: center;
      font-family: Georgia, 'Times New Roman', serif;
      font-size: 11.5pt;
      color: #52525b;
      margin: 0 0 20px 0;
    }
    .wort-cards-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 24px 28px;
      margin: 0 auto 12px auto;
    }
    .wort-card {
      border: 1.5px solid #111827;
      background: #ffffff;
      text-align: center;
      page-break-inside: avoid;
    }
    .wort-card-top {
      background: #6c6f73;
      color: #ffffff;
      font-size: 8.5pt;
      font-weight: bold;
      padding: 5px 10px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .wort-card-sub {
      background: #e5e7eb;
      color: #374151;
      font-size: 6.8pt;
      padding: 3px 10px;
      border-bottom: 1px solid #9ca3af;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .wort-card-theme {
      background: #cbd0d4;
      color: #111827;
      font-size: 9pt;
      font-weight: bold;
      padding: 5px 8px;
      border-bottom: 1.2px solid #111827;
    }
    .wort-card-word {
      font-family: Georgia, 'Times New Roman', serif;
      font-size: 21pt;
      font-weight: bold;
      padding: 38px 10px;
      color: #111827;
    }
    .sprechen-modellsatz-hdr {
      width: 220px;
      margin: 2px auto 22px auto;
      text-align: center;
    }
    .sprechen-modellsatz-top {
      background: #c5c7c9;
      color: #111827;
      font-size: 13pt;
      font-weight: bold;
      padding: 6px 12px;
      margin-bottom: 2px;
    }
    .sprechen-modellsatz-sub {
      background: #e2e3e5;
      color: #374151;
      font-size: 8.5pt;
      padding: 4px 12px;
    }
    .bild-table {
      width: 90%;
      margin: 0 auto 12px auto;
      border-collapse: collapse;
      border: 1.4px solid #374151;
    }
    .bild-table td {
      width: 50%;
      border: 1px solid #4b5563;
      padding: 0;
      vertical-align: top;
      background: #ffffff;
    }
    .bild-card-top {
      background: #737578;
      color: #ffffff;
      font-size: 8.5pt;
      font-weight: bold;
      padding: 5px 10px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .bild-card-sub {
      background: #d8d9db;
      color: #1f2937;
      font-size: 7.2pt;
      padding: 3px 12px;
      border-bottom: 1px solid #6b7280;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .bild-card-body {
      padding: 12px 10px 8px 10px;
      text-align: center;
    }
    .bild-card-caption {
      margin-top: 6px;
      font-size: 8.2pt;
      font-weight: bold;
      color: #334155;
    }
    .cover-cand-table {
      width: 100%;
      border-collapse: collapse;
      margin: 18px 0 32px 0;
    }
    .cover-cand-table th,
    .cover-cand-table td {
      border: 1px solid #334155;
      padding: 9px 12px;
      font-size: 9pt;
      text-align: left;
    }
    .cover-cand-table th {
      background: #f1f5f9;
      font-weight: bold;
      color: #0f172a;
    }
    .cover-cand-table td:first-child {
      width: 38%;
      font-weight: bold;
      color: #1e293b;
    }
    .rubric-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 8.6pt;
    }
    .rubric-table td {
      padding: 4px 0;
    }
    .rubric-summary {
      border-top: 1px solid #cbd5e1;
      margin-top: 8px;
      padding-top: 8px;
      font-size: 8.8pt;
      font-weight: bold;
    }
    .footer-table {
      width: 100%;
      border-collapse: collapse;
      border-top: 1px solid #cbd5e1;
      margin-top: 12px;
      font-size: 8pt;
      color: #64748b;
    }
    .footer-table td {
      padding-top: 6px;
    }
    .solution-box {
      background: #f0fdf4;
      border: 1px solid #16a34a;
      padding: 10px 12px;
      font-size: 9pt;
      line-height: 1.45;
    }
  `;

  private static escapeHtml(text: string): string {
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  private static buildCoverPageHtml(
    examSet: ExamSet,
    setIndex: number = 1,
    startWithBreak: boolean = false,
    totalPagesLabel: number = 6
  ): string {
    return `
      <div class="goethe-page ${startWithBreak ? 'page-break-before' : ''}" style="min-height: 980px; display: flex; flex-direction: column; justify-content: space-between;">
        <div>
          <div style="text-align: center; font-size: 15pt; font-weight: 900; color: #0f172a; padding-bottom: 10px; border-bottom: 2px solid #0f172a;">
            GOETHE A1 PRÜFUNG
          </div>

          <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-top: 22px;">
            <div style="font-size: 13pt; font-weight: bold; color: #1e293b;">
              EXAM SET ${setIndex}
            </div>
            <div style="text-align: right;">
              <div style="background: #1e293b; color: #ffffff; font-size: 9pt; font-weight: bold; padding: 4px 18px; border-radius: 4px;">
                Start Deutsch 1
              </div>
              <div style="font-size: 8pt; color: #64748b; margin-top: 3px;">Kandidatenblätter</div>
            </div>
          </div>

          <table class="cover-cand-table">
            <thead>
              <tr>
                <th>PRÜFUNGSFELD</th>
                <th>IHRE ANGABEN</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>FAMILIENNAME:</td><td>&nbsp;</td></tr>
              <tr><td>VORNAME:</td><td>&nbsp;</td></tr>
              <tr><td>GEBURTSDATUM:</td><td>&nbsp;</td></tr>
              <tr><td>TEILNEHMERNUMMER:</td><td>&nbsp;</td></tr>
              <tr><td>PRÜFUNGSORT:</td><td>&nbsp;</td></tr>
              <tr><td>DATUM:</td><td>&nbsp;</td></tr>
            </tbody>
          </table>

          <div style="border-top: 1.5px dotted #94a3b8; margin: 28px 0 42px 0;"></div>

          <div style="text-align: center;">
            <div style="font-size: 28pt; font-weight: 900; color: #0f172a; line-height: 1.1;">Sprechen</div>
            <div style="font-size: 12pt; color: #64748b; margin-top: 8px;">circa 15 Minuten</div>
            <div style="font-family: Georgia, 'Times New Roman', serif; font-size: 11.5pt; color: #334155; margin-top: 34px;">
              Dieser Test hat drei Teile.
            </div>
            <div style="font-size: 12pt; font-weight: bold; color: #0f172a; margin-top: 14px;">
              Sprechen Sie bitte in der Gruppe.
            </div>
          </div>
        </div>

        <table class="footer-table">
          <tr>
            <td style="width: 34%;">${SPRECHEN_TIMING.versionCode} &middot; ${this.escapeHtml(examSet.serialNumber)}</td>
            <td style="width: 36%; text-align: center; font-style: italic;">GOETHE A1 PRÜFUNG &middot; Start Deutsch 1</td>
            <td style="width: 30%; text-align: right; font-weight: bold;">Seite 1 von ${totalPagesLabel}</td>
          </tr>
        </table>
      </div>
    `;
  }

  private static buildSprechenPagesHtml(
    examSet: ExamSet,
    startWithBreak: boolean = true,
    pageOffset: number = 1,
    totalPagesCount: number = 6
  ): string {
    const teil2 = examSet.sprechenTeile[1];
    const teil3 = examSet.sprechenTeile[2];

    const renderFooter = (centerNote: string, pageLabel: string) => `
      <table class="footer-table" style="margin-top: auto;">
        <tr>
          <td style="width: 34%;">${SPRECHEN_TIMING.versionCode} &middot; ${this.escapeHtml(examSet.serialNumber)}</td>
          <td style="width: 36%; text-align: center; font-style: italic;">${centerNote}</td>
          <td style="width: 30%; text-align: right; font-weight: bold;">${pageLabel}</td>
        </tr>
      </table>
    `;

    const themeBlocks = teil2 ? extractTeil2ThemeBlocks(teil2.promptContent) : [];
    const allPictureCards = teil3 ? extractTeil3PictureCards(teil3.promptContent) : [];
    const pictureCardPages = [allPictureCards.slice(0, 6), allPictureCards.slice(6, 12)].filter(
      (grp) => grp.length > 0
    );

    const page2Html = `
      <!-- PAGE 2: TEIL 1 SICH VORSTELLEN (Matches Screenshot 1c0e8783) -->
      <div class="goethe-page ${startWithBreak ? 'page-break-before' : ''}" style="min-height: 980px; display: flex; flex-direction: column; justify-content: space-between;">
        <div>
          <div class="sd1-badge">
            <div class="sd1-badge-top">Start Deutsch 1</div>
            <div class="sd1-badge-bottom">Kandidatenblätter</div>
          </div>

          <div class="teil-heading">
            <strong>Teil 1</strong>
            <span>Sich vorstellen.</span>
          </div>

          <table class="stichwort-table">
            ${SPRECHEN_TEIL1_STICHWOERTER.map((w) => `<tr><td>${this.escapeHtml(w)}</td></tr>`).join('')}
          </table>
        </div>
        ${renderFooter('Teil 1 · Sich vorstellen', `Seite ${1 + pageOffset} von ${totalPagesCount}`)}
      </div>
    `;

    const teil2PagesHtml = themeBlocks
      .map((block, bIdx) => {
        const pageNum = 2 + bIdx + pageOffset;
        return `
          <!-- PAGE ${pageNum}: TEIL 2 THEMA ${bIdx + 1} (Matches Screenshots 9a73a98a & 183359e3) -->
          <div class="goethe-page page-break-before" style="min-height: 980px; display: flex; flex-direction: column; justify-content: space-between;">
            <div>
              ${
                bIdx === 0
                  ? `<div class="teil2-subtitle">Teil 2 &ndash; Um Informationen bitten und Informationen geben</div>`
                  : `<div style="height: 16px;"></div>`
              }
              <div class="wort-cards-grid">
                ${block.cards
                  .slice(0, 6)
                  .map(
                    (word) => `
                  <div class="wort-card">
                    <div class="wort-card-top">
                      <span>Start Deutsch - 1</span>
                      <span>Sprechen Teil 2</span>
                    </div>
                    <div class="wort-card-sub">
                      <span>Modellsatz</span>
                      <span>Kandidatenblätter</span>
                    </div>
                    <div class="wort-card-theme">Thema: ${this.escapeHtml(block.theme)}</div>
                    <div class="wort-card-word">${this.escapeHtml(word)}</div>
                  </div>
                `
                  )
                  .join('')}
              </div>
            </div>
            ${renderFooter(`Teil 2 · Thema: ${this.escapeHtml(block.theme)}`, `Seite ${pageNum} von ${totalPagesCount}`)}
          </div>
        `;
      })
      .join('');

    const setNumMatch = examSet.serialNumber.match(/(\d+)$/);
    const examSetNum = setNumMatch ? parseInt(setNumMatch[1], 10) : 1;

    const teil3PagesHtml = pictureCardPages
      .map((group, pIdx) => {
        const pageNum = 2 + themeBlocks.length + pIdx + pageOffset;
        const rowsHtml = [0, 1, 2]
          .map((rIdx) => {
            const leftIdx = pIdx * 6 + rIdx * 2;
            const rightIdx = pIdx * 6 + rIdx * 2 + 1;
            const left = group[rIdx * 2];
            const right = group[rIdx * 2 + 1];
            const renderCell = (raw?: string, globalIdx?: number) => {
              if (!raw) return '<td></td>';
              const { title, code } = parseBildkarteLabel(raw);
              const cachedDataUrl = getCachedBildkarteDataUrl(raw, examSetNum, globalIdx);
              const rawImgPath = getBildkarteImagePath(raw, examSetNum, globalIdx);
              const origin =
                typeof window !== 'undefined' && window.location?.origin
                  ? window.location.origin
                  : '';
              const artMarkup = cachedDataUrl
                ? `<img src="${cachedDataUrl}" alt="${this.escapeHtml(title)}" style="width: 102px; height: 102px; object-fit: contain; display: block; margin: 0 auto;" />`
                : rawImgPath
                  ? `<img src="${origin}${rawImgPath}" alt="${this.escapeHtml(title)}" style="width: 102px; height: 102px; object-fit: contain; display: block; margin: 0 auto;" />`
                  : renderBildkarteSvgString(raw);
              return `
                <td>
                  <div class="bild-card-top">
                    <span>Start Deutsch - 1</span>
                    <span>Sprechen Teil 3</span>
                  </div>
                  <div class="bild-card-sub">
                    <span>${this.escapeHtml(code)}</span>
                    <span>Kandidatenblätter</span>
                  </div>
                  <div class="bild-card-body">
                    ${artMarkup}
                    <div class="bild-card-caption">${this.escapeHtml(title)}</div>
                  </div>
                </td>
              `;
            };
            return `<tr>${renderCell(left, leftIdx)}${renderCell(right, rightIdx)}</tr>`;
          })
          .join('');

        return `
          <!-- PAGE ${pageNum}: TEIL 3 BILDKARTEN ${pIdx === 0 ? '1–6' : '7–12'} -->
          <div class="goethe-page page-break-before" style="min-height: 980px; display: flex; flex-direction: column; justify-content: space-between;">
            <div>
              ${
                pIdx === 0
                  ? `
                <div class="sprechen-modellsatz-hdr">
                  <div class="sprechen-modellsatz-top">Sprechen</div>
                  <div class="sprechen-modellsatz-sub">Modellsatz</div>
                </div>
                <div class="teil-heading" style="margin-bottom: 18px;">
                  <strong>Teil 3</strong>
                  <span>Bitten formulieren und darauf reagieren.</span>
                </div>
              `
                  : `<div style="height: 18px;"></div>`
              }
              <table class="bild-table">
                <tbody>
                  ${rowsHtml}
                </tbody>
              </table>
            </div>
            ${renderFooter(`Teil 3 · Bildkarten ${pIdx === 0 ? '1–6' : '7–12'}`, `Seite ${pageNum} von ${totalPagesCount}`)}
          </div>
        `;
      })
      .join('');

    return `${page2Html}${teil2PagesHtml}${teil3PagesHtml}`;
  }

  private static buildAnswerKeySectionHtml(
    examSet: ExamSet,
    headerLabel: string,
    startWithBreak: boolean
  ): string {
    return `
      <div class="goethe-page ${startWithBreak ? 'page-break-before' : ''}">
        <div class="breadcrumb">${this.escapeHtml(headerLabel)} &middot; ${this.escapeHtml(examSet.serialNumber)}</div>
        <h2 style="margin: 0 0 12px 0; font-size: 14pt; color: #0f172a; border-bottom: 2px solid #0f172a; padding-bottom: 6px;">
          GOETHE A1 PRÜFUNG &mdash; Musterlösungen, Tipps &amp; Bewertung
        </h2>
        ${examSet.sprechenTeile
          .map(
            (teil) => `
          <div class="card">
            <div class="card-header">${this.escapeHtml(teil.title)}</div>
            <div class="card-body">
              <div style="margin-bottom: 8px; font-size: 8.6pt; color: #0b4f8a;">
                <strong>Prüfungs-Tipps:</strong> ${this.escapeHtml(teil.bulletPoints.join(' | '))}
              </div>
              <div style="margin-bottom: 8px; font-size: 8.6pt; color: #334155;">
                <strong>Redemittel:</strong> ${this.escapeHtml(teil.usefulPhrases.join(' · '))}
              </div>
              <div class="solution-box">
                <strong style="color: #14532d;">Musterdialog (Deutsch):</strong><br/>
                <span style="color: #14532d;">${this.escapeHtml(teil.sampleDialogueOrSpeech).replace(/\n\n/g, '<br/><br/>').replace(/\n/g, '<br/>')}</span>
                ${
                  teil.sampleDialogueOrSpeechEn
                    ? `<div style="margin-top: 8px; padding-top: 8px; border-top: 1px dashed #86efac; color: #334155;">
                        <strong style="font-size: 8.2pt; text-transform: uppercase; color: #475569;">English Translation:</strong><br/>
                        <span style="font-style: italic;">${this.escapeHtml(teil.sampleDialogueOrSpeechEn).replace(/\n\n/g, '<br/><br/>').replace(/\n/g, '<br/>')}</span>
                      </div>`
                    : ''
                }
              </div>
            </div>
          </div>
        `
          )
          .join('')}
        <div class="card">
          <div class="card-header">BEWERTUNG GOETHE A1 PRÜFUNG (100 PUNKTE)</div>
          <div class="card-body">
            <table class="rubric-table">
              ${SPRECHEN_RUBRIC_ROWS.map(
                (r) => `
                <tr>
                  <td style="width: 190px; font-weight: bold;">${this.escapeHtml(r.part)}:</td>
                  <td>${this.escapeHtml(r.criteria)}</td>
                  <td style="text-align: right; font-weight: bold; white-space: nowrap;">= ${this.escapeHtml(r.total)}</td>
                </tr>
              `
              ).join('')}
            </table>
          </div>
        </div>
      </div>
    `;
  }

  public static downloadDirectPdf(
    examSet: ExamSet,
    scope: ExportScope,
    settings: AppExamSettings,
    _overrideIncludeAnswers?: boolean
  ): DownloadResult {
    const blob =
      scope === 'ANSWER_KEY'
        ? PdfGenerator.generateSolutionPdfBlob(examSet, 'FULL_BOOKLET', settings)
        : PdfGenerator.generateExamPdfBlob(examSet, scope, settings, false);
    const scopeLabel = scope === 'FULL_BOOKLET' ? 'Goethe_A1_Pruefung' : scope;
    const fileName = `${examSet.serialNumber}_${scopeLabel}.pdf`;

    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    return {
      success: true,
      fileName,
      blobUrl,
      savedPathDescription: `Downloads/${fileName}`,
      mimeType: 'application/pdf',
      fileSizeFormatted: `${Math.round((blob.size / 1024) * 10) / 10} KB`,
    };
  }

  public static downloadSolutionPdf(
    examSet: ExamSet,
    scope: ExportScope,
    settings: AppExamSettings
  ): DownloadResult {
    const blob = PdfGenerator.generateSolutionPdfBlob(examSet, scope, settings);
    const fileName = `${examSet.serialNumber}_GOETHE_A1_Musterloesung.pdf`;

    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    return {
      success: true,
      fileName,
      blobUrl,
      savedPathDescription: `Downloads/${fileName}`,
      mimeType: 'application/pdf',
      fileSizeFormatted: `${Math.round((blob.size / 1024) * 10) / 10} KB`,
    };
  }

  public static downloadOmnibusPdf(
    examSets: ExamSet[],
    scope: ExportScope,
    settings: AppExamSettings,
    overrideIncludeAnswers: boolean = false
  ): DownloadResult {
    const blob = PdfGenerator.generateOmnibusBatchPdfBlob(
      examSets,
      scope,
      settings,
      overrideIncludeAnswers
    );
    const scopeLabel = scope === 'ANSWER_KEY' ? 'Loesungen' : 'GOETHE_A1_PRUEFUNG';
    const fileName = `GOETHE_A1_PRUEFUNG_Alle_${examSets.length}_${scopeLabel}_Gesamtausgabe.pdf`;

    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    return {
      success: true,
      fileName,
      blobUrl,
      savedPathDescription: `Downloads/${fileName}`,
      mimeType: 'application/pdf',
      fileSizeFormatted: `${Math.round((blob.size / 1024) * 10) / 10} KB`,
    };
  }

  public static printOrSaveA4Pdf(
    examSet: ExamSet,
    scope: ExportScope,
    settings: AppExamSettings
  ): DownloadResult {
    const htmlContent = this.generateHtmlExport(examSet, scope, settings);
    const scopeLabel = scope === 'FULL_BOOKLET' ? 'Goethe_A1_Pruefung' : scope;
    const fileName = `${examSet.serialNumber}_${scopeLabel}.pdf`;

    let printedViaFrame = false;
    try {
      let printFrame = document.getElementById('exam-print-iframe') as HTMLIFrameElement;
      if (!printFrame) {
        printFrame = document.createElement('iframe');
        printFrame.id = 'exam-print-iframe';
        printFrame.style.position = 'fixed';
        printFrame.style.right = '0';
        printFrame.style.bottom = '0';
        printFrame.style.width = '1px';
        printFrame.style.height = '1px';
        printFrame.style.opacity = '0.01';
        printFrame.style.pointerEvents = 'none';
        printFrame.style.border = '0';
        document.body.appendChild(printFrame);
      }

      const frameDoc = printFrame.contentWindow?.document || printFrame.contentDocument;
      if (frameDoc) {
        frameDoc.open();
        frameDoc.write(htmlContent);
        frameDoc.close();
        setTimeout(() => {
          try {
            printFrame.contentWindow?.focus();
            printFrame.contentWindow?.print();
          } catch (e) {
            console.warn('Iframe print focus error', e);
          }
        }, 350);
        printedViaFrame = true;
      }
    } catch (e) {
      console.warn('Iframe printing error', e);
    }

    if (!printedViaFrame) {
      return this.downloadDirectPdf(examSet, scope, settings);
    }

    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const blobUrl = URL.createObjectURL(blob);

    return {
      success: true,
      fileName,
      blobUrl,
      savedPathDescription: `A4 Druckdialog & PDF-Bereitstellung für ${fileName}`,
      mimeType: 'application/pdf',
      fileSizeFormatted: `${Math.round((blob.size / 1024) * 10) / 10} KB`,
    };
  }

  public static downloadHtml(
    examSet: ExamSet,
    scope: ExportScope,
    settings: AppExamSettings
  ): DownloadResult {
    const htmlContent = this.generateHtmlExport(examSet, scope, settings);
    const scopeLabel = scope === 'FULL_BOOKLET' ? 'Goethe_A1_Pruefung' : scope;
    const fileName = `${examSet.serialNumber}_${scopeLabel}.html`;

    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    return {
      success: true,
      fileName,
      blobUrl,
      savedPathDescription: `Downloads/${fileName}`,
      mimeType: 'text/html',
      fileSizeFormatted: `${Math.round((blob.size / 1024) * 10) / 10} KB`,
    };
  }

  public static printOrSaveModuleBatchPdf(
    examSets: ExamSet[],
    scope: ExportScope,
    settings: AppExamSettings,
    overrideIncludeAnswers: boolean = false
  ): DownloadResult {
    const htmlContent = this.generateBatchModuleHtml(examSets, scope, settings, overrideIncludeAnswers);
    const scopeLabel = scope === 'ANSWER_KEY' ? 'Loesungen' : 'GOETHE_A1_PRUEFUNG';
    const fileName = `GOETHE_A1_PRUEFUNG_Alle_${examSets.length}_${scopeLabel}.pdf`;

    let printedViaFrame = false;
    try {
      let printFrame = document.getElementById('exam-print-iframe') as HTMLIFrameElement;
      if (!printFrame) {
        printFrame = document.createElement('iframe');
        printFrame.id = 'exam-print-iframe';
        printFrame.style.position = 'fixed';
        printFrame.style.right = '0';
        printFrame.style.bottom = '0';
        printFrame.style.width = '1px';
        printFrame.style.height = '1px';
        printFrame.style.opacity = '0.01';
        printFrame.style.pointerEvents = 'none';
        printFrame.style.border = '0';
        document.body.appendChild(printFrame);
      }

      const frameDoc = printFrame.contentWindow?.document || printFrame.contentDocument;
      if (frameDoc) {
        frameDoc.open();
        frameDoc.write(htmlContent);
        frameDoc.close();
        setTimeout(() => {
          try {
            printFrame.contentWindow?.focus();
            printFrame.contentWindow?.print();
          } catch (e) {
            console.warn('Iframe print focus error', e);
          }
        }, 400);
        printedViaFrame = true;
      }
    } catch (e) {
      console.warn('Iframe printing error', e);
    }

    if (!printedViaFrame) {
      return this.downloadOmnibusPdf(examSets, scope, settings, overrideIncludeAnswers);
    }

    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const blobUrl = URL.createObjectURL(blob);

    return {
      success: true,
      fileName,
      blobUrl,
      savedPathDescription: `A4 Druckdialog & PDF-Bereitstellung für ${fileName}`,
      mimeType: 'application/pdf',
      fileSizeFormatted: `${Math.round((blob.size / 1024) * 10) / 10} KB`,
    };
  }

  public static downloadModuleBatchHtml(
    examSets: ExamSet[],
    scope: ExportScope,
    settings: AppExamSettings,
    overrideIncludeAnswers: boolean = false
  ): DownloadResult {
    const htmlContent = this.generateBatchModuleHtml(examSets, scope, settings, overrideIncludeAnswers);
    const scopeLabel = scope === 'ANSWER_KEY' ? 'Loesungen' : 'GOETHE_A1_PRUEFUNG';
    const fileName = `GOETHE_A1_PRUEFUNG_Alle_${examSets.length}_${scopeLabel}.html`;

    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    return {
      success: true,
      fileName,
      blobUrl,
      savedPathDescription: `Downloads/${fileName}`,
      mimeType: 'text/html',
      fileSizeFormatted: `${Math.round((blob.size / 1024) * 10) / 10} KB`,
    };
  }

  public static async downloadModuleBatchZip(
    examSets: ExamSet[],
    scope: ExportScope,
    settings: AppExamSettings,
    overrideIncludeAnswers: boolean = false
  ): Promise<DownloadResult> {
    await preloadTeil3ArtworkCache();
    const zip = new JSZip();
    const scopeLabel = scope === 'ANSWER_KEY' ? 'Loesungen_Tipps' : 'GOETHE_A1_PRUEFUNG';

    const omnibusPdfBlob = PdfGenerator.generateOmnibusBatchPdfBlob(
      examSets,
      scope,
      settings,
      overrideIncludeAnswers
    );
    zip.file(
      `00_Gesamtausgabe_Alle_${examSets.length}_${scopeLabel}.pdf`,
      await omnibusPdfBlob.arrayBuffer()
    );

    if (scope !== 'ANSWER_KEY') {
      const examsFolder = zip.folder('01_Pruefungsaufgaben_PDF');
      for (let idx = 0; idx < examSets.length; idx++) {
        const exam = examSets[idx];
        const numStr = idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`;
        const examPdfBlob = PdfGenerator.generateExamPdfBlob(exam, scope, settings, false);
        examsFolder?.file(
          `Satz_${numStr}_${exam.serialNumber}_${scopeLabel}.pdf`,
          await examPdfBlob.arrayBuffer()
        );
      }
    }

    if (scope === 'ANSWER_KEY' || overrideIncludeAnswers) {
      const answersFolder = zip.folder('02_Musterloesungen_und_Tipps_PDF');
      for (let idx = 0; idx < examSets.length; idx++) {
        const exam = examSets[idx];
        const numStr = idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`;
        const solutionPdfBlob = PdfGenerator.generateSolutionPdfBlob(
          exam,
          scope === 'ANSWER_KEY' ? 'FULL_BOOKLET' : scope,
          settings
        );
        answersFolder?.file(
          `Loesung_Satz_${numStr}_${exam.serialNumber}.pdf`,
          await solutionPdfBlob.arrayBuffer()
        );
      }
    }

    const blob = await zip.generateAsync({ type: 'blob' });
    const fileName = `GOETHE_A1_PRUEFUNG_Alle_${examSets.length}_${scopeLabel}_PDF_Paket.zip`;
    const blobUrl = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    return {
      success: true,
      fileName,
      blobUrl,
      savedPathDescription: `Downloads/${fileName}`,
      mimeType: 'application/zip',
      fileSizeFormatted: `${Math.round((blob.size / 1024) * 10) / 10} KB`,
    };
  }

  public static generateBatchModuleHtml(
    examSets: ExamSet[],
    scope: ExportScope,
    settings: AppExamSettings,
    overrideIncludeAnswers: boolean = false
  ): string {
    const hasBatchAnswers = scope === 'ANSWER_KEY' || overrideIncludeAnswers;
    const rangeLabel =
      examSets.length > 0
        ? `${examSets[0].serialNumber} bis ${examSets[examSets.length - 1].serialNumber}`
        : 'Keine Sätze';

    const coverHtml = `
      <div class="goethe-page" style="text-align: center;">
        <div style="display: flex; height: 5px; width: 100%; margin-bottom: 24px;">
          <div style="width: 33.33%; background: #000000;"></div>
          <div style="width: 33.33%; background: #DD0000;"></div>
          <div style="width: 33.34%; background: #FFCE00;"></div>
        </div>
        <h1 style="font-size: 20pt; font-weight: 900; margin: 12px 0 4px 0;">GOETHE A1 PRÜFUNG</h1>
        <p style="font-size: 11pt; color: #475569; margin: 0 0 20px 0;">Start Deutsch 1 · Modul Sprechen · ${rangeLabel}</p>
        <p style="font-size: 10pt; font-weight: bold; margin-bottom: 18px;">
          ${hasBatchAnswers ? `Alle ${examSets.length} Prüfungssätze inklusive Musterdialoge &amp; Tipps` : `Alle ${examSets.length} Prüfungssätze · Kandidatenblätter`}
        </p>
        <div style="text-align: left; border-top: 1.5px solid #0f172a; padding-top: 12px;">
          <div class="section-label">Inhaltsverzeichnis (${examSets.length} Sätze):</div>
          <ul style="font-size: 9pt; padding-left: 18px;">
            ${examSets.map((e, i) => `<li><strong>Satz ${i + 1} (${this.escapeHtml(e.serialNumber)}):</strong> ${this.escapeHtml(e.title)}</li>`).join('')}
          </ul>
        </div>
      </div>
    `;

    const setsContent = examSets
      .map((exam, index) => {
        let out = '';
        if (scope !== 'ANSWER_KEY') {
          out += this.buildCoverPageHtml(exam, index + 1, true, 6);
          out += this.buildSprechenPagesHtml(exam, true, 1, 6);
        }
        if (scope === 'ANSWER_KEY' || overrideIncludeAnswers || settings.includeAnswerKeyInExport) {
          out += this.buildAnswerKeySectionHtml(
            exam,
            `LÖSUNGSSCHLÜSSEL & TIPPS · SATZ ${index + 1}`,
            true
          );
        }
        return out;
      })
      .join('');

    return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <title>GOETHE A1 PRÜFUNG - Gesamtausgabe (${examSets.length} Sätze)</title>
  <style>${this.GOETHE_A4_CSS}</style>
</head>
<body>${coverHtml}${setsContent}</body>
</html>`;
  }

  public static generateHtmlExport(
    examSet: ExamSet,
    scope: ExportScope,
    _settings: AppExamSettings
  ): string {
    const isAnswerKeyOnly = scope === 'ANSWER_KEY';
    const setNumMatch = examSet.serialNumber.match(/(\d+)$/);
    const setNum = setNumMatch ? parseInt(setNumMatch[1], 10) : 1;
    const content = isAnswerKeyOnly
      ? this.buildAnswerKeySectionHtml(examSet, 'GOETHE A1 PRÜFUNG · LÖSUNGSSCHLÜSSEL', false)
      : `${this.buildCoverPageHtml(examSet, setNum, false, 6)}${this.buildSprechenPagesHtml(examSet, true, 1, 6)}`;

    return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <title>${this.escapeHtml(examSet.title)} - GOETHE A1 PRÜFUNG</title>
  <style>${this.GOETHE_A4_CSS}</style>
</head>
<body>${content}</body>
</html>`;
  }
}
