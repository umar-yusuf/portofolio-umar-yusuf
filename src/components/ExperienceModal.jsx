import { useEffect, useState } from 'react';
import {
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Factory,
  Images,
  MapPin,
  Trophy,
  X,
} from 'lucide-react';

function normalizeWebsiteUrl(url) {
  if (!url) return '';
  const trimmed = url.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export default function ExperienceModal({ experience, onClose }) {
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const images = (experience?.companyImages || []).filter((img) => img && img.url);
  const achievements = experience?.achievements || [];

  useEffect(() => {
    setLightboxIdx(null);
  }, [experience]);

  useEffect(() => {
    if (!experience) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (lightboxIdx !== null) {
          setLightboxIdx(null);
        } else {
          onClose();
        }
      } else if (lightboxIdx !== null && images.length > 1) {
        if (event.key === 'ArrowRight') {
          setLightboxIdx((prev) => (prev + 1) % images.length);
        } else if (event.key === 'ArrowLeft') {
          setLightboxIdx((prev) => (prev - 1 + images.length) % images.length);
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
  }, [experience, lightboxIdx, images.length, onClose]);

  if (!experience) return null;

  const websiteHref = normalizeWebsiteUrl(experience.website);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="exp-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative border-b border-slate-200/80 bg-gradient-to-br from-slate-900 via-slate-900 to-brand-950 px-6 py-6 text-white dark:border-slate-800 sm:px-8">
          <div
            className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-30"
            aria-hidden="true"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup profil perusahaan"
            className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="relative flex flex-col gap-4 pr-10 sm:flex-row sm:items-start">
            {experience.logo ? (
              <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/20 bg-white p-1.5 shadow-sm">
                <img
                  src={experience.logo}
                  alt={experience.company}
                  className="h-full w-full object-contain"
                />
              </div>
            ) : (
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-brand-400/30 bg-brand-500/15 text-brand-300">
                <Building2 className="h-7 w-7" />
              </div>
            )}

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full border border-brand-400/30 bg-brand-400/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-brand-200">
                  Profil Perusahaan
                </span>
                {experience.isCurrent && (
                  <span className="inline-flex items-center rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300 ring-1 ring-emerald-400/30">
                    Saat Ini
                  </span>
                )}
              </div>

              <h3
                id="exp-modal-title"
                className="mt-2 text-2xl font-bold tracking-tight text-white"
              >
                {experience.company}
              </h3>
              <p className="mt-0.5 text-sm font-semibold text-brand-300">{experience.role}</p>

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-300">
                {experience.placement && (
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase className="h-3.5 w-3.5 text-brand-400" />
                    Penempatan: {experience.placement}
                  </span>
                )}
                {experience.industry && (
                  <span className="inline-flex items-center gap-1.5">
                    <Factory className="h-3.5 w-3.5 text-brand-400" />
                    {experience.industry}
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-brand-400" />
                  {experience.period}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-brand-400" />
                  {experience.location}
                </span>
              </div>

              {websiteHref && (
                <a
                  href={websiteHref}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-brand-300" />
                  Kunjungi Website Perusahaan
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-7 overflow-y-auto p-6 sm:p-8">
          <div>
            <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand-700 dark:text-brand-400">
              <Building2 className="h-4 w-4" />
              Tentang Perusahaan
            </h4>
            {experience.companyProfile ? (
              <p className="mt-2.5 whitespace-pre-line text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                {experience.companyProfile}
              </p>
            ) : (
              <div className="mt-2.5 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-xs text-slate-500 dark:border-slate-700 dark:bg-slate-800/40 dark:text-slate-400">
                Deskripsi detail profil perusahaan belum ditambahkan. Anda dapat mengisinya melalui
                Panel Admin → tab <strong>Pengalaman</strong>.
              </div>
            )}
          </div>

          {images.length > 0 ? (
            <div>
              <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand-700 dark:text-brand-400">
                <Images className="h-4 w-4" />
                Galeri Perusahaan ({images.length})
              </h4>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {images.map((img, idx) => (
                  <button
                    key={`${img.url}-${idx}`}
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    className="group overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 text-left transition-all hover:border-brand-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-800"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={img.url}
                        alt={img.caption || `${experience.company} ${idx + 1}`}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    {img.caption && (
                      <p className="truncate bg-white px-3 py-2 text-xs font-medium text-slate-700 dark:bg-slate-900 dark:text-slate-300">
                        {img.caption}
                      </p>
                    )}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div>
              <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                <Images className="h-4 w-4" />
                Galeri Perusahaan
              </h4>
              <div className="mt-2.5 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-xs text-slate-500 dark:border-slate-700 dark:bg-slate-800/40 dark:text-slate-400">
                Belum ada foto dokumentasi perusahaan. Import beberapa gambar melalui Panel Admin →
                tab <strong>Pengalaman</strong> atau <strong>Gambar & Media</strong>.
              </div>
            </div>
          )}

          {achievements.length > 0 && (
            <div className="border-t border-slate-100 pt-6 dark:border-slate-800">
              <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-700 dark:text-amber-400">
                <Trophy className="h-4 w-4" />
                Prestasi & Pencapaian ({achievements.length})
              </h4>
              <div className="mt-3 space-y-3">
                {achievements.map((ach, idx) => (
                  <div
                    key={`${ach.title}-${idx}`}
                    className="rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4 dark:border-amber-500/25 dark:bg-amber-500/10"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <p className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                        <Trophy className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                        {ach.title}
                      </p>
                      {ach.year && (
                        <span className="rounded-md bg-white/80 px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-800 ring-1 ring-amber-200 dark:bg-slate-900/70 dark:text-amber-300 dark:ring-amber-500/30">
                          {ach.year}
                        </span>
                      )}
                    </div>
                    {ach.description && (
                      <p className="mt-1.5 pl-6 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        {ach.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {experience.highlights?.length > 0 && (
            <div className="border-t border-slate-100 pt-6 dark:border-slate-800">
              <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                Ringkasan Peran & Tanggung Jawab
              </h4>
              <ul className="mt-3 space-y-2.5">
                {experience.highlights.map((item, idx) => (
                  <li
                    key={`${item.label}-${idx}`}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
                    <span>
                      <strong className="font-semibold text-slate-900 dark:text-white">
                        {item.label}:
                      </strong>{' '}
                      {item.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {lightboxIdx !== null && images[lightboxIdx] && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-sm"
          onClick={(e) => {
            e.stopPropagation();
            setLightboxIdx(null);
          }}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx(null);
            }}
            aria-label="Tutup tampilan gambar penuh"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
          >
            <X className="h-5 w-5" />
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((lightboxIdx - 1 + images.length) % images.length);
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
                  setLightboxIdx((lightboxIdx + 1) % images.length);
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
              src={images[lightboxIdx].url}
              alt={images[lightboxIdx].caption || experience.company}
              className="max-h-[80vh] w-auto rounded-2xl object-contain shadow-2xl"
            />
            <figcaption className="flex items-center gap-3 text-center text-sm text-slate-200">
              {images[lightboxIdx].caption && <span>{images[lightboxIdx].caption}</span>}
              <span className="rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-xs text-slate-300">
                {lightboxIdx + 1} / {images.length}
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
