import { Plus, Trash2 } from 'lucide-react';
import {
  ImageUploaderField,
  SectionCard,
  SelectField,
  TextAreaField,
  TextField,
  ToggleField,
} from '../AdminFields';

const PILLAR_ICON_OPTIONS = [
  { value: 'network', label: 'Jaringan (Network)' },
  { value: 'database', label: 'Database / ERP' },
  { value: 'code', label: 'Pemrograman (Code)' },
  { value: 'palette', label: 'Desain / Kreatif' },
  { value: 'server', label: 'Server' },
  { value: 'cpu', label: 'Hardware / CPU' },
  { value: 'globe', label: 'Web / Globe' },
  { value: 'wrench', label: 'Support / Teknis' },
  { value: 'shield', label: 'Keamanan' },
];

export default function AboutTab({ config, setConfig }) {
  const { aboutSection, aboutPillars, certification, media = {} } = config;

  const updateMedia = (patch) => {
    setConfig((prev) => ({
      ...prev,
      media: { ...(prev.media || {}), ...patch },
    }));
  };

  const updateSection = (patch) => {
    setConfig((prev) => ({
      ...prev,
      aboutSection: { ...prev.aboutSection, ...patch },
    }));
  };

  const updateCert = (patch) => {
    setConfig((prev) => ({
      ...prev,
      certification: { ...prev.certification, ...patch },
    }));
  };

  const updatePillar = (idx, field, val) => {
    const next = [...aboutPillars];
    next[idx] = { ...next[idx], [field]: val };
    setConfig((prev) => ({ ...prev, aboutPillars: next }));
  };

  const addPillar = () => {
    setConfig((prev) => ({
      ...prev,
      aboutPillars: [
        ...prev.aboutPillars,
        { icon: 'code', title: 'Keahlian Baru', description: 'Deskripsi singkat keahlian.' },
      ],
    }));
  };

  const removePillar = (idx) => {
    setConfig((prev) => ({
      ...prev,
      aboutPillars: prev.aboutPillars.filter((_, i) => i !== idx),
    }));
  };

  return (
    <div className="space-y-6">
      <SectionCard title="Header Seksi Tentang Saya">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            label="Label Kecil (Eyebrow)"
            value={aboutSection.eyebrow}
            onChange={(val) => updateSection({ eyebrow: val })}
          />
          <TextField
            label="Judul Seksi"
            value={aboutSection.title}
            onChange={(val) => updateSection({ title: val })}
          />
        </div>
      </SectionCard>

      <SectionCard
        title="Kartu Sertifikasi Kompetensi (BNSP)"
        description="Highlight sertifikasi yang tampil di samping ringkasan profil dan di bawah foto Hero."
      >
        <div className="mb-4">
          <ToggleField
            label="Tampilkan Kartu Sertifikasi di Seksi Tentang"
            checked={aboutSection.showCertification !== false}
            onChange={(val) => updateSection({ showCertification: val })}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            label="Label Singkat (di bawah foto Hero)"
            value={certification.badge}
            onChange={(val) => updateCert({ badge: val })}
          />
          <TextField
            label="Tahun Singkat"
            value={certification.yearShort}
            onChange={(val) => updateCert({ yearShort: val })}
          />
          <TextField
            label="Nama Lembaga Sertifikasi"
            value={certification.organization}
            onChange={(val) => updateCert({ organization: val })}
          />
          <TextField
            label="Judul Kompetensi"
            value={certification.title}
            onChange={(val) => updateCert({ title: val })}
          />
          <TextField
            label="Bidang Pekerjaan"
            value={certification.field}
            onChange={(val) => updateCert({ field: val })}
          />
          <TextField
            label="Lembaga Penerbit (LSP)"
            value={certification.issuer}
            onChange={(val) => updateCert({ issuer: val })}
          />
          <TextField
            label="Tanggal Terbit"
            value={certification.issuedDate}
            onChange={(val) => updateCert({ issuedDate: val })}
          />
          <TextField
            label="Masa Berlaku"
            value={certification.validity}
            onChange={(val) => updateCert({ validity: val })}
          />
        </div>
        <div className="mt-5 space-y-5 border-t border-slate-100 pt-5 dark:border-slate-800">
          <ImageUploaderField
            label="Scan / Foto Sertifikat BNSP (Opsional — bisa diklik zoom)"
            value={media.certificationImage || ''}
            onChange={(val) => updateMedia({ certificationImage: val })}
            maxWidth={1100}
            quality={0.8}
            aspectClass="aspect-[16/10]"
            placeholder="/images/sertifikat-bnsp.jpg"
          />
          <ImageUploaderField
            label="Banner Foto Seksi Tentang Saya (Opsional)"
            value={media.aboutBanner || ''}
            onChange={(val) => updateMedia({ aboutBanner: val })}
            maxWidth={1100}
            quality={0.76}
            aspectClass="aspect-[16/7]"
            placeholder="/images/about-banner.jpg"
          />
        </div>
      </SectionCard>

      <SectionCard
        title="Pilar Keahlian"
        description="Kartu-kartu ringkas yang menjelaskan fokus utama kompetensi Anda."
        action={
          <button
            type="button"
            onClick={addPillar}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-700 dark:bg-brand-500 dark:text-slate-950"
          >
            <Plus className="h-3.5 w-3.5" />
            Tambah Pilar
          </button>
        }
      >
        <div className="space-y-4">
          {aboutPillars.map((pillar, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/50"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-slate-500">
                  Pilar #{idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() => removePillar(idx)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:underline dark:text-rose-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Hapus
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <TextField
                  label="Judul Pilar"
                  value={pillar.title}
                  onChange={(val) => updatePillar(idx, 'title', val)}
                />
                <SelectField
                  label="Ikon"
                  value={pillar.icon}
                  onChange={(val) => updatePillar(idx, 'icon', val)}
                  options={PILLAR_ICON_OPTIONS}
                />
              </div>
              <div className="mt-3">
                <TextAreaField
                  label="Deskripsi"
                  rows={2}
                  value={pillar.description}
                  onChange={(val) => updatePillar(idx, 'description', val)}
                />
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
