import { useEffect } from 'react';
import { Award, ImageIcon, X } from 'lucide-react';

export default function CertificationModal({ isOpen, onClose, certification, imageUrl }) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-600/10 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
              <Award className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h3
                id="cert-modal-title"
                className="truncate text-base font-bold text-slate-900 dark:text-white"
              >
                {certification.badge} — {certification.title}
              </h3>
              <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                {certification.issuer} · {certification.issuedDate} ({certification.validity})
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pratinjau sertifikasi"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-1 items-center justify-center overflow-auto bg-slate-100 p-4 dark:bg-slate-950 sm:p-6">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={`Sertifikat ${certification.badge} ${certification.title}`}
              className="max-h-[72vh] w-auto rounded-xl border border-slate-200 bg-white object-contain shadow-md dark:border-slate-800"
            />
          ) : (
            <div className="flex w-full max-w-md flex-col items-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center dark:border-slate-700 dark:bg-slate-900">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-600/10 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
                <ImageIcon className="h-7 w-7" />
              </span>
              <h4 className="mt-4 text-sm font-bold text-slate-900 dark:text-white">
                Gambar Sertifikat Belum Diunggah
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Silakan unggah scan atau foto sertifikat BNSP melalui{' '}
                <strong className="text-slate-700 dark:text-slate-200">
                  Panel Admin → Tentang & BNSP
                </strong>{' '}
                atau tab{' '}
                <strong className="text-slate-700 dark:text-slate-200">Gambar & Media</strong>,
                atau letakkan file di{' '}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-slate-800 dark:bg-slate-800 dark:text-brand-300">
                  public/images/sertifikat-bnsp.jpg
                </code>
                .
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
