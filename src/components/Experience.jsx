import { useState } from 'react';
import {
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Images,
  MapPin,
  Trophy,
} from 'lucide-react';
import { getContainerClass } from '../data/themePresets';
import { useSiteConfig } from '../context/SiteConfigContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import ExperienceModal from './ExperienceModal';

export default function Experience() {
  const { config } = useSiteConfig();
  const { experienceSection, experiences, theme } = config;
  const containerClass = getContainerClass(theme?.containerWidth);
  const [selectedExperience, setSelectedExperience] = useState(null);
  const [ref, isVisible] = useScrollReveal();

  return (
    <section
      id="pengalaman"
      className="relative overflow-hidden border-b border-slate-200/70 bg-slate-50 py-20 dark:border-slate-800/80 dark:bg-slate-950 sm:py-24"
    >
      <div
        className="bg-circuit-pattern pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_72%)]"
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
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-700 dark:text-brand-400">
              {experienceSection?.eyebrow || '02 / Pengalaman Kerja'}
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

        <div className="relative mt-12">
          <div
            className="absolute bottom-2 left-4 top-2 w-px bg-gradient-to-b from-brand-500 via-slate-300 to-transparent dark:from-brand-400 dark:via-slate-700 md:left-6"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {experiences.map((exp, idx) => {
              const validImages = (exp.companyImages || []).filter((img) => img && img.url);
              const achievements = exp.achievements || [];

              return (
                <article key={exp.id || idx} className="relative pl-12 md:pl-16">
                  <span
                    className={`absolute left-[9px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full ring-4 ring-slate-50 dark:ring-slate-950 md:left-[17px] ${
                      exp.isCurrent
                        ? 'bg-brand-500 shadow-[0_0_0_4px_rgb(var(--brand-500)/0.2)]'
                        : 'bg-slate-300 dark:bg-slate-600'
                    }`}
                    aria-hidden="true"
                  />

                  <div className="rounded-panel border border-slate-200/90 bg-white p-6 shadow-subtle transition-all hover:border-brand-300/80 dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-brand-500/40 sm:p-7">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex items-start gap-3.5">
                        {exp.logo && (
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-slate-800">
                            <img
                              src={exp.logo}
                              alt={exp.company}
                              className="h-full w-full object-contain"
                            />
                          </div>
                        )}
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white sm:text-xl">
                              {exp.role}
                            </h3>
                            {exp.isCurrent && (
                              <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-600/20 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-500/30">
                                Saat Ini
                              </span>
                            )}
                          </div>

                          <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600 dark:text-slate-300">
                            <span className="inline-flex items-center gap-1.5 font-semibold text-brand-700 dark:text-brand-400">
                              <Building2 className="h-4 w-4 shrink-0" />
                              {exp.company}
                            </span>
                            {exp.placement && (
                              <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
                                <Briefcase className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                                Penempatan: {exp.placement}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex shrink-0 flex-col items-start gap-1 text-xs text-slate-500 dark:text-slate-400 sm:items-end">
                        <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 font-mono font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                          <Calendar className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
                          {exp.period}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    {exp.highlights?.length > 0 && (
                      <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5 dark:border-slate-800/80">
                        {exp.highlights.map((item, hIdx) => (
                          <li
                            key={`${item.label}-${hIdx}`}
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
                    )}

                    {achievements.length > 0 && (
                      <div className="mt-5 rounded-xl border border-amber-200/80 bg-amber-50/60 p-4 dark:border-amber-500/25 dark:bg-amber-500/10">
                        <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                          <Trophy className="h-3.5 w-3.5" />
                          Prestasi & Pencapaian
                        </p>
                        <ul className="mt-2.5 space-y-2">
                          {achievements.map((ach, aIdx) => (
                            <li
                              key={`${ach.title}-${aIdx}`}
                              className="flex flex-col gap-0.5 text-sm text-slate-700 dark:text-slate-200 sm:flex-row sm:items-start sm:justify-between sm:gap-3"
                            >
                              <div className="min-w-0">
                                <span className="font-semibold text-slate-900 dark:text-white">
                                  {ach.title}
                                </span>
                                {ach.description && (
                                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                                    {ach.description}
                                  </p>
                                )}
                              </div>
                              {ach.year && (
                                <span className="w-fit shrink-0 rounded-md bg-white/80 px-2 py-0.5 font-mono text-[11px] font-medium text-amber-800 ring-1 ring-amber-200 dark:bg-slate-900/60 dark:text-amber-300 dark:ring-amber-500/30">
                                  {ach.year}
                                </span>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800/80">
                      {validImages.length > 0 ? (
                        <div className="flex items-center gap-2">
                          <div className="flex -space-x-2">
                            {validImages.slice(0, 4).map((img, iIdx) => (
                              <img
                                key={`${img.url}-${iIdx}`}
                                src={img.url}
                                alt={img.caption || `${exp.company} ${iIdx + 1}`}
                                className="h-8 w-11 rounded-lg border-2 border-white object-cover shadow-sm dark:border-slate-900"
                              />
                            ))}
                          </div>
                          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                            {validImages.length} foto perusahaan
                          </span>
                        </div>
                      ) : (
                        <span className="text-xs text-slate-400 dark:text-slate-500">
                          {exp.industry || 'Detail profil perusahaan'}
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => setSelectedExperience(exp)}
                        className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 transition-all hover:border-brand-400 hover:bg-brand-50 hover:text-brand-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-brand-500/50 dark:hover:bg-brand-500/15 dark:hover:text-brand-300"
                      >
                        <Building2 className="h-3.5 w-3.5" />
                        <span>Profil Perusahaan</span>
                        {validImages.length > 0 && (
                          <span className="inline-flex items-center gap-0.5 rounded-md bg-white px-1.5 py-0.5 font-mono text-[10px] text-slate-600 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700">
                            <Images className="h-2.5 w-2.5" />
                            {validImages.length}
                          </span>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      <ExperienceModal
        experience={selectedExperience}
        onClose={() => setSelectedExperience(null)}
      />
    </section>
  );
}
