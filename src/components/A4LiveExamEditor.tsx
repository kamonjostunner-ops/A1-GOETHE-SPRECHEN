import React, { useState } from 'react';
import {
  Contrast,
  PenLine,
  Printer,
  Ruler,
  Save,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { parseBildkarteLabel } from '../data/bildkarteArtwork';
import {
  extractTeil2ThemeBlocks,
  extractTeil3PictureCards,
  SPRECHEN_RUBRIC_ROWS,
  SPRECHEN_TEIL1_STICHWOERTER,
  SPRECHEN_TIMING,
} from '../data/sprechenSpec';
import {
  ExamSet,
  ExportScope,
} from '../types/exam';
import { BildkarteGraphic } from './BildkarteGraphic';

interface A4LiveExamEditorProps {
  exam: ExamSet;
  onChange: (updatedExam: ExamSet) => void;
  onSave?: () => void;
  isSaved?: boolean;
  onPrintPdf?: (scope: ExportScope) => void;
  lang?: 'de' | 'en';
}

export const A4LiveExamEditor: React.FC<A4LiveExamEditorProps> = ({
  exam,
  onChange,
  onSave,
  isSaved = true,
  onPrintPdf,
  lang = 'de',
}) => {
  const [activeModuleFilter, setActiveModuleFilter] = useState<'ALL' | 'SPRECHEN'>('ALL');
  const [zoomScale, setZoomScale] = useState<number>(0.88);
  const [editModeActive, setEditModeActive] = useState<boolean>(true);
  const [grayscaleProof, setGrayscaleProof] = useState<boolean>(false);
  const [showMarginGuide, setShowMarginGuide] = useState<boolean>(false);
  const [activeEditingField, setActiveEditingField] = useState<string | null>(null);

  const setNumMatch = exam.serialNumber.match(/(\d+)$/);
  const examSetNumber = setNumMatch ? parseInt(setNumMatch[1], 10) : 1;

  // -------------------------------------------------------------
  // MUTATION HELPERS
  // -------------------------------------------------------------
  const updateExamMeta = (field: keyof ExamSet, value: string) => {
    onChange({
      ...exam,
      [field]: value,
    });
  };

  const updateSprechenTeil = (
    teilIndex: number,
    field: string,
    value: unknown
  ) => {
    const updated = { ...exam };
    const teil = { ...updated.sprechenTeile[teilIndex], [field]: value };
    updated.sprechenTeile[teilIndex] = teil;
    onChange(updated);
  };

  // -------------------------------------------------------------
  // INLINE EDITABLE CONTROLS
  // -------------------------------------------------------------
  const renderInlineInput = (
    val: string,
    onValChange: (next: string) => void,
    fieldId: string,
    options?: {
      placeholder?: string;
      className?: string;
      asTextArea?: boolean;
      rows?: number;
      labelHint?: string;
    }
  ) => {
    const isEditing = activeEditingField === fieldId;
    if (!editModeActive) {
      return (
        <span className={options?.className || ''}>
          {val || options?.placeholder || ''}
        </span>
      );
    }
    if (options?.asTextArea) {
      return (
        <div className="relative group/field inline-block w-full">
          <textarea
            value={val}
            rows={options.rows || 3}
            onFocus={() => setActiveEditingField(fieldId)}
            onBlur={() => setActiveEditingField(null)}
            onChange={(e) => onValChange(e.target.value)}
            placeholder={options.placeholder}
            className={`w-full resize-y rounded transition font-sans leading-relaxed text-inherit bg-transparent p-1 -m-1 focus:bg-amber-50/60 focus:text-slate-950 focus:ring-2 focus:ring-blue-600 focus:outline-hidden ${
              isEditing
                ? 'ring-2 ring-blue-600 bg-amber-50/70'
                : 'hover:ring-1 hover:ring-amber-400 hover:bg-amber-50/20'
            } ${options.className || ''}`}
          />
          <span className="pointer-events-none absolute right-1 top-1 opacity-0 group-hover/field:opacity-100 transition text-[9px] text-blue-700 font-sans font-bold bg-white/90 px-1 py-0.5 rounded shadow-xs border border-blue-200">
            {options.labelHint || 'Klick zum Bearbeiten'}
          </span>
        </div>
      );
    }
    return (
      <span className="relative group/field inline-block max-w-full">
        <input
          type="text"
          value={val}
          onFocus={() => setActiveEditingField(fieldId)}
          onBlur={() => setActiveEditingField(null)}
          onChange={(e) => onValChange(e.target.value)}
          placeholder={options?.placeholder}
          className={`rounded transition font-sans text-inherit bg-transparent px-1.5 py-0.5 -mx-1.5 focus:bg-amber-50/80 focus:text-slate-950 focus:ring-2 focus:ring-blue-600 focus:outline-hidden ${
            isEditing
              ? 'ring-2 ring-blue-600 bg-amber-50/80 text-slate-950'
              : 'hover:ring-1 hover:ring-amber-400 hover:bg-amber-50/20'
          } ${options?.className || ''}`}
        />
        <span className="pointer-events-none absolute -top-5 right-0 opacity-0 group-hover/field:opacity-100 transition text-[9px] text-blue-700 font-sans font-bold bg-white/95 px-1 py-0.5 rounded shadow-xs border border-blue-200 whitespace-nowrap z-20">
          {options?.labelHint || 'Bearbeitbar'}
        </span>
      </span>
    );
  };

  const teil1 = exam.sprechenTeile[0];
  const teil2 = exam.sprechenTeile[1];
  const teil3 = exam.sprechenTeile[2];

  const teil2Themes = teil2 ? extractTeil2ThemeBlocks(teil2.promptContent) : [];
  const teil3Cards = teil3 ? extractTeil3PictureCards(teil3.promptContent) : [];
  const teil3Pages = [teil3Cards.slice(0, 6), teil3Cards.slice(6, 12)].filter(
    (grp) => grp.length > 0
  );

  const coverEnabled = activeModuleFilter === 'ALL';
  const pageOffset = coverEnabled ? 1 : 0;
  const totalPagesCount =
    pageOffset + 1 + teil2Themes.length + teil3Pages.length + 1;

  const renderPageFooter = (pageNum: number, label: string) => (
    <div className="mt-6 pt-2 border-t border-slate-300 flex justify-between text-[7.8pt] text-slate-500">
      <span>
        {SPRECHEN_TIMING.versionCode} &middot; {exam.serialNumber}
      </span>
      <span className="italic">{label}</span>
      <span className="font-bold text-slate-700">
        Seite {pageNum} von {totalPagesCount}
      </span>
    </div>
  );

  return (
    <div className="flex flex-col rounded-2xl border border-slate-200 bg-slate-200/90 shadow-xl overflow-hidden dark:border-slate-800 dark:bg-slate-950">
      {/* A4 LIVE EDITOR TOOLBAR */}
      <div className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-2.5 border-b border-slate-300 bg-slate-900 px-4 py-2.5 text-white shadow-md">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-2 mr-2">
            <span className="rounded bg-amber-500 px-2 py-0.5 text-xs font-black uppercase tracking-wider text-slate-950">
              A4 LIVE-EDITOR
            </span>
            <span className="text-xs font-semibold text-slate-300 hidden md:inline">
              Start Deutsch 1 &middot; 6-Seiten Prüfungsbogen + Aufgabenbearbeitung
            </span>
          </div>
          <div className="flex items-center rounded-xl bg-slate-800 p-1 text-xs font-semibold">
            {[
              { id: 'ALL' as const, label: 'Titelblatt + Sprechen' },
              { id: 'SPRECHEN' as const, label: 'Nur Sprechen' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setActiveModuleFilter(m.id)}
                className={`rounded-lg px-2.5 py-1 transition ${
                  activeModuleFilter === m.id
                    ? 'bg-blue-600 text-white font-bold shadow-xs'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-lg bg-slate-800 px-2 py-1 text-xs">
            <button
              type="button"
              onClick={() => setZoomScale((z) => Math.max(0.5, Number((z - 0.1).toFixed(2))))}
              className="p-1 hover:text-amber-400 text-slate-300"
              title={lang === 'en' ? 'Zoom out' : 'Verkleinern'}
              aria-label="Zoom out"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <span className="w-11 text-center font-mono text-[11px] font-bold text-amber-300 tabular-nums">
              {Math.round(zoomScale * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoomScale((z) => Math.min(1.6, Number((z + 0.1).toFixed(2))))}
              className="p-1 hover:text-amber-400 text-slate-300"
              title={lang === 'en' ? 'Zoom in' : 'Vergrößern'}
              aria-label="Zoom in"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoomScale(0.88)}
              className="text-[10px] text-slate-400 hover:text-white ml-1 px-1 border-l border-slate-700 whitespace-nowrap"
              title={lang === 'en' ? 'Reset zoom' : 'Standard Zoom'}
            >
              Fit
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowMarginGuide((v) => !v)}
            className={`flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold transition ${
              showMarginGuide
                ? 'bg-red-600 text-white shadow-xs'
                : 'bg-slate-800 text-slate-300 hover:text-white'
            }`}
            title={lang === 'en' ? 'Toggle DIN A4 margin guides' : 'DIN A4 Randhilfslinien'}
          >
            <Ruler className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">{lang === 'en' ? 'Margins' : 'Ränder'}</span>
          </button>

          <button
            type="button"
            onClick={() => setGrayscaleProof((v) => !v)}
            className={`flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold transition ${
              grayscaleProof
                ? 'bg-slate-100 text-slate-950 shadow-xs'
                : 'bg-slate-800 text-slate-300 hover:text-white'
            }`}
            title={lang === 'en' ? 'Simulate B&W photocopy print' : 'S/W-Kopiervorschau simulieren'}
          >
            <Contrast className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">{lang === 'en' ? 'B&W' : 'S/W'}</span>
          </button>

          <button
            type="button"
            onClick={() => setEditModeActive(!editModeActive)}
            className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold transition ${
              editModeActive
                ? 'bg-amber-500 text-slate-950 shadow-xs'
                : 'bg-slate-800 text-slate-300 hover:text-white'
            }`}
            title="Zwischen Live-Editierbarkeit und reiner Druckansicht umschalten"
          >
            <PenLine className="h-3.5 w-3.5" />
            <span>{editModeActive ? 'Live-Edit aktiv' : 'Druckansicht'}</span>
          </button>

          {onPrintPdf && (
            <button
              type="button"
              onClick={() =>
                onPrintPdf(
                  activeModuleFilter === 'ALL'
                    ? 'FULL_BOOKLET'
                    : (activeModuleFilter as ExportScope)
                )
              }
              className="flex items-center gap-1 rounded-lg bg-red-600 px-2.5 py-1 text-xs font-bold text-white transition hover:bg-red-700"
              title="A4 PDF drucken / als PDF speichern"
            >
              <Printer className="h-3.5 w-3.5" />
              <span className="hidden md:inline">PDF</span>
            </button>
          )}

          {onSave && (
            <button
              type="button"
              onClick={onSave}
              className={`flex items-center gap-1 rounded-lg px-3 py-1 text-xs font-bold shadow-sm transition ${
                !isSaved
                  ? 'bg-amber-400 text-slate-950 hover:bg-amber-300 ring-2 ring-amber-300 animate-pulse'
                  : 'bg-emerald-600 text-white hover:bg-emerald-700'
              }`}
            >
              <Save className="h-3.5 w-3.5" />
              <span>{isSaved ? 'Gespeichert' : 'Speichern'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Info notice bar */}
      <div className="bg-amber-50 border-b border-amber-200/80 px-4 py-1.5 text-xs text-amber-950 dark:bg-amber-950/40 dark:border-amber-900/60 dark:text-amber-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <PenLine className="h-4 w-4 text-amber-700 dark:text-amber-400 shrink-0" />
          <span>
            {lang === 'en'
              ? 'Pages 1–6 match the authentic Start Deutsch 1 exam booklet. Edit prompts, cards, and tips directly on the sheets.'
              : 'Seiten 1–6 entsprechen dem originalen Start Deutsch 1 Aufbau. Bearbeiten Sie Aufgaben, Karten und Tipps direkt im A4-Bogen.'}
          </span>
        </div>
        <span className="text-[11px] font-mono font-bold text-slate-600 dark:text-slate-300">
          A4 Portrait (210 &times; 297 mm)
        </span>
      </div>

      {/* A4 PAPER CANVAS WRAPPER */}
      <div className="overflow-auto p-4 sm:p-8 flex justify-center bg-slate-300/80 dark:bg-slate-950/90 min-h-[800px]">
        <div
          style={{
            transform: `scale(${zoomScale})`,
            transformOrigin: 'top center',
            transition: 'transform 0.15s ease-out',
            filter: grayscaleProof ? 'grayscale(100%) contrast(1.08)' : undefined,
          }}
          className={`space-y-10 ${
            showMarginGuide
              ? '[&_article]:outline-2 [&_article]:outline-dashed [&_article]:outline-red-500/70 [&_article]:-outline-offset-[18mm]'
              : ''
          }`}
        >
          {/* ======================================================= */}
          {/* PAGE 1: CLEAN START DEUTSCH 1 COVER                     */}
          {/* ======================================================= */}
          {coverEnabled && (
            <article
              id="a4-page-titelblatt"
              className="relative w-[210mm] min-h-[297mm] bg-white text-slate-900 p-[18mm] shadow-2xl border border-slate-300 print:shadow-none print:border-none mx-auto select-text flex flex-col justify-between"
              style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}
            >
              <div>
                <div className="text-center text-[15pt] font-black tracking-wide text-slate-900 pb-2.5 border-b-[2px] border-slate-900">
                  GOETHE A1 PRÜFUNG
                </div>

                <div className="flex items-start justify-between mt-6">
                  <div>
                    <div className="text-[13pt] font-bold text-slate-800">
                      EXAM SET {examSetNumber}
                    </div>
                    <div className="text-[8.5pt] text-slate-500 mt-1">
                      {renderInlineInput(
                        exam.serialNumber,
                        (v) => updateExamMeta('serialNumber', v),
                        'meta_serial_TITELBLATT',
                        { labelHint: 'Seriennummer', className: 'font-mono font-bold text-slate-700' }
                      )}{' '}
                      &middot;{' '}
                      {renderInlineInput(
                        exam.theme,
                        (v) => updateExamMeta('theme', v),
                        'meta_theme_TITELBLATT',
                        { labelHint: 'Thema', className: 'font-semibold text-slate-700' }
                      )}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="bg-slate-800 text-white text-[9pt] font-bold px-5 py-1.5 rounded">
                      Start Deutsch 1
                    </div>
                    <div className="text-[8pt] text-slate-500 mt-1">
                      Kandidatenblätter
                    </div>
                  </div>
                </div>

                {/* 2-Column Candidate Table */}
                <table className="w-full border-collapse mt-5 mb-8 text-[9pt]">
                  <thead>
                    <tr className="bg-slate-100">
                      <th className="w-[38%] border border-slate-700 px-3 py-2.5 text-left font-bold text-slate-900">
                        PRÜFUNGSFELD
                      </th>
                      <th className="border border-slate-700 px-3 py-2.5 text-left font-bold text-slate-900">
                        IHRE ANGABEN
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      'FAMILIENNAME:',
                      'VORNAME:',
                      'GEBURTSDATUM:',
                      'TEILNEHMERNUMMER:',
                      'PRÜFUNGSORT:',
                      'DATUM:',
                    ].map((field) => (
                      <tr key={field}>
                        <td className="border border-slate-700 px-3 py-2.5 font-bold text-slate-800">
                          {field}
                        </td>
                        <td className="border border-slate-700 px-3 py-2.5">&nbsp;</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div className="border-t-[1.5px] border-dotted border-slate-400 my-10" />

                {/* Centered Sprechen Hero */}
                <div className="text-center mt-8">
                  <div className="text-[28pt] font-black text-slate-900 leading-tight">
                    Sprechen
                  </div>
                  <div className="text-[11.5pt] text-slate-500 mt-2">
                    circa 15 Minuten
                  </div>
                  <div
                    className="text-[11.5pt] text-slate-700 mt-8"
                    style={{ fontFamily: 'Georgia, Times New Roman, serif' }}
                  >
                    Dieser Test hat drei Teile.
                  </div>
                  <div className="text-[12pt] font-bold text-slate-900 mt-2.5">
                    Sprechen Sie bitte in der Gruppe.
                  </div>
                </div>
              </div>

              {renderPageFooter(1, `GOETHE A1 PRÜFUNG · Start Deutsch 1 · ${exam.serialNumber}`)}
            </article>
          )}

          {/* ======================================================= */}
          {/* PAGE 2: TEIL 1 — SICH VORSTELLEN (Screenshot 1c0e8783)  */}
          {/* ======================================================= */}
          <article
            id="a4-page-teil1"
            className="relative w-[210mm] min-h-[297mm] bg-white text-slate-900 p-[18mm] shadow-2xl border border-slate-300 print:shadow-none print:border-none mx-auto select-text flex flex-col justify-between"
            style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}
          >
            <div>
              {/* Centered Start Deutsch 1 / Kandidatenblätter badge */}
              <div className="w-[180px] mx-auto mb-10 border border-slate-500 text-center">
                <div className="bg-[#4b4e53] text-white text-[10pt] font-bold py-1.5 px-3">
                  Start Deutsch 1
                </div>
                <div className="bg-[#d4d6d9] text-slate-800 text-[8pt] py-1 px-3">
                  Kandidatenblätter
                </div>
              </div>

              {/* Left-aligned Teil 1 heading */}
              <div className="flex items-baseline gap-4 mb-10 pl-3">
                <span className="text-[14pt] font-extrabold text-slate-900">
                  Teil 1
                </span>
                <span
                  className="text-[14pt] text-slate-900"
                  style={{ fontFamily: 'Georgia, Times New Roman, serif' }}
                >
                  Sich vorstellen.
                </span>
              </div>

              {/* Centered 7 Stichwörter with crisp horizontal rules */}
              <div className="w-[78%] mx-auto border-y border-slate-300 divide-y divide-slate-300">
                {SPRECHEN_TEIL1_STICHWOERTER.map((word) => (
                  <div
                    key={word}
                    className="py-5 text-center text-[18pt] font-bold italic text-slate-900"
                    style={{ fontFamily: 'Georgia, Times New Roman, serif' }}
                  >
                    {word}
                  </div>
                ))}
              </div>
            </div>

            {renderPageFooter(pageOffset + 1, 'Teil 1 · Sich vorstellen')}
          </article>

          {/* ======================================================= */}
          {/* PAGES 3 & 4: TEIL 2 — THEME 1 & THEME 2 (2x3 Wortkarten) */}
          {/* ======================================================= */}
          {teil2Themes.map((block, bIdx) => (
            <article
              key={bIdx}
              id={`a4-page-teil2-${bIdx}`}
              className="relative w-[210mm] min-h-[297mm] bg-white text-slate-900 p-[18mm] shadow-2xl border border-slate-300 print:shadow-none print:border-none mx-auto select-text flex flex-col justify-between"
              style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}
            >
              <div>
                {bIdx === 0 ? (
                  <div
                    className="text-center text-[12pt] text-slate-600 mb-6"
                    style={{ fontFamily: 'Georgia, Times New Roman, serif' }}
                  >
                    Teil 2 &ndash; Um Informationen bitten und Informationen geben
                  </div>
                ) : (
                  <div className="h-6" />
                )}

                <div className="grid grid-cols-2 gap-4">
                  {block.cards.slice(0, 6).map((card, cIdx) => (
                    <div
                      key={cIdx}
                      className="border-[1.4px] border-slate-900 bg-white text-center"
                    >
                      <div className="bg-[#6c6f73] text-white text-[8.5pt] font-bold px-2.5 py-1.5 flex items-center justify-between">
                        <span>Start Deutsch - 1</span>
                        <span>Sprechen Teil 2</span>
                      </div>
                      <div className="bg-[#e5e7eb] text-slate-700 text-[6.8pt] px-2.5 py-1 border-b border-slate-400 flex items-center justify-between">
                        <span>Modellsatz</span>
                        <span>Kandidatenblätter</span>
                      </div>
                      <div className="bg-[#cbd0d4] text-slate-900 text-[9pt] font-bold px-2 py-1.5 border-b-[1.2px] border-slate-900">
                        Thema: {block.theme}
                      </div>
                      <div
                        className="py-10 px-3 text-[20pt] font-bold text-slate-900"
                        style={{ fontFamily: 'Georgia, Times New Roman, serif' }}
                      >
                        {card}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {renderPageFooter(pageOffset + 2 + bIdx, `Teil 2 · Thema: ${block.theme}`)}
            </article>
          ))}

          {/* ======================================================= */}
          {/* PAGES 5 & 6: TEIL 3 — BILDKARTEN 1–6 & 7–12             */}
          {/* ======================================================= */}
          {teil3Pages.map((cardsGroup, pageIdx) => (
            <article
              key={pageIdx}
              id={`a4-page-teil3-${pageIdx}`}
              className="relative w-[210mm] min-h-[297mm] bg-white text-slate-900 p-[18mm] shadow-2xl border border-slate-300 print:shadow-none print:border-none mx-auto select-text flex flex-col justify-between"
              style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}
            >
              <div>
                {pageIdx === 0 ? (
                  <>
                    <div className="w-[220px] mx-auto mb-6 text-center">
                      <div className="bg-[#c5c7c9] text-slate-900 text-[13pt] font-bold py-1.5 px-3 mb-0.5">
                        Sprechen
                      </div>
                      <div className="bg-[#e2e3e5] text-slate-700 text-[8.5pt] py-1 px-3">
                        Modellsatz
                      </div>
                    </div>

                    <div className="flex items-baseline gap-4 mb-6 pl-4">
                      <span className="text-[14pt] font-extrabold text-slate-900">
                        Teil 3
                      </span>
                      <span
                        className="text-[11.5pt] text-slate-900"
                        style={{ fontFamily: 'Georgia, Times New Roman, serif' }}
                      >
                        Bitten formulieren und darauf reagieren.
                      </span>
                    </div>
                  </>
                ) : (
                  <div className="h-6" />
                )}

                <div className="w-[92%] mx-auto grid grid-cols-2 border border-slate-700 bg-white">
                  {cardsGroup.map((rawCard, idx) => {
                    const { code } = parseBildkarteLabel(rawCard);
                    return (
                      <div
                        key={idx}
                        className="border border-slate-600 bg-white flex flex-col justify-between"
                      >
                        <div>
                          <div className="bg-[#737578] text-white text-[8.5pt] font-bold px-2.5 py-1.5 flex items-center justify-between">
                            <span>Start Deutsch - 1</span>
                            <span>Sprechen Teil 3</span>
                          </div>
                          <div className="bg-[#d8d9db] text-slate-800 text-[7.2pt] px-3 py-1 border-b border-slate-500 flex items-center justify-between">
                            <span>{code}</span>
                            <span>Kandidatenblätter</span>
                          </div>
                        </div>

                        <div className="py-4 px-2 flex flex-1 items-center justify-center">
                          <BildkarteGraphic
                            label={rawCard}
                            setNumber={examSetNumber}
                            cardIndex={pageIdx * 6 + idx}
                            className="h-32 w-32 mx-auto"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {renderPageFooter(
                pageOffset + 1 + teil2Themes.length + pageIdx + 1,
                `Teil 3 · Bildkarten ${pageIdx === 0 ? '1–6' : '7–12'}`
              )}
            </article>
          ))}

          {/* ======================================================= */}
          {/* PAGE 7: BEARBEITUNG & BEWERTUNG (Aufgaben, Tipps, Rubrik) */}
          {/* ======================================================= */}
          <article
            id="a4-page-rubrik-editor"
            className="relative w-[210mm] min-h-[297mm] bg-white text-slate-900 p-[16mm] shadow-2xl border border-slate-300 print:shadow-none print:border-none mx-auto select-text flex flex-col justify-between"
            style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b-[1.5px] border-slate-900 pb-2">
                <div className="text-[11pt] font-black text-slate-900">
                  AUFGABENTEXTE, PRÜFUNGSTIPPS &amp; BEWERTUNG
                </div>
                <div className="text-[8pt] font-bold text-slate-600 font-mono">
                  {exam.serialNumber} &middot; {exam.theme}
                </div>
              </div>

              {/* Editable Teil 1–3 prompts & bulletPoints */}
              {exam.sprechenTeile.map((teil, tIdx) => (
                <section key={teil.teilNumber} className="border border-slate-800 bg-white">
                  <div className="bg-slate-900 text-white px-3 py-1.5 flex items-center justify-between text-[8.8pt] font-bold">
                    <span>
                      {renderInlineInput(
                        teil.title,
                        (v) => updateSprechenTeil(tIdx, 'title', v),
                        `sprechen_t${teil.teilNumber}_title`,
                        { className: 'text-white font-bold' }
                      )}
                    </span>
                    <span className="text-[7.8pt] text-slate-300 font-normal">
                      {teil.teilNumber === 1
                        ? 'ca. 4 Min. · 30 P.'
                        : teil.teilNumber === 2
                        ? 'ca. 5 Min. · 35 P.'
                        : 'ca. 6 Min. · 35 P.'}
                    </span>
                  </div>
                  <div className="p-3 space-y-2">
                    <div className="text-[8.2pt] text-slate-800">
                      {renderInlineInput(
                        teil.promptContent,
                        (v) => updateSprechenTeil(tIdx, 'promptContent', v),
                        `sprechen_t${teil.teilNumber}_prompt`,
                        { asTextArea: true, rows: teil.teilNumber === 1 ? 2 : 3 }
                      )}
                    </div>
                    <div className="text-[7.5pt] font-bold uppercase tracking-wider text-slate-600 pt-1">
                      Prüfungstipps:
                    </div>
                    <ul className="space-y-1 list-none p-0 m-0">
                      {teil.bulletPoints.map((bp, bpIdx) => (
                        <li key={bpIdx} className="flex items-start gap-2 text-[8pt] text-slate-800">
                          <span className="font-bold text-slate-900">&bull;</span>
                          <span className="flex-1">
                            {renderInlineInput(
                              bp,
                              (newBp) => {
                                const nextBp = [...teil.bulletPoints];
                                nextBp[bpIdx] = newBp;
                                updateSprechenTeil(tIdx, 'bulletPoints', nextBp);
                              },
                              `sprechen_t${teil.teilNumber}_bp_${bpIdx}`
                            )}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              ))}

              {/* Official Examiner Rubric Box */}
              <section className="border-[1.5px] border-slate-900 bg-white">
                <div className="bg-slate-900 text-white px-3 py-1.5 text-[8.5pt] font-bold tracking-wide">
                  BEWERTUNG SPRECHEN &middot; GOETHE A1 PRÜFUNG (START DEUTSCH 1):
                </div>
                <div className="p-3 text-[8pt] text-slate-800 space-y-1">
                  {SPRECHEN_RUBRIC_ROWS.map((row, idx) => (
                    <div key={idx} className="flex items-center justify-between gap-2">
                      <div>
                        <strong className="text-slate-900">{row.part}:</strong>{' '}
                        <span className="font-mono text-[7.8pt]">{row.criteria}</span>
                      </div>
                      <span className="font-mono font-bold text-slate-900 whitespace-nowrap">
                        = {row.total}
                      </span>
                    </div>
                  ))}
                  <div className="border-t border-slate-300 pt-2 mt-2 font-bold text-slate-900 font-mono text-[8pt]">
                    GESAMTERGEBNIS: [ &nbsp; &nbsp; / 100 Punkte] &nbsp;&nbsp; STATUS: [ &nbsp; ] BESTANDEN (ab 60 P.) &nbsp; [ &nbsp; ] NICHT BESTANDEN
                  </div>
                </div>
              </section>
            </div>

            {renderPageFooter(totalPagesCount, 'Bearbeitung & Bewertung · GOETHE A1 PRÜFUNG')}
          </article>
        </div>
      </div>
    </div>
  );
};
