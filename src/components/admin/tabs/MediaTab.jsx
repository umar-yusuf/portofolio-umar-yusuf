import { HardDrive, Info, Plus, Trash2 } from 'lucide-react';
import { useSiteConfig } from '../../../context/SiteConfigContext';
import { formatBytes } from '../../../utils/imageUtils';
import { ImageUploaderField, SectionCard } from '../AdminFields';

export default function MediaTab({ config, setConfig }) {
  const { storageSizeBytes, storageLimitBytes, isFirebaseEnabled } = useSiteConfig();
  const {
    media = {},
    profile,
    certifications = [],
    experiences = [],
    projects = [],
    education,
    organizations = [],
  } = config;

  const updateCertImage = (idx, val) => {
    setConfig((prev) => {
      const next = [...(prev.certifications || [])];
      next[idx] = { ...next[idx], image: val };
      return {
        ...prev,
        certifications: next,
        certification: next.find((c) => c.featured) || next[0] || prev.certification,
      };
    });
  };

  const limitBytes = storageLimitBytes || 950 * 1024;
  const usagePercent = Math.min(100, Math.round((storageSizeBytes / limitBytes) * 100));

  const updateMedia = (patch) => {
    setConfig((prev) => ({
      ...prev,
      media: { ...(prev.media || {}), ...patch },
    }));
  };

  const updateProfileImage = (val) => {
    setConfig((prev) => ({
      ...prev,
      profile: { ...prev.profile, profileImage: val },
    }));
  };

  const updateExpLogo = (idx, val) => {
    const next = [...experiences];
    next[idx] = { ...next[idx], logo: val };
    setConfig((prev) => ({ ...prev, experiences: next }));
  };

  const addExpImage = (idx) => {
    const next = [...experiences];
    next[idx] = {
      ...next[idx],
      companyImages: [...(next[idx].companyImages || []), { url: '', caption: '' }],
    };
    setConfig((prev) => ({ ...prev, experiences: next }));
  };

  const updateExpImage = (expIdx, imgIdx, val) => {
    const next = [...experiences];
    const imgs = [...(next[expIdx].companyImages || [])];
    imgs[imgIdx] = { ...imgs[imgIdx], url: val };
    next[expIdx] = { ...next[expIdx], companyImages: imgs };
    setConfig((prev) => ({ ...prev, experiences: next }));
  };

  const removeExpImage = (expIdx, imgIdx) => {
    const next = [...experiences];
    next[expIdx] = {
      ...next[expIdx],
      companyImages: (next[expIdx].companyImages || []).filter((_, i) => i !== imgIdx),
    };
    setConfig((prev) => ({ ...prev, experiences: next }));
  };

  const updateProjectImage = (idx, val) => {
    const next = [...projects];
    next[idx] = { ...next[idx], image: val };
    setConfig((prev) => ({ ...prev, projects: next }));
  };

  const addProjectExtraImage = (idx) => {
    const next = [...projects];
    next[idx] = {
      ...next[idx],
      images: [...(next[idx].images || []), { url: '', caption: '' }],
    };
    setConfig((prev) => ({ ...prev, projects: next }));
  };

  const updateProjectExtraImage = (pIdx, imgIdx, val) => {
    const next = [...projects];
    const imgs = [...(next[pIdx].images || [])];
    imgs[imgIdx] = { ...imgs[imgIdx], url: val };
    next[pIdx] = { ...next[pIdx], images: imgs };
    setConfig((prev) => ({ ...prev, projects: next }));
  };

  const removeProjectExtraImage = (pIdx, imgIdx) => {
    const next = [...projects];
    next[pIdx] = {
      ...next[pIdx],
      images: (next[pIdx].images || []).filter((_, i) => i !== imgIdx),
    };
    setConfig((prev) => ({ ...prev, projects: next }));
  };

  const updateEducationLogo = (val) => {
    setConfig((prev) => ({
      ...prev,
      education: { ...prev.education, logo: val },
    }));
  };

  const updateOrgLogo = (idx, val) => {
    const next = [...organizations];
    next[idx] = { ...next[idx], logo: val };
    setConfig((prev) => ({ ...prev, organizations: next }));
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-subtle dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600/10 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
              <HardDrive className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                Pusat Import Gambar Seluruh Website
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Terpakai{' '}
                <strong className="font-mono text-slate-800 dark:text-slate-200">
                  {formatBytes(storageSizeBytes)}
                </strong>{' '}
                dari batas aman{' '}
                <strong className="font-mono text-slate-800 dark:text-slate-200">
                  {formatBytes(limitBytes)}
                </strong>{' '}
                {isFirebaseEnabled ? 'dokumen cloud Firebase' : 'penyimpanan browser'} ({usagePercent}%).
              </p>
            </div>
          </div>
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              usagePercent > 85
                ? 'bg-rose-500'
                : usagePercent > 65
                ? 'bg-amber-500'
                : 'bg-brand-500'
            }`}
            style={{ width: `${usagePercent}%` }}
          />
        </div>
        <div className="mt-3 flex items-start gap-2 rounded-xl bg-slate-50 px-3 py-2 text-[11px] text-slate-600 dark:bg-slate-800/60 dark:text-slate-400">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600 dark:text-brand-400" />
          <span>
            {isFirebaseEnabled ? (
              <>
                Gambar yang diimport otomatis dikompres agar muat dalam satu dokumen cloud Firebase
                (maks <strong>{formatBytes(limitBytes)}</strong>) dan langsung sinkron ke semua HP
                &amp; laptop. Untuk gambar resolusi tinggi/banyak, taruh filenya di folder{' '}
                <code className="font-mono">public/images/</code> di GitHub lalu isi path-nya.
              </>
            ) : (
              <>
                Semua gambar yang diimport otomatis dikompres agar hemat kuota. Jika selesai
                mengedit, klik <strong>Simpan Perubahan</strong> di kanan atas; untuk tayang
                permanen di Vercel, unduh <strong>portfolioData.js</strong> di tab{' '}
                <strong>Kontak &amp; Publish</strong>.
              </>
            )}
          </span>
        </div>
      </div>

      <SectionCard
        title="1. Branding & Browser"
        description="Ikon tab browser (favicon) dan logo opsional di pojok kiri atas Navbar."
      >
        <div className="space-y-6">
          <ImageUploaderField
            label="Favicon Website (Ikon Tab Browser)"
            value={media.favicon}
            onChange={(val) => updateMedia({ favicon: val })}
            maxWidth={128}
            quality={0.9}
            preserveAlpha
            fit="contain"
            aspectClass="aspect-square max-w-[110px]"
            placeholder="/favicon.svg"
            hint="Rekomendasi persegi 1:1 (PNG/SVG/WebP transparan)."
          />
          <div className="border-t border-slate-100 pt-5 dark:border-slate-800">
            <ImageUploaderField
              label="Logo Navbar (Menggantikan Kotak Monogram)"
              value={media.navbarLogo}
              onChange={(val) => updateMedia({ navbarLogo: val })}
              maxWidth={280}
              quality={0.85}
              preserveAlpha
              fit="contain"
              aspectClass="aspect-[16/9]"
              placeholder="/images/logo-navbar.png"
              hint="Kosongkan jika tetap ingin memakai monogram teks."
            />
          </div>
        </div>
      </SectionCard>

      <SectionCard
        title="2. Bagian Hero"
        description="Foto profil utama dan gambar latar belakang opsional untuk bagian Hero."
      >
        <div className="space-y-6">
          <ImageUploaderField
            label="Foto Profil Hero (Rasio 4:5)"
            value={profile.profileImage}
            onChange={updateProfileImage}
            maxWidth={560}
            quality={0.75}
            aspectClass="aspect-[4/5] max-w-[150px]"
            placeholder="/images/profile-umar.jpg"
          />

          <div className="space-y-4 border-t border-slate-100 pt-5 dark:border-slate-800">
            <ImageUploaderField
              label="Gambar Latar Belakang Hero (Opsional)"
              value={media.heroBackground}
              onChange={(val) => updateMedia({ heroBackground: val })}
              maxWidth={960}
              quality={0.68}
              aspectClass="aspect-[16/9]"
              placeholder="/images/hero-bg.jpg"
              hint="Gunakan gambar bernuansa tenang agar teks Hero tetap tajam dibaca."
            />
            <label className="block max-w-sm">
              <span className="mb-1 flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span>Transparansi Latar Hero</span>
                <span className="font-mono text-brand-700 dark:text-brand-300">
                  {media.heroBgOpacity ?? 18}%
                </span>
              </span>
              <input
                type="range"
                min={5}
                max={65}
                value={media.heroBgOpacity ?? 18}
                onChange={(e) => updateMedia({ heroBgOpacity: Number(e.target.value) })}
                className="w-full accent-brand-600"
              />
            </label>
          </div>
        </div>
      </SectionCard>

      <SectionCard
        title={`3. Tentang Saya & Gambar Sertifikasi (${certifications.length})`}
        description="Banner dokumentasi di seksi Tentang serta scan/foto untuk setiap sertifikasi."
      >
        <div className="space-y-6">
          <ImageUploaderField
            label="Banner / Foto Seksi Tentang Saya (Opsional)"
            value={media.aboutBanner}
            onChange={(val) => updateMedia({ aboutBanner: val })}
            maxWidth={820}
            quality={0.7}
            aspectClass="aspect-[16/9]"
            placeholder="/images/about-banner.jpg"
          />
          {certifications.map((cert, idx) => (
            <div
              key={cert.id || idx}
              className="border-t border-slate-100 pt-5 dark:border-slate-800"
            >
              <ImageUploaderField
                label={`Sertifikasi #${idx + 1} — ${cert.title} (${cert.badge || 'Sertifikasi'})`}
                value={cert.image || (idx === 0 ? media.certificationImage : '') || ''}
                onChange={(val) => updateCertImage(idx, val)}
                maxWidth={860}
                quality={0.74}
                aspectClass="aspect-[16/10]"
                placeholder="/images/sertifikat-bnsp.jpg"
              />
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        title={`4. Logo & Galeri Perusahaan Pengalaman Kerja (${experiences.length})`}
        description="Opsional — logo tampil di kartu timeline, dan galeri foto tampil saat tombol Profil Perusahaan diklik."
      >
        <div className="space-y-6">
          {experiences.map((exp, idx) => (
            <div
              key={exp.id || idx}
              className="space-y-4 border-b border-slate-100 pb-6 last:border-b-0 last:pb-0 dark:border-slate-800"
            >
              <ImageUploaderField
                label={`${idx + 1}. ${exp.company} — Logo Perusahaan`}
                value={exp.logo || ''}
                onChange={(val) => updateExpLogo(idx, val)}
                maxWidth={256}
                quality={0.85}
                preserveAlpha
                fit="contain"
                aspectClass="aspect-square max-w-[100px]"
                placeholder={`/images/company-${idx + 1}.png`}
                hint="Logo persegi PNG/WebP transparan paling ideal."
              />

              <div className="space-y-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Galeri Foto {exp.company} ({(exp.companyImages || []).length})
                  </span>
                  <button
                    type="button"
                    onClick={() => addExpImage(idx)}
                    className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-brand-700 dark:bg-brand-500 dark:text-slate-950"
                  >
                    <Plus className="h-3 w-3" />
                    Tambah Foto
                  </button>
                </div>

                {(exp.companyImages || []).map((img, imgIdx) => (
                  <div
                    key={imgIdx}
                    className="space-y-2 rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] text-slate-500">
                        Foto #{imgIdx + 1} {img.caption ? `— ${img.caption}` : ''}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeExpImage(idx, imgIdx)}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-600 hover:underline dark:text-rose-400"
                      >
                        <Trash2 className="h-3 w-3" />
                        Hapus Slot
                      </button>
                    </div>
                    <ImageUploaderField
                      label="File / Path Gambar"
                      value={img.url || ''}
                      onChange={(val) => updateExpImage(idx, imgIdx, val)}
                      maxWidth={760}
                      quality={0.68}
                      aspectClass="aspect-[16/10]"
                      placeholder={`/images/company-${idx + 1}-photo-${imgIdx + 1}.jpg`}
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        title={`5. Screenshot & Galeri Portofolio Proyek (${projects.length})`}
        description="Import cover utama dan gambar tambahan untuk setiap proyek — otomatis tampil sebagai slider galeri di modal proyek."
      >
        <div className="space-y-6">
          {projects.map((project, idx) => (
            <div
              key={project.id || idx}
              className="space-y-4 border-b border-slate-100 pb-6 last:border-b-0 last:pb-0 dark:border-slate-800"
            >
              <ImageUploaderField
                label={`#${project.number} · ${project.title} — Cover Utama`}
                value={project.image || ''}
                onChange={(val) => updateProjectImage(idx, val)}
                maxWidth={760}
                quality={0.7}
                aspectClass="aspect-[16/10]"
                placeholder={`/images/${project.imageHint || `project-${idx + 1}.jpg`}`}
              />

              <div className="space-y-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Gambar Tambahan ({(project.images || []).length})
                  </span>
                  <button
                    type="button"
                    onClick={() => addProjectExtraImage(idx)}
                    className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-brand-700 dark:bg-brand-500 dark:text-slate-950"
                  >
                    <Plus className="h-3 w-3" />
                    Tambah Gambar
                  </button>
                </div>

                {(project.images || []).map((img, imgIdx) => (
                  <div
                    key={imgIdx}
                    className="space-y-2 rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] text-slate-500">
                        Gambar #{imgIdx + 2} {img.caption ? `— ${img.caption}` : ''}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeProjectExtraImage(idx, imgIdx)}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-600 hover:underline dark:text-rose-400"
                      >
                        <Trash2 className="h-3 w-3" />
                        Hapus Slot
                      </button>
                    </div>
                    <ImageUploaderField
                      label="File / Path Gambar"
                      value={img.url || ''}
                      onChange={(val) => updateProjectExtraImage(idx, imgIdx, val)}
                      maxWidth={760}
                      quality={0.7}
                      aspectClass="aspect-[16/10]"
                      placeholder={`/images/project-${idx + 1}-${imgIdx + 2}.jpg`}
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        title="6. Logo Kampus & Organisasi"
        description="Opsional — logo institusi di kartu Pendidikan serta tiap baris riwayat organisasi."
      >
        <div className="space-y-5">
          <ImageUploaderField
            label={`Logo Kampus — ${education.institution}`}
            value={education.logo || ''}
            onChange={updateEducationLogo}
            maxWidth={256}
            quality={0.85}
            preserveAlpha
            fit="contain"
            aspectClass="aspect-square max-w-[100px]"
            placeholder="/images/logo-pnup.png"
          />
          {organizations.map((org, idx) => (
            <div
              key={`${org.organization}-${idx}`}
              className="border-t border-slate-100 pt-5 dark:border-slate-800"
            >
              <ImageUploaderField
                label={`Organisasi: ${org.organization} (${org.role})`}
                value={org.logo || ''}
                onChange={(val) => updateOrgLogo(idx, val)}
                maxWidth={220}
                quality={0.85}
                preserveAlpha
                fit="contain"
                aspectClass="aspect-square max-w-[92px]"
                placeholder={`/images/org-${idx + 1}.png`}
              />
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        title="7. Bagian Kontak"
        description="Gambar latar belakang halus opsional pada kartu ajakan Kontak."
      >
        <div className="space-y-4">
          <ImageUploaderField
            label="Latar Belakang Kartu Kontak (Opsional)"
            value={media.contactBackground}
            onChange={(val) => updateMedia({ contactBackground: val })}
            maxWidth={820}
            quality={0.66}
            aspectClass="aspect-[16/9]"
            placeholder="/images/contact-bg.jpg"
          />
          <label className="block max-w-sm">
            <span className="mb-1 flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
              <span>Transparansi Latar Kontak</span>
              <span className="font-mono text-brand-700 dark:text-brand-300">
                {media.contactBgOpacity ?? 22}%
              </span>
            </span>
            <input
              type="range"
              min={5}
              max={65}
              value={media.contactBgOpacity ?? 22}
              onChange={(e) => updateMedia({ contactBgOpacity: Number(e.target.value) })}
              className="w-full accent-brand-600"
            />
          </label>
        </div>
      </SectionCard>
    </div>
  );
}
