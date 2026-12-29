import { useState } from 'react';
import {
  Award,
  BadgeCheck,
  Calendar,
  ExternalLink,
  Eye,
  Hash,
  ShieldCheck,
} from 'lucide-react';
import { getContainerClass } from '../data/themePresets';
import { useSiteConfig } from '../context/SiteConfigContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import CertificationModal from './CertificationModal';

function normalizeUrl(url) {
  if (!url) return '';
  const trimmed = String(url).trim();
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

export default function Certifications() {
  const { config } = useSiteConfig();
  const { certificationsSection, certifications = [], media, certification, theme } = config;
  const containerClass = getContainerClass(theme?.containerWidth);
  const [ref, isVisible] = useScrollReveal();
  const [selectedCert, setSelectedCert] = useState(null);

  const items =
    certifications.length > 0
      ? certifications
      : certification?.title
      ? [{ ...certification, id: 'default-cert', image: media?.certificationImage || '', featured: true }]
      : [];

  if (items.length === 0) return null;

  const isSingle = items.length === 1;
  const isPair = items.length === 2;

  return (
    <section
      id="sertifikasi"
      className="relative overflow-hidden border-b border-slate-200/70 bg-slate-50/70 py-20 dark:border-slate-800/80 dark:bg-slate-950 sm:py-24"
    >
      <div
        className="bg-circuit-pattern pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_72%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-12 h-72 w-72 rounded-full bg-brand-400/10 blur-3xl dark:bg-brand-500/10"
        aria-hidden="true"
      />

      <div
        ref={ref}
        className={`reveal relative mx-auto px-4 sm:px-6 lg:px-8 ${containerClass} ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-700 dark:text-brand-400">
              {certificationsSection?.eyebrow || 'Sertifikasi & Lisensi'}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              {certificationsSection?.title || 'Sertifikasi Kompetensi'}
            </h2>
            {certificationsSection?.subtitle && (
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 sm:text-base">
                {certificationsSection.subtitle}
              </p>
            )}
          </div>
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 font-mono text-xs font-semibold text-slate-700 shadow-subtle dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            <BadgeCheck className="h-4 w-4 text-brand-600 dark:text-brand-400" />
            {items.length} Sertifikasi
          </span>
        </div>

        <div
          className={`mt-10 grid gap-6 ${
            isSingle
              ? 'mx-auto max-w-4xl grid-cols-1'
              : isPair
              ? 'grid-cols-1 md:grid-cols-2'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {items.map((cert, idx) => {
            const certImage = cert.image || (idx === 0 ? media?.certificationImage : '') || '';
            const verifyHref = normalizeUrl(cert.credentialUrl);

            if (isSingle) {
              return (
                <article
                  key={cert.id || idx}
                  className="rounded-card group grid overflow-hidden border border-slate-200/90 bg-white shadow-elevated transition-all hover:border-brand-300 dark:border-slate-800 dark:bg-slate-900 md:grid-cols-12"
                >
                  <div className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-slate-900 via-slate-900 to-brand-950 p-7 text-white md:col-span-5">
                    <div
                      className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-40"
                      aria-hidden="true"
                    />
                    <div className="relative flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-400/30 bg-brand-400/15 px-3 py-1 text-xs font-semibold text-brand-300">
                        <BadgeCheck className="h-3.5 w-3.5" />
                        Terverifikasi
                      </span>
                      <span className="font-mono text-xs font-semibold text-brand-200">
                        {cert.yearShort}
                      </span>
                    </div>

                    <div className="relative mt-8">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-brand-300 ring-1 ring-white/15">
                        <Award className="h-6 w-6" />
                      </span>
                      <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-brand-300">
                        {cert.badge}
                      </p>
                      <h3 className="mt-1.5 text-xl font-bold leading-snug text-white">
                        {cert.title}
                      </h3>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-brand-700 dark:text-brand-400">
                        {cert.organization}
                      </p>
                      {cert.field && (
                        <p className="mt-1.5 text-base font-medium text-slate-800 dark:text-slate-200">
                          {cert.field}
                        </p>
                      )}

                      <div className="mt-6 grid gap-4 border-t border-slate-100 pt-5 text-sm dark:border-slate-800 sm:grid-cols-2">
                        {cert.issuer && (
                          <div className="flex items-start gap-2.5">
                            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
                            <div>
                              <p className="text-xs text-slate-500 dark:text-slate-400">
                                Lembaga Penerbit
                              </p>
                              <p className="font-semibold text-slate-900 dark:text-white">
                                {cert.issuer}
                              </p>
                            </div>
                          </div>
                        )}
                        {cert.issuedDate && (
                          <div className="flex items-start gap-2.5">
                            <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
                            <div>
                              <p className="text-xs text-slate-500 dark:text-slate-400">
                                Terbit & Masa Berlaku
                              </p>
                              <p className="font-semibold text-slate-900 dark:text-white">
                                {cert.issuedDate}
                                {cert.validity && (
                                  <span className="block text-xs font-medium text-brand-700 dark:text-brand-400">
                                    {cert.validity}
                                  </span>
                                )}
                              </p>
                            </div>
                          </div>
                        )}
                        {cert.credentialId && (
                          <div className="flex items-start gap-2.5 sm:col-span-2">
                            <Hash className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
                            <div>
                              <p className="text-xs text-slate-500 dark:text-slate-400">
                                ID Kredensial
                              </p>
                              <p className="font-mono text-xs font-semibold text-slate-900 dark:text-white">
                                {cert.credentialId}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setSelectedCert({ cert, imageUrl: certImage })}
                        className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-brand-700 dark:bg-brand-500 dark:text-slate-950 dark:hover:bg-brand-400"
                      >
                        {certImage ? (
                          <img
                            src={certImage}
                            alt=""
                            className="h-5 w-7 rounded object-cover ring-1 ring-white/25"
                          />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                        <span>Lihat Gambar Sertifikat</span>
                      </button>

                      {verifyHref && (
                        <a
                          href={verifyHref}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-brand-400 hover:text-brand-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                        >
                          <ExternalLink className="h-4 w-4" />
                          Verifikasi
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={cert.id || idx}
                className="rounded-panel group flex flex-col overflow-hidden border border-slate-200/90 bg-white shadow-subtle transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-elevated dark:border-slate-800 dark:bg-slate-900 dark:hover:border-brand-500/40"
              >
                <div className="relative h-24 overflow-hidden bg-gradient-to-br from-slate-900 via-slate-900 to-brand-950 p-5 text-white">
                  {certImage && (
                    <img
                      src={certImage}
                      alt=""
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25 transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                  <div
                    className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-35"
                    aria-hidden="true"
                  />
                  <div className="relative flex h-full items-start justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-400/30 bg-brand-400/15 px-2.5 py-0.5 text-[11px] font-semibold text-brand-200 backdrop-blur-sm">
                      <BadgeCheck className="h-3 w-3" />
                      {cert.badge || 'Sertifikasi'}
                    </span>
                    {cert.yearShort && (
                      <span className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-white backdrop-blur-sm">
                        {cert.yearShort}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-base font-bold leading-snug text-slate-900 dark:text-white">
                    {cert.title}
                  </h3>
                  {cert.organization && (
                    <p className="mt-1 text-xs font-semibold text-brand-700 dark:text-brand-400">
                      {cert.organization}
                    </p>
                  )}
                  {cert.field && (
                    <p className="mt-2 flex-1 text-sm text-slate-600 dark:text-slate-400">
                      {cert.field}
                    </p>
                  )}

                  <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3.5 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    {cert.issuer && (
                      <p className="flex items-center gap-1.5">
                        <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-brand-600 dark:text-brand-400" />
                        <span className="truncate">{cert.issuer}</span>
                      </p>
                    )}
                    {cert.issuedDate && (
                      <p className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 shrink-0 text-brand-600 dark:text-brand-400" />
                        <span>
                          {cert.issuedDate}
                          {cert.validity ? ` · ${cert.validity}` : ''}
                        </span>
                      </p>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setSelectedCert({ cert, imageUrl: certImage })}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-brand-400 hover:bg-brand-50 hover:text-brand-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-brand-500/50 dark:hover:bg-brand-500/15 dark:hover:text-brand-300"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Lihat Sertifikat
                    </button>
                    {verifyHref && (
                      <a
                        href={verifyHref}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Verifikasi ${cert.title}`}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:border-brand-400 hover:text-brand-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <CertificationModal
        isOpen={Boolean(selectedCert)}
        onClose={() => setSelectedCert(null)}
        certification={selectedCert?.cert}
        imageUrl={selectedCert?.imageUrl}
      />
    </section>
  );
}
