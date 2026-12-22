import { Cpu, Handshake } from 'lucide-react';
import { getContainerClass } from '../data/themePresets';
import { useSiteConfig } from '../context/SiteConfigContext';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Skills() {
  const { config } = useSiteConfig();
  const { skillsSection, skills, theme } = config;
  const containerClass = getContainerClass(theme?.containerWidth);
  const [ref, isVisible] = useScrollReveal();

  return (
    <section
      id="keterampilan"
      className="relative overflow-hidden border-b border-slate-200/70 bg-white py-20 dark:border-slate-800/80 dark:bg-slate-900/40 sm:py-24"
    >
      <div
        className="bg-dot-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]"
        aria-hidden="true"
      />
      <div
        ref={ref}
        className={`reveal relative mx-auto px-4 sm:px-6 lg:px-8 ${containerClass} ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-700 dark:text-brand-400">
            {skillsSection?.eyebrow || '05 / Keterampilan'}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            {skillsSection?.title || 'Kompetensi Teknis & Non-Teknis'}
          </h2>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-card border border-slate-200/90 bg-slate-50/70 p-7 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-600/10 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
                  <Cpu className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    Keterampilan Teknis
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {skills.technicalSubtitle || 'Infrastruktur, Jaringan, Software & Media'}
                  </p>
                </div>
              </div>
              <span className="rounded-lg bg-white px-2.5 py-1 font-mono text-xs font-semibold text-brand-700 ring-1 ring-slate-200 dark:bg-slate-800 dark:text-brand-300 dark:ring-slate-700">
                {skills.technical.length}
              </span>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {skills.technical.map((skill, idx) => (
                <span
                  key={`${skill}-${idx}`}
                  className="inline-flex items-center rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-800 shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-400 hover:text-brand-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:border-brand-500/60 dark:hover:text-brand-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-card border border-slate-200/90 bg-slate-50/70 p-7 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-brand-400 dark:bg-brand-500/15 dark:text-brand-300">
                  <Handshake className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    Keterampilan Non-Teknis
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {skills.nonTechnicalSubtitle || 'Komunikasi, Kepemimpinan & Kolaborasi'}
                  </p>
                </div>
              </div>
              <span className="rounded-lg bg-white px-2.5 py-1 font-mono text-xs font-semibold text-slate-700 ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700">
                {skills.nonTechnical.length}
              </span>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {skills.nonTechnical.map((skill, idx) => (
                <span
                  key={`${skill}-${idx}`}
                  className="inline-flex items-center rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-800 shadow-sm transition-all hover:-translate-y-0.5 hover:border-slate-400 hover:text-slate-950 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:border-brand-500/60 dark:hover:text-brand-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
