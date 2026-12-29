import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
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
} from 'lucide-react';
import { getContainerClass } from '../data/themePresets';
import { useSiteConfig } from '../context/SiteConfigContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import ExperienceModal from './ExperienceModal';

function normalizeWebsiteUrl(url) {
  if (!url) return '';
  const trimmed = String(url).trim();
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

export default function Experience() {
  const { config } = useSiteConfig();
  const { experienceSection, experiences = [], theme } = config;
  const containerClass = getContainerClass(theme?.containerWidth);

  const [activeFilter, setActiveFilter] = useState('all');
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedExperience, setSelectedExperience] = useState(null);
  const [ref, isVisible] = useScrollReveal();

  const activeExperience = useMemo(() => {
    if (activeFilter === 'all') return null;
    return (
      experiences.find((exp, idx) => (exp.id || `exp-${idx}`) === activeFilter) || null
    );
  }, [activeFilter, experiences]);

  useEffect(() => {
    setActiveImageIdx(0);
  }, [activeFilter]);

  useEffect(() => {
    if (activeFilter !== 'all' && !activeExperience) {
      setActiveFilter('all');
    }
  }, [activeFilter, activeExperience]);

  const activeImages = useMemo(() => {
    if (!activeExperience) return [];
    return (activeExperience.companyImages || []).filter((img) => img && img.url);
  }, [activeExperience]);

  const safeImageIdx =
    activeImages.length > 0 ? Math.min(activeImageIdx, activeImages.length - 1) : 0;
  const currentImage = activeImages[safeImageIdx] || null;
  const websiteHref = normalizeWebsiteUrl(activeExperience?.website);

  return (
    <section
      id="pengalaman"
      className="relative overflow-hidden border-b border-slate-200/70 bg-slate-50 py-20 dark:border-slate-800/80 dark:bg-slate-950 sm:py-24"
    >
      <div
        className="bg-circuit-pattern pointer-events-none absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_72%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-28 top-16 h-72 w-72 rounded-full bg-brand-400/10 blur-3xl dark:bg-brand-500/10"
        aria-hidden="true"
      />

      <div
        ref={ref}
        className={`reveal relative mx-auto px-4 sm:px-6 lg:px-8 ${containerClass} ${isVisible ? 'is-visible' : ''}`}
      >
        {/* Header */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-700 dark:text-brand-400">
              {experienceSection?.eyebrow || 'Pengalaman Kerja'}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              {experienceSection?.title || 'Perjalanan Karier'}
            </h2>
          </div>
          {experienceSection?.subtitle && (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {experienceSection.subtitle}
            </p>
          )}
        </div>

        {/* Clean Segmented Pill Filter Bar (no visible scrollbar) */}
        <div className="no-scrollbar -mx-4 mt-7 overflow-x-auto px-4 sm:mx-0 sm:overflow-visible sm:px-0">
          <div
            className="inline-flex min-w-max items-center gap-1 rounded-full border border-slate-200/90 bg-white/85 p-1 shadow-subtle backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/85 sm:min-w-0 sm:flex-wrap sm:rounded-2xl lg:rounded-full"
            role="tablist"
            aria-label="Filter pengalaman berdasarkan perusahaan"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'all'}
              onClick={() => setActiveFilter('all')}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-all sm:text-[13px] ${
                activeFilter === 'all'
                  ? 'bg-brand-600 text-white shadow-sm dark:bg-brand-500 dark:text-slate-950'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white'
              }`}
            >
              <span>Semua</span>
              <span
                className={`font-mono text-[11px] ${
                  activeFilter === 'all'
                    ? 'text-white/85 dark:text-slate-950/75'
                    : 'text-slate-400 dark:text-slate-500'
                }`}
              >
                {experiences.length}
              </span>
            </button>

            {experiences.map((exp, idx) => {
              const key = exp.id || `exp-${idx}`;
              const isActive = activeFilter === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(key)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all sm:text-[13px] ${
                    isActive
                      ? 'bg-brand-600 text-white shadow-sm dark:bg-brand-500 dark:text-slate-950'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white'
                  }`}
                >
                  {exp.logo && (
                    <img
                      src={exp.logo}
                      alt=""
                      className="h-4 w-4 shrink-0 rounded-full bg-white object-contain p-[1px]"
                    />
                  )}
                  <span className="whitespace-nowrap">{exp.company}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ALL VIEW: Compact 2-Column Overview Grid */}
        {activeFilter === 'all' && (
          <div className="mt-7 grid gap-5 md:grid-cols-2">
            {experiences.map((exp, idx) => {
              const key = exp.id || `exp-${idx}`;
              const validImages = (exp.companyImages || []).filter((img) => img && img.url);
              const coverImage = validImages[0]?.url || '';
              const achievementCount = (exp.achievements || []).length;

              return (
                <article
                  key={key}
                  onClick={() => setActiveFilter(key)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveFilter(key);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  className="rounded-panel group flex cursor-pointer flex-col overflow-hidden border border-slate-200/90 bg-white shadow-subtle transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-elevated focus:outline-none focus:ring-2 focus:ring-brand-500 dark:border-slate-800 dark:bg-slate-900/90 dark:hover:border-brand-500/40"
                >
                  {coverImage && (
                    <div className="relative h-36 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                      <img
                        src={coverImage}
                        alt={exp.company}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                      {validImages.length > 1 && (
                        <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-slate-950/70 px-2.5 py-1 font-mono text-[10px] font-semibold text-white backdrop-blur-sm">
                          <Images className="h-3 w-3" />
                          {validImages.length} Foto
                        </span>
                      )}
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-start gap-3">
                        {exp.logo ? (
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-slate-800">
                            <img
                              src={exp.logo}
                              alt={exp.company}
                              className="h-full w-full object-contain"
                            />
                          </div>
                        ) : (
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-600/10 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
                            <Building2 className="h-5 w-5" />
                          </span>
                        )}
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <h3 className="truncate text-base font-bold text-slate-900 group-hover:text-brand-700 dark:text-white dark:group-hover:text-brand-300">
                              {exp.role}
                            </h3>
                            {exp.isCurrent && (
                              <span className="inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 ring-1 ring-emerald-600/20 dark:bg-emerald-500/10 dark:text-emerald-300">
                                Aktif
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 truncate text-sm font-semibold text-brand-700 dark:text-brand-400">
                            {exp.company}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-600 dark:group-hover:text-brand-400" />
                    </div>

                    <div className="mt-3.5 flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1 font-mono font-medium text-slate-600 dark:text-slate-300">
                        <Calendar className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
                        {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {exp.location}
                      </span>
                    </div>

                    {exp.highlights?.[0] && (
                      <p className="mt-3 line-clamp-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        <strong className="font-semibold text-slate-800 dark:text-slate-200">
                          {exp.highlights[0].label}:
                        </strong>{' '}
                        {exp.highlights[0].detail}
                      </p>
                    )}

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3.5 dark:border-slate-800">
                      <div className="flex flex-wrap items-center gap-2">
                        {exp.placement && (
                          <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                            {exp.placement}
                          </span>
                        )}
                        {achievementCount > 0 && (
                          <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700 ring-1 ring-amber-500/20 dark:bg-amber-500/10 dark:text-amber-300">
                            <Trophy className="h-3 w-3" />
                            {achievementCount} Prestasi
                          </span>
                        )}
                      </div>
                      <span className="text-xs font-semibold text-brand-700 dark:text-brand-400">
                        Lihat Detail →
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* FILTERED COMPANY VIEW: Balanced 2-Tier Bento Layout (ZERO dead space!) */}
        {activeExperience && (
          <div className="mt-7 space-y-5">
            {/* Tier 1: Company Visual + Unified Header/Metadata Card (equal height) */}
            <div className="grid items-stretch gap-5 lg:grid-cols-12">
              {/* Left: Company Image / Gallery */}
              <div className="flex flex-col gap-2.5 lg:col-span-5">
                <div className="rounded-card relative min-h-[240px] flex-1 overflow-hidden border border-slate-200/90 bg-slate-900 shadow-elevated dark:border-slate-800">
                  {currentImage ? (
                    <button
                      type="button"
                      onClick={() => setSelectedExperience(activeExperience)}
                      className="group relative block h-full min-h-[240px] w-full overflow-hidden text-left"
                    >
                      <img
                        key={currentImage.url}
                        src={currentImage.url}
                        alt={currentImage.caption || activeExperience.company}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      {currentImage.caption && (
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent px-4 pb-3 pt-8">
                          <p className="text-xs font-medium text-white">{currentImage.caption}</p>
                        </div>
                      )}
                    </button>
                  ) : (
                    <div className="relative flex h-full min-h-[240px] w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-brand-950 p-6 text-center text-white">
                      <div
                        className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-45"
                        aria-hidden="true"
                      />
                      {activeExperience.logo ? (
                        <div className="relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl border border-white/20 bg-white p-2 shadow-lg">
                          <img
                            src={activeExperience.logo}
                            alt={activeExperience.company}
                            className="h-full w-full object-contain"
                          />
                        </div>
                      ) : (
                        <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-brand-400/30 bg-brand-500/15 text-brand-300">
                          <Building2 className="h-8 w-8" />
                        </span>
                      )}
                      <p className="relative mt-4 text-lg font-bold tracking-tight">
                        {activeExperience.company}
                      </p>
                      <p className="relative mt-1 text-xs text-slate-300">
                        {activeExperience.industry || activeExperience.location}
                      </p>
                      <span className="relative mt-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-[10px] text-slate-200">
                        <Images className="h-3 w-3 text-brand-300" />
                        Tambahkan foto di Admin → Pengalaman
                      </span>
                    </div>
                  )}

                  {activeImages.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveImageIdx(
                            (safeImageIdx - 1 + activeImages.length) % activeImages.length
                          )
                        }
                        aria-label="Foto sebelumnya"
                        className="absolute left-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-slate-950/65 text-white backdrop-blur-sm transition-colors hover:bg-slate-950"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveImageIdx((safeImageIdx + 1) % activeImages.length)
                        }
                        aria-label="Foto berikutnya"
                        className="absolute right-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-slate-950/65 text-white backdrop-blur-sm transition-colors hover:bg-slate-950"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </>
                  )}
                </div>

                {activeImages.length > 1 && (
                  <div className="no-scrollbar flex gap-2 overflow-x-auto pb-0.5">
                    {activeImages.map((img, idx) => (
                      <button
                        key={`${img.url}-${idx}`}
                        type="button"
                        onClick={() => setActiveImageIdx(idx)}
                        className={`relative h-12 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                          idx === safeImageIdx
                            ? 'border-brand-500 ring-2 ring-brand-500/25'
                            : 'border-transparent opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={img.url}
                          alt={img.caption || `Foto ${idx + 1}`}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Right: Unified Role, Profile Summary & Compact Metadata Grid */}
              <div className="rounded-card flex flex-col justify-between border border-slate-200/90 bg-white p-6 shadow-subtle dark:border-slate-800 dark:bg-slate-900 sm:p-7 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                          {activeExperience.role}
                        </h3>
                        {activeExperience.isCurrent && (
                          <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-600/20 dark:bg-emerald-500/15 dark:text-emerald-300">
                            Aktif
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-sm font-semibold text-brand-700 dark:text-brand-400">
                        {activeExperience.company}
                      </p>
                    </div>
                  </div>

                  {/* Compact Metadata Tiles */}
                  <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    <div className="rounded-xl border border-slate-100 bg-slate-50/80 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-800/50">
                      <dt className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        <Calendar className="h-3 w-3 text-brand-600 dark:text-brand-400" />
                        Periode
                      </dt>
                      <dd className="mt-1 font-mono text-xs font-semibold text-slate-900 dark:text-white">
                        {activeExperience.period}
                      </dd>
                    </div>

                    <div className="rounded-xl border border-slate-100 bg-slate-50/80 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-800/50">
                      <dt className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        <MapPin className="h-3 w-3 text-brand-600 dark:text-brand-400" />
                        Lokasi
                      </dt>
                      <dd className="mt-1 text-xs font-semibold text-slate-900 dark:text-white">
                        {activeExperience.location}
                      </dd>
                    </div>

                    {activeExperience.industry && (
                      <div className="col-span-2 rounded-xl border border-slate-100 bg-slate-50/80 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-800/50 sm:col-span-1">
                        <dt className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                          <Factory className="h-3 w-3 text-brand-600 dark:text-brand-400" />
                          Industri
                        </dt>
                        <dd className="mt-1 text-xs font-semibold text-slate-900 dark:text-white">
                          {activeExperience.industry}
                        </dd>
                      </div>
                    )}

                    {activeExperience.placement && (
                      <div className="col-span-2 rounded-xl border border-slate-100 bg-slate-50/80 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-800/50 sm:col-span-3">
                        <dt className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                          <Building2 className="h-3 w-3 text-brand-600 dark:text-brand-400" />
                          Penempatan / Klien
                        </dt>
                        <dd className="mt-1 text-xs font-semibold text-slate-900 dark:text-white">
                          {activeExperience.placement}
                        </dd>
                      </div>
                    )}
                  </dl>

                  {activeExperience.companyProfile && (
                    <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {activeExperience.companyProfile}
                    </p>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setSelectedExperience(activeExperience)}
                    className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-700 dark:bg-brand-500 dark:text-slate-950 dark:hover:bg-brand-400"
                  >
                    <Building2 className="h-3.5 w-3.5" />
                    Profil Perusahaan Lengkap
                  </button>
                  {websiteHref && (
                    <a
                      href={websiteHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-brand-400 hover:text-brand-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Website
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Tier 2: Full-Width Balanced Responsibilities Grid (ZERO dead space!) */}
            {activeExperience.highlights?.length > 0 && (
              <div className="grid gap-4 md:grid-cols-2">
                {activeExperience.highlights.map((item, hIdx) => (
                  <div
                    key={`${item.label}-${hIdx}`}
                    className="rounded-panel flex items-start gap-3 border border-slate-200/80 bg-white p-5 shadow-subtle transition-colors hover:border-brand-300/80 dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-brand-500/40"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                        {item.label}
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Tier 3: Full-Width Achievements Strip (only when present) */}
            {(activeExperience.achievements || []).length > 0 && (
              <div className="rounded-panel border border-amber-200/80 bg-amber-50/70 p-5 dark:border-amber-500/25 dark:bg-amber-500/10">
                <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                  <Trophy className="h-4 w-4" />
                  Prestasi & Pencapaian
                </p>
                <div className="mt-3 grid gap-3 md:grid-cols-2">
                  {activeExperience.achievements.map((ach, aIdx) => (
                    <div
                      key={`${ach.title}-${aIdx}`}
                      className="rounded-xl border border-amber-200/70 bg-white/80 p-3.5 dark:border-amber-500/20 dark:bg-slate-900/70"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-bold text-slate-900 dark:text-white">
                          {ach.title}
                        </span>
                        {ach.year && (
                          <span className="rounded-md bg-amber-100/80 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">
                            {ach.year}
                          </span>
                        )}
                      </div>
                      {ach.description && (
                        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                          {ach.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <ExperienceModal
        experience={selectedExperience}
        onClose={() => setSelectedExperience(null)}
      />
    </section>
  );
}
