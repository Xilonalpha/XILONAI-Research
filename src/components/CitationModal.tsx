import { useEffect, useState } from "react";
import { Check, Copy, X } from "lucide-react";
import { SIAM_BIBTEX } from "../data/research";

interface CitationModalProps {
  open: boolean;
  onClose: () => void;
}

export function CitationModal({ open, onClose }: CitationModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SIAM_BIBTEX);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="citation-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/70 p-4 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl border border-[#ddd6ca] bg-[#fbf9f5] p-6 sm:p-8 text-[#1c1917]">
        <div className="flex items-start justify-between gap-4 border-b border-[#ddd6ca] pb-4">
          <div>
            <p className="text-xs tracking-widest uppercase text-[#6c665e]">
              Referință bibliografică · BibTeX
            </p>
            <h3 id="citation-modal-title" className="mt-1 font-serif text-2xl font-medium">
              XILONAI Research — portal
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Închide fereastra"
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm text-[#524d47] hover:bg-[#f2ede4] hover:text-[#1c1917] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <pre className="mt-5 overflow-x-auto border border-[#ddd6ca] bg-[#f2ede4] p-4 font-mono text-xs leading-relaxed text-[#1c1917]">
          {SIAM_BIBTEX}
        </pre>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-sm border border-[#ddd6ca] px-4 py-2 text-xs font-medium text-[#524d47] hover:bg-[#f2ede4] cursor-pointer"
          >
            Închide
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-sm bg-[#1e3a8a] px-4 py-2 text-xs font-medium text-[#fbf9f5] hover:bg-[#172e6e] cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                Copiat
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                Copiază BibTeX
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
