import { useEffect, useState } from 'react';
import {
  Award,
  Cctv,
  ClipboardCheck,
  Film,
  Gauge,
  ImageIcon,
  Images,
  Router,
  Wifi,
} from 'lucide-react';

const PROJECT_ICONS = {
  wifi: Wifi,
  router: Router,
  cctv: Cctv,
  clipboardCheck: ClipboardCheck,
  gauge: Gauge,
  award: Award,
  film: Film,
};

const CATEGORY_THEMES = {
  'Infrastruktur IT': {
    bg: 'from-slate-900 via-slate-800 to-cyan-950',
    accent: 'text-cyan-300',
    pill: 'border-cyan-400/30 bg-cyan-400/15 text-cyan-200',
    iconBg: 'bg-cyan-500/15 border-cyan-400/30 text-cyan-300',
  },
  'Software Development': {
    bg: 'from-slate-900 via-slate-800 to-brand-950',
    accent: 'text-brand-300',
    pill: 'border-brand-400/30 bg-brand-400/15 text-brand-200',
    iconBg: 'bg-brand-500/15 border-brand-400/30 text-brand-300',
  },
  'Media & Desain': {
    bg: 'from-slate-900 via-slate-800 to-indigo-950',
    accent: 'text-indigo-300',
    pill: 'border-indigo-400/30 bg-indigo-400/15 text-indigo-200',
    iconBg: 'bg-indigo-500/15 border-indigo-400/30 text-indigo-300',
  },
};

export function getProjectGallery(project) {
  if (!project) return [];
  const items = [];
  const seen = new Set();

  if (project.image) {
    items.push({ url: project.image, caption: '' });
    seen.add(project.image);
  }

  (project.images || []).forEach((img) => {
    const url = typeof img === 'string' ? img : img?.url;
    if (!url || seen.has(url)) return;
    seen.add(url);
    items.push({
      url,
      caption: typeof img === 'string' ? '' : img?.caption || '',
    });
  });

  return items;
}

export default function ProjectImage({ project, aspectClass = 'aspect-[16/10]' }) {
  const gallery = getProjectGallery(project);
  const coverUrl = gallery[0]?.url || project.image || '';
  const extraCount = gallery.length;

  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [coverUrl]);

  const Icon = PROJECT_ICONS[project.icon] || ImageIcon;
  const theme = CATEGORY_THEMES[project.category] || CATEGORY_THEMES['Software Development'];

  if (coverUrl && !imgError) {
    return (
      <div className={`relative ${aspectClass} w-full overflow-hidden bg-slate-100 dark:bg-slate-800`}>
        <img
          key={coverUrl}
          src={coverUrl}
          alt={project.title}
          loading="lazy"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {extraCount > 1 && (
          <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-slate-950/75 px-2.5 py-1 font-mono text-[10px] font-semibold text-white backdrop-blur-sm">
            <Images className="h-3 w-3" />
            {extraCount} Foto
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative ${aspectClass} flex w-full flex-col justify-between overflow-hidden bg-gradient-to-br ${theme.bg} p-4 text-white sm:p-5`}
    >
      <div
        className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-50"
        aria-hidden="true"
      />
      <div className="relative flex items-center justify-between gap-2">
        <span
          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${theme.pill}`}
        >
          {project.category}
        </span>
        <span className="font-mono text-xs font-semibold text-white/60">#{project.number}</span>
      </div>

      <div className="relative flex flex-col items-center justify-center py-2 text-center">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-110 sm:h-14 sm:w-14 ${theme.iconBg}`}
        >
          <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
        </div>
        <p className="mt-2.5 line-clamp-1 max-w-[90%] text-[11px] font-medium text-slate-200">
          {project.subCategory}
        </p>
      </div>

      <div className="relative flex items-center justify-between gap-2 font-mono text-[10px] text-slate-200/90">
        <span className="inline-flex min-w-0 items-center gap-1 truncate rounded-md border border-white/15 bg-white/10 px-2 py-1">
          <ImageIcon className={`h-3 w-3 shrink-0 ${theme.accent}`} />
          <span className="truncate">
            public/images/{project.imageHint || 'screenshot.jpg'}
          </span>
        </span>
        <span className="shrink-0 text-white/50">16:10</span>
      </div>
    </div>
  );
}
