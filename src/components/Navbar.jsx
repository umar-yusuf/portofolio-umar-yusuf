import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Menu, Moon, Sun, X } from 'lucide-react';
import { buildWhatsappUrl } from '../data/portfolioData';
import { getContainerClass } from '../data/themePresets';
import { useSiteConfig } from '../context/SiteConfigContext';

const SECTION_NAV_META = {
  about: { id: 'about', href: '#tentang', label: 'Tentang' },
  experience: { id: 'experience', href: '#pengalaman', label: 'Pengalaman' },
  portfolio: { id: 'portfolio', href: '#portofolio', label: 'Portofolio' },
  certifications: { id: 'certifications', href: '#sertifikasi', label: 'Sertifikasi' },
  education: { id: 'education', href: '#pendidikan', label: 'Pendidikan' },
  skills: { id: 'skills', href: '#keterampilan', label: 'Keterampilan' },
  contact: { id: 'contact', href: '#kontak', label: 'Kontak' },
};

const PRIMARY_NAV_IDS = ['about', 'experience', 'portfolio', 'certifications'];

export default function Navbar({ theme, onToggleTheme }) {
  const { config } = useSiteConfig();
  const { profile, media, theme: siteTheme } = config;
  const whatsappUrl = buildWhatsappUrl(profile);
  const containerClass = getContainerClass(siteTheme?.containerWidth);

  const navLinks = useMemo(() => {
    const order = siteTheme?.sectionOrder || Object.keys(SECTION_NAV_META);
    const visible = siteTheme?.visibleSections || {};
    return order
      .filter((id) => SECTION_NAV_META[id] && visible[id] !== false)
      .map((id) => SECTION_NAV_META[id]);
  }, [siteTheme?.sectionOrder, siteTheme?.visibleSections]);

  const { primaryLinks, overflowLinks } = useMemo(() => {
    const primary = PRIMARY_NAV_IDS.map((id) => navLinks.find((l) => l.id === id)).filter(Boolean);
    const primarySet = new Set(primary.map((l) => l.id));
    const overflow = navLinks.filter((l) => !primarySet.has(l.id));
    return { primaryLinks: primary, overflowLinks: overflow };
  }, [navLinks]);

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [activeId, setActiveId] = useState('');
  const moreRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (moreRef.current && !moreRef.current.contains(event.target)) {
        setMoreOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMoreOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    const sections = navLinks.map((link) => document.querySelector(link.href)).filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [navLinks]);

  const isOverflowActive = overflowLinks.some((link) => activeId === link.href);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/85'
          : 'border-b border-transparent bg-slate-50/75 backdrop-blur-sm dark:bg-slate-950/75'
      }`}
    >
      <div
        className={`mx-auto flex h-[4.5rem] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 ${containerClass}`}
      >
        <a
          href="#beranda"
          className="group flex shrink-0 items-center gap-2.5 text-slate-900 dark:text-white"
          onClick={() => {
            setMobileOpen(false);
            setMoreOpen(false);
          }}
        >
          {media?.navbarLogo ? (
            <img
              src={media.navbarLogo}
              alt={profile.shortName}
              className="h-9 w-auto max-w-[120px] rounded-lg object-contain transition-transform duration-200 group-hover:scale-105"
            />
          ) : (
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 font-mono text-sm font-semibold tracking-tight text-brand-400 shadow-sm transition-transform duration-200 group-hover:scale-105 dark:bg-brand-500/15 dark:text-brand-300 dark:ring-1 dark:ring-brand-400/30">
              {profile.monogram}
            </span>
          )}
          <span className="hidden text-sm font-semibold tracking-tight sm:inline">
            {profile.shortName}
          </span>
        </a>

        {/* Clean, airy floating pill nav on desktop */}
        <nav
          className="hidden items-center gap-1 rounded-full border border-slate-200/80 bg-white/75 p-1.5 shadow-subtle backdrop-blur-md dark:border-slate-800/90 dark:bg-slate-900/75 lg:flex"
          aria-label="Navigasi utama"
        >
          {primaryLinks.map((link) => {
            const isActive = activeId === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-brand-600/10 text-brand-700 dark:bg-brand-500/20 dark:text-brand-300'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                }`}
              >
                {link.label}
              </a>
            );
          })}

          {overflowLinks.length > 0 && (
            <div ref={moreRef} className="relative">
              <button
                type="button"
                aria-expanded={moreOpen}
                onClick={() => setMoreOpen((open) => !open)}
                className={`inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                  isOverflowActive || moreOpen
                    ? 'bg-brand-600/10 text-brand-700 dark:bg-brand-500/20 dark:text-brand-300'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                }`}
              >
                <span>Lainnya</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    moreOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {moreOpen && (
                <div className="absolute right-0 top-[calc(100%+0.6rem)] min-w-[11rem] overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 p-1.5 shadow-elevated backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95">
                  {overflowLinks.map((link) => {
                    const isActive = activeId === link.href;
                    return (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={() => setMoreOpen(false)}
                        className={`block rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300'
                            : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                        }`}
                      >
                        {link.label}
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:text-white"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-700 dark:bg-brand-500 dark:text-slate-950 dark:hover:bg-brand-400 sm:inline-flex"
          >
            Hubungi
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="border-t border-slate-200 bg-white px-4 pb-4 pt-2 shadow-lg dark:border-slate-800 dark:bg-slate-950 lg:hidden"
          aria-label="Navigasi mobile"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = activeId === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700 dark:bg-brand-500 dark:text-slate-950"
            >
              Chat via WhatsApp
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
