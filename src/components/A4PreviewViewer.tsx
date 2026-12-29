import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Columns2,
  Contrast,
  Copy,
  Download,
  Eye,
  FileDown,
  Grid2x2,
  Maximize2,
  Minimize2,
  PanelLeft,
  PanelLeftClose,
  Printer,
  RotateCcw,
  Ruler,
  ScrollText,
  Search,
  Sparkles,
  SunMedium,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { AppLanguage } from '../types/exam';

export type PreviewLayoutMode = 'single' | 'spread' | 'grid';
export type PreviewPaperTone = 'white' | 'cream' | 'dim';

export interface A4PreviewViewerProps {
  html: string;
  title: string;
  lang: AppLanguage;
  marginMm: number;
  onChangeMarginMm?: (mm: number) => void;
  onDownloadPdf?: () => void;
  onPrint?: () => void;
  onDownloadHtml?: () => void;
  onCopyHtml?: () => void;
  onPrevExam?: () => void;
  onNextExam?: () => void;
  examCounterLabel?: string;
  headerLeftSlot?: React.ReactNode;
  onClose?: () => void;
  initialLayoutMode?: PreviewLayoutMode;
  minHeightClass?: string;
}

interface PageMeta {
  index: number;
  label: string;
}

function derivePageLabel(pageEl: Element, idx: number, lang: AppLanguage): string {
  const rawText = (pageEl.textContent || '').replace(/\s+/g, ' ').trim();
  if (/Inhaltsverzeichnis/i.test(rawText)) return lang === 'en' ? 'Contents' : 'Inhalt';
  if (/Kandidatenblätter/i.test(rawText) && /FAMILIENNAME/i.test(rawText)) {
    return lang === 'en' ? 'Cover Sheet' : 'Deckblatt';
  }
  if (/Bewertungsbogen|LÖSUNGSSCHLÜSSEL|MUSTERDIALOG/i.test(rawText)) {
    return lang === 'en' ? 'Key / Rubric' : 'Lösung / Bew.';
  }
  if (/Teil\s*1\b/i.test(rawText) && /vorstellen/i.test(rawText)) return 'Teil 1';
  if (/Teil\s*2\b/i.test(rawText) && /Thema\s*A/i.test(rawText)) return 'Teil 2A';
  if (/Teil\s*2\b/i.test(rawText) && /Thema\s*B/i.test(rawText)) return 'Teil 2B';
  if (/Teil\s*2\b/i.test(rawText)) return 'Teil 2';
  if (/Teil\s*3\b/i.test(rawText)) return 'Teil 3';
  return `${lang === 'en' ? 'Page' : 'Seite'} ${idx + 1}`;
}

export const A4PreviewViewer: React.FC<A4PreviewViewerProps> = ({
  html,
  title,
  lang,
  marginMm,
  onChangeMarginMm,
  onDownloadPdf,
  onPrint,
  onDownloadHtml,
  onCopyHtml,
  onPrevExam,
  onNextExam,
  examCounterLabel,
  headerLeftSlot,
  onClose,
  initialLayoutMode = 'single',
  minHeightClass = 'h-[620px]',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const iframeHostRef = useRef<HTMLDivElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const [zoom, setZoom] = useState<number>(0.95);
  const [layoutMode, setLayoutMode] = useState<PreviewLayoutMode>(initialLayoutMode);
  const [paperTone, setPaperTone] = useState<PreviewPaperTone>('white');
  const [grayscale, setGrayscale] = useState<boolean>(false);
  const [showMarginGuides, setShowMarginGuides] = useState<boolean>(false);
  const [showRegMarks, setShowRegMarks] = useState<boolean>(true);
  const [showThumbnails, setShowThumbnails] = useState<boolean>(false);
  const [showSourceCode, setShowSourceCode] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [showZoomMenu, setShowZoomMenu] = useState<boolean>(false);

  const [pages, setPages] = useState<PageMeta[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [copiedLocal, setCopiedLocal] = useState<boolean>(false);

  // Search state
  const [showSearch, setShowSearch] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [matchCount, setMatchCount] = useState<number>(0);
  const [activeMatchIdx, setActiveMatchIdx] = useState<number>(0);
  const matchElementsRef = useRef<HTMLElement[]>([]);

  const htmlStats = useMemo(() => {
    const bytes = new Blob([html]).size;
    const kb = (bytes / 1024).toFixed(1);
    const lines = html ? html.split('\n').length : 0;
    return { kb, lines };
  }, [html]);

  const applyIframeEnhancements = useCallback(() => {
    const iframe = iframeRef.current;
    const doc = iframe?.contentDocument;
    if (!doc || !doc.head || !doc.body) return;

    doc.documentElement.style.zoom = String(zoom);

    let styleEl = doc.getElementById('a4-preview-overrides') as HTMLStyleElement | null;
    if (!styleEl) {
      styleEl = doc.createElement('style');
      styleEl.id = 'a4-preview-overrides';
      doc.head.appendChild(styleEl);
    }

    const canvasBg =
      paperTone === 'dim' ? '#0f172a' : paperTone === 'cream' ? '#ede5d5' : '#e2e8f0';
    const sheetBg =
      paperTone === 'cream' ? '#fbf6ea' : paperTone === 'dim' ? '#f1f5f9' : '#ffffff';

    const layoutCss =
      layoutMode === 'spread'
        ? `
          body {
            display: flex !important;
            flex-wrap: wrap !important;
            justify-content: center !important;
            align-items: flex-start !important;
            gap: 24px !important;
            padding: 24px !important;
          }
          .goethe-page {
            width: 780px !important;
            flex: 0 0 780px !important;
            margin: 0 !important;
            box-sizing: border-box !important;
          }
          .page-break-before {
            margin-top: 0 !important;
          }
        `
        : layoutMode === 'grid'
        ? `
          body {
            display: grid !important;
            grid-template-columns: repeat(auto-fill, minmax(360px, 1fr)) !important;
            gap: 20px !important;
            padding: 24px !important;
            align-items: start !important;
          }
          .goethe-page {
            width: 100% !important;
            max-width: none !important;
            margin: 0 !important;
            box-sizing: border-box !important;
          }
          .page-break-before {
            margin-top: 0 !important;
          }
        `
        : `
          body {
            padding: 24px 16px !important;
          }
          .goethe-page {
            margin: 0 auto 28px auto !important;
            box-sizing: border-box !important;
          }
        `;

    const marginGuideCss = showMarginGuides
      ? `
        .goethe-page::after {
          content: "DIN A4 SAFE MARGIN (${marginMm}mm)";
          position: absolute;
          inset: ${Math.max(8, Math.min(30, marginMm))}mm;
          border: 1.5px dashed rgba(220, 38, 38, 0.55);
          pointer-events: none;
          z-index: 40;
          font-size: 9px;
          font-weight: 700;
          font-family: ui-monospace, SFMono-Regular, monospace;
          color: rgba(185, 28, 28, 0.75);
          padding: 3px 6px;
          letter-spacing: 0.04em;
        }
      `
      : '';

    const grayscaleCss = grayscale
      ? `
        .goethe-page {
          filter: grayscale(100%) contrast(1.08);
        }
      `
      : '';

    const regMarksCss = showRegMarks
      ? ''
      : `
        .reg-mark {
          display: none !important;
        }
      `;

    styleEl.textContent = `
      @media screen {
        html, body {
          background: ${canvasBg} !important;
          transition: background 0.15s ease;
        }
        .goethe-page {
          background: ${sheetBg} !important;
          box-shadow: 0 10px 30px rgba(15, 23, 42, 0.18) !important;
          border-radius: 3px;
          position: relative;
        }
        .goethe-page.a4-active-page {
          outline: 2px solid #f59e0b;
          outline-offset: 2px;
        }
        mark.a4-search-hit {
          background: #fde047;
          color: #0f172a;
          border-radius: 2px;
          padding: 0 1px;
        }
        mark.a4-search-hit.a4-search-active {
          background: #f97316;
          color: #ffffff;
          outline: 2px solid #ea580c;
        }
        ${layoutCss}
        ${marginGuideCss}
        ${grayscaleCss}
        ${regMarksCss}
      }
    `;

    const pageNodes = Array.from(doc.querySelectorAll('.goethe-page'));
    const nextMeta: PageMeta[] = pageNodes.map((el, idx) => ({
      index: idx + 1,
      label: derivePageLabel(el, idx, lang),
    }));
    setPages(nextMeta);
    setCurrentPage((prev) => Math.min(Math.max(1, prev), Math.max(1, nextMeta.length)));
  }, [zoom, paperTone, layoutMode, showMarginGuides, marginMm, grayscale, showRegMarks, lang]);

  const clearSearchHighlights = useCallback((doc: Document) => {
    const marks = Array.from(doc.querySelectorAll('mark.a4-search-hit'));
    marks.forEach((mark) => {
      const parent = mark.parentNode;
      if (!parent) return;
      parent.replaceChild(doc.createTextNode(mark.textContent || ''), mark);
      parent.normalize();
    });
    matchElementsRef.current = [];
  }, []);

  const runSearch = useCallback(
    (query: string) => {
      const doc = iframeRef.current?.contentDocument;
      if (!doc || !doc.body) return;
      clearSearchHighlights(doc);

      const trimmed = query.trim();
      if (!trimmed) {
        setMatchCount(0);
        setActiveMatchIdx(0);
        return;
      }

      const lowerQuery = trimmed.toLowerCase();
      const walker = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          const parent = node.parentElement;
          if (!parent) return NodeFilter.FILTER_REJECT;
          const tag = parent.tagName.toLowerCase();
          if (tag === 'style' || tag === 'script' || tag === 'mark') {
            return NodeFilter.FILTER_REJECT;
          }
          return (node.nodeValue || '').toLowerCase().includes(lowerQuery)
            ? NodeFilter.FILTER_ACCEPT
            : NodeFilter.FILTER_SKIP;
        },
      });

      const textNodes: Text[] = [];
      let current = walker.nextNode();
      while (current) {
        textNodes.push(current as Text);
        current = walker.nextNode();
      }

      const createdMarks: HTMLElement[] = [];
      textNodes.forEach((node) => {
        const text = node.nodeValue || '';
        const lower = text.toLowerCase();
        let pos = 0;
        let idx = lower.indexOf(lowerQuery, pos);
        if (idx === -1) return;

        const frag = doc.createDocumentFragment();
        while (idx !== -1) {
          if (idx > pos) {
            frag.appendChild(doc.createTextNode(text.slice(pos, idx)));
          }
          const mark = doc.createElement('mark');
          mark.className = 'a4-search-hit';
          mark.textContent = text.slice(idx, idx + trimmed.length);
          frag.appendChild(mark);
          createdMarks.push(mark);
          pos = idx + trimmed.length;
          idx = lower.indexOf(lowerQuery, pos);
        }
        if (pos < text.length) {
          frag.appendChild(doc.createTextNode(text.slice(pos)));
        }
        node.parentNode?.replaceChild(frag, node);
      });

      matchElementsRef.current = createdMarks;
      setMatchCount(createdMarks.length);
      if (createdMarks.length > 0) {
        setActiveMatchIdx(0);
        createdMarks[0].classList.add('a4-search-active');
        createdMarks[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        setActiveMatchIdx(0);
      }
    },
    [clearSearchHighlights]
  );

  const jumpToMatch = useCallback((nextIdx: number) => {
    const marks = matchElementsRef.current;
    if (marks.length === 0) return;
    const normalized = ((nextIdx % marks.length) + marks.length) % marks.length;
    marks.forEach((m, i) => {
      m.classList.toggle('a4-search-active', i === normalized);
    });
    setActiveMatchIdx(normalized);
    marks[normalized].scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, []);

  useEffect(() => {
    if (!showSourceCode) {
      applyIframeEnhancements();
    }
  }, [applyIframeEnhancements, showSourceCode]);

  useEffect(() => {
    if (!showSourceCode) {
      runSearch(searchQuery);
    }
  }, [searchQuery, showSourceCode, runSearch]);

  const goToPage = useCallback((pageNum: number) => {
    const doc = iframeRef.current?.contentDocument;
    if (!doc) return;
    const nodes = Array.from(doc.querySelectorAll('.goethe-page'));
    if (nodes.length === 0) return;
    const clamped = Math.max(1, Math.min(nodes.length, pageNum));
    const target = nodes[clamped - 1] as HTMLElement;
    nodes.forEach((el, i) => el.classList.toggle('a4-active-page', i === clamped - 1));
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setCurrentPage(clamped);
  }, []);

  const handleFitWidth = useCallback(() => {
    const hostWidth = iframeHostRef.current?.clientWidth || 820;
    const available = Math.max(300, hostWidth - 64);
    const pageTargetWidth = layoutMode === 'spread' ? 1620 : layoutMode === 'grid' ? 780 : 830;
    const next = Math.max(0.4, Math.min(1.6, Number((available / pageTargetWidth).toFixed(2))));
    setZoom(next);
    setShowZoomMenu(false);
  }, [layoutMode]);

  const handleFitPage = useCallback(() => {
    const hostHeight = iframeHostRef.current?.clientHeight || 620;
    const available = Math.max(280, hostHeight - 56);
    const next = Math.max(0.4, Math.min(1.4, Number((available / 1060).toFixed(2))));
    setZoom(next);
    setShowZoomMenu(false);
  }, []);

  const handleIframeLoad = useCallback(() => {
    applyIframeEnhancements();
    if (searchQuery.trim()) {
      runSearch(searchQuery);
    }
    const win = iframeRef.current?.contentWindow;
    const doc = iframeRef.current?.contentDocument;
    if (!win || !doc) return;

    const onScroll = () => {
      const nodes = Array.from(doc.querySelectorAll('.goethe-page')) as HTMLElement[];
      if (nodes.length === 0) return;
      const viewMid = win.innerHeight * 0.35;
      let closestIdx = 0;
      let closestDist = Infinity;
      nodes.forEach((el, i) => {
        const rect = el.getBoundingClientRect();
        const dist = Math.abs(rect.top - viewMid);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = i;
        }
      });
      setCurrentPage(closestIdx + 1);
    };

    win.removeEventListener('scroll', onScroll);
    win.addEventListener('scroll', onScroll, { passive: true });
  }, [applyIframeEnhancements, runSearch, searchQuery]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT');

      if (e.key === 'Escape') {
        if (showSearch) {
          setShowSearch(false);
          setSearchQuery('');
        } else if (isFullscreen) {
          setIsFullscreen(false);
        }
        return;
      }

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'f') {
        if (containerRef.current?.contains(document.activeElement) || isFullscreen) {
          e.preventDefault();
          setShowSearch(true);
          setTimeout(() => searchInputRef.current?.focus(), 40);
        }
        return;
      }

      if (isInput) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        if (isFullscreen && pages.length > 0) {
          e.preventDefault();
          goToPage(currentPage + 1);
        }
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        if (isFullscreen && pages.length > 0) {
          e.preventDefault();
          goToPage(currentPage - 1);
        }
      } else if (e.key === '+' || e.key === '=') {
        if (isFullscreen) {
          e.preventDefault();
          setZoom((z) => Math.min(1.8, Number((z + 0.1).toFixed(2))));
        }
      } else if (e.key === '-') {
        if (isFullscreen) {
          e.preventDefault();
          setZoom((z) => Math.max(0.4, Number((z - 0.1).toFixed(2))));
        }
      } else if (e.key === '0' && isFullscreen) {
        e.preventDefault();
        setZoom(1.0);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreen, showSearch, pages.length, currentPage, goToPage]);

  const handleCopyClick = () => {
    if (onCopyHtml) {
      onCopyHtml();
    } else {
      navigator.clipboard.writeText(html);
    }
    setCopiedLocal(true);
    setTimeout(() => setCopiedLocal(false), 2000);
  };

  const handleToggleSearch = () => {
    setShowSearch((prev) => {
      const next = !prev;
      if (next) {
        setShowSourceCode(false);
        setTimeout(() => searchInputRef.current?.focus(), 40);
      } else {
        setSearchQuery('');
      }
      return next;
    });
  };

  const zoomPresets = [0.5, 0.75, 1.0, 1.25, 1.5];

  return (
    <div
      ref={containerRef}
      tabIndex={-1}
      className={
        isFullscreen
          ? 'fixed inset-0 z-[70] flex flex-col bg-slate-900 text-slate-100'
          : `flex flex-col flex-1 min-h-0 bg-slate-100 dark:bg-slate-950 ${minHeightClass}`
      }
    >
      {/* Row 1: Primary Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-3 py-2 dark:border-slate-800 dark:bg-slate-900 shrink-0">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          {headerLeftSlot}

          {(onPrevExam || onNextExam) && (
            <div className="flex items-center gap-0.5 rounded-lg border border-slate-200 bg-slate-50 px-1 py-0.5 dark:border-slate-700 dark:bg-slate-800">
              <button
                type="button"
                onClick={onPrevExam}
                className="rounded p-1 text-slate-600 hover:bg-slate-200 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-700"
                title={lang === 'en' ? 'Previous exam set' : 'Vorheriger Prüfungssatz'}
                aria-label="Previous exam set"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              {examCounterLabel && (
                <span className="px-1.5 font-mono text-[11px] font-bold text-slate-700 tabular-nums dark:text-slate-200">
                  {examCounterLabel}
                </span>
              )}
              <button
                type="button"
                onClick={onNextExam}
                className="rounded p-1 text-slate-600 hover:bg-slate-200 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-700"
                title={lang === 'en' ? 'Next exam set' : 'Nächster Prüfungssatz'}
                aria-label="Next exam set"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {onDownloadPdf && (
            <button
              type="button"
              onClick={onDownloadPdf}
              className="flex items-center gap-1.5 rounded-lg bg-red-600 px-2.5 py-1.5 text-xs font-bold text-white shadow-xs transition hover:bg-red-700 whitespace-nowrap"
              title={lang === 'en' ? 'Download vector PDF' : 'PDF direkt herunterladen'}
            >
              <FileDown className="h-3.5 w-3.5" />
              <span>{lang === 'en' ? 'PDF' : 'PDF laden'}</span>
            </button>
          )}
          {onPrint && (
            <button
              type="button"
              onClick={onPrint}
              className="flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 whitespace-nowrap"
              title={lang === 'en' ? 'Open A4 print dialog' : 'A4 PDF drucken'}
            >
              <Printer className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{lang === 'en' ? 'Print' : 'Drucken'}</span>
            </button>
          )}
          {onDownloadHtml && (
            <button
              type="button"
              onClick={onDownloadHtml}
              className="flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 whitespace-nowrap"
              title={lang === 'en' ? 'Download offline HTML' : 'HTML-Datei herunterladen'}
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">HTML</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleCopyClick}
            className="flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 whitespace-nowrap"
            title={lang === 'en' ? 'Copy HTML source' : 'HTML-Code kopieren'}
          >
            {copiedLocal ? (
              <Check className="h-3.5 w-3.5 text-emerald-600" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">
              {copiedLocal ? (lang === 'en' ? 'Copied' : 'Kopiert') : 'Code'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setIsFullscreen((f) => !f)}
            className={`flex items-center gap-1 rounded-lg border px-2 py-1.5 text-xs font-bold transition whitespace-nowrap ${
              isFullscreen
                ? 'border-amber-500 bg-amber-500 text-slate-950'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
            title={
              isFullscreen
                ? lang === 'en'
                  ? 'Exit fullscreen (Esc)'
                  : 'Vollbild beenden (Esc)'
                : lang === 'en'
                ? 'Fullscreen preview'
                : 'Vollbild-Vorschau'
            }
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" />
            )}
            <span className="hidden md:inline">
              {isFullscreen
                ? lang === 'en'
                  ? 'Exit'
                  : 'Beenden'
                : lang === 'en'
                ? 'Fullscreen'
                : 'Vollbild'}
            </span>
          </button>

          {onClose && !isFullscreen && (
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800"
              aria-label={lang === 'en' ? 'Close preview' : 'Vorschau schließen'}
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Row 2: Rich Preview Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-3 py-1.5 text-xs dark:border-slate-800 dark:bg-slate-950/80 shrink-0">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowThumbnails((s) => !s)}
            className={`flex items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-semibold transition ${
              showThumbnails
                ? 'border-blue-600 bg-blue-900 text-white dark:bg-blue-700'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
            title={lang === 'en' ? 'Toggle page outline panel' : 'Seitenübersicht ein-/ausblenden'}
          >
            {showThumbnails ? (
              <PanelLeftClose className="h-3.5 w-3.5" />
            ) : (
              <PanelLeft className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">{lang === 'en' ? 'Pages' : 'Seiten'}</span>
          </button>

          {pages.length > 0 && !showSourceCode && (
            <div className="flex items-center gap-0.5 rounded-md border border-slate-300 bg-white px-1 py-0.5 dark:border-slate-700 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage <= 1}
                className="rounded p-0.5 text-slate-600 hover:bg-slate-100 disabled:opacity-35 dark:text-slate-300 dark:hover:bg-slate-700"
                title={lang === 'en' ? 'Previous page' : 'Vorherige Seite'}
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <select
                value={currentPage}
                onChange={(e) => goToPage(Number(e.target.value))}
                className="bg-transparent font-mono text-[11px] font-bold text-slate-800 focus:outline-hidden tabular-nums dark:text-amber-300"
                aria-label={lang === 'en' ? 'Jump to page' : 'Zu Seite springen'}
              >
                {pages.map((p) => (
                  <option key={p.index} value={p.index} className="text-slate-900 bg-white">
                    {p.index} / {pages.length} · {p.label}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage >= pages.length}
                className="rounded p-0.5 text-slate-600 hover:bg-slate-100 disabled:opacity-35 dark:text-slate-300 dark:hover:bg-slate-700"
                title={lang === 'en' ? 'Next page' : 'Nächste Seite'}
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          <div className="flex items-center rounded-md border border-slate-300 bg-white p-0.5 dark:border-slate-700 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => {
                setLayoutMode('single');
                setShowSourceCode(false);
              }}
              className={`rounded p-1 transition ${
                layoutMode === 'single' && !showSourceCode
                  ? 'bg-blue-900 text-white'
                  : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
              title={lang === 'en' ? 'Single page scroll' : 'Einzelseiten-Ansicht'}
              aria-label="Single page view"
            >
              <ScrollText className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                setLayoutMode('spread');
                setShowSourceCode(false);
              }}
              className={`rounded p-1 transition ${
                layoutMode === 'spread' && !showSourceCode
                  ? 'bg-blue-900 text-white'
                  : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
              title={lang === 'en' ? 'Two-page book spread' : 'Doppelseiten-Ansicht'}
              aria-label="Two-page spread view"
            >
              <Columns2 className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                setLayoutMode('grid');
                setShowSourceCode(false);
              }}
              className={`rounded p-1 transition ${
                layoutMode === 'grid' && !showSourceCode
                  ? 'bg-blue-900 text-white'
                  : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
              title={lang === 'en' ? 'Contact sheet grid' : 'Übersichtsraster'}
              aria-label="Grid overview"
            >
              <Grid2x2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <div className="relative flex items-center gap-0.5 rounded-md border border-slate-300 bg-white px-1 py-0.5 dark:border-slate-700 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.4, Number((z - 0.1).toFixed(2))))}
              disabled={zoom <= 0.4}
              className="rounded p-0.5 text-slate-600 hover:bg-slate-100 disabled:opacity-40 dark:text-slate-300 dark:hover:bg-slate-700"
              title={lang === 'en' ? 'Zoom out (-)' : 'Verkleinern (-)'}
              aria-label="Zoom out"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setShowZoomMenu((s) => !s)}
              className="min-w-[42px] rounded px-1 py-0.5 text-center font-mono text-[11px] font-bold text-slate-800 hover:bg-slate-100 tabular-nums dark:text-amber-300 dark:hover:bg-slate-700"
              title={lang === 'en' ? 'Zoom presets' : 'Zoom-Stufen'}
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.8, Number((z + 0.1).toFixed(2))))}
              disabled={zoom >= 1.8}
              className="rounded p-0.5 text-slate-600 hover:bg-slate-100 disabled:opacity-40 dark:text-slate-300 dark:hover:bg-slate-700"
              title={lang === 'en' ? 'Zoom in (+)' : 'Vergrößern (+)'}
              aria-label="Zoom in"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
            {zoom !== 1.0 && (
              <button
                type="button"
                onClick={() => setZoom(1.0)}
                className="ml-0.5 border-l border-slate-200 pl-1 text-slate-500 hover:text-slate-900 dark:border-slate-700 dark:text-slate-400 dark:hover:text-white"
                title={lang === 'en' ? 'Reset zoom (0)' : '100% (0)'}
                aria-label="Reset zoom"
              >
                <RotateCcw className="h-3 w-3" />
              </button>
            )}

            {showZoomMenu && (
              <div className="absolute right-0 top-full z-30 mt-1 w-32 rounded-lg border border-slate-200 bg-white p-1 shadow-xl dark:border-slate-700 dark:bg-slate-800">
                <button
                  type="button"
                  onClick={handleFitWidth}
                  className="flex w-full items-center justify-between rounded px-2 py-1 text-left text-[11px] font-semibold text-blue-800 hover:bg-blue-50 dark:text-blue-300 dark:hover:bg-slate-700"
                >
                  <span>{lang === 'en' ? 'Fit Width' : 'Seitenbreite'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleFitPage}
                  className="flex w-full items-center justify-between rounded px-2 py-1 text-left text-[11px] font-semibold text-blue-800 hover:bg-blue-50 dark:text-blue-300 dark:hover:bg-slate-700"
                >
                  <span>{lang === 'en' ? 'Fit Page' : 'Ganze Seite'}</span>
                </button>
                <div className="my-1 border-t border-slate-100 dark:border-slate-700" />
                {zoomPresets.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setZoom(preset);
                      setShowZoomMenu(false);
                    }}
                    className={`flex w-full items-center justify-between rounded px-2 py-1 font-mono text-[11px] ${
                      Math.abs(zoom - preset) < 0.02
                        ? 'bg-blue-900 font-bold text-white'
                        : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    <span>{Math.round(preset * 100)}%</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setShowMarginGuides((v) => !v)}
            className={`flex items-center gap-1 rounded-md border px-1.5 py-1 text-[11px] font-semibold transition ${
              showMarginGuides
                ? 'border-red-500 bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300'
                : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
            title={
              lang === 'en' ? 'Show DIN A4 print margin guides' : 'DIN A4 Druckränder einblenden'
            }
          >
            <Ruler className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">{lang === 'en' ? 'Margins' : 'Ränder'}</span>
          </button>

          <button
            type="button"
            onClick={() => setGrayscale((v) => !v)}
            className={`flex items-center gap-1 rounded-md border px-1.5 py-1 text-[11px] font-semibold transition ${
              grayscale
                ? 'border-slate-900 bg-slate-900 text-amber-300 dark:border-amber-400'
                : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
            title={
              lang === 'en'
                ? 'Simulate black-and-white photocopy print'
                : 'Schwarz-Weiß-Kopie simulieren'
            }
          >
            <Contrast className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">{lang === 'en' ? 'B&W' : 'S/W'}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setPaperTone((t) => (t === 'white' ? 'cream' : t === 'cream' ? 'dim' : 'white'))
            }
            className={`flex items-center gap-1 rounded-md border px-1.5 py-1 text-[11px] font-semibold transition ${
              paperTone !== 'white'
                ? 'border-amber-500 bg-amber-50 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300'
                : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
            title={
              lang === 'en'
                ? `Paper tone: ${paperTone} (click to cycle)`
                : `Papiermodus: ${paperTone} (wechseln)`
            }
          >
            <SunMedium className="h-3.5 w-3.5" />
            <span className="hidden xl:inline capitalize">{paperTone}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowRegMarks((v) => !v)}
            className={`hidden md:flex items-center gap-1 rounded-md border px-1.5 py-1 text-[11px] font-semibold transition ${
              showRegMarks
                ? 'border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                : 'border-slate-300 bg-slate-100 text-slate-400 line-through dark:border-slate-700 dark:bg-slate-900'
            }`}
            title={
              lang === 'en'
                ? 'Toggle corner registration marks'
                : 'Passermarken ein-/ausblenden'
            }
          >
            <Sparkles className="h-3 w-3" />
          </button>

          <button
            type="button"
            onClick={handleToggleSearch}
            className={`flex items-center gap-1 rounded-md border px-1.5 py-1 text-[11px] font-semibold transition ${
              showSearch
                ? 'border-amber-500 bg-amber-400 text-slate-950'
                : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
            title={lang === 'en' ? 'Find in preview (Ctrl+F)' : 'In Vorschau suchen (Strg+F)'}
            aria-label="Search in preview"
          >
            <Search className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => {
              setShowSourceCode((s) => !s);
              if (!showSourceCode) setShowSearch(false);
            }}
            className={`flex items-center gap-1 rounded-md border px-1.5 py-1 text-[11px] font-semibold transition ${
              showSourceCode
                ? 'border-emerald-600 bg-emerald-700 text-white'
                : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
            title={
              showSourceCode
                ? lang === 'en'
                  ? 'Show rendered preview'
                  : 'Gerenderte Vorschau anzeigen'
                : lang === 'en'
                ? 'Inspect HTML source'
                : 'HTML-Quelltext anzeigen'
            }
          >
            {showSourceCode ? <Eye className="h-3.5 w-3.5" /> : <Code2 className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {showSearch && (
        <div className="flex flex-wrap items-center gap-2 border-b border-amber-300 bg-amber-50 px-3 py-1.5 text-xs dark:border-amber-800 dark:bg-amber-950/50 shrink-0">
          <Search className="h-3.5 w-3.5 text-amber-700 dark:text-amber-400 shrink-0" />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                jumpToMatch(e.shiftKey ? activeMatchIdx - 1 : activeMatchIdx + 1);
              }
            }}
            placeholder={
              lang === 'en'
                ? 'Search text in preview (e.g. Teil 2, Hobby, bitte)...'
                : 'Text in Vorschau suchen (z. B. Teil 2, Hobby, bitte)...'
            }
            className="min-w-[180px] flex-1 rounded-md border border-amber-300 bg-white px-2.5 py-1 text-xs text-slate-900 focus:border-blue-600 focus:outline-hidden dark:border-amber-700 dark:bg-slate-900 dark:text-white"
          />
          <span className="font-mono text-[11px] font-bold text-amber-900 tabular-nums dark:text-amber-300">
            {matchCount > 0 ? `${activeMatchIdx + 1} / ${matchCount}` : searchQuery ? '0 / 0' : ''}
          </span>
          <button
            type="button"
            disabled={matchCount === 0}
            onClick={() => jumpToMatch(activeMatchIdx - 1)}
            className="rounded border border-amber-300 bg-white p-1 text-slate-700 hover:bg-amber-100 disabled:opacity-40 dark:border-amber-700 dark:bg-slate-800 dark:text-slate-200"
            title={lang === 'en' ? 'Previous match' : 'Vorheriger Treffer'}
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            disabled={matchCount === 0}
            onClick={() => jumpToMatch(activeMatchIdx + 1)}
            className="rounded border border-amber-300 bg-white p-1 text-slate-700 hover:bg-amber-100 disabled:opacity-40 dark:border-amber-700 dark:bg-slate-800 dark:text-slate-200"
            title={lang === 'en' ? 'Next match' : 'Nächster Treffer'}
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              setShowSearch(false);
              setSearchQuery('');
            }}
            className="rounded p-1 text-amber-800 hover:bg-amber-200/70 dark:text-amber-300"
            aria-label="Close search"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      <div className="flex flex-1 min-h-0 overflow-hidden">
        {showThumbnails && !showSourceCode && (
          <aside className="w-44 shrink-0 overflow-y-auto border-r border-slate-200 bg-white p-2.5 dark:border-slate-800 dark:bg-slate-900 space-y-1.5">
            <div className="mb-1 flex items-center justify-between px-1">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {lang === 'en' ? 'Page Outline' : 'Seitenübersicht'}
              </span>
              <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {pages.length}
              </span>
            </div>
            {pages.map((p) => {
              const active = p.index === currentPage;
              return (
                <button
                  key={p.index}
                  type="button"
                  onClick={() => goToPage(p.index)}
                  className={`flex w-full items-center gap-2 rounded-lg border px-2 py-2 text-left transition ${
                    active
                      ? 'border-blue-600 bg-blue-50 text-blue-950 shadow-xs dark:border-amber-400 dark:bg-blue-950/60 dark:text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-300'
                  }`}
                >
                  <div
                    className={`flex h-9 w-7 shrink-0 items-center justify-center rounded border bg-white font-mono text-[10px] font-black shadow-xs ${
                      active
                        ? 'border-blue-600 text-blue-900 dark:border-amber-400'
                        : 'border-slate-300 text-slate-500'
                    }`}
                  >
                    {p.index}
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-[11px] font-bold">{p.label}</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400">DIN A4</div>
                  </div>
                </button>
              );
            })}
            {pages.length === 0 && (
              <p className="px-1 py-4 text-[11px] text-slate-400">
                {lang === 'en' ? 'Loading pages...' : 'Seiten werden geladen...'}
              </p>
            )}
          </aside>
        )}

        <div
          ref={iframeHostRef}
          className={`flex-1 min-w-0 min-h-0 overflow-hidden flex ${
            paperTone === 'dim'
              ? 'bg-slate-900'
              : paperTone === 'cream'
              ? 'bg-[#ede5d5]'
              : 'bg-slate-200 dark:bg-slate-950'
          }`}
          onClick={() => {
            if (showZoomMenu) setShowZoomMenu(false);
          }}
        >
          {showSourceCode ? (
            <div className="flex-1 overflow-auto bg-slate-950 p-4 font-mono text-[11px] leading-relaxed text-emerald-200">
              <div className="mb-2 flex items-center justify-between border-b border-slate-800 pb-2 text-slate-400">
                <span>
                  {lang === 'en' ? 'Generated DIN A4 HTML Source' : 'Generierter DIN A4 HTML-Code'}
                </span>
                <span>
                  {htmlStats.lines} {lang === 'en' ? 'lines' : 'Zeilen'} &bull; {htmlStats.kb} KB
                </span>
              </div>
              <pre className="whitespace-pre-wrap break-words select-all">{html}</pre>
            </div>
          ) : (
            <iframe
              ref={iframeRef}
              onLoad={handleIframeLoad}
              title={title}
              srcDoc={html}
              className="h-full w-full border-0 bg-white"
              sandbox="allow-same-origin allow-scripts"
            />
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-white px-3 py-1.5 text-[11px] text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 shrink-0">
        <div className="flex flex-wrap items-center gap-3">
          <span className="flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-200">
            <BookOpen className="h-3.5 w-3.5 text-blue-700 dark:text-amber-400" />
            <span>DIN A4 (210 &times; 297 mm)</span>
          </span>
          <span className="font-mono tabular-nums">
            {pages.length > 0
              ? `${lang === 'en' ? 'Page' : 'Seite'} ${currentPage} / ${pages.length}`
              : ''}
          </span>
          <span className="hidden sm:inline font-mono tabular-nums text-slate-500">
            {htmlStats.kb} KB
          </span>
          {grayscale && (
            <span className="rounded bg-slate-900 px-1.5 py-0.5 text-[10px] font-bold text-amber-300">
              {lang === 'en' ? 'B&W PROOF' : 'S/W-VORSCHAU'}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {onChangeMarginMm && (
            <div className="flex items-center gap-1">
              <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                {lang === 'en' ? 'Margin:' : 'Rand:'}
              </span>
              {[10, 15, 20].map((mm) => (
                <button
                  key={mm}
                  type="button"
                  onClick={() => onChangeMarginMm(mm)}
                  className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold tabular-nums transition ${
                    marginMm === mm
                      ? 'bg-blue-900 text-white dark:bg-amber-500 dark:text-slate-950'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {mm}mm
                </button>
              ))}
            </div>
          )}
          <span className="hidden lg:inline text-[10px] text-slate-400">
            {lang === 'en'
              ? 'Ctrl+F search · Fullscreen: ←/→ pages, +/- zoom, Esc'
              : 'Strg+F suchen · Vollbild: ←/→ Seiten, +/- Zoom, Esc'}
          </span>
        </div>
      </div>
    </div>
  );
};
