import { useState } from 'react';
import {
  Award,
  BadgeCheck,
  Calendar,
  Code2,
  Cpu,
  Database,
  Eye,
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
import CertificationModal from './CertificationModal';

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
  const { profile, media, aboutSection, aboutPillars, certification, theme } = config;
  const containerClass = getContainerClass(theme?.containerWidth);
  const [ref, isVisible] = useScrollReveal();
  const [certPreviewOpen, setCertPreviewOpen] = useState(false);
  const showCert = aboutSection?.showCertification !== false;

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
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-700 dark:text-brand-400">
            {aboutSection?.eyebrow || '01 / Tentang Saya'}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            {aboutSection?.title || 'Profil Profesional'}
          </h2>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className={showCert ? 'lg:col-span-7' : 'lg:col-span-12'}>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              {profile.summary}
            </p>

            {media?.aboutBanner && (
              <div className="rounded-panel mt-6 aspect-[16/7] w-full overflow-hidden border border-slate-200/80 bg-slate-100 shadow-subtle dark:border-slate-800 dark:bg-slate-900">
                <img
                  src={media.aboutBanner}
                  alt={`Dokumentasi ${profile.shortName}`}
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {aboutPillars.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[pillar.icon] || Network;
                return (
                  <div
                    key={`${pillar.title}-${idx}`}
                    className="rounded-panel group border border-slate-200/80 bg-slate-50/70 p-5 transition-all hover:border-brand-300 hover:bg-white hover:shadow-subtle dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-brand-500/40"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600/10 text-brand-700 transition-colors group-hover:bg-brand-600 group-hover:text-white dark:bg-brand-500/15 dark:text-brand-300 dark:group-hover:bg-brand-500 dark:group-hover:text-slate-950">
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

          {showCert && (
            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-card relative overflow-hidden border border-brand-200/80 bg-gradient-to-br from-slate-900 via-slate-900 to-brand-950 p-7 text-white shadow-elevated dark:border-brand-500/30">
                {media?.certificationBg && (
                  <img
                    src={media.certificationBg}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
                  />
                )}
                <div
                  className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-40"
                  aria-hidden="true"
                />
                <div className="relative">
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-400/30 bg-brand-400/15 px-3 py-1 text-xs font-semibold text-brand-300">
                      <BadgeCheck className="h-3.5 w-3.5" />
                      Sertifikasi Resmi
                    </span>
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-brand-300 ring-1 ring-white/15">
                      <Award className="h-6 w-6" />
                    </span>
                  </div>

                  <h3 className="mt-6 text-xs font-semibold uppercase tracking-widest text-brand-300">
                    {certification.organization}
                  </h3>
                  <p className="mt-2 text-2xl font-bold leading-snug tracking-tight text-white">
                    {certification.title}
                  </p>
                  <p className="mt-1.5 text-sm text-slate-300">{certification.field}</p>

                  <div className="mt-6 space-y-3 border-t border-white/15 pt-5 text-sm">
                    <div className="flex items-start gap-2.5 text-slate-200">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                      <div>
                        <p className="text-xs text-slate-400">Lembaga Penerbit</p>
                        <p className="font-medium">{certification.issuer}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5 text-slate-200">
                      <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                      <div>
                        <p className="text-xs text-slate-400">Tanggal Terbit & Masa Berlaku</p>
                        <p className="font-medium">
                          {certification.issuedDate}{' '}
                          <span className="text-brand-300">({certification.validity})</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setCertPreviewOpen(true)}
                    className="group mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-brand-400/40 bg-brand-400/15 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-brand-400/25"
                  >
                    {media?.certificationImage ? (
                      <>
                        <img
                          src={media.certificationImage}
                          alt=""
                          className="h-6 w-8 rounded object-cover ring-1 ring-white/25"
                        />
                        <span>Lihat Gambar Sertifikasi</span>
                      </>
                    ) : (
                      <>
                        <Eye className="h-4 w-4 text-brand-300" />
                        <span>Lihat Gambar Sertifikasi</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <CertificationModal
        isOpen={certPreviewOpen}
        onClose={() => setCertPreviewOpen(false)}
        certification={certification}
        imageUrl={media?.certificationImage}
      />
    </section>
  );
}
