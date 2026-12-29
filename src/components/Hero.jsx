import { useEffect, useState } from 'react';
import {
  ArrowDownRight,
  Award,
  Building2,
  Camera,
  Eye,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { buildMailtoUrl, buildWhatsappUrl } from '../data/portfolioData';
import { getContainerClass } from '../data/themePresets';
import { useSiteConfig } from '../context/SiteConfigContext';
import CertificationModal from './CertificationModal';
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
    certifications = [],
    certification: legacyCert,
    theme: siteTheme,
  } = config;

  const currentExp = experiences.find((e) => e.isCurrent) || null;
  const displayLocation =
    profile.currentLocation || currentExp?.location || profile.location;
  const displayCompany = profile.currentCompany || currentExp?.company || '';

  const featuredCert =
    certifications.find((c) => c.featured) ||
    certifications[0] ||
    legacyCert ||
    null;
  const featuredCertImage =
    featuredCert?.image || media?.certificationImage || '';

  const [imgError, setImgError] = useState(false);
  const [certModalOpen, setCertModalOpen] = useState(false);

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

  const handleCardMove = (event) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--tilt-y', `${(x * 5).toFixed(2)}deg`);
    el.style.setProperty('--tilt-x', `${(-y * 5).toFixed(2)}deg`);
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
          {/* Light mode: scrim putih lebih tegas agar gambar bintang tidak mengaburkan teks */}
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
        className={`relative mx-auto grid items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 ${containerClass}`}
      >
        <div className="lg:col-span-7">
          {profile.heroBadge && (
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold tracking-wide text-slate-800 shadow-2xs dark:border-brand-500/30 dark:bg-brand-500/10 dark:text-brand-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-600 dark:bg-brand-400" />
              </span>
              {profile.heroBadge}
            </div>
          )}

          <h1 className="mt-6 text-4xl font-extrabold tracking-[-0.03em] text-slate-950 dark:text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.06]">
            {profile.name}
          </h1>

          <p className="mt-4 text-lg font-semibold leading-snug tracking-[-0.01em] text-brand-800 dark:text-brand-400 sm:text-xl">
            {profile.headline}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2.5 text-sm font-medium text-slate-800 dark:text-slate-300">
            {displayLocation && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 dark:border-slate-800 dark:bg-slate-900/70">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-brand-700 dark:text-brand-400" />
                <span>{displayLocation}</span>
              </span>
            )}
            {displayCompany && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 dark:border-slate-800 dark:bg-slate-900/70">
                <Building2 className="h-3.5 w-3.5 shrink-0 text-brand-700 dark:text-brand-400" />
                <span>{displayCompany}</span>
              </span>
            )}
          </div>

          <p className="mt-6 max-w-[56ch] rounded-2xl border border-slate-200/80 bg-white/95 px-4 py-3 text-base leading-[1.72] text-slate-900 dark:border-0 dark:bg-transparent dark:px-0 dark:py-0 dark:text-slate-300">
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
            <div className="mt-9 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-3">
              {profile.heroHighlights.map((item, idx) => (
                <div
                  key={`${item.label}-${idx}`}
                  className="flex min-w-0 flex-col justify-between rounded-2xl border border-slate-200 bg-white px-3.5 py-3 shadow-2xs dark:border-slate-800 dark:bg-slate-900/65"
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

        {/* Editorial Inset Portrait Card */}
        <div className="mx-auto w-full max-w-[345px] sm:max-w-[370px] lg:col-span-5 lg:ml-auto lg:mr-0">
          <div
            className="card-3d-tilt relative"
            onMouseMove={enable3D ? handleCardMove : undefined}
            onMouseLeave={enable3D ? handleCardLeave : undefined}
          >
            <div
              className="pointer-events-none absolute -inset-3 rounded-[2.25rem] bg-gradient-to-tr from-brand-500/10 via-transparent to-slate-200/40 blur-xl dark:from-brand-500/20 dark:to-sky-500/10 dark:blur-2xl"
              aria-hidden="true"
            />

            <div className="relative rounded-[1.85rem] border border-slate-200 bg-white p-2.5 shadow-xl shadow-slate-900/[0.06] ring-1 ring-slate-900/5 dark:border-white/15 dark:bg-slate-900/85 dark:ring-white/10">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.35rem] bg-slate-100 dark:bg-slate-900">
                {profile.profileImage && !imgError ? (
                  <>
                    <img
                      key={profile.profileImage}
                      src={profile.profileImage}
                      alt={`Foto profil ${profile.name}`}
                      className="hero-portrait-img h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                      onError={() => setImgError(true)}
                    />
                    <div
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent"
                      aria-hidden="true"
                    />
                  </>
                ) : (
                  <div className="relative flex h-full w-full flex-col items-center justify-between bg-gradient-to-br from-slate-900 via-slate-800 to-brand-950 p-6 text-center text-white">
                    <div
                      className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-45"
                      aria-hidden="true"
                    />
                    <div className="relative flex w-full items-center justify-between font-mono text-[11px] text-slate-300/80">
                      <span>PROFIL</span>
                      <span>4:5</span>
                    </div>

                    <div className="relative flex flex-col items-center pb-10">
                      <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-brand-400/40 bg-brand-500/15 font-mono text-3xl font-bold tracking-tight text-brand-300 shadow-inner">
                        {profile.monogram}
                      </div>
                      <p className="mt-5 text-lg font-bold tracking-tight text-white">
                        {profile.shortName}
                      </p>
                      <p className="mt-1 line-clamp-2 text-xs text-slate-300">
                        {profile.headline}
                      </p>
                    </div>

                    <div className="relative mb-14 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-[10px] text-slate-200 backdrop-blur-sm">
                      <Camera className="h-3 w-3 text-brand-300" />
                      <span>{profile.profileImage || 'Upload foto di Admin'}</span>
                    </div>
                  </div>
                )}

                {featuredCert && (
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2.5 rounded-2xl border border-white/20 bg-slate-950/80 px-3 py-2.5 text-white shadow-lg backdrop-blur-md">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-500/20 text-brand-300 ring-1 ring-brand-400/30">
                        <Award className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-white">
                          {featuredCert.badge}
                        </p>
                        <p className="truncate text-[11px] text-slate-300">
                          {featuredCert.title}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setCertModalOpen(true)}
                      className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-white/20 bg-white/15 px-2.5 py-1.5 text-[11px] font-semibold text-white transition-colors hover:border-brand-400 hover:bg-brand-500 hover:text-slate-950"
                    >
                      <Eye className="h-3 w-3" />
                      Lihat
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <CertificationModal
        isOpen={certModalOpen}
        onClose={() => setCertModalOpen(false)}
        certification={featuredCert}
        imageUrl={featuredCertImage}
      />
    </section>
  );
}
