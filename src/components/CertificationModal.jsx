import { useEffect } from 'react';
import { Award, ExternalLink, Hash, ImageIcon, X } from 'lucide-react';

function normalizeUrl(url) {
  if (!url) return '';
  const trimmed = String(url).trim();
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

export default function CertificationModal({ isOpen, onClose, certification, imageUrl }) {
  useEffect(() => {
    if (!isOpen) return undefined;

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

  if (!isOpen || !certification) return null;

  const finalImage = imageUrl || certification.image || '';
  const verifyHref = normalizeUrl(certification.credentialUrl);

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
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 dark:border-slate-800 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-600/10 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
              <Award className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h3
                id="cert-modal-title"
                className="truncate text-base font-bold text-slate-900 dark:text-white"
              >
                {certification.title}
              </h3>
              <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                {[certification.badge, certification.issuer].filter(Boolean).join(' · ')}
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

        {(certification.issuedDate || certification.credentialId || verifyHref) && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-slate-50/70 px-5 py-2.5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-300 sm:px-6">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              {certification.issuedDate && (
                <span>
                  Terbit: <strong>{certification.issuedDate}</strong>
                  {certification.validity ? ` (${certification.validity})` : ''}
                </span>
              )}
              {certification.credentialId && (
                <span className="inline-flex items-center gap-1 font-mono">
                  <Hash className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
                  {certification.credentialId}
                </span>
              )}
            </div>
            {verifyHref && (
              <a
                href={verifyHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-3 py-1 text-[11px] font-semibold text-white hover:bg-brand-700 dark:bg-brand-500 dark:text-slate-950"
              >
                <ExternalLink className="h-3 w-3" />
                Verifikasi Kredensial
              </a>
            )}
          </div>
        )}

        <div className="flex flex-1 items-center justify-center overflow-auto bg-slate-100 p-4 dark:bg-slate-950 sm:p-6">
          {finalImage ? (
            <img
              src={finalImage}
              alt={`Sertifikat ${certification.title}`}
              className="max-h-[70vh] w-auto rounded-xl border border-slate-200 bg-white object-contain shadow-md dark:border-slate-800"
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
                Tambahkan foto atau scan sertifikat melalui{' '}
                <strong className="text-slate-700 dark:text-slate-200">
                  Panel Admin → Sertifikasi
                </strong>{' '}
                lalu klik <strong>Simpan ke Cloud</strong>.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
