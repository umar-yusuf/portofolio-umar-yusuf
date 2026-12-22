import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Building2,
  ChevronDown,
  ChevronUp,
  Images,
  Plus,
  Trash2,
  Trophy,
} from 'lucide-react';
import {
  ImageUploaderField,
  SectionCard,
  TextAreaField,
  TextField,
  ToggleField,
} from '../AdminFields';

export default function ExperienceTab({ config, setConfig }) {
  const { experienceSection, experiences } = config;
  const [expandedIdx, setExpandedIdx] = useState(0);

  const updateSection = (patch) => {
    setConfig((prev) => ({
      ...prev,
      experienceSection: { ...prev.experienceSection, ...patch },
    }));
  };

  const updateExp = (idx, patch) => {
    const next = [...experiences];
    next[idx] = { ...next[idx], ...patch };
    setConfig((prev) => ({ ...prev, experiences: next }));
  };

  const addExp = () => {
    const newExp = {
      id: `exp-${Date.now()}`,
      role: 'Posisi Baru',
      company: 'Nama Perusahaan',
      logo: '',
      industry: '',
      website: '',
      companyProfile: '',
      companyImages: [],
      achievements: [],
      placement: '',
      location: 'Kota, Provinsi',
      period: 'Bulan Tahun – Sekarang',
      isCurrent: false,
      highlights: [{ label: 'Tanggung Jawab Utama', detail: 'Jelaskan pencapaian atau tugas.' }],
    };
    setConfig((prev) => ({ ...prev, experiences: [newExp, ...prev.experiences] }));
    setExpandedIdx(0);
  };

  const removeExp = (idx) => {
    setConfig((prev) => ({
      ...prev,
      experiences: prev.experiences.filter((_, i) => i !== idx),
    }));
    setExpandedIdx(-1);
  };

  const moveExp = (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= experiences.length) return;
    const next = [...experiences];
    [next[idx], next[target]] = [next[target], next[idx]];
    setConfig((prev) => ({ ...prev, experiences: next }));
    setExpandedIdx(target);
  };

  const updateHighlight = (expIdx, hIdx, field, val) => {
    const nextExp = [...experiences];
    const nextHighlights = [...(nextExp[expIdx].highlights || [])];
    nextHighlights[hIdx] = { ...nextHighlights[hIdx], [field]: val };
    nextExp[expIdx] = { ...nextExp[expIdx], highlights: nextHighlights };
    setConfig((prev) => ({ ...prev, experiences: nextExp }));
  };

  const addHighlight = (expIdx) => {
    const nextExp = [...experiences];
    nextExp[expIdx] = {
      ...nextExp[expIdx],
      highlights: [...(nextExp[expIdx].highlights || []), { label: 'Poin Baru', detail: '' }],
    };
    setConfig((prev) => ({ ...prev, experiences: nextExp }));
  };

  const removeHighlight = (expIdx, hIdx) => {
    const nextExp = [...experiences];
    nextExp[expIdx] = {
      ...nextExp[expIdx],
      highlights: nextExp[expIdx].highlights.filter((_, i) => i !== hIdx),
    };
    setConfig((prev) => ({ ...prev, experiences: nextExp }));
  };

  // Company Images Gallery handlers
  const addCompanyImage = (expIdx) => {
    const nextExp = [...experiences];
    nextExp[expIdx] = {
      ...nextExp[expIdx],
      companyImages: [
        ...(nextExp[expIdx].companyImages || []),
        { url: '', caption: '' },
      ],
    };
    setConfig((prev) => ({ ...prev, experiences: nextExp }));
  };

  const updateCompanyImage = (expIdx, imgIdx, patch) => {
    const nextExp = [...experiences];
    const nextImages = [...(nextExp[expIdx].companyImages || [])];
    nextImages[imgIdx] = { ...nextImages[imgIdx], ...patch };
    nextExp[expIdx] = { ...nextExp[expIdx], companyImages: nextImages };
    setConfig((prev) => ({ ...prev, experiences: nextExp }));
  };

  const removeCompanyImage = (expIdx, imgIdx) => {
    const nextExp = [...experiences];
    nextExp[expIdx] = {
      ...nextExp[expIdx],
      companyImages: (nextExp[expIdx].companyImages || []).filter((_, i) => i !== imgIdx),
    };
    setConfig((prev) => ({ ...prev, experiences: nextExp }));
  };

  const moveCompanyImage = (expIdx, imgIdx, dir) => {
    const list = [...(experiences[expIdx].companyImages || [])];
    const target = imgIdx + dir;
    if (target < 0 || target >= list.length) return;
    [list[imgIdx], list[target]] = [list[target], list[imgIdx]];
    updateExp(expIdx, { companyImages: list });
  };

  // Achievements handlers
  const addAchievement = (expIdx) => {
    const nextExp = [...experiences];
    nextExp[expIdx] = {
      ...nextExp[expIdx],
      achievements: [
        ...(nextExp[expIdx].achievements || []),
        { title: 'Prestasi Baru', year: '', description: '' },
      ],
    };
    setConfig((prev) => ({ ...prev, experiences: nextExp }));
  };

  const updateAchievement = (expIdx, aIdx, patch) => {
    const nextExp = [...experiences];
    const nextList = [...(nextExp[expIdx].achievements || [])];
    nextList[aIdx] = { ...nextList[aIdx], ...patch };
    nextExp[expIdx] = { ...nextExp[expIdx], achievements: nextList };
    setConfig((prev) => ({ ...prev, experiences: nextExp }));
  };

  const removeAchievement = (expIdx, aIdx) => {
    const nextExp = [...experiences];
    nextExp[expIdx] = {
      ...nextExp[expIdx],
      achievements: (nextExp[expIdx].achievements || []).filter((_, i) => i !== aIdx),
    };
    setConfig((prev) => ({ ...prev, experiences: nextExp }));
  };

  return (
    <div className="space-y-6">
      <SectionCard title="Header Seksi Pengalaman Kerja">
        <div className="grid gap-4 sm:grid-cols-3">
          <TextField
            label="Label Kecil (Eyebrow)"
            value={experienceSection.eyebrow}
            onChange={(val) => updateSection({ eyebrow: val })}
          />
          <TextField
            label="Judul Seksi"
            value={experienceSection.title}
            onChange={(val) => updateSection({ title: val })}
          />
          <TextField
            label="Subjudul"
            value={experienceSection.subtitle}
            onChange={(val) => updateSection({ subtitle: val })}
          />
        </div>
      </SectionCard>

      <SectionCard
        title={`Daftar Pengalaman (${experiences.length})`}
        description="Klik baris pengalaman untuk mengedit detail posisi, profil perusahaan, galeri foto perusahaan, serta prestasi selama bekerja."
        action={
          <button
            type="button"
            onClick={addExp}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-700 dark:bg-brand-500 dark:text-slate-950"
          >
            <Plus className="h-3.5 w-3.5" />
            Tambah Pengalaman
          </button>
        }
      >
        <div className="space-y-3">
          {experiences.map((exp, idx) => {
            const isOpen = expandedIdx === idx;
            const imageCount = (exp.companyImages || []).filter((i) => i?.url).length;
            const achievementCount = (exp.achievements || []).length;

            return (
              <div
                key={exp.id || idx}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-800/40"
              >
                <div className="flex items-center justify-between gap-3 px-4 py-3.5">
                  <button
                    type="button"
                    onClick={() => setExpandedIdx(isOpen ? -1 : idx)}
                    className="flex min-w-0 flex-1 items-center gap-3 text-left"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white font-mono text-xs font-bold text-slate-600 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700">
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-slate-900 dark:text-white">
                        {exp.role}
                      </p>
                      <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                        {exp.company} · {exp.period}
                        {imageCount > 0 ? ` · ${imageCount} foto` : ''}
                        {achievementCount > 0 ? ` · ${achievementCount} prestasi` : ''}
                      </p>
                    </div>
                  </button>

                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => moveExp(idx, -1)}
                      aria-label="Naikkan"
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === experiences.length - 1}
                      onClick={() => moveExp(idx, 1)}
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
                  <div className="space-y-6 border-t border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:p-5">
                    <ImageUploaderField
                      label="Logo Perusahaan (Opsional)"
                      value={exp.logo || ''}
                      onChange={(val) => updateExp(idx, { logo: val })}
                      maxWidth={256}
                      quality={0.85}
                      preserveAlpha
                      fit="contain"
                      aspectClass="aspect-square max-w-[96px]"
                      placeholder={`/images/company-${idx + 1}.png`}
                    />

                    <div className="grid gap-4 sm:grid-cols-2">
                      <TextField
                        label="Jabatan / Posisi"
                        value={exp.role}
                        onChange={(val) => updateExp(idx, { role: val })}
                      />
                      <TextField
                        label="Perusahaan"
                        value={exp.company}
                        onChange={(val) => updateExp(idx, { company: val })}
                      />
                      <TextField
                        label="Penempatan / Klien (Opsional)"
                        value={exp.placement}
                        onChange={(val) => updateExp(idx, { placement: val })}
                        placeholder="Kosongkan jika bukan outsourcing"
                      />
                      <TextField
                        label="Lokasi"
                        value={exp.location}
                        onChange={(val) => updateExp(idx, { location: val })}
                      />
                      <TextField
                        label="Periode"
                        value={exp.period}
                        onChange={(val) => updateExp(idx, { period: val })}
                      />
                      <div className="flex items-end">
                        <div className="w-full">
                          <ToggleField
                            label="Posisi Saat Ini"
                            checked={Boolean(exp.isCurrent)}
                            onChange={(val) => updateExp(idx, { isCurrent: val })}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Profil Perusahaan Detail */}
                    <div className="space-y-4 rounded-2xl border border-brand-200/70 bg-brand-50/40 p-4 dark:border-brand-500/25 dark:bg-brand-500/5">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-800 dark:text-brand-300">
                        <Building2 className="h-4 w-4" />
                        Detail Profil Perusahaan (Tampil di Modal)
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <TextField
                          label="Bidang / Industri"
                          value={exp.industry || ''}
                          onChange={(val) => updateExp(idx, { industry: val })}
                          placeholder="Contoh: Pembangkit Listrik / Perkebunan"
                        />
                        <TextField
                          label="Website Perusahaan (Opsional)"
                          value={exp.website || ''}
                          onChange={(val) => updateExp(idx, { website: val })}
                          placeholder="contoh: https://perusahaan.co.id"
                        />
                      </div>
                      <TextAreaField
                        label="Deskripsi Detail Profil Perusahaan"
                        rows={4}
                        value={exp.companyProfile || ''}
                        onChange={(val) => updateExp(idx, { companyProfile: val })}
                        placeholder="Jelaskan profil singkat perusahaan, skala operasional, jumlah unit/site, atau peran perusahaan di industrinya..."
                      />
                    </div>

                    {/* Galeri Gambar Perusahaan */}
                    <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-800/40">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                          <Images className="h-4 w-4 text-brand-600 dark:text-brand-400" />
                          Galeri Gambar Perusahaan ({(exp.companyImages || []).length})
                        </span>
                        <button
                          type="button"
                          onClick={() => addCompanyImage(idx)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-700 dark:bg-brand-500 dark:text-slate-950"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          Tambah Gambar Perusahaan
                        </button>
                      </div>

                      {(exp.companyImages || []).length === 0 ? (
                        <p className="text-xs italic text-slate-500 dark:text-slate-400">
                          Belum ada gambar perusahaan. Klik &ldquo;Tambah Gambar Perusahaan&rdquo;
                          untuk mengunggah beberapa foto kantor, site, atau dokumentasi tim.
                        </p>
                      ) : (
                        <div className="space-y-3">
                          {(exp.companyImages || []).map((img, imgIdx) => (
                            <div
                              key={imgIdx}
                              className="space-y-3 rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-700 dark:bg-slate-900"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-mono text-xs font-semibold text-slate-500">
                                  Foto #{imgIdx + 1}
                                </span>
                                <div className="flex items-center gap-1">
                                  <button
                                    type="button"
                                    disabled={imgIdx === 0}
                                    onClick={() => moveCompanyImage(idx, imgIdx, -1)}
                                    aria-label="Naikkan foto"
                                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-slate-600 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300"
                                  >
                                    <ArrowUp className="h-3.5 w-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    disabled={imgIdx === exp.companyImages.length - 1}
                                    onClick={() => moveCompanyImage(idx, imgIdx, 1)}
                                    aria-label="Turunkan foto"
                                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-slate-600 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300"
                                  >
                                    <ArrowDown className="h-3.5 w-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => removeCompanyImage(idx, imgIdx)}
                                    aria-label="Hapus foto"
                                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-rose-200 bg-rose-50 text-rose-600 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              </div>
                              <ImageUploaderField
                                label="Gambar / Foto"
                                value={img.url || ''}
                                onChange={(val) => updateCompanyImage(idx, imgIdx, { url: val })}
                                maxWidth={1000}
                                quality={0.75}
                                aspectClass="aspect-[16/10]"
                                placeholder={`/images/company-${idx + 1}-photo-${imgIdx + 1}.jpg`}
                              />
                              <TextField
                                label="Keterangan / Caption Foto (Opsional)"
                                value={img.caption || ''}
                                onChange={(val) => updateCompanyImage(idx, imgIdx, { caption: val })}
                                placeholder="Contoh: Ruang Server / Area Operasional Site PLTU Mamuju"
                              />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Prestasi Selama di Perusahaan */}
                    <div className="space-y-3 rounded-2xl border border-amber-200/80 bg-amber-50/50 p-4 dark:border-amber-500/25 dark:bg-amber-500/5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                          <Trophy className="h-4 w-4" />
                          Prestasi Selama di Perusahaan ({(exp.achievements || []).length})
                        </span>
                        <button
                          type="button"
                          onClick={() => addAchievement(idx)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-700"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          Tambah Prestasi
                        </button>
                      </div>

                      {(exp.achievements || []).length === 0 ? (
                        <p className="text-xs italic text-slate-500 dark:text-slate-400">
                          Belum ada prestasi tercatat. Jika ada, klik &ldquo;Tambah Prestasi&rdquo;
                          agar tampil menonjol di kartu pengalaman & modal perusahaan.
                        </p>
                      ) : (
                        <div className="space-y-3">
                          {(exp.achievements || []).map((ach, aIdx) => (
                            <div
                              key={aIdx}
                              className="space-y-2.5 rounded-xl border border-amber-200/80 bg-white p-3.5 dark:border-amber-500/25 dark:bg-slate-900"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div className="grid flex-1 gap-3 sm:grid-cols-12">
                                  <div className="sm:col-span-8">
                                    <TextField
                                      label="Judul Prestasi / Penghargaan"
                                      value={ach.title || ''}
                                      onChange={(val) =>
                                        updateAchievement(idx, aIdx, { title: val })
                                      }
                                      placeholder="Contoh: Karyawan Terbaik / Efisiensi Biaya IT"
                                    />
                                  </div>
                                  <div className="sm:col-span-4">
                                    <TextField
                                      label="Tahun / Waktu (Opsional)"
                                      value={ach.year || ''}
                                      onChange={(val) =>
                                        updateAchievement(idx, aIdx, { year: val })
                                      }
                                      placeholder="Contoh: 2026"
                                    />
                                  </div>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => removeAchievement(idx, aIdx)}
                                  aria-label="Hapus prestasi"
                                  className="mt-6 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                              <TextAreaField
                                label="Deskripsi Singkat (Opsional)"
                                rows={2}
                                value={ach.description || ''}
                                onChange={(val) =>
                                  updateAchievement(idx, aIdx, { description: val })
                                }
                                placeholder="Jelaskan dampak atau pencapaian yang diraih..."
                              />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Poin Tanggung Jawab */}
                    <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Poin Tanggung Jawab ({exp.highlights?.length || 0})
                        </span>
                        <button
                          type="button"
                          onClick={() => addHighlight(idx)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-brand-400 hover:text-brand-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          Tambah Poin
                        </button>
                      </div>

                      <div className="space-y-3">
                        {(exp.highlights || []).map((item, hIdx) => (
                          <div
                            key={hIdx}
                            className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/50"
                          >
                            <div className="mb-2 flex items-center justify-between gap-2">
                              <input
                                type="text"
                                value={item.label}
                                onChange={(e) => updateHighlight(idx, hIdx, 'label', e.target.value)}
                                placeholder="Judul poin..."
                                className="flex-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-900 outline-none focus:border-brand-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                              />
                              <button
                                type="button"
                                onClick={() => removeHighlight(idx, hIdx)}
                                aria-label="Hapus poin"
                                className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <textarea
                              rows={2}
                              value={item.detail}
                              onChange={(e) => updateHighlight(idx, hIdx, 'detail', e.target.value)}
                              placeholder="Deskripsi pencapaian atau tugas..."
                              className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs leading-relaxed text-slate-700 outline-none focus:border-brand-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-end border-t border-slate-100 pt-3 dark:border-slate-800">
                      <button
                        type="button"
                        onClick={() => removeExp(idx)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Hapus Pengalaman Ini
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </SectionCard>
    </div>
  );
}
