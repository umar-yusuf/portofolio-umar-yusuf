import {
  Code2,
  Cpu,
  Database,
  Globe,
  Network,
  Palette,
  Server,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { getContainerClass } from '../data/themePresets';
import { useSiteConfig } from '../context/SiteConfigContext';
import { useScrollReveal } from '../hooks/useScrollReveal';

const PILLAR_ICONS = {
  network: Network,
  database: Database,
  code: Code2,
  palette: Palette,
  server: Server,
  cpu: Cpu,
  globe: Globe,
  wrench: Wrench,
  shield: ShieldCheck,
};

export default function About() {
  const { config } = useSiteConfig();
  const { profile, media, aboutSection, aboutPillars, theme } = config;
  const containerClass = getContainerClass(theme?.containerWidth);
  const [ref, isVisible] = useScrollReveal();

  return (
    <section
      id="tentang"
      className="relative overflow-hidden border-b border-slate-200/70 bg-white py-20 dark:border-slate-800/80 dark:bg-slate-900/40 sm:py-24"
    >
      <div
        className="bg-dot-grid pointer-events-none absolute inset-0 opacity-35 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]"
        aria-hidden="true"
      />
      <div
        ref={ref}
        className={`reveal relative mx-auto px-4 sm:px-6 lg:px-8 ${containerClass} ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className={media?.aboutBanner ? 'lg:col-span-6' : 'lg:col-span-5'}>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-700 dark:text-brand-400">
              {aboutSection?.eyebrow || 'Tentang Saya'}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              {aboutSection?.title || 'Profil Profesional'}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {profile.summary}
            </p>

            {media?.aboutBanner && (
              <div className="rounded-panel mt-6 aspect-[16/9] w-full overflow-hidden border border-slate-200/80 bg-slate-100 shadow-subtle dark:border-slate-800 dark:bg-slate-900">
                <img
                  src={media.aboutBanner}
                  alt={`Dokumentasi ${profile.shortName}`}
                  className="h-full w-full object-cover"
                />
              </div>
            )}
          </div>

          <div className={media?.aboutBanner ? 'lg:col-span-6' : 'lg:col-span-7'}>
            <div className="grid gap-4 sm:grid-cols-2">
              {aboutPillars.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[pillar.icon] || Network;
                return (
                  <div
                    key={`${pillar.title}-${idx}`}
                    className="rounded-panel group border border-slate-200/80 bg-slate-50/80 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-300 hover:bg-white hover:shadow-subtle dark:border-slate-800 dark:bg-slate-900/75 dark:hover:border-brand-500/40"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600/10 text-brand-700 transition-colors group-hover:bg-brand-600 group-hover:text-white dark:bg-brand-500/15 dark:text-brand-300 dark:group-hover:bg-brand-500 dark:group-hover:text-slate-950">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-sm font-bold text-slate-900 dark:text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
