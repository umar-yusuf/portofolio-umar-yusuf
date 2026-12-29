import { Info, Plus, Trash2 } from 'lucide-react';
import {
  ImageUploaderField,
  SectionCard,
  SelectField,
  TextAreaField,
  TextField,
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
  const { aboutSection, aboutPillars, media = {} } = config;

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
      <div className="flex items-start gap-2.5 rounded-2xl border border-brand-200/80 bg-brand-50/70 px-4 py-3 text-xs text-brand-900 dark:border-brand-500/30 dark:bg-brand-500/10 dark:text-brand-200">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
        <span>
          Sertifikasi sekarang memiliki menu khusus di tab <strong>Sertifikasi</strong> agar Anda
          dapat menambahkan banyak sertifikasi & lisensi secara fleksibel.
        </span>
      </div>

      <SectionCard title="Header & Banner Seksi Tentang Saya">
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
        <div className="mt-5 border-t border-slate-100 pt-5 dark:border-slate-800">
          <ImageUploaderField
            label="Banner Foto Seksi Tentang Saya (Opsional)"
            value={media.aboutBanner || ''}
            onChange={(val) => updateMedia({ aboutBanner: val })}
            maxWidth={820}
            quality={0.7}
            aspectClass="aspect-[16/9]"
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
