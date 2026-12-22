import {
  BookOpen,
  Calendar,
  GraduationCap,
  MapPin,
  Sparkles,
  Users,
} from 'lucide-react';
import { getContainerClass } from '../data/themePresets';
import { useSiteConfig } from '../context/SiteConfigContext';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Education() {
  const { config } = useSiteConfig();
  const { educationSection, education, organizations, theme } = config;
  const containerClass = getContainerClass(theme?.containerWidth);
  const [ref, isVisible] = useScrollReveal();

  return (
    <section
      id="pendidikan"
      className="relative overflow-hidden border-b border-slate-200/70 bg-slate-50 py-20 dark:border-slate-800/80 dark:bg-slate-950 sm:py-24"
    >
      <div
        className="bg-circuit-pattern pointer-events-none absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_at_bottom_right,black,transparent_72%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-12 h-64 w-64 rounded-full bg-brand-400/10 blur-3xl dark:bg-brand-500/10"
        aria-hidden="true"
      />
      <div
        ref={ref}
        className={`reveal relative mx-auto px-4 sm:px-6 lg:px-8 ${containerClass} ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-700 dark:text-brand-400">
            {educationSection?.eyebrow || '04 / Pendidikan & Organisasi'}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            {educationSection?.title || 'Latar Akademik & Kepemimpinan'}
          </h2>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="rounded-card flex h-full flex-col border border-slate-200/90 bg-white p-7 shadow-subtle dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-start justify-between gap-4">
                {education.logo ? (
                  <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-slate-800">
                    <img
                      src={education.logo}
                      alt={education.institution}
                      className="h-full w-full object-contain"
                    />
                  </div>
                ) : (
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600/10 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
                    <GraduationCap className="h-6 w-6" />
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  <Calendar className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
                  {education.period}
                </span>
              </div>

              <h3 className="mt-6 text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                {education.institution}
              </h3>
              <p className="mt-1.5 text-base font-semibold text-brand-700 dark:text-brand-400">
                {education.degree}
              </p>

              <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
                <MapPin className="h-4 w-4" />
                {education.location}
              </p>

              <div className="rounded-panel mt-6 flex flex-wrap items-center gap-3 border border-brand-200/70 bg-brand-50/70 p-4 dark:border-brand-500/25 dark:bg-brand-500/10">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-700 dark:text-brand-300">
                    Indeks Prestasi Kumulatif
                  </p>
                  <p className="mt-0.5 font-mono text-2xl font-bold text-slate-900 dark:text-white">
                    {education.gpa}
                  </p>
                </div>
                {education.predicate && (
                  <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand-700 shadow-sm ring-1 ring-brand-200 dark:bg-slate-900 dark:text-brand-300 dark:ring-brand-500/30">
                    <Sparkles className="h-3.5 w-3.5" />
                    {education.predicate}
                  </span>
                )}
              </div>

              {education.thesisTitle && (
                <div className="rounded-panel mt-6 flex-1 border border-slate-200/80 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/50">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <BookOpen className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
                    Judul Skripsi
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    {education.thesisTitle}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-card flex h-full flex-col border border-slate-200/90 bg-white p-7 shadow-subtle dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-brand-400 dark:bg-brand-500/15 dark:text-brand-300">
                  <Users className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                    Pengalaman Organisasi
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {education.institution} · {organizations.length} posisi
                  </p>
                </div>
              </div>

              <ul className="mt-6 divide-y divide-slate-100 dark:divide-slate-800">
                {organizations.map((org, idx) => (
                  <li
                    key={`${org.role}-${org.organization}-${idx}`}
                    className="flex flex-col gap-1.5 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between sm:gap-4"
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      {org.logo && (
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-slate-800">
                          <img
                            src={org.logo}
                            alt={org.organization}
                            className="h-full w-full object-contain"
                          />
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-slate-900 dark:text-white">{org.role}</p>
                        <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
                          {org.organization}
                        </p>
                      </div>
                    </div>
                    <span className="w-fit shrink-0 rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {org.period}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
