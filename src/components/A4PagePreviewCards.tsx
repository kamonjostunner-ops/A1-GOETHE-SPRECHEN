import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  FileDown,
  Maximize2,
} from 'lucide-react';
import { ExamExportManager } from '../services/exportManager';
import { AppExamSettings, AppLanguage, ExamSet, ExportScope } from '../types/exam';

const SHEET_NATURAL_WIDTH = 824;
const SHEET_NATURAL_HEIGHT = 1120;

interface ParsedCardPage {
  index: number;
  label: string;
  caption: string;
  srcDoc: string;
}

function deriveCardCaption(
  pageEl: Element,
  idx: number,
  lang: AppLanguage
): { label: string; caption: string } {
  const rawText = (pageEl.textContent || '').replace(/\s+/g, ' ').trim();
  let label: string;

  if (/Inhaltsverzeichnis/i.test(rawText)) {
    label = lang === 'en' ? 'Contents' : 'Inhaltsverzeichnis';
  } else if (/Kandidatenblätter/i.test(rawText) && /FAMILIENNAME/i.test(rawText)) {
    label = lang === 'en' ? 'Cover Sheet' : 'Deckblatt';
  } else if (/Bewertungsbogen|LÖSUNGSSCHLÜSSEL|MUSTERDIALOG/i.test(rawText)) {
    label = lang === 'en' ? 'Answers & Rubric' : 'Lösung & Bewertung';
  } else if (
    /Teil\s*1\s*·\s*Sich vorstellen/i.test(rawText) ||
    (/Teil\s*1\b/i.test(rawText) && /vorstellen/i.test(rawText))
  ) {
    label = 'Teil 1';
  } else if (/Bildkarten\s*1[–-]6/i.test(rawText)) {
    label = lang === 'en' ? 'Teil 3 (Cards 1–6)' : 'Teil 3 (1–6)';
  } else if (/Bildkarten\s*7[–-]12/i.test(rawText)) {
    label = lang === 'en' ? 'Teil 3 (Cards 7–12)' : 'Teil 3 (7–12)';
  } else if (/Teil\s*2\b/i.test(rawText) && /Thema\s*A/i.test(rawText)) {
    label = 'Teil 2A';
  } else if (/Teil\s*2\b/i.test(rawText) && /Thema\s*B/i.test(rawText)) {
    label = 'Teil 2B';
  } else if (/Teil\s*2\b/i.test(rawText)) {
    label = 'Teil 2';
  } else if (/Teil\s*3\b/i.test(rawText)) {
    label = 'Teil 3';
  } else {
    label = `${lang === 'en' ? 'Page' : 'Seite'} ${idx + 1}`;
  }

  const pageWord = lang === 'en' ? 'Page' : 'Seite';
  const suffix = lang === 'en' ? '(1 A4 Page)' : '(1 A4 Seite)';
  return {
    label,
    caption: `${pageWord} ${idx + 1} · ${label} ${suffix}`,
  };
}

function buildPageSrcDoc(headStyles: string, outerHtml: string, caption: string): string {
  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <title>${caption}</title>
  <style>${headStyles}
    html, body {
      margin: 0 !important;
      padding: 0 !important;
      background: #ffffff !important;
      overflow: hidden !important;
      width: ${SHEET_NATURAL_WIDTH}px !important;
    }
    .goethe-page {
      margin: 0 auto !important;
      max-width: none !important;
      width: ${SHEET_NATURAL_WIDTH}px !important;
      border: none !important;
      box-shadow: none !important;
      background: #ffffff !important;
      box-sizing: border-box !important;
      page-break-before: auto !important;
      break-before: auto !important;
    }
    .page-break-before {
      margin-top: 0 !important;
    }
  </style>
</head>
<body>${outerHtml}</body>
</html>`;
}

interface OutsidePageCardProps {
  page: ParsedCardPage;
  lang: AppLanguage;
  onOpenFullPreview: () => void;
}

const OutsidePageCard: React.FC<OutsidePageCardProps> = ({
  page,
  lang,
  onOpenFullPreview,
}) => {
  const cardRef = useRef<HTMLButtonElement | null>(null);
  const frameBoxRef = useRef<HTMLDivElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const [isVisible, setIsVisible] = useState<boolean>(page.index <= 3);
  const [boxWidth, setBoxWidth] = useState<number>(640);
  const [sheetHeight, setSheetHeight] = useState<number>(SHEET_NATURAL_HEIGHT);

  useEffect(() => {
    if (isVisible) return;
    const node = cardRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '400px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    const node = frameBoxRef.current;
    if (!node) return;
    const updateWidth = () => {
      if (node.clientWidth > 0) setBoxWidth(node.clientWidth);
    };
    updateWidth();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(updateWidth);
    ro.observe(node);
    return () => ro.disconnect();
  }, []);

  const handleLoad = useCallback(() => {
    const pageEl = iframeRef.current?.contentDocument?.querySelector(
      '.goethe-page'
    ) as HTMLElement | null;
    if (pageEl) {
      const measured = Math.max(920, pageEl.scrollHeight);
      if (Math.abs(measured - sheetHeight) > 8) {
        setSheetHeight(measured);
      }
    }
  }, [sheetHeight]);

  const maxH = boxWidth < 500 ? 220 : boxWidth < 720 ? 300 : 350;
  const widthScale = Math.max(0.2, (boxWidth - 24) / SHEET_NATURAL_WIDTH);
  const scale = Math.min(widthScale, maxH / sheetHeight);
  const scaledW = Math.round(SHEET_NATURAL_WIDTH * scale);
  const scaledH = Math.round(sheetHeight * scale);

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={onOpenFullPreview}
      className="group block w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/90 text-left shadow-xs transition hover:border-blue-400 hover:shadow-md focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-slate-700/90 dark:bg-slate-900 dark:hover:border-amber-400/70"
    >
      <div
        ref={frameBoxRef}
        className="relative flex w-full items-start justify-center overflow-hidden border-b border-slate-200/80 bg-white px-3 pt-3 pb-2 dark:border-slate-800"
      >
        <div
          className="relative mx-auto overflow-hidden"
          style={{
            width: `${scaledW}px`,
            height: `${scaledH}px`,
          }}
        >
          {isVisible ? (
            <iframe
              ref={iframeRef}
              onLoad={handleLoad}
              srcDoc={page.srcDoc}
              title={page.caption}
              tabIndex={-1}
              scrolling="no"
              sandbox="allow-same-origin"
              className="pointer-events-none block border-0 bg-white"
              style={{
                width: `${SHEET_NATURAL_WIDTH}px`,
                height: `${sheetHeight}px`,
                transform: `scale(${scale})`,
                transformOrigin: 'top left',
              }}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center rounded bg-slate-100 text-xs font-semibold text-slate-400">
              {page.caption}
            </div>
          )}
        </div>

        <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-slate-900/80 px-2.5 py-1 text-[10px] font-bold text-white opacity-0 shadow-sm backdrop-blur-xs transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          <Maximize2 className="h-3 w-3" />
          <span>{lang === 'en' ? 'Open Full Preview' : 'Vollvorschau'}</span>
        </span>
      </div>

      <div className="flex items-center justify-center bg-slate-50/95 px-4 py-2.5 text-center dark:bg-slate-900">
        <span className="text-[13px] font-semibold tracking-tight text-slate-600 group-hover:text-slate-900 sm:text-sm dark:text-slate-300 dark:group-hover:text-white">
          {page.caption}
        </span>
      </div>
    </button>
  );
};

// ---------------------------------------------------------------------------
// Compact Mini A4 Page Card Strip (embedded directly on EACH exam set card)
// ---------------------------------------------------------------------------
interface MiniPageCardProps {
  page: ParsedCardPage;
  onClick: () => void;
}

const MiniPageCard: React.FC<MiniPageCardProps> = ({ page, onClick }) => {
  const boxRef = useRef<HTMLDivElement | null>(null);
  const [boxWidth, setBoxWidth] = useState<number>(110);

  useEffect(() => {
    const node = boxRef.current;
    if (!node) return;
    const update = () => {
      if (node.clientWidth > 0) setBoxWidth(node.clientWidth);
    };
    update();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(update);
    ro.observe(node);
    return () => ro.disconnect();
  }, []);

  const innerW = Math.max(40, boxWidth - 8);
  const scale = innerW / SHEET_NATURAL_WIDTH;
  const scaledH = Math.round(SHEET_NATURAL_HEIGHT * scale);

  return (
    <button
      type="button"
      onClick={onClick}
      title={page.caption}
      className="group/mini flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-slate-50/90 text-left shadow-2xs transition hover:border-blue-500 hover:shadow-sm focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-slate-700/80 dark:bg-slate-800/80 dark:hover:border-amber-400"
    >
      <div
        ref={boxRef}
        className="flex w-full items-start justify-center overflow-hidden border-b border-slate-200/70 bg-white px-1 pt-1 pb-0.5 dark:border-slate-700/70"
      >
        <div
          className="relative mx-auto overflow-hidden"
          style={{
            width: `${Math.round(innerW)}px`,
            height: `${Math.min(scaledH, 165)}px`,
          }}
        >
          <iframe
            srcDoc={page.srcDoc}
            title={page.caption}
            tabIndex={-1}
            scrolling="no"
            sandbox="allow-same-origin"
            className="pointer-events-none block border-0 bg-white"
            style={{
              width: `${SHEET_NATURAL_WIDTH}px`,
              height: `${SHEET_NATURAL_HEIGHT}px`,
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
            }}
          />
        </div>
      </div>
      <div className="w-full truncate bg-slate-50 px-1 py-1 text-center text-[9.5px] font-semibold tracking-tight text-slate-600 group-hover/mini:text-blue-900 dark:bg-slate-900 dark:text-slate-300 dark:group-hover/mini:text-amber-300">
        {page.index}. {page.label}
      </div>
    </button>
  );
};

export interface CompactExamPreviewStripProps {
  exam: ExamSet;
  settings: AppExamSettings;
  isExportReady: boolean;
  onOpenPreview: () => void;
  layout?: 'grid' | 'list';
}

export const CompactExamPreviewStrip: React.FC<CompactExamPreviewStripProps> = ({
  exam,
  settings,
  isExportReady,
  onOpenPreview,
  layout = 'grid',
}) => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState<boolean>(false);
  const lang = settings.appLanguage;

  useEffect(() => {
    if (inView) return;
    const node = hostRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [inView]);

  const pages = useMemo<ParsedCardPage[]>(() => {
    if (!inView || typeof DOMParser === 'undefined') return [];
    const html = ExamExportManager.generateHtmlExport(exam, 'FULL_BOOKLET', settings);
    const parsed = new DOMParser().parseFromString(html, 'text/html');
    const headStyles = Array.from(parsed.querySelectorAll('style'))
      .map((s) => s.textContent || '')
      .join('\n');
    const pageEls = Array.from(parsed.querySelectorAll('.goethe-page'));

    return pageEls.map((el, idx) => {
      const { label, caption } = deriveCardCaption(el, idx, lang);
      return {
        index: idx + 1,
        label,
        caption,
        srcDoc: buildPageSrcDoc(headStyles, el.outerHTML, caption),
      };
    });
  }, [inView, exam, settings, lang, isExportReady]);

  const skeletonLabels =
    lang === 'en'
      ? ['Cover', 'Teil 1', 'Teil 2A', 'Teil 2B', 'Teil 3 (1–6)', 'Teil 3 (7–12)']
      : ['Deckblatt', 'Teil 1', 'Teil 2A', 'Teil 2B', 'Teil 3 (1–6)', 'Teil 3 (7–12)'];

  return (
    <div
      ref={hostRef}
      className="mt-3 border-t border-slate-100 pt-2.5 dark:border-slate-800"
    >
      <div className="mb-1.5 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
        <span>
          {lang === 'en' ? 'A4 Page Previews' : 'A4 Seitenvorschau'}
        </span>
        <span className="font-mono tabular-nums">
          {pages.length || 6} {lang === 'en' ? 'pages' : 'Seiten'}
        </span>
      </div>
      <div
        className={`grid gap-1.5 ${
          layout === 'list' ? 'grid-cols-3 sm:grid-cols-6 gap-2' : 'grid-cols-3'
        }`}
      >
        {pages.length > 0
          ? pages.map((page) => (
              <MiniPageCard
                key={`${exam.serialNumber}-${settings.a4MarginMm}-${page.index}`}
                page={page}
                onClick={onOpenPreview}
              />
            ))
          : skeletonLabels.map((lbl, idx) => (
              <div
                key={lbl}
                className="flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-slate-50 dark:border-slate-700/70 dark:bg-slate-800/60"
              >
                <div className="aspect-[210/297] w-full bg-slate-100/80 dark:bg-slate-800 animate-pulse" />
                <div className="truncate px-1 py-1 text-center text-[9.5px] font-semibold text-slate-400">
                  {idx + 1}. {lbl}
                </div>
              </div>
            ))}
      </div>
    </div>
  );
};

interface A4PagePreviewCardsProps {
  examSets: ExamSet[];
  selectedExam: ExamSet;
  onSelectExam: (exam: ExamSet) => void;
  settings: AppExamSettings;
  isExportReady: boolean;
  onOpenFullPreview: (exam: ExamSet, scope: ExportScope) => void;
  onDownloadPdf?: (exam: ExamSet, scope: ExportScope) => void;
  initialScope?: ExportScope;
}

export const A4PagePreviewCards: React.FC<A4PagePreviewCardsProps> = ({
  examSets,
  selectedExam,
  onSelectExam,
  settings,
  isExportReady,
  onOpenFullPreview,
  onDownloadPdf,
  initialScope = 'FULL_BOOKLET',
}) => {
  const lang = settings.appLanguage;
  const [scope, setScope] = useState<ExportScope>(initialScope);

  useEffect(() => {
    setScope(initialScope);
  }, [initialScope]);

  const currentIdx = useMemo(() => {
    const idx = examSets.findIndex((e) => e.serialNumber === selectedExam.serialNumber);
    return idx >= 0 ? idx : 0;
  }, [examSets, selectedExam.serialNumber]);

  const html = useMemo(() => {
    return ExamExportManager.generateHtmlExport(selectedExam, scope, settings);
  }, [selectedExam, scope, settings, isExportReady]);

  const pages = useMemo<ParsedCardPage[]>(() => {
    if (!html || typeof DOMParser === 'undefined') return [];
    const parsed = new DOMParser().parseFromString(html, 'text/html');
    const headStyles = Array.from(parsed.querySelectorAll('style'))
      .map((s) => s.textContent || '')
      .join('\n');
    const pageEls = Array.from(parsed.querySelectorAll('.goethe-page'));

    return pageEls.map((el, idx) => {
      const { label, caption } = deriveCardCaption(el, idx, lang);
      return {
        index: idx + 1,
        label,
        caption,
        srcDoc: buildPageSrcDoc(headStyles, el.outerHTML, caption),
      };
    });
  }, [html, lang]);

  const handleStep = (delta: number) => {
    if (examSets.length === 0) return;
    const nextIdx = (currentIdx + delta + examSets.length) % examSets.length;
    onSelectExam(examSets[nextIdx]);
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-slate-900">
      {/* Header & Controls */}
      <div className="mb-4 flex flex-col gap-3 border-b border-slate-100 pb-3.5 md:flex-row md:items-center md:justify-between dark:border-slate-800">
        <div>
          <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
            <Eye className="h-4 w-4 text-blue-700 dark:text-amber-400" />
            <span>
              {lang === 'en'
                ? 'A4 Page Previews'
                : 'A4 Seitenvorschau'}
            </span>
            <span className="rounded-full bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              {pages.length} {lang === 'en' ? 'Pages' : 'Seiten'}
            </span>
          </h3>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-mono font-semibold text-blue-900 dark:text-amber-300">
              {selectedExam.serialNumber}
            </span>{' '}
            &bull; {selectedExam.title}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Exam Set Stepper */}
          {examSets.length > 1 && (
            <div className="flex items-center gap-0.5 rounded-lg border border-slate-200 bg-slate-50 p-0.5 dark:border-slate-700 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                className="rounded p-1 text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-700"
                aria-label="Previous exam set"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <select
                value={selectedExam.serialNumber}
                onChange={(e) => {
                  const found = examSets.find((item) => item.serialNumber === e.target.value);
                  if (found) onSelectExam(found);
                }}
                className="max-w-[160px] bg-transparent px-1 text-[11px] font-bold text-slate-800 focus:outline-hidden dark:text-white"
              >
                {examSets.map((exam, i) => (
                  <option
                    key={exam.serialNumber}
                    value={exam.serialNumber}
                    className="bg-white text-slate-900"
                  >
                    {i + 1}. {exam.serialNumber}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => handleStep(1)}
                className="rounded p-1 text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-700"
                aria-label="Next exam set"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          {/* Scope Toggle */}
          <div className="flex items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-[11px] font-bold dark:border-slate-700 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setScope('FULL_BOOKLET')}
              className={`rounded-md px-2 py-1 transition ${
                scope === 'FULL_BOOKLET'
                  ? 'bg-blue-900 text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
              }`}
            >
              {lang === 'en' ? 'Exam' : 'Prüfung'}
            </button>
            <button
              type="button"
              onClick={() => setScope('ANSWER_KEY')}
              className={`rounded-md px-2 py-1 transition ${
                scope === 'ANSWER_KEY'
                  ? 'bg-emerald-700 text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
              }`}
            >
              {lang === 'en' ? 'Answers' : 'Lösungen'}
            </button>
          </div>

          <button
            type="button"
            onClick={() => onOpenFullPreview(selectedExam, scope)}
            className="flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            <span>{lang === 'en' ? 'Full Viewer' : 'Vollansicht'}</span>
          </button>

          {onDownloadPdf && (
            <button
              type="button"
              onClick={() => onDownloadPdf(selectedExam, scope)}
              className="flex items-center gap-1 rounded-lg bg-red-700 px-2.5 py-1.5 text-xs font-bold text-white transition hover:bg-red-800"
            >
              <FileDown className="h-3.5 w-3.5" />
              <span>PDF</span>
            </button>
          )}
        </div>
      </div>

      {/* Vertical Stacked A4 Preview Cards (matching screenshot layout directly on the page!) */}
      <div className="mx-auto max-w-3xl space-y-4 sm:space-y-5">
        {pages.map((page) => (
          <OutsidePageCard
            key={`${selectedExam.serialNumber}-${scope}-${settings.a4MarginMm}-${page.index}`}
            page={page}
            lang={lang}
            onOpenFullPreview={() => onOpenFullPreview(selectedExam, scope)}
          />
        ))}
      </div>
    </section>
  );
};
