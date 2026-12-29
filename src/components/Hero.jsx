import { useEffect, useState } from 'react';
import {
  ArrowDownRight,
  Building2,
  Camera,
  EyeOff,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  User,
} from 'lucide-react';
import { buildMailtoUrl, buildWhatsappUrl } from '../data/portfolioData';
import { getContainerClass } from '../data/themePresets';
import { useSiteConfig } from '../context/SiteConfigContext';
import Ambient3DBackground from './Ambient3DBackground';

function normalizeUrl(url) {
  if (!url) return '';
  const trimmed = String(url).trim();
  if (!trimmed) return '';
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

export default function Hero() {
  const { config } = useSiteConfig();
  const {
    profile,
    media,
    experiences = [],
    theme: siteTheme,
  } = config;

  const currentExp = experiences.find((e) => e.isCurrent) || null;
  const displayLocation =
    profile.currentLocation || currentExp?.location || profile.location;
  const displayCompany = profile.currentCompany || currentExp?.company || '';

  // Default false: tampilkan ikon kecil modern dulu, foto muncul saat diklik
  const [showPhoto, setShowPhoto] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [profile.profileImage]);

  const whatsappUrl = buildWhatsappUrl(profile);
  const mailtoUrl = buildMailtoUrl(profile);
  const instagramHref = normalizeUrl(profile.instagramUrl);
  const linkedinHref = normalizeUrl(profile.linkedinUrl);
  const containerClass = getContainerClass(siteTheme?.containerWidth);

  const patternClass =
    siteTheme?.heroPattern === 'blueprint'
      ? 'bg-blueprint-grid'
      : siteTheme?.heroPattern === 'none'
      ? ''
      : 'bg-dot-grid';

  // Tetap menghormati opacity dari Admin apa adanya
  const heroBgOpacity =
    Math.min(100, Math.max(0, Number(media?.heroBgOpacity ?? 18))) / 100;
  const enable3D = siteTheme?.enable3DBackground !== false;

  const canShowUploadedPhoto = Boolean(
    showPhoto && profile.profileImage && !imgError
  );

  const handleCardMove = (event) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--tilt-y', `${(x * 4).toFixed(2)}deg`);
    el.style.setProperty('--tilt-x', `${(-y * 4).toFixed(2)}deg`);
  };

  const handleCardLeave = (event) => {
    event.currentTarget.style.setProperty('--tilt-y', '0deg');
    event.currentTarget.style.setProperty('--tilt-x', '0deg');
  };

  return (
    <section
      id="beranda"
      className="relative overflow-hidden border-b border-slate-200/80 bg-white pb-16 pt-12 text-slate-900 dark:border-slate-800/80 dark:bg-slate-950 dark:text-slate-100 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20"
    >
      {/* Mesh wash lembut (light & dark terpisah agar transisi bersih) */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(13,148,136,0.06),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(15,23,42,0.025),transparent_60%)] dark:hidden"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(ellipse_at_top_left,rgba(20,184,166,0.14),transparent_55%)] dark:block"
        aria-hidden="true"
      />

      {media?.heroBackground && (
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img
            src={media.heroBackground}
            alt=""
            className="h-full w-full object-cover"
            style={{ opacity: heroBgOpacity }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/92 via-white/86 to-white/96 dark:hidden" />
          <div className="absolute inset-0 hidden bg-gradient-to-b from-slate-950/60 via-slate-950/40 to-slate-950/90 dark:block" />
        </div>
      )}

      {patternClass && (
        <div
          className={`${patternClass} pointer-events-none absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_72%)] dark:opacity-45`}
          aria-hidden="true"
        />
      )}

      {enable3D && (
        <div className="pointer-events-none absolute inset-0 opacity-65 dark:opacity-100">
          <Ambient3DBackground mode="hero" />
        </div>
      )}

      {!enable3D && (
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-400/10 blur-3xl dark:bg-brand-500/10"
          aria-hidden="true"
        />
      )}

      <div
        className={`relative mx-auto grid items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 ${containerClass}`}
      >
        <div className="lg:col-span-8">
          {profile.heroBadge && (
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/95 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-slate-800 shadow-2xs dark:border-brand-500/30 dark:bg-brand-500/10 dark:text-brand-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-600 dark:bg-brand-400" />
              </span>
              {profile.heroBadge}
            </div>
          )}

          <h1 className="mt-6 text-4xl font-extrabold tracking-[-0.03em] text-slate-950 dark:text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.06]">
            {profile.name}
          </h1>

          <p className="mt-4 text-lg font-semibold leading-snug tracking-[-0.01em] text-brand-800 dark:text-brand-400 sm:text-xl">
            {profile.headline}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2.5 text-sm font-medium text-slate-800 dark:text-slate-300">
            {displayLocation && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/95 px-3 py-1 dark:border-slate-800 dark:bg-slate-900/75">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-brand-700 dark:text-brand-400" />
                <span>{displayLocation}</span>
              </span>
            )}
            {displayCompany && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/95 px-3 py-1 dark:border-slate-800 dark:bg-slate-900/75">
                <Building2 className="h-3.5 w-3.5 shrink-0 text-brand-700 dark:text-brand-400" />
                <span>{displayCompany}</span>
              </span>
            )}
          </div>

          <p className="mt-6 max-w-[60ch] text-base leading-[1.75] text-slate-700 dark:text-slate-300">
            {profile.heroDescription}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {siteTheme?.visibleSections?.portfolio !== false && (
              <a
                href="#portofolio"
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-md dark:bg-brand-500 dark:text-slate-950 dark:hover:bg-brand-400"
              >
                Lihat Portofolio
                <ArrowDownRight className="h-4 w-4" />
              </a>
            )}

            <div className="flex items-center gap-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                title="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:border-emerald-400/60 dark:hover:bg-emerald-500/15 dark:hover:text-emerald-300"
              >
                <MessageCircle className="h-4 w-4" />
              </a>

              <a
                href={mailtoUrl}
                aria-label="Email"
                title="Email"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-brand-500 hover:bg-brand-50 hover:text-brand-800 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:border-brand-400/60 dark:hover:bg-brand-500/15 dark:hover:text-brand-300"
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
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-pink-500 hover:bg-pink-50 hover:text-pink-700 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:border-pink-400/60 dark:hover:bg-pink-500/15 dark:hover:text-pink-300"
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
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-sky-500 hover:bg-sky-50 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:border-sky-400/60 dark:hover:bg-sky-500/15 dark:hover:text-sky-300"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>

          {profile.heroHighlights?.length > 0 && (
            <div className="mt-9 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
              {profile.heroHighlights.map((item, idx) => (
                <div
                  key={`${item.label}-${idx}`}
                  className="flex min-w-0 flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/95 px-3.5 py-3 shadow-2xs dark:border-slate-800 dark:bg-slate-900/70"
                >
                  <p className="line-clamp-2 text-[13px] font-bold leading-snug text-slate-900 dark:text-white">
                    {item.value}
                  </p>
                  <p className="mt-1 truncate text-[11px] font-medium text-slate-600 dark:text-slate-400">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Clean Icon-First Card dengan tombol ikon kecil */}
        <div className="mx-auto w-full max-w-[295px] sm:max-w-[315px] lg:col-span-4 lg:ml-auto lg:mr-0">
          <div
            className="card-3d-tilt relative"
            onMouseMove={enable3D ? handleCardMove : undefined}
            onMouseLeave={enable3D ? handleCardLeave : undefined}
          >
            <div className="relative rounded-[1.85rem] border border-slate-200/90 bg-white p-2.5 shadow-lg shadow-slate-900/[0.05] dark:border-slate-800 dark:bg-slate-900/85">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.35rem] bg-slate-900">
                {canShowUploadedPhoto ? (
                  <img
                    key={profile.profileImage}
                    src={profile.profileImage}
                    alt={`Foto profil ${profile.name}`}
                    className="hero-portrait-img h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-900 to-brand-950 p-6 text-center text-white">
                    <div
                      className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-30"
                      aria-hidden="true"
                    />
                    <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl border border-brand-400/35 bg-brand-500/15 text-brand-300 shadow-inner">
                      {profile.monogram ? (
                        <span className="font-mono text-3xl font-bold tracking-tight">
                          {profile.monogram}
                        </span>
                      ) : (
                        <User className="h-11 w-11" />
                      )}
                    </div>
                  </div>
                )}

                {profile.profileImage && !imgError && (
                  <button
                    type="button"
                    onClick={() => setShowPhoto((prev) => !prev)}
                    aria-label={showPhoto ? 'Sembunyikan foto profil' : 'Tampilkan foto profil'}
                    title={showPhoto ? 'Sembunyikan foto' : 'Tampilkan foto'}
                    className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-slate-950/75 text-white shadow-md backdrop-blur-md transition-all hover:scale-105 hover:border-brand-400 hover:bg-brand-500 hover:text-slate-950"
                  >
                    {showPhoto ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Camera className="h-4 w-4" />
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
