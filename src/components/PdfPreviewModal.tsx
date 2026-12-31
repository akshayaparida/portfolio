"use client";

import { useEffect, useState } from "react";
import type { PyqPdfLink } from "@/data/curaj-msc-cs/types";

const PRODUCTION_ORIGIN = "https://akshayaparida.vercel.app";

interface PdfPreviewModalProps {
  pdf: PyqPdfLink | null;
  onClose: () => void;
}

export default function PdfPreviewModal({
  pdf,
  onClose,
}: PdfPreviewModalProps) {
  const [viewerMode, setViewerMode] = useState<"native" | "google">("native");

  useEffect(() => {
    setViewerMode("native");
  }, [pdf?.url]);

  useEffect(() => {
    if (!pdf) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [pdf, onClose]);

  if (!pdf) return null;

  const absoluteUrl = pdf.url.startsWith("http")
    ? pdf.url
    : `${PRODUCTION_ORIGIN}${pdf.url}`;

  const iframeSrc =
    viewerMode === "google"
      ? `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(absoluteUrl)}`
      : `${pdf.url}#view=FitH`;

  return (
    <div
      className="pdf-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={pdf.label}
      onClick={onClose}
    >
      <div className="pdf-modal-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="pdf-modal-toolbar">
          <div className="pdf-modal-title-wrap">
            <i className="fa-solid fa-file-pdf pdf-modal-icon"></i>
            <div>
              <div className="pdf-modal-title">{pdf.label}</div>
              {pdf.tag && <div className="pdf-modal-tag">{pdf.tag}</div>}
            </div>
          </div>

          <div className="pdf-modal-actions">
            <button
              type="button"
              onClick={() =>
                setViewerMode((prev) =>
                  prev === "native" ? "google" : "native",
                )
              }
              className="pdf-ctrl-btn"
              title="Switch to Google Docs Viewer if inline PDF does not display on mobile"
            >
              <i className="fa-solid fa-mobile-screen-button"></i>
              <span>
                {viewerMode === "native" ? "Mobile Viewer" : "Direct Viewer"}
              </span>
            </button>

            <a
              href={pdf.url}
              target="_blank"
              rel="noopener noreferrer"
              className="pdf-ctrl-btn"
            >
              <i className="fa-solid fa-up-right-from-square"></i>
              <span>Open Tab</span>
            </a>

            <a href={pdf.url} download className="pdf-ctrl-btn primary">
              <i className="fa-solid fa-download"></i>
              <span>Download</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              className="pdf-ctrl-btn close"
              aria-label="Close PDF preview"
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>
        </div>

        <div className="pdf-modal-frame-wrap">
          <iframe
            key={iframeSrc}
            src={iframeSrc}
            title={pdf.label}
            className="pdf-modal-frame"
          />
        </div>
      </div>

      <style jsx>{`
        .pdf-modal-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(2, 6, 23, 0.84);
          backdrop-filter: blur(4px);
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
        }

        .pdf-modal-dialog {
          width: min(1100px, 100%);
          height: min(90vh, 920px);
          background: #0f172a;
          border: 1px solid #334155;
          border-radius: 12px;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.55);
        }

        .pdf-modal-toolbar {
          padding: 0.75rem 1rem;
          background: #1e293b;
          border-bottom: 1px solid #334155;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        .pdf-modal-title-wrap {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          color: #f8fafc;
        }

        .pdf-modal-icon {
          color: #60a5fa;
          font-size: 1.15rem;
        }

        .pdf-modal-title {
          font-size: 0.9rem;
          font-weight: 700;
          color: #f8fafc;
        }

        .pdf-modal-tag {
          font-size: 0.72rem;
          color: #94a3b8;
        }

        .pdf-modal-actions {
          display: flex;
          align-items: center;
          gap: 0.45rem;
          flex-wrap: wrap;
        }

        .pdf-ctrl-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.4rem 0.7rem;
          border-radius: 6px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          background: rgba(255, 255, 255, 0.08);
          color: #f8fafc !important;
          font-size: 0.78rem;
          font-weight: 600;
          text-decoration: none;
          cursor: pointer;
          transition: background 0.15s;
        }

        .pdf-ctrl-btn:hover {
          background: rgba(255, 255, 255, 0.18);
        }

        .pdf-ctrl-btn.primary {
          background: #2563eb;
          border-color: #2563eb;
        }

        .pdf-ctrl-btn.primary:hover {
          background: #1d4ed8;
        }

        .pdf-ctrl-btn.close {
          background: rgba(239, 68, 68, 0.2);
          border-color: rgba(239, 68, 68, 0.45);
          padding: 0.4rem 0.55rem;
        }

        .pdf-modal-frame-wrap {
          flex: 1;
          background: #020617;
        }

        .pdf-modal-frame {
          width: 100%;
          height: 100%;
          border: none;
          display: block;
          background: #ffffff;
        }
      `}</style>
    </div>
  );
}
