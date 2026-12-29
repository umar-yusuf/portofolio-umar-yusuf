import { useState } from 'react';
import { ArrowDown, ArrowUp, ChevronDown, ChevronUp, Images, Plus, Trash2 } from 'lucide-react';
import {
  ImageUploaderField,
  SectionCard,
  SelectField,
  TagListEditor,
  TextAreaField,
  TextField,
} from '../AdminFields';

const PROJECT_ICON_OPTIONS = [
  { value: 'wifi', label: 'WiFi / ISP' },
  { value: 'router', label: 'Router / Jaringan' },
  { value: 'cctv', label: 'CCTV / Keamanan' },
  { value: 'clipboardCheck', label: 'KPI / Checklist' },
  { value: 'gauge', label: 'Dashboard / Gauge' },
  { value: 'award', label: 'Award / SPK' },
  { value: 'film', label: 'Video / Media' },
];

export default function PortfolioTab({ config, setConfig }) {
  const { portfolioSection, projectCategories, projects } = config;
  const [expandedIdx, setExpandedIdx] = useState(0);

  const updateSection = (patch) => {
    setConfig((prev) => ({
      ...prev,
      portfolioSection: { ...prev.portfolioSection, ...patch },
    }));
  };

  const updateCategories = (next) => {
    const cleaned = next.includes('Semua') ? next : ['Semua', ...next];
    setConfig((prev) => ({ ...prev, projectCategories: cleaned }));
  };

  const updateProject = (idx, patch) => {
    const next = [...projects];
    next[idx] = { ...next[idx], ...patch };
    setConfig((prev) => ({ ...prev, projects: next }));
  };

  const addProject = () => {
    const num = String(projects.length + 1).padStart(2, '0');
    const firstCat =
      projectCategories.find((c) => c !== 'Semua') || 'Software Development';
    const newProj = {
      id: `project-${Date.now()}`,
      number: num,
      title: 'Proyek Baru',
      category: firstCat,
      subCategory: firstCat,
      icon: 'clipboardCheck',
      image: '',
      images: [],
      imageHint: `project-${projects.length + 1}.jpg`,
      context: 'Perusahaan / Lokasi',
      summary: 'Ringkasan singkat proyek yang dikerjakan.',
      metrics: ['Highlight 1'],
      details: [{ label: 'Ruang Lingkup', text: 'Penjelasan rincian proyek.' }],
    };
    setConfig((prev) => ({ ...prev, projects: [...prev.projects, newProj] }));
    setExpandedIdx(projects.length);
  };

  const removeProject = (idx) => {
    setConfig((prev) => ({
      ...prev,
      projects: prev.projects.filter((_, i) => i !== idx),
    }));
    setExpandedIdx(-1);
  };

  const moveProject = (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= projects.length) return;
    const next = [...projects];
    [next[idx], next[target]] = [next[target], next[idx]];
    setConfig((prev) => ({ ...prev, projects: next }));
    setExpandedIdx(target);
  };

  const updateDetail = (pIdx, dIdx, field, val) => {
    const nextProjects = [...projects];
    const nextDetails = [...(nextProjects[pIdx].details || [])];
    nextDetails[dIdx] = { ...nextDetails[dIdx], [field]: val };
    nextProjects[pIdx] = { ...nextProjects[pIdx], details: nextDetails };
    setConfig((prev) => ({ ...prev, projects: nextProjects }));
  };

  const addDetail = (pIdx) => {
    const nextProjects = [...projects];
    nextProjects[pIdx] = {
      ...nextProjects[pIdx],
      details: [...(nextProjects[pIdx].details || []), { label: 'Rincian', text: '' }],
    };
    setConfig((prev) => ({ ...prev, projects: nextProjects }));
  };

  const removeDetail = (pIdx, dIdx) => {
    const nextProjects = [...projects];
    nextProjects[pIdx] = {
      ...nextProjects[pIdx],
      details: nextProjects[pIdx].details.filter((_, i) => i !== dIdx),
    };
    setConfig((prev) => ({ ...prev, projects: nextProjects }));
  };

  // Multi-image project gallery handlers
  const addProjectGalleryImage = (pIdx) => {
    const nextProjects = [...projects];
    nextProjects[pIdx] = {
      ...nextProjects[pIdx],
      images: [...(nextProjects[pIdx].images || []), { url: '', caption: '' }],
    };
    setConfig((prev) => ({ ...prev, projects: nextProjects }));
  };

  const updateProjectGalleryImage = (pIdx, imgIdx, patch) => {
    const nextProjects = [...projects];
    const imgs = [...(nextProjects[pIdx].images || [])];
    imgs[imgIdx] = { ...imgs[imgIdx], ...patch };
    nextProjects[pIdx] = { ...nextProjects[pIdx], images: imgs };
    setConfig((prev) => ({ ...prev, projects: nextProjects }));
  };

  const removeProjectGalleryImage = (pIdx, imgIdx) => {
    const nextProjects = [...projects];
    nextProjects[pIdx] = {
      ...nextProjects[pIdx],
      images: (nextProjects[pIdx].images || []).filter((_, i) => i !== imgIdx),
    };
    setConfig((prev) => ({ ...prev, projects: nextProjects }));
  };

  const moveProjectGalleryImage = (pIdx, imgIdx, dir) => {
    const list = [...(projects[pIdx].images || [])];
    const target = imgIdx + dir;
    if (target < 0 || target >= list.length) return;
    [list[imgIdx], list[target]] = [list[target], list[imgIdx]];
    updateProject(pIdx, { images: list });
  };

  const categoryOptions = projectCategories
    .filter((c) => c !== 'Semua')
    .map((c) => ({ value: c, label: c }));

  return (
    <div className="space-y-6">
      <SectionCard title="Header Seksi & Kategori Filter">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            label="Label Kecil (Eyebrow)"
            value={portfolioSection.eyebrow}
            onChange={(val) => updateSection({ eyebrow: val })}
          />
          <TextField
            label="Judul Seksi"
            value={portfolioSection.title}
            onChange={(val) => updateSection({ title: val })}
          />
        </div>
        <div className="mt-4">
          <TextAreaField
            label="Subjudul Seksi"
            rows={2}
            value={portfolioSection.subtitle}
            onChange={(val) => updateSection({ subtitle: val })}
          />
        </div>
        <div className="mt-5 border-t border-slate-100 pt-5 dark:border-slate-800">
          <TagListEditor
            label="Kategori Filter Portofolio"
            items={projectCategories}
            onChange={updateCategories}
            placeholder="Tambah kategori baru..."
          />
        </div>
      </SectionCard>

      <SectionCard
        title={`Daftar Proyek (${projects.length})`}
        description="Klik salah satu proyek untuk mengedit foto/screenshot, deskripsi, metrik, dan rincian modal."
        action={
          <button
            type="button"
            onClick={addProject}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-700 dark:bg-brand-500 dark:text-slate-950"
          >
            <Plus className="h-3.5 w-3.5" />
            Tambah Proyek
          </button>
        }
      >
        <div className="space-y-3">
          {projects.map((project, idx) => {
            const isOpen = expandedIdx === idx;
            return (
              <div
                key={project.id || idx}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-800/40"
              >
                <div className="flex items-center justify-between gap-3 px-4 py-3.5">
                  <button
                    type="button"
                    onClick={() => setExpandedIdx(isOpen ? -1 : idx)}
                    className="flex min-w-0 flex-1 items-center gap-3 text-left"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white font-mono text-xs font-bold text-slate-600 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700">
                      {project.number}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-slate-900 dark:text-white">
                        {project.title}
                      </p>
                      <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                        {project.category} · {project.context}
                      </p>
                    </div>
                  </button>

                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => moveProject(idx, -1)}
                      aria-label="Naikkan"
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === projects.length - 1}
                      onClick={() => moveProject(idx, 1)}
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
                    <ImageUploaderField
                      label="Gambar Utama / Cover Proyek (16:10)"
                      value={project.image}
                      onChange={(val) => updateProject(idx, { image: val })}
                      maxWidth={760}
                      quality={0.7}
                      placeholder={`/images/${project.imageHint || 'project.jpg'}`}
                    />

                    {/* Galeri Tambahan Proyek */}
                    <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-800/40">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                          <Images className="h-4 w-4 text-brand-600 dark:text-brand-400" />
                          Galeri Tambahan ({(project.images || []).length})
                        </span>
                        <button
                          type="button"
                          onClick={() => addProjectGalleryImage(idx)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-700 dark:bg-brand-500 dark:text-slate-950"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          Tambah Gambar
                        </button>
                      </div>

                      {(project.images || []).length === 0 ? (
                        <p className="text-xs italic text-slate-500 dark:text-slate-400">
                          Tambahkan screenshot/foto tambahan agar modal proyek menampilkan slider
                          galeri interaktif.
                        </p>
                      ) : (
                        <div className="space-y-3">
                          {(project.images || []).map((img, imgIdx) => (
                            <div
                              key={imgIdx}
                              className="space-y-3 rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-700 dark:bg-slate-900"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-mono text-xs font-semibold text-slate-500">
                                  Gambar #{imgIdx + 2}
                                </span>
                                <div className="flex items-center gap-1">
                                  <button
                                    type="button"
                                    disabled={imgIdx === 0}
                                    onClick={() => moveProjectGalleryImage(idx, imgIdx, -1)}
                                    aria-label="Naikkan gambar"
                                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-slate-600 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300"
                                  >
                                    <ArrowUp className="h-3.5 w-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    disabled={imgIdx === project.images.length - 1}
                                    onClick={() => moveProjectGalleryImage(idx, imgIdx, 1)}
                                    aria-label="Turunkan gambar"
                                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-slate-600 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300"
                                  >
                                    <ArrowDown className="h-3.5 w-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => removeProjectGalleryImage(idx, imgIdx)}
                                    aria-label="Hapus gambar"
                                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-rose-200 bg-rose-50 text-rose-600 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              </div>
                              <ImageUploaderField
                                label="File / Path Gambar"
                                value={img.url || ''}
                                onChange={(val) =>
                                  updateProjectGalleryImage(idx, imgIdx, { url: val })
                                }
                                maxWidth={760}
                                quality={0.7}
                                aspectClass="aspect-[16/10]"
                                placeholder={`/images/project-${idx + 1}-${imgIdx + 2}.jpg`}
                              />
                              <TextField
                                label="Keterangan / Caption (Opsional)"
                                value={img.caption || ''}
                                onChange={(val) =>
                                  updateProjectGalleryImage(idx, imgIdx, { caption: val })
                                }
                                placeholder="Contoh: Tampilan Dashboard / Hasil Akhir"
                              />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <TextField
                        label="Judul Proyek"
                        value={project.title}
                        onChange={(val) => updateProject(idx, { title: val })}
                      />
                      <TextField
                        label="Nomor Urut (tampil di placeholder)"
                        value={project.number}
                        onChange={(val) => updateProject(idx, { number: val })}
                      />
                      <SelectField
                        label="Kategori Filter"
                        value={project.category}
                        onChange={(val) => updateProject(idx, { category: val })}
                        options={categoryOptions}
                      />
                      <TextField
                        label="Label Sub-Kategori"
                        value={project.subCategory}
                        onChange={(val) => updateProject(idx, { subCategory: val })}
                      />
                      <TextField
                        label="Konteks / Perusahaan"
                        value={project.context}
                        onChange={(val) => updateProject(idx, { context: val })}
                      />
                      <SelectField
                        label="Ikon Placeholder"
                        value={project.icon}
                        onChange={(val) => updateProject(idx, { icon: val })}
                        options={PROJECT_ICON_OPTIONS}
                      />
                    </div>

                    <TextAreaField
                      label="Ringkasan Proyek"
                      rows={3}
                      value={project.summary}
                      onChange={(val) => updateProject(idx, { summary: val })}
                    />

                    <TagListEditor
                      label="Badge Highlight / Metrik"
                      items={project.metrics || []}
                      onChange={(next) => updateProject(idx, { metrics: next })}
                      placeholder="Contoh: 30 → 100 Mbps"
                    />

                    <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Rincian di Modal Proyek ({project.details?.length || 0})
                        </span>
                        <button
                          type="button"
                          onClick={() => addDetail(idx)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-brand-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          Tambah Rincian
                        </button>
                      </div>

                      <div className="space-y-2.5">
                        {(project.details || []).map((item, dIdx) => (
                          <div
                            key={dIdx}
                            className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/50"
                          >
                            <div className="mb-2 flex items-center gap-2">
                              <input
                                type="text"
                                value={item.label}
                                onChange={(e) => updateDetail(idx, dIdx, 'label', e.target.value)}
                                placeholder="Label rincian..."
                                className="flex-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-900 outline-none focus:border-brand-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                              />
                              <button
                                type="button"
                                onClick={() => removeDetail(idx, dIdx)}
                                aria-label="Hapus rincian"
                                className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <textarea
                              rows={2}
                              value={item.text}
                              onChange={(e) => updateDetail(idx, dIdx, 'text', e.target.value)}
                              placeholder="Penjelasan..."
                              className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs leading-relaxed text-slate-700 outline-none focus:border-brand-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-end border-t border-slate-100 pt-3 dark:border-slate-800">
                      <button
                        type="button"
                        onClick={() => removeProject(idx)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Hapus Proyek Ini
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
