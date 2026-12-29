import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  BadgeCheck,
  ChevronDown,
  ChevronUp,
  Plus,
  Star,
  Trash2,
} from 'lucide-react';
import { ImageUploaderField, SectionCard, TextField, ToggleField } from '../AdminFields';

export default function CertificationsTab({ config, setConfig }) {
  const { certificationsSection = {}, certifications = [] } = config;
  const [expandedIdx, setExpandedIdx] = useState(0);

  const updateSection = (patch) => {
    setConfig((prev) => ({
      ...prev,
      certificationsSection: { ...(prev.certificationsSection || {}), ...patch },
    }));
  };

  const updateCert = (idx, patch) => {
    setConfig((prev) => {
      const next = [...(prev.certifications || [])];
      next[idx] = { ...next[idx], ...patch };
      return {
        ...prev,
        certifications: next,
        // Keep legacy singular `certification` synced with featured cert for backward compatibility
        certification: next.find((c) => c.featured) || next[0] || prev.certification,
      };
    });
  };

  const setFeatured = (idx) => {
    setConfig((prev) => {
      const next = (prev.certifications || []).map((c, i) => ({
        ...c,
        featured: i === idx,
      }));
      return {
        ...prev,
        certifications: next,
        certification: next[idx] || prev.certification,
      };
    });
  };

  const addCert = () => {
    const newItem = {
      id: `cert-${Date.now()}`,
      badge: 'Sertifikasi Resmi',
      title: 'Nama Sertifikasi Baru',
      field: 'Bidang / Kompetensi',
      organization: 'Nama Lembaga / Vendor',
      issuer: 'Lembaga Penerbit',
      issuedDate: '',
      validity: '',
      yearShort: String(new Date().getFullYear()),
      credentialId: '',
      credentialUrl: '',
      image: '',
      featured: certifications.length === 0,
    };
    setConfig((prev) => ({
      ...prev,
      certifications: [...(prev.certifications || []), newItem],
    }));
    setExpandedIdx(certifications.length);
  };

  const removeCert = (idx) => {
    setConfig((prev) => {
      const next = (prev.certifications || []).filter((_, i) => i !== idx);
      if (next.length > 0 && !next.some((c) => c.featured)) {
        next[0] = { ...next[0], featured: true };
      }
      return {
        ...prev,
        certifications: next,
        certification: next.find((c) => c.featured) || next[0] || prev.certification,
      };
    });
    setExpandedIdx(-1);
  };

  const moveCert = (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= certifications.length) return;
    setConfig((prev) => {
      const next = [...(prev.certifications || [])];
      [next[idx], next[target]] = [next[target], next[idx]];
      return { ...prev, certifications: next };
    });
    setExpandedIdx(target);
  };

  return (
    <div className="space-y-6">
      <SectionCard
        title="Header Seksi Sertifikasi"
        description="Judul dan keterangan singkat yang tampil di bagian Sertifikasi pada website."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            label="Label Kecil (Eyebrow)"
            value={certificationsSection.eyebrow ?? 'Sertifikasi & Lisensi'}
            onChange={(val) => updateSection({ eyebrow: val })}
          />
          <TextField
            label="Judul Seksi"
            value={certificationsSection.title ?? 'Sertifikasi Kompetensi'}
            onChange={(val) => updateSection({ title: val })}
          />
        </div>
        <div className="mt-4">
          <TextField
            label="Subjudul Seksi"
            value={certificationsSection.subtitle ?? ''}
            onChange={(val) => updateSection({ subtitle: val })}
            placeholder="Daftar sertifikasi resmi dan lisensi profesional yang telah diraih."
          />
        </div>
      </SectionCard>

      <SectionCard
        title={`Daftar Sertifikasi (${certifications.length})`}
        description="Tambah, urutkan, atau unggah scan sertifikat kapan saja. Tandai satu sertifikasi sebagai Utama agar tampil di kartu Hero."
        action={
          <button
            type="button"
            onClick={addCert}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-700 dark:bg-brand-500 dark:text-slate-950"
          >
            <Plus className="h-3.5 w-3.5" />
            Tambah Sertifikasi
          </button>
        }
      >
        {certifications.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-800/40 dark:text-slate-400">
            Belum ada sertifikasi. Klik <strong>Tambah Sertifikasi</strong> untuk menambahkan.
          </div>
        ) : (
          <div className="space-y-3">
            {certifications.map((cert, idx) => {
              const isOpen = expandedIdx === idx;
              return (
                <div
                  key={cert.id || idx}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-800/40"
                >
                  <div className="flex items-center justify-between gap-3 px-4 py-3.5">
                    <button
                      type="button"
                      onClick={() => setExpandedIdx(isOpen ? -1 : idx)}
                      className="flex min-w-0 flex-1 items-center gap-3 text-left"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-brand-700 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-brand-300 dark:ring-slate-700">
                        <BadgeCheck className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <p className="truncate text-sm font-bold text-slate-900 dark:text-white">
                            {cert.title}
                          </p>
                          {cert.featured && (
                            <span className="inline-flex items-center gap-0.5 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-700 ring-1 ring-amber-500/20 dark:bg-amber-500/15 dark:text-amber-300">
                              <Star className="h-2.5 w-2.5 fill-current" />
                              Utama
                            </span>
                          )}
                        </div>
                        <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                          {[cert.organization || cert.badge, cert.issuedDate || cert.yearShort]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      </div>
                    </button>

                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveCert(idx, -1)}
                        aria-label="Naikkan"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === certifications.length - 1}
                        onClick={() => moveCert(idx, 1)}
                        aria-label="Turunkan"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setExpandedIdx(isOpen ? -1 : idx)}
                        aria-label="Buka/tutup detail"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                      >
                        {isOpen ? (
                          <ChevronUp className="h-4 w-4" />
                        ) : (
                          <ChevronDown className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {isOpen && (
                    <div className="space-y-5 border-t border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:p-5">
                      <ToggleField
                        label="Tampilkan sebagai Sertifikasi Utama di Kartu Hero"
                        description="Muncul di pill bawah foto profil dan baris lembaga penerbit pada Hero."
                        checked={Boolean(cert.featured)}
                        onChange={(val) => {
                          if (val) setFeatured(idx);
                          else updateCert(idx, { featured: false });
                        }}
                      />

                      <div className="grid gap-4 sm:grid-cols-2">
                        <TextField
                          label="Judul Sertifikasi"
                          value={cert.title}
                          onChange={(val) => updateCert(idx, { title: val })}
                          placeholder="Contoh: Pembuatan Pemrograman Web / MTCNA"
                        />
                        <TextField
                          label="Kategori / Label Badge"
                          value={cert.badge}
                          onChange={(val) => updateCert(idx, { badge: val })}
                          placeholder="Contoh: Sertifikasi Kompetensi BNSP"
                        />
                        <TextField
                          label="Lembaga Induk / Organisasi"
                          value={cert.organization}
                          onChange={(val) => updateCert(idx, { organization: val })}
                          placeholder="Contoh: BNSP / MikroTik / Cisco"
                        />
                        <TextField
                          label="Bidang / Kompetensi"
                          value={cert.field}
                          onChange={(val) => updateCert(idx, { field: val })}
                          placeholder="Contoh: Programmer Komputer / Network Engineer"
                        />
                        <TextField
                          label="Lembaga Penerbit (LSP / Training Center)"
                          value={cert.issuer}
                          onChange={(val) => updateCert(idx, { issuer: val })}
                        />
                        <TextField
                          label="Tahun Singkat"
                          value={cert.yearShort}
                          onChange={(val) => updateCert(idx, { yearShort: val })}
                          placeholder="2024"
                        />
                        <TextField
                          label="Tanggal Terbit"
                          value={cert.issuedDate}
                          onChange={(val) => updateCert(idx, { issuedDate: val })}
                          placeholder="Contoh: 24 Desember 2024"
                        />
                        <TextField
                          label="Masa Berlaku"
                          value={cert.validity}
                          onChange={(val) => updateCert(idx, { validity: val })}
                          placeholder="Contoh: Berlaku 3 tahun / Seumur hidup"
                        />
                        <TextField
                          label="ID / Nomor Kredensial (Opsional)"
                          value={cert.credentialId}
                          onChange={(val) => updateCert(idx, { credentialId: val })}
                          placeholder="Opsional"
                        />
                        <TextField
                          label="Link Verifikasi Online (Opsional)"
                          value={cert.credentialUrl}
                          onChange={(val) => updateCert(idx, { credentialUrl: val })}
                          placeholder="https://..."
                        />
                      </div>

                      <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
                        <ImageUploaderField
                          label="Gambar / Scan Sertifikat (Opsional — bisa diklik zoom)"
                          value={cert.image || ''}
                          onChange={(val) => updateCert(idx, { image: val })}
                          maxWidth={860}
                          quality={0.74}
                          aspectClass="aspect-[16/10]"
                          placeholder="/images/sertifikat-bnsp.jpg"
                        />
                      </div>

                      <div className="flex justify-end border-t border-slate-100 pt-3 dark:border-slate-800">
                        <button
                          type="button"
                          onClick={() => removeCert(idx)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Hapus Sertifikasi Ini
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </SectionCard>
    </div>
  );
}
