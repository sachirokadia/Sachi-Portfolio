import { useEffect, useRef, useState } from 'react';
import { DialogWindow } from './DialogWindow';
import { PixelButton } from './PixelButton';

interface ResumeViewerProps {
  open: boolean;
  onClose: () => void;
}

/**
 * In-site resume viewer: renders /resume.pdf with PDF.js (lazy-loaded
 * only when opened) inside a retro OS dialog over the portfolio, so
 * visitors preview the CV without leaving the page. Works on phones
 * too, unlike iframe embeds.
 */
export function ResumeViewer({ open, onClose }: ResumeViewerProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const pagesRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  /* Esc closes; lock body scroll while open. */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  /* Load PDF.js on demand and paint every page to a canvas. */
  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    setStatus('loading');

    (async () => {
      try {
        const pdfjs = await import('pdfjs-dist');
        const workerUrl = (await import('pdfjs-dist/build/pdf.worker.min.mjs?url')).default;
        pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
        const pdf = await pdfjs.getDocument({ url: '/resume.pdf' }).promise;
        if (cancelled) return;

        const container = pagesRef.current;
        if (!container) return;
        container.replaceChildren();

        const cssWidth = Math.min(container.clientWidth || 720, 820);
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        for (let n = 1; n <= pdf.numPages; n++) {
          const page = await pdf.getPage(n);
          if (cancelled) return;
          const base = page.getViewport({ scale: 1 });
          const scale = (cssWidth / base.width) * dpr;
          const viewport = page.getViewport({ scale });
          const canvas = document.createElement('canvas');
          canvas.width = Math.floor(viewport.width);
          canvas.height = Math.floor(viewport.height);
          canvas.style.width = '100%';
          canvas.style.height = 'auto';
          canvas.style.display = 'block';
          canvas.className = 'border-2 border-pxink bg-white shadow-[6px_6px_0_rgba(17,17,17,0.35)]';
          canvas.setAttribute('role', 'img');
          canvas.setAttribute('aria-label', `Resume page ${n} of ${pdf.numPages}`);
          container.appendChild(canvas);
          const ctx = canvas.getContext('2d');
          if (ctx) await page.render({ canvasContext: ctx, viewport }).promise;
        }
        if (!cancelled) setStatus('ready');
      } catch (err) {
        console.error('Resume preview failed:', err);
        if (!cancelled) setStatus('error');
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[95] flex items-center justify-center bg-pxink/70 p-3 backdrop-blur-[2px] md:p-6"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="flex max-h-[92dvh] w-full max-w-3xl flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <DialogWindow title="SACHI_ROKADIA_RESUME.PDF" onClose={onClose} className="flex min-h-0 flex-col">
          <div
            ref={scrollRef}
            className="max-h-[68dvh] overflow-y-auto overscroll-contain bg-panel/40 p-2 md:p-4"
          >
            {status === 'loading' && (
              <p className="py-16 text-center font-pixel text-xs text-pxink">
                LOADING<span className="px-blink">…</span>
              </p>
            )}
            {status === 'error' && (
              <p className="py-16 text-center text-pxink" style={{ fontSize: 22 }}>
                Couldn't load the preview.{' '}
                <a href="/resume.pdf" className="font-pixel text-[11px] text-pxpink underline">
                  OPEN THE PDF
                </a>
              </p>
            )}
            <div ref={pagesRef} className="mx-auto flex max-w-[820px] flex-col gap-4" />
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <PixelButton
              variant="green"
              href="/resume.pdf"
              download="sachi-rokadia-resume.pdf"
              sfx="coin"
              className="!px-4 !py-2 !text-[10px]"
            >
              DOWNLOAD PDF
            </PixelButton>
            <PixelButton variant="grey" onClick={onClose} className="!px-4 !py-2 !text-[10px]">
              CLOSE
            </PixelButton>
          </div>
        </DialogWindow>
      </div>
    </div>
  );
}
