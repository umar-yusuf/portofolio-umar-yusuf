import { useMemo, useState } from 'react';
import { ArrowUpRight, FolderKanban } from 'lucide-react';
import { getContainerClass } from '../data/themePresets';
import { useSiteConfig } from '../context/SiteConfigContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import ProjectImage from './ProjectImage';
import ProjectModal from './ProjectModal';

export default function Portfolio() {
  const { config } = useSiteConfig();
  const { portfolioSection, projectCategories, projects, theme } = config;
  const containerClass = getContainerClass(theme?.containerWidth);

  const [activeCategory, setActiveCategory] = useState('Semua');
  const [selectedProject, setSelectedProject] = useState(null);
  const [ref, isVisible] = useScrollReveal();

  const categories = useMemo(() => {
    const base = Array.isArray(projectCategories) && projectCategories.length > 0
      ? projectCategories
      : ['Semua'];
    return base.includes('Semua') ? base : ['Semua', ...base];
  }, [projectCategories]);

  const effectiveCategory = categories.includes(activeCategory) ? activeCategory : 'Semua';

  const categoryCounts = useMemo(() => {
    const counts = { Semua: projects.length };
    projects.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (effectiveCategory === 'Semua') return projects;
    return projects.filter((project) => project.category === effectiveCategory);
  }, [effectiveCategory, projects]);

  return (
    <section
      id="portofolio"
      className="relative overflow-hidden border-b border-slate-200/70 bg-white py-20 dark:border-slate-800/80 dark:bg-slate-900/40 sm:py-24"
    >
      <div
        className="bg-circuit-pattern pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_68%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-brand-400/10 blur-3xl dark:bg-brand-500/10"
        aria-hidden="true"
      />
      <div
        ref={ref}
        className={`reveal relative mx-auto px-4 sm:px-6 lg:px-8 ${containerClass} ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="flex flex-col gap-5">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-700 dark:text-brand-400">
              {portfolioSection?.eyebrow || 'Portofolio Proyek'}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              {portfolioSection?.title || 'Proyek & Karya Terpilih'}
            </h2>
            {portfolioSection?.subtitle && (
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                {portfolioSection.subtitle}
              </p>
            )}
          </div>

          <div className="no-scrollbar -mx-4 overflow-x-auto px-4 sm:mx-0 sm:overflow-visible sm:px-0">
            <div
              className="inline-flex min-w-max items-center gap-1 rounded-full border border-slate-200/90 bg-white/85 p-1 shadow-subtle backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/85 sm:min-w-0 sm:flex-wrap"
              role="tablist"
              aria-label="Filter kategori portofolio"
            >
              {categories.map((category) => {
                const isActive = effectiveCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-all sm:text-[13px] ${
                      isActive
                        ? 'bg-brand-600 text-white shadow-sm dark:bg-brand-500 dark:text-slate-950'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white'
                    }`}
                  >
                    <span className="whitespace-nowrap">{category}</span>
                    <span
                      className={`font-mono text-[11px] ${
                        isActive
                          ? 'text-white/85 dark:text-slate-950/75'
                          : 'text-slate-400 dark:text-slate-500'
                      }`}
                    >
                      {categoryCounts[category] || 0}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <article
              key={project.id || idx}
              onClick={() => setSelectedProject(project)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  setSelectedProject(project);
                }
              }}
              role="button"
              tabIndex={0}
              className="rounded-panel group flex cursor-pointer flex-col overflow-hidden border border-slate-200/90 bg-white shadow-subtle transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-elevated focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-brand-500/40 dark:focus:ring-offset-slate-950"
            >
              <ProjectImage project={project} />

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-700 dark:text-brand-400">
                    <FolderKanban className="h-3.5 w-3.5" />
                    {project.subCategory}
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-600 dark:group-hover:text-brand-400" />
                </div>

                <h3 className="mt-2.5 text-base font-bold leading-snug text-slate-900 transition-colors group-hover:text-brand-700 dark:text-white dark:group-hover:text-brand-300">
                  {project.title}
                </h3>

                <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {project.summary}
                </p>

                {project.metrics?.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4 dark:border-slate-800">
                    {project.metrics.map((metric, mIdx) => (
                      <span
                        key={`${metric}-${mIdx}`}
                        className="rounded-md bg-slate-100 px-2 py-1 font-mono text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-slate-500 dark:text-slate-400">
          Klik salah satu kartu proyek untuk melihat rincian lengkap. Untuk mengganti placeholder
          dengan screenshot asli, letakkan gambar di folder{' '}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-slate-700 dark:bg-slate-800 dark:text-brand-300">
            public/images/
          </code>{' '}
          atau unggah langsung melalui tampilan Admin.
        </p>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
