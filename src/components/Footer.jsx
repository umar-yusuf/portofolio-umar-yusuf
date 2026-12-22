import { ArrowUp, Lock } from 'lucide-react';
import { getContainerClass } from '../data/themePresets';
import { useSiteConfig } from '../context/SiteConfigContext';

export default function Footer() {
  const { config, openAdmin } = useSiteConfig();
  const { profile, footer, theme } = config;
  const containerClass = getContainerClass(theme?.containerWidth);
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-slate-950 py-8 text-slate-400">
      <div className={`mx-auto flex flex-col items-center justify-between gap-4 px-4 text-sm sm:flex-row sm:px-6 lg:px-8 ${containerClass}`}>
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center sm:justify-start sm:text-left">
          <span className="font-semibold text-white">{profile.name}</span>
          <span className="hidden text-slate-700 sm:inline">•</span>
          <span>
            {profile.location} | {profile.phoneDisplay} | {profile.email}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-500">
            © {year} {footer?.copyrightText || 'All rights reserved.'}
          </span>
          <button
            type="button"
            onClick={openAdmin}
            title="Buka Panel Admin Pribadi"
            aria-label="Buka Panel Admin Pribadi"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-2.5 text-xs font-medium text-slate-400 transition-colors hover:border-brand-500/50 hover:text-brand-300"
          >
            <Lock className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Admin</span>
          </button>
          <a
            href="#beranda"
            aria-label="Kembali ke atas"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-300 transition-colors hover:border-brand-500/50 hover:text-brand-300"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
