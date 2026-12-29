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
  const { profile, media, aboutSection, aboutPillars = [], theme } = config;
  const containerClass = getContainerClass(theme?.containerWidth);
  const [ref, isVisible] = useScrollReveal();

  const pillarCount = aboutPillars.length;

  // Smart responsive card layout so 4, 5, 6+ cards never leave awkward vertical voids
  const pillarWidthClass =
    pillarCount === 1
      ? 'w-full max-w-xl'
      : pillarCount === 2
      ? 'w-full sm:w-[calc(50%-0.5rem)]'
      : pillarCount === 4
      ? 'w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)]'
      : 'w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.7rem)]';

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
        {/* Top Row: Clean Intro + Optional Banner side by side */}
        <div
          className={`grid gap-8 lg:items-center ${
            media?.aboutBanner ? 'lg:grid-cols-12 lg:gap-10' : 'max-w-3xl'
          }`}
        >
          <div className={media?.aboutBanner ? 'lg:col-span-7' : ''}>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-700 dark:text-brand-400">
              {aboutSection?.eyebrow || 'Tentang Saya'}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              {aboutSection?.title || 'Profil Profesional'}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[1.03rem]">
              {profile.summary}
            </p>
          </div>

          {media?.aboutBanner && (
            <div className="lg:col-span-5">
              <div className="rounded-card relative overflow-hidden border border-slate-200/80 bg-slate-100 p-2 shadow-elevated dark:border-slate-800 dark:bg-slate-900">
                <div className="rounded-panel aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={media.aboutBanner}
                    alt={`Dokumentasi ${profile.shortName}`}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Row: Full-width balanced grid — zero empty side space regardless of card count */}
        {pillarCount > 0 && (
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            {aboutPillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[pillar.icon] || Network;
              return (
                <article
                  key={`${pillar.title}-${idx}`}
                  className={`${pillarWidthClass} rounded-panel group flex flex-col border border-slate-200/80 bg-slate-50/80 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-300 hover:bg-white hover:shadow-subtle dark:border-slate-800 dark:bg-slate-900/75 dark:hover:border-brand-500/40 sm:p-6`}
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600/10 text-brand-700 transition-colors group-hover:bg-brand-600 group-hover:text-white dark:bg-brand-500/15 dark:text-brand-300 dark:group-hover:bg-brand-500 dark:group-hover:text-slate-950">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-sm font-bold text-slate-900 dark:text-white sm:text-[15px]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {pillar.description}
                  </p>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
