import { ArrowUp, Instagram, Linkedin, Lock, Mail, MessageCircle } from 'lucide-react';
import { buildMailtoUrl, buildWhatsappUrl } from '../data/portfolioData';
import { getContainerClass } from '../data/themePresets';
import { useSiteConfig } from '../context/SiteConfigContext';

function normalizeUrl(url) {
  if (!url) return '';
  const trimmed = String(url).trim();
  if (!trimmed) return '';
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

export default function Footer() {
  const { config, openAdmin } = useSiteConfig();
  const { profile, footer, theme } = config;
  const containerClass = getContainerClass(theme?.containerWidth);
  const year = new Date().getFullYear();

  const whatsappUrl = buildWhatsappUrl(profile);
  const mailtoUrl = buildMailtoUrl(profile);
  const instagramHref = normalizeUrl(profile.instagramUrl);
  const linkedinHref = normalizeUrl(profile.linkedinUrl);

  return (
    <footer className="border-t border-white/10 bg-slate-950 py-8 text-slate-400">
      <div
        className={`mx-auto flex flex-col items-center justify-between gap-4 px-4 text-sm sm:flex-row sm:px-6 lg:px-8 ${containerClass}`}
      >
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center sm:justify-start sm:text-left">
          <span className="font-semibold text-white">{profile.name}</span>
          <span className="hidden text-slate-700 sm:inline">•</span>
          <span>
            {profile.currentLocation || profile.location} | {profile.phoneDisplay} | {profile.email}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
            title="WhatsApp"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-300 transition-colors hover:border-emerald-500/50 hover:text-emerald-400"
          >
            <MessageCircle className="h-4 w-4" />
          </a>
          <a
            href={mailtoUrl}
            aria-label="Email"
            title="Email"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-300 transition-colors hover:border-brand-500/50 hover:text-brand-300"
          >
            <Mail className="h-4 w-4" />
          </a>
          {instagramHref && (
            <a
              href={instagramHref}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              title="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-300 transition-colors hover:border-pink-500/50 hover:text-pink-400"
            >
              <Instagram className="h-4 w-4" />
            </a>
          )}
          {linkedinHref && (
            <a
              href={linkedinHref}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-300 transition-colors hover:border-sky-500/50 hover:text-sky-400"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          )}

          <span className="mx-1 hidden text-xs text-slate-500 md:inline">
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
