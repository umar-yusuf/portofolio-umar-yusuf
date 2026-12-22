import { SectionCard, TagListEditor, TextField } from '../AdminFields';

export default function SkillsTab({ config, setConfig }) {
  const { skillsSection, skills } = config;

  const updateSection = (patch) => {
    setConfig((prev) => ({
      ...prev,
      skillsSection: { ...prev.skillsSection, ...patch },
    }));
  };

  const updateSkills = (patch) => {
    setConfig((prev) => ({
      ...prev,
      skills: { ...prev.skills, ...patch },
    }));
  };

  return (
    <div className="space-y-6">
      <SectionCard title="Header Seksi Keterampilan">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            label="Label Kecil (Eyebrow)"
            value={skillsSection.eyebrow}
            onChange={(val) => updateSection({ eyebrow: val })}
          />
          <TextField
            label="Judul Seksi"
            value={skillsSection.title}
            onChange={(val) => updateSection({ title: val })}
          />
        </div>
      </SectionCard>

      <SectionCard
        title="Keterampilan Teknis"
        description="Ketik nama keahlian lalu tekan Enter atau klik Tambah."
      >
        <div className="space-y-4">
          <TextField
            label="Subjudul Kartu Teknis"
            value={skills.technicalSubtitle}
            onChange={(val) => updateSkills({ technicalSubtitle: val })}
          />
          <TagListEditor
            label="Daftar Keterampilan Teknis"
            items={skills.technical}
            onChange={(next) => updateSkills({ technical: next })}
            placeholder="Contoh: MikroTik, Linux, React..."
          />
        </div>
      </SectionCard>

      <SectionCard
        title="Keterampilan Non-Teknis"
        description="Soft skill yang ditampilkan di kartu sebelah kanan."
      >
        <div className="space-y-4">
          <TextField
            label="Subjudul Kartu Non-Teknis"
            value={skills.nonTechnicalSubtitle}
            onChange={(val) => updateSkills({ nonTechnicalSubtitle: val })}
          />
          <TagListEditor
            label="Daftar Keterampilan Non-Teknis"
            items={skills.nonTechnical}
            onChange={(next) => updateSkills({ nonTechnical: next })}
            placeholder="Contoh: Komunikasi, Analisis..."
          />
        </div>
      </SectionCard>
    </div>
  );
}
