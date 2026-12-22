import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import { ImageUploaderField, SectionCard, TextAreaField, TextField } from '../AdminFields';

export default function EducationTab({ config, setConfig }) {
  const { educationSection, education, organizations } = config;

  const updateSection = (patch) => {
    setConfig((prev) => ({
      ...prev,
      educationSection: { ...prev.educationSection, ...patch },
    }));
  };

  const updateEducation = (patch) => {
    setConfig((prev) => ({
      ...prev,
      education: { ...prev.education, ...patch },
    }));
  };

  const updateOrg = (idx, field, val) => {
    const next = [...organizations];
    next[idx] = { ...next[idx], [field]: val };
    setConfig((prev) => ({ ...prev, organizations: next }));
  };

  const addOrg = () => {
    setConfig((prev) => ({
      ...prev,
      organizations: [
        { role: 'Jabatan Baru', organization: 'Nama Organisasi', period: '2024 – 2025' },
        ...prev.organizations,
      ],
    }));
  };

  const removeOrg = (idx) => {
    setConfig((prev) => ({
      ...prev,
      organizations: prev.organizations.filter((_, i) => i !== idx),
    }));
  };

  const moveOrg = (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= organizations.length) return;
    const next = [...organizations];
    [next[idx], next[target]] = [next[target], next[idx]];
    setConfig((prev) => ({ ...prev, organizations: next }));
  };

  return (
    <div className="space-y-6">
      <SectionCard title="Header Seksi Pendidikan & Organisasi">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            label="Label Kecil (Eyebrow)"
            value={educationSection.eyebrow}
            onChange={(val) => updateSection({ eyebrow: val })}
          />
          <TextField
            label="Judul Seksi"
            value={educationSection.title}
            onChange={(val) => updateSection({ title: val })}
          />
        </div>
      </SectionCard>

      <SectionCard title="Data Pendidikan & Skripsi">
        <div className="mb-5">
          <ImageUploaderField
            label="Logo Kampus / Institusi (Opsional)"
            value={education.logo || ''}
            onChange={(val) => updateEducation({ logo: val })}
            maxWidth={256}
            quality={0.85}
            preserveAlpha
            fit="contain"
            aspectClass="aspect-square max-w-[96px]"
            placeholder="/images/logo-pnup.png"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            label="Institusi / Kampus"
            value={education.institution}
            onChange={(val) => updateEducation({ institution: val })}
          />
          <TextField
            label="Jenjang & Jurusan"
            value={education.degree}
            onChange={(val) => updateEducation({ degree: val })}
          />
          <TextField
            label="Periode"
            value={education.period}
            onChange={(val) => updateEducation({ period: val })}
          />
          <TextField
            label="Lokasi"
            value={education.location}
            onChange={(val) => updateEducation({ location: val })}
          />
          <TextField
            label="IPK"
            value={education.gpa}
            onChange={(val) => updateEducation({ gpa: val })}
          />
          <TextField
            label="Predikat Kelulusan"
            value={education.predicate}
            onChange={(val) => updateEducation({ predicate: val })}
          />
        </div>
        <div className="mt-4">
          <TextAreaField
            label="Judul Skripsi"
            rows={3}
            value={education.thesisTitle}
            onChange={(val) => updateEducation({ thesisTitle: val })}
          />
        </div>
      </SectionCard>

      <SectionCard
        title={`Pengalaman Organisasi (${organizations.length})`}
        action={
          <button
            type="button"
            onClick={addOrg}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-700 dark:bg-brand-500 dark:text-slate-950"
          >
            <Plus className="h-3.5 w-3.5" />
            Tambah Organisasi
          </button>
        }
      >
        <div className="space-y-3">
          {organizations.map((org, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/50"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-slate-500">
                  Organisasi #{idx + 1}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveOrg(idx, -1)}
                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === organizations.length - 1}
                    onClick={() => moveOrg(idx, 1)}
                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeOrg(idx)}
                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-rose-200 bg-rose-50 text-rose-600 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <TextField
                  label="Jabatan"
                  value={org.role}
                  onChange={(val) => updateOrg(idx, 'role', val)}
                />
                <TextField
                  label="Nama Organisasi"
                  value={org.organization}
                  onChange={(val) => updateOrg(idx, 'organization', val)}
                />
                <TextField
                  label="Periode"
                  value={org.period}
                  onChange={(val) => updateOrg(idx, 'period', val)}
                />
              </div>
              <div className="mt-3 border-t border-slate-200/70 pt-3 dark:border-slate-700/70">
                <ImageUploaderField
                  label="Logo Organisasi (Opsional)"
                  value={org.logo || ''}
                  onChange={(val) => updateOrg(idx, 'logo', val)}
                  maxWidth={220}
                  quality={0.85}
                  preserveAlpha
                  fit="contain"
                  aspectClass="aspect-square max-w-[80px]"
                  placeholder={`/images/org-${idx + 1}.png`}
                />
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
