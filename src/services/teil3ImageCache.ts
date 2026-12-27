import {
  ALL_AUTHENTIC_TEIL3_IMAGE_PATHS,
  getBildkarteImagePath,
  renderBildkarteSvgString,
} from '../data/bildkarteArtwork';
import { EXAM_SETS } from '../data/examSets';
import { extractTeil3PictureCards } from '../data/sprechenSpec';

export interface ArtworkCacheStatus {
  ready: boolean;
  loaded: number;
  total: number;
}

const assetDataUrlCache = new Map<string, string>();
const svgDataUrlCache = new Map<string, string>();

let preloadPromise: Promise<void> | null = null;
let cacheStatus: ArtworkCacheStatus = {
  ready: false,
  loaded: 0,
  total: ALL_AUTHENTIC_TEIL3_IMAGE_PATHS.length,
};

const listeners = new Set<(status: ArtworkCacheStatus) => void>();

function notifyListeners(): void {
  const snapshot = { ...cacheStatus };
  listeners.forEach((cb) => cb(snapshot));
}

export function getArtworkCacheStatus(): ArtworkCacheStatus {
  return { ...cacheStatus };
}

export function subscribeArtworkCacheStatus(
  cb: (status: ArtworkCacheStatus) => void
): () => void {
  listeners.add(cb);
  cb({ ...cacheStatus });
  return () => {
    listeners.delete(cb);
  };
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Failed to read blob as data URL'));
      }
    };
    reader.onerror = () => reject(reader.error || new Error('FileReader error'));
    reader.readAsDataURL(blob);
  });
}

function rasterizeSvgToPngDataUrl(svgMarkup: string, size: number = 240): Promise<string> {
  return new Promise((resolve, reject) => {
    if (typeof document === 'undefined' || typeof Image === 'undefined') {
      reject(new Error('Canvas rasterization unavailable outside browser'));
      return;
    }

    const img = new Image();
    const svgDataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgMarkup)}`;

    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas 2D context unavailable'));
          return;
        }
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, size, size);
        ctx.drawImage(img, 0, 0, size, size);
        resolve(canvas.toDataURL('image/png'));
      } catch (err) {
        reject(err);
      }
    };

    img.onerror = () => reject(new Error('Failed to load SVG into Image'));
    img.src = svgDataUrl;
  });
}

async function preloadPngAsset(path: string): Promise<void> {
  if (assetDataUrlCache.has(path)) return;
  try {
    const resp = await fetch(path);
    if (!resp.ok) return;
    const blob = await resp.blob();
    const dataUrl = await blobToDataUrl(blob);
    assetDataUrlCache.set(path, dataUrl);
  } catch {
    // Non-fatal: fallback rendering handles missing assets gracefully
  }
}

async function preloadSvgCard(rawLabel: string): Promise<void> {
  const key = rawLabel.trim().toLowerCase();
  if (!key || svgDataUrlCache.has(key)) return;
  try {
    const svg = renderBildkarteSvgString(rawLabel);
    const pngDataUrl = await rasterizeSvgToPngDataUrl(svg, 240);
    svgDataUrlCache.set(key, pngDataUrl);
  } catch {
    // Non-fatal: vector fallback handles uncached cards
  }
}

function collectBespokeCardLabels(): string[] {
  const bespokeCards: string[] = [];
  const seen = new Set<string>();
  EXAM_SETS.forEach((examSet, sIdx) => {
    const setNum = sIdx + 1;
    const teil3 = examSet.sprechenTeile[2];
    if (!teil3) return;
    const cards = extractTeil3PictureCards(teil3.promptContent);
    cards.forEach((rawLabel, cardIdx) => {
      if (!getBildkarteImagePath(rawLabel, setNum, cardIdx)) {
        const key = rawLabel.trim().toLowerCase();
        if (!seen.has(key)) {
          seen.add(key);
          bespokeCards.push(rawLabel);
        }
      }
    });
  });
  return bespokeCards;
}

export function preloadTeil3ArtworkCache(): Promise<void> {
  if (preloadPromise) return preloadPromise;

  preloadPromise = (async () => {
    const bespokeCards = collectBespokeCardLabels();
    const totalCount = ALL_AUTHENTIC_TEIL3_IMAGE_PATHS.length + bespokeCards.length;
    let loadedCount = 0;

    cacheStatus = {
      ready: false,
      loaded: 0,
      total: totalCount,
    };
    notifyListeners();

    const chunkSize = 12;

    // 1. Preload all 84 authentic PNG illustrations extracted from PDFs (Sets 1–7)
    for (let i = 0; i < ALL_AUTHENTIC_TEIL3_IMAGE_PATHS.length; i += chunkSize) {
      const batch = ALL_AUTHENTIC_TEIL3_IMAGE_PATHS.slice(i, i + chunkSize);
      await Promise.allSettled(
        batch.map(async (p) => {
          await preloadPngAsset(p);
          loadedCount++;
        })
      );
      cacheStatus = {
        ready: false,
        loaded: loadedCount,
        total: totalCount,
      };
      notifyListeners();
    }

    // 2. Rasterize bespoke hand-inked SVG cards (Sets 8–10 unique items) for PDF export
    for (let i = 0; i < bespokeCards.length; i += chunkSize) {
      const batch = bespokeCards.slice(i, i + chunkSize);
      await Promise.allSettled(
        batch.map(async (label) => {
          await preloadSvgCard(label);
          loadedCount++;
        })
      );
      cacheStatus = {
        ready: false,
        loaded: loadedCount,
        total: totalCount,
      };
      notifyListeners();
    }

    cacheStatus = {
      ready: true,
      loaded: totalCount,
      total: totalCount,
    };
    notifyListeners();
  })();

  return preloadPromise;
}

export function getCachedBildkarteDataUrl(
  rawLabel: string,
  setNumber?: number,
  cardIndex?: number
): string | null {
  const imgPath = getBildkarteImagePath(rawLabel, setNumber, cardIndex);
  if (imgPath) {
    return assetDataUrlCache.get(imgPath) ?? null;
  }
  return svgDataUrlCache.get(rawLabel.trim().toLowerCase()) ?? null;
}

export async function ensureBildkarteDataUrl(
  rawLabel: string,
  setNumber?: number,
  cardIndex?: number
): Promise<string | null> {
  const existing = getCachedBildkarteDataUrl(rawLabel, setNumber, cardIndex);
  if (existing) return existing;

  const imgPath = getBildkarteImagePath(rawLabel, setNumber, cardIndex);
  if (imgPath) {
    await preloadPngAsset(imgPath);
    return assetDataUrlCache.get(imgPath) ?? null;
  }

  await preloadSvgCard(rawLabel);
  return svgDataUrlCache.get(rawLabel.trim().toLowerCase()) ?? null;
}
