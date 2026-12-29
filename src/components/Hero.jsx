import { useEffect, useState } from 'react';
import {
  ArrowDownRight,
  Award,
  Camera,
  Eye,
  Mail,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { buildMailtoUrl, buildWhatsappUrl } from '../data/portfolioData';
import { getContainerClass } from '../data/themePresets';
import { useSiteConfig } from '../context/SiteConfigContext';
import CertificationModal from './CertificationModal';
import Ambient3DBackground from './Ambient3DBackground';

export default function Hero() {
  const { config } = useSiteConfig();
  const { profile, media, certifications = [], certification: legacyCert, theme: siteTheme } =
    config;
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
  const containerClass = getContainerClass(siteTheme?.containerWidth);

  const patternClass =
    siteTheme?.heroPattern === 'blueprint'
      ? 'bg-blueprint-grid'
      : siteTheme?.heroPattern === 'none'
      ? ''
      : 'bg-dot-grid';

  const heroBgOpacity = Math.min(100, Math.max(0, Number(media?.heroBgOpacity ?? 18))) / 100;
  const enable3D = siteTheme?.enable3DBackground !== false;

  const handleCardMove = (event) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--tilt-y', `${(x * 8).toFixed(2)}deg`);
    el.style.setProperty('--tilt-x', `${(-y * 8).toFixed(2)}deg`);
  };

  const handleCardLeave = (event) => {
    event.currentTarget.style.setProperty('--tilt-y', '0deg');
    event.currentTarget.style.setProperty('--tilt-x', '0deg');
  };

  return (
    <section
      id="beranda"
      className="relative overflow-hidden border-b border-slate-200/70 bg-gradient-to-br from-slate-50 via-white to-brand-50/40 pb-16 pt-12 dark:border-slate-800/80 dark:from-slate-950 dark:via-slate-950 dark:to-brand-950/30 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20"
    >
      {media?.heroBackground && (
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img
            src={media.heroBackground}
            alt=""
            className="h-full w-full object-cover"
            style={{ opacity: heroBgOpacity }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-50/40 via-transparent to-slate-50/90 dark:from-slate-950/40 dark:via-transparent dark:to-slate-950/90" />
        </div>
      )}
      {patternClass && (
        <div
          className={`${patternClass} pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_72%)]`}
          aria-hidden="true"
        />
      )}
      {enable3D && <Ambient3DBackground mode="hero" />}
      {!enable3D && (
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-400/15 blur-3xl dark:bg-brand-500/10"
          aria-hidden="true"
        />
      )}

      <div
        className={`relative mx-auto grid items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 ${containerClass}`}
      >
        <div className="lg:col-span-7">
          {profile.heroBadge && (
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50/90 px-3.5 py-1.5 text-xs font-semibold text-brand-800 dark:border-brand-500/30 dark:bg-brand-500/10 dark:text-brand-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-600 dark:bg-brand-400" />
              </span>
              {profile.heroBadge}
            </div>
          )}

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
            {profile.name}
          </h1>

          <p className="mt-4 text-lg font-semibold text-brand-700 dark:text-brand-400 sm:text-xl">
            {profile.headline}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-brand-600 dark:text-brand-400" />
              {profile.location}
            </span>
            {featuredCert?.issuer && (
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-brand-600 dark:text-brand-400" />
                {featuredCert.issuer}
              </span>
            )}
          </div>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {profile.heroDescription}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {siteTheme?.visibleSections?.portfolio !== false && (
              <a
                href="#portofolio"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-md dark:bg-brand-500 dark:text-slate-950 dark:hover:bg-brand-400"
              >
                Lihat Portofolio
                <ArrowDownRight className="h-4 w-4" />
              </a>
            )}

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-600/30 bg-emerald-50 px-5 py-3 text-sm font-semibold text-emerald-800 transition-all hover:-translate-y-0.5 hover:border-emerald-600/60 hover:bg-emerald-100 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300 dark:hover:bg-emerald-500/20"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>

            <a
              href={mailtoUrl}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-all hover:-translate-y-0.5 hover:border-slate-400 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:text-white"
            >
              <Mail className="h-4 w-4" />
              Email
            </a>
          </div>

          {profile.heroHighlights?.length > 0 && (
            <div className="mt-10 grid max-w-xl grid-cols-3 gap-3 border-t border-slate-200/80 pt-7 dark:border-slate-800 sm:gap-5">
              {profile.heroHighlights.map((item, idx) => (
                <div key={`${item.label}-${idx}`}>
                  <p className="font-mono text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                    {item.value}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{item.label}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mx-auto w-full max-w-sm lg:col-span-5 lg:ml-auto lg:mr-0">
          <div
            className="card-3d-tilt relative"
            onMouseMove={enable3D ? handleCardMove : undefined}
            onMouseLeave={enable3D ? handleCardLeave : undefined}
          >
            <div
              className="rounded-card absolute -inset-3 bg-gradient-to-br from-brand-500/25 via-sky-400/15 to-transparent blur-2xl dark:from-brand-500/20 dark:via-sky-500/10"
              aria-hidden="true"
            />
            <div className="rounded-card relative overflow-hidden border border-white/80 bg-white/90 p-3 shadow-elevated backdrop-blur-md dark:border-slate-800/90 dark:bg-slate-900/90">
              <div className="rounded-panel relative aspect-[4/5] w-full overflow-hidden bg-slate-900">
                {profile.profileImage && !imgError ? (
                  <img
                    key={profile.profileImage}
                    src={profile.profileImage}
                    alt={`Foto profil ${profile.name}`}
                    className="h-full w-full object-cover object-top"
                    onError={() => setImgError(true)}
                  />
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

                    <div className="relative flex flex-col items-center">
                      <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-brand-400/40 bg-brand-500/15 font-mono text-3xl font-bold tracking-tight text-brand-300 shadow-inner">
                        {profile.monogram}
                      </div>
                      <p className="mt-5 text-lg font-bold tracking-tight text-white">
                        {profile.shortName}
                      </p>
                      <p className="mt-1 line-clamp-2 text-xs text-slate-300">{profile.headline}</p>
                    </div>

                    <div className="relative inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 font-mono text-[11px] text-slate-200 backdrop-blur-sm">
                      <Camera className="h-3.5 w-3.5 text-brand-300" />
                      <span>public/images/profile-umar.jpg</span>
                    </div>
                  </div>
                )}
              </div>

              {featuredCert && (
                <div className="mt-3 flex items-center justify-between gap-2.5 rounded-xl bg-slate-50 px-3 py-2.5 dark:bg-slate-800/70">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-600/10 text-brand-700 dark:bg-brand-400/15 dark:text-brand-300">
                      <Award className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-slate-900 dark:text-white">
                        {featuredCert.badge}
                      </p>
                      <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                        {featuredCert.title}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCertModalOpen(true)}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-brand-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-brand-700 transition-colors hover:bg-brand-50 dark:border-brand-500/30 dark:bg-slate-900 dark:text-brand-300 dark:hover:bg-brand-500/15"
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

      <CertificationModal
        isOpen={certModalOpen}
        onClose={() => setCertModalOpen(false)}
        certification={featuredCert}
        imageUrl={featuredCertImage}
      />
    </section>
  );
}
