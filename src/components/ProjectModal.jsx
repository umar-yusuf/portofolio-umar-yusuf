import { useEffect } from 'react';
import { CheckCircle2, ImageIcon, Layers, X } from 'lucide-react';
import ProjectImage from './ProjectImage';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;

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
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup detail proyek"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-slate-900/75 text-white backdrop-blur-sm transition-colors hover:bg-slate-900"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="overflow-y-auto">
          <ProjectImage project={project} aspectClass="aspect-[16/9]" />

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

            <div className="mt-6 flex flex-wrap gap-2">
              {project.metrics.map((metric) => (
                <span
                  key={metric}
                  className="rounded-lg bg-slate-100 px-3 py-1.5 font-mono text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  {metric}
                </span>
              ))}
            </div>

            {project.details?.length > 0 && (
              <div className="mt-7 border-t border-slate-100 pt-6 dark:border-slate-800">
                <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                  Rincian Ruang Lingkup & Hasil
                </h4>
                <ul className="mt-4 space-y-3">
                  {project.details.map((item) => (
                    <li
                      key={item.label}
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

            <div className="mt-7 flex items-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-400">
              <ImageIcon className="h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
              <span>
                Ganti placeholder dengan menempatkan screenshot di{' '}
                <code className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px] font-medium text-slate-800 dark:bg-slate-900 dark:text-brand-300">
                  public/images/{project.imageHint}
                </code>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
