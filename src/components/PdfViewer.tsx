// src/components/PdfViewer.tsx
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";

// Worker config for pdf.js (ESM path works with Next 13+ / 15)
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

type Props = {
  src: string;
  title?: string;
};

function useElementWidth<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [width, setWidth] = useState<number | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect?.width ?? el.clientWidth;
        setWidth(w);
      }
    });
    ro.observe(el);
    setWidth(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  return { ref, width };
}

export default function PdfViewer({ src, title }: Props) {
  const { ref, width } = useElementWidth<HTMLDivElement>();
  const [numPages, setNumPages] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const [fitToWidth, setFitToWidth] = useState(true);
  const [scale, setScale] = useState(1.1);
  const [loadError, setLoadError] = useState<string | null>(null);

  const onLoadSuccess = useCallback((info: { numPages: number }) => {
    setNumPages(info.numPages);
    setLoadError(null);
  }, []);

  const onLoadError = useCallback((err: unknown) => {
    const msg =
      err instanceof Error ? err.message : "Failed to load PDF preview.";
    setLoadError(msg);
  }, []);

  const prev = () => setPage((p) => Math.max(1, p - 1));
  const next = () => setPage((p) => Math.min(numPages || 1, p + 1));

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
      if (e.key === "-") setScale((s) => Math.max(0.5, +(s - 0.1).toFixed(2)));
      if (e.key === "=" || e.key === "+")
        setScale((s) => Math.min(3, +(s + 0.1).toFixed(2)));
      if (e.key.toLowerCase() === "f") setFitToWidth((v) => !v);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [numPages]);

  return (
    <div className="flex h-full flex-col">
      {/* Controls */}
      <div className="flex flex-wrap items-center gap-2 rounded-xl border px-3 py-2">
        <div className="flex items-center gap-1">
          <button
            onClick={prev}
            disabled={page <= 1}
            className="rounded-md border px-2 py-1 text-sm disabled:opacity-50"
            aria-label="Previous page"
          >
            ← Prev
          </button>
          <button
            onClick={next}
            disabled={!numPages || page >= numPages}
            className="rounded-md border px-2 py-1 text-sm disabled:opacity-50"
            aria-label="Next page"
          >
            Next →
          </button>
          <span className="px-2 text-sm tabular-nums">
            {page} / {numPages || "—"}
          </span>
        </div>

        <div className="mx-2 hidden h-5 w-px shrink-0 bg-neutral-300 dark:bg-neutral-700 md:block" />

        <div className="flex items-center gap-1">
          <button
            onClick={() =>
              setScale((s) => Math.max(0.5, +(s - 0.1).toFixed(2)))
            }
            className="rounded-md border px-2 py-1 text-sm"
            aria-label="Zoom out"
          >
            −
          </button>
          <span className="px-1 text-sm">Zoom</span>
          <button
            onClick={() => setScale((s) => Math.min(3, +(s + 0.1).toFixed(2)))}
            className="rounded-md border px-2 py-1 text-sm"
            aria-label="Zoom in"
          >
            +
          </button>
          <button
            onClick={() => setFitToWidth((v) => !v)}
            className="ml-2 rounded-md border px-2 py-1 text-sm"
            aria-pressed={fitToWidth}
            aria-label="Toggle fit to width"
            title="Toggle Fit to Width (F)"
          >
            {fitToWidth ? "Fit: Width" : "Fit: Scale"}
          </button>
        </div>

        {title ? (
          <div className="ml-auto truncate text-sm text-neutral-500">
            {title}
          </div>
        ) : null}
      </div>

      {/* Canvas */}
      <div
        ref={ref}
        className="mt-3 flex min-h-0 flex-1 items-center justify-center overflow-auto rounded-xl border bg-white p-2 dark:bg-neutral-900"
      >
        {loadError ? (
          <div
            className="max-w-md rounded-lg border p-4 text-sm"
            role="alert"
            aria-live="polite"
          >
            <p className="font-medium">Couldn’t load the preview.</p>
            <p className="mt-1 text-neutral-500">{loadError}</p>
            <p className="mt-3">
              Try the <span className="font-semibold">Open</span> or{" "}
              <span className="font-semibold">Download</span> buttons above.
            </p>
          </div>
        ) : (
          <Document
            file={src}
            onLoadSuccess={onLoadSuccess}
            onLoadError={onLoadError}
          >
            {/* Fit by width when we know container width, otherwise fallback to scale */}
            {fitToWidth && width ? (
              <Page
                pageNumber={page}
                width={Math.max(320, Math.round(width - 16))} // padding compensation
                renderTextLayer={false}
                renderAnnotationLayer={false}
              />
            ) : (
              <Page
                pageNumber={page}
                scale={scale}
                renderTextLayer={false}
                renderAnnotationLayer={false}
              />
            )}
          </Document>
        )}
      </div>
    </div>
  );
}
