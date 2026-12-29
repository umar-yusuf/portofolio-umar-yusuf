import { useState } from 'react';
import {
  Check,
  Copy,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { buildMailtoUrl, buildWhatsappUrl } from '../data/portfolioData';
import { getContainerClass } from '../data/themePresets';
import { useSiteConfig } from '../context/SiteConfigContext';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Contact() {
  const { config } = useSiteConfig();
  const { profile, media, contactSection, theme } = config;
  const whatsappUrl = buildWhatsappUrl(profile);
  const mailtoUrl = buildMailtoUrl(profile);
  const instagramHref = profile.instagramUrl
    ? /^https?:\/\//i.test(profile.instagramUrl.trim())
      ? profile.instagramUrl.trim()
      : `https://${profile.instagramUrl.trim()}`
    : '';
  const linkedinHref = profile.linkedinUrl
    ? /^https?:\/\//i.test(profile.linkedinUrl.trim())
      ? profile.linkedinUrl.trim()
      : `https://${profile.linkedinUrl.trim()}`
    : '';
  const containerClass = getContainerClass(theme?.containerWidth);
  const contactBgOpacity = Math.min(100, Math.max(0, Number(media?.contactBgOpacity ?? 22))) / 100;

  const [copiedField, setCopiedField] = useState(null);
  const [ref, isVisible] = useScrollReveal();

  const handleCopy = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <section id="kontak" className="bg-slate-900 py-20 text-white dark:bg-slate-950 sm:py-24">
      <div
        ref={ref}
        className={`reveal mx-auto px-4 sm:px-6 lg:px-8 ${containerClass} ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="rounded-card relative overflow-hidden border border-white/10 bg-gradient-to-br from-slate-800/80 via-slate-900 to-brand-950 p-8 sm:p-12">
          {media?.contactBackground && (
            <img
              src={media.contactBackground}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              style={{ opacity: contactBgOpacity }}
            />
          )}
          <div
            className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-30"
            aria-hidden="true"
          />

          <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-400">
                {contactSection?.eyebrow || '06 / Kontak'}
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {contactSection?.title || 'Mari Terhubung & Berkolaborasi'}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
                {contactSection?.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-sm transition-all hover:-translate-y-0.5 hover:bg-brand-400"
                >
                  <MessageCircle className="h-4 w-4" />
                  {contactSection?.whatsappButtonLabel || 'Kirim Pesan WhatsApp'}
                </a>
                <a
                  href={mailtoUrl}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:bg-white/15"
                >
                  <Mail className="h-4 w-4" />
                  {contactSection?.emailButtonLabel || 'Kirim Email'}
                </a>
                {instagramHref && (
                  <a
                    href={instagramHref}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-pink-400/60 hover:bg-pink-500/20"
                  >
                    <Instagram className="h-4 w-4" />
                    Instagram
                  </a>
                )}
                {linkedinHref && (
                  <a
                    href={linkedinHref}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-sky-400/60 hover:bg-sky-500/20"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </a>
                )}
              </div>
            </div>

            <div className="space-y-3 lg:col-span-5">
              <div className="rounded-panel flex items-center justify-between gap-3 border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-500/15 text-brand-300">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">Domisili Sekarang</p>
                    <p className="truncate text-sm font-semibold text-white">
                      {profile.currentLocation || profile.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-panel flex items-center justify-between gap-3 border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-500/15 text-brand-300">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">Telepon / WhatsApp</p>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="truncate font-mono text-sm font-semibold text-white transition-colors hover:text-brand-300"
                    >
                      {profile.phoneDisplay}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(profile.phoneDisplay, 'phone')}
                  aria-label="Salin nomor telepon"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:bg-white/15 hover:text-white"
                >
                  {copiedField === 'phone' ? (
                    <Check className="h-4 w-4 text-brand-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="rounded-panel flex items-center justify-between gap-3 border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-500/15 text-brand-300">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">Email</p>
                    <a
                      href={mailtoUrl}
                      className="block truncate font-mono text-sm font-semibold text-white transition-colors hover:text-brand-300"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(profile.email, 'email')}
                  aria-label="Salin alamat email"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:bg-white/15 hover:text-white"
                >
                  {copiedField === 'email' ? (
                    <Check className="h-4 w-4 text-brand-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
