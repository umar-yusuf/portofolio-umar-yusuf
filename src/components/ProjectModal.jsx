import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Expand,
  ImageIcon,
  Layers,
  X,
} from 'lucide-react';
import ProjectImage, { getProjectGallery } from './ProjectImage';

export default function ProjectModal({ project, onClose }) {
  const gallery = getProjectGallery(project);
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setActiveIdx(0);
    setLightboxOpen(false);
  }, [project]);

  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (lightboxOpen) setLightboxOpen(false);
        else onClose();
      } else if (gallery.length > 1) {
        if (event.key === 'ArrowRight') {
          setActiveIdx((prev) => (prev + 1) % gallery.length);
        } else if (event.key === 'ArrowLeft') {
          setActiveIdx((prev) => (prev - 1 + gallery.length) % gallery.length);
        }
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, lightboxOpen, gallery.length, onClose]);

  if (!project) return null;

  const safeIdx = gallery.length > 0 ? Math.min(activeIdx, gallery.length - 1) : 0;
  const currentImg = gallery[safeIdx] || null;
  const hasRealGallery = gallery.length > 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup detail proyek"
          className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-slate-900/75 text-white backdrop-blur-sm transition-colors hover:bg-slate-900"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="overflow-y-auto">
          {/* Interactive Multi-Image Gallery Viewer */}
          {hasRealGallery ? (
            <div className="bg-slate-950">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
                <img
                  key={currentImg.url}
                  src={currentImg.url}
                  alt={currentImg.caption || project.title}
                  className="h-full w-full object-contain bg-slate-950"
                />

                {gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIdx((safeIdx - 1 + gallery.length) % gallery.length)
                      }
                      aria-label="Gambar sebelumnya"
                      className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-slate-950/70 text-white backdrop-blur-sm transition-colors hover:bg-slate-950"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveIdx((safeIdx + 1) % gallery.length)}
                      aria-label="Gambar berikutnya"
                      className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-slate-950/70 text-white backdrop-blur-sm transition-colors hover:bg-slate-950"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}

                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                  {currentImg.caption ? (
                    <span className="max-w-[75%] truncate rounded-lg bg-slate-950/75 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                      {currentImg.caption}
                    </span>
                  ) : (
                    <span />
                  )}
                  <div className="flex items-center gap-1.5">
                    {gallery.length > 1 && (
                      <span className="rounded-full bg-slate-950/75 px-2.5 py-1 font-mono text-[11px] font-semibold text-white backdrop-blur-sm">
                        {safeIdx + 1} / {gallery.length}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      aria-label="Perbesar gambar"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-950/75 text-white backdrop-blur-sm transition-colors hover:bg-brand-600"
                    >
                      <Expand className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {gallery.length > 1 && (
                <div className="no-scrollbar flex gap-2 overflow-x-auto border-t border-white/10 bg-slate-900 px-4 py-3">
                  {gallery.map((item, idx) => (
                    <button
                      key={`${item.url}-${idx}`}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className={`relative h-14 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                        idx === safeIdx
                          ? 'border-brand-400 ring-2 ring-brand-400/30'
                          : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={item.url}
                        alt={item.caption || `Gambar ${idx + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <ProjectImage project={project} aspectClass="aspect-[16/9]" />
          )}

          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 ring-1 ring-inset ring-brand-600/20 dark:bg-brand-500/15 dark:text-brand-300 dark:ring-brand-500/30">
                {project.subCategory}
              </span>
              <span className="font-mono text-xs text-slate-400">Proyek #{project.number}</span>
            </div>

            <h3
              id="project-modal-title"
              className="mt-3 text-2xl font-bold tracking-tight text-slate-900 dark:text-white"
            >
              {project.title}
            </h3>

            <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 dark:text-slate-400">
              <Layers className="h-4 w-4 text-brand-600 dark:text-brand-400" />
              {project.context}
            </p>

            <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              {project.summary}
            </p>

            {project.metrics?.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {project.metrics.map((metric, idx) => (
                  <span
                    key={`${metric}-${idx}`}
                    className="rounded-lg bg-slate-100 px-3 py-1.5 font-mono text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    {metric}
                  </span>
                ))}
              </div>
            )}

            {project.details?.length > 0 && (
              <div className="mt-7 border-t border-slate-100 pt-6 dark:border-slate-800">
                <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                  Rincian Ruang Lingkup & Hasil
                </h4>
                <ul className="mt-4 space-y-3">
                  {project.details.map((item, idx) => (
                    <li
                      key={`${item.label}-${idx}`}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
                      <span>
                        <strong className="font-semibold text-slate-900 dark:text-white">
                          {item.label}:
                        </strong>{' '}
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {!hasRealGallery && (
              <div className="mt-7 flex items-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-400">
                <ImageIcon className="h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
                <span>
                  Tambahkan satu atau beberapa screenshot di{' '}
                  <strong className="text-slate-800 dark:text-slate-200">
                    Panel Admin → Portofolio
                  </strong>{' '}
                  atau taruh di{' '}
                  <code className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px] font-medium text-slate-800 dark:bg-slate-900 dark:text-brand-300">
                    public/images/{project.imageHint}
                  </code>
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxOpen && currentImg && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/92 p-4 backdrop-blur-sm"
          onClick={(e) => {
            e.stopPropagation();
            setLightboxOpen(false);
          }}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxOpen(false);
            }}
            aria-label="Tutup tampilan penuh"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
          >
            <X className="h-5 w-5" />
          </button>

          {gallery.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIdx((safeIdx - 1 + gallery.length) % gallery.length);
                }}
                aria-label="Gambar sebelumnya"
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 sm:left-6"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIdx((safeIdx + 1) % gallery.length);
                }}
                aria-label="Gambar berikutnya"
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 sm:right-6"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <figure
            className="flex max-h-[88vh] max-w-5xl flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={currentImg.url}
              alt={currentImg.caption || project.title}
              className="max-h-[80vh] w-auto rounded-2xl object-contain shadow-2xl"
            />
            <figcaption className="flex items-center gap-3 text-center text-sm text-slate-200">
              {currentImg.caption && <span>{currentImg.caption}</span>}
              <span className="rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-xs text-slate-300">
                {safeIdx + 1} / {gallery.length}
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
