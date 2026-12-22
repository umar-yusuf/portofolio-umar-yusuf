import { useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  FileDown,
  FileText,
  Info,
  Printer,
  Sparkles,
} from 'lucide-react';
import { useSiteConfig } from '../../../context/SiteConfigContext';
import { CV_COLOR_PALETTES, downloadCvDocx } from '../../../utils/cvDocxGenerator';
import { buildCvHtml, printCvAsPdf } from '../../../utils/cvPdfPrinter';
import { SectionCard, ToggleField } from '../AdminFields';

export default function ExportCvTab({ config }) {
  const { showToast } = useSiteConfig();

  const [template, setTemplate] = useState('ats');
  const [paletteId, setPaletteId] = useState('teal');
  const [language, setLanguage] = useState('id');
  const [includePhoto, setIncludePhoto] = useState(true);
  const [includeProjects, setIncludeProjects] = useState(true);
  const [includeAchievements, setIncludeAchievements] = useState(true);
  const [includeOrganizations, setIncludeOrganizations] = useState(true);
  const [exportingDocx, setExportingDocx] = useState(false);

  const options = useMemo(
    () => ({
      template,
      paletteId,
      language,
      includePhoto,
      includeProjects,
      includeAchievements,
      includeOrganizations,
    }),
    [
      template,
      paletteId,
      language,
      includePhoto,
      includeProjects,
      includeAchievements,
      includeOrganizations,
    ]
  );

  const previewHtml = useMemo(() => buildCvHtml(config, options), [config, options]);

  const handleDownloadWord = async () => {
    setExportingDocx(true);
    try {
      const fileName = await downloadCvDocx(config, options);
      showToast(`File Word berhasil diunduh: ${fileName}`);
    } catch (err) {
      showToast(err?.message || 'Gagal membuat file Word (.docx).', 'error');
    } finally {
      setExportingDocx(false);
    }
  };

  const handleExportPdf = () => {
    const ok = printCvAsPdf(config, options);
    if (ok) {
      showToast('Pilih "Save as PDF" pada jendela cetak untuk menyimpan PDF vektor A4.', 'info');
    } else {
      showToast('Gagal membuka dialog cetak PDF.', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <SectionCard
        title="Pilih Format Template CV"
        description="Seluruh isi diambil otomatis dari data terbaru portofolio Anda (Profil, Pengalaman, Prestasi, Proyek, Pendidikan, BNSP, Organisasi, & Keterampilan)."
      >
        <div className="grid gap-4 md:grid-cols-2">
          <button
            type="button"
            onClick={() => setTemplate('ats')}
            className={`relative flex flex-col items-start rounded-2xl border p-5 text-left transition-all ${
              template === 'ats'
                ? 'border-brand-600 bg-brand-50/70 ring-2 ring-brand-500/20 dark:border-brand-400 dark:bg-brand-500/10'
                : 'border-slate-200 bg-slate-50/60 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-800/40'
            }`}
          >
            <div className="flex w-full items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-2.5 py-0.5 text-[11px] font-semibold text-white dark:bg-white dark:text-slate-900">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 dark:text-emerald-600" />
                ATS-Friendly
              </span>
              {template === 'ats' && (
                <Check className="h-5 w-5 text-brand-700 dark:text-brand-300" />
              )}
            </div>
            <h4 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
              Standar ATS Rekruter
            </h4>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              1 kolom murni, tanpa tabel/ikon/foto agar lolos mesin pembaca otomatis (JobStreet,
              LinkedIn Easy Apply, Kalibrr, Workday, HRIS korporat).
            </p>
          </button>

          <button
            type="button"
            onClick={() => setTemplate('colored')}
            className={`relative flex flex-col items-start rounded-2xl border p-5 text-left transition-all ${
              template === 'colored'
                ? 'border-brand-600 bg-brand-50/70 ring-2 ring-brand-500/20 dark:border-brand-400 dark:bg-brand-500/10'
                : 'border-slate-200 bg-slate-50/60 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-800/40'
            }`}
          >
            <div className="flex w-full items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-600 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                <Sparkles className="h-3.5 w-3.5" />
                Berwarna Profesional
              </span>
              {template === 'colored' && (
                <Check className="h-5 w-5 text-brand-700 dark:text-brand-300" />
              )}
            </div>
            <h4 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
              Modern Eksekutif
            </h4>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Header berwarna elegan, aksen garis tegas, kartu BNSP & badge keterampilan. Ideal
              untuk lamaran langsung via Email, WhatsApp HR, dan presentasi profil.
            </p>
          </button>
        </div>

        {template === 'colored' && (
          <div className="mt-5 border-t border-slate-100 pt-5 dark:border-slate-800">
            <span className="mb-2.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Warna Aksen CV Berwarna
            </span>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
              {Object.values(CV_COLOR_PALETTES).map((pal) => {
                const active = paletteId === pal.id;
                return (
                  <button
                    key={pal.id}
                    type="button"
                    onClick={() => setPaletteId(pal.id)}
                    className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
                      active
                        ? 'border-brand-600 bg-brand-50 text-slate-900 ring-2 ring-brand-500/20 dark:border-brand-400 dark:bg-brand-500/15 dark:text-white'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    <span
                      className="h-4 w-4 shrink-0 rounded-full"
                      style={{ backgroundColor: `#${pal.primary}` }}
                    />
                    <span className="truncate">{pal.label.split(' ')[0]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </SectionCard>

      <SectionCard title="Pengaturan Konten & Bahasa CV">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-semibold text-slate-700 dark:text-slate-300">
            Bahasa Judul Seksi:
          </span>
          {[
            { id: 'id', label: 'Bahasa Indonesia' },
            { id: 'en', label: 'English' },
          ].map((lang) => (
            <button
              key={lang.id}
              type="button"
              onClick={() => setLanguage(lang.id)}
              className={`rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                language === lang.id
                  ? 'border-slate-900 bg-slate-900 text-white dark:border-brand-500 dark:bg-brand-500 dark:text-slate-950'
                  : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <ToggleField
            label="Sertakan Proyek Portofolio"
            description="Menampilkan daftar proyek utama beserta ringkasannya."
            checked={includeProjects}
            onChange={setIncludeProjects}
          />
          <ToggleField
            label="Sertakan Prestasi Perusahaan"
            description="Menampilkan poin prestasi & efisiensi selama bekerja."
            checked={includeAchievements}
            onChange={setIncludeAchievements}
          />
          <ToggleField
            label="Sertakan Pengalaman Organisasi"
            description="Riwayat kepemimpinan & organisasi kampus."
            checked={includeOrganizations}
            onChange={setIncludeOrganizations}
          />
          <ToggleField
            label="Sertakan Foto Profil (Mode Berwarna)"
            description="Foto di header CV berwarna (otomatis nonaktif di mode ATS)."
            checked={includePhoto}
            onChange={setIncludePhoto}
          />
        </div>
      </SectionCard>

      <SectionCard
        title="Unduh CV Siap Kirim"
        description="PDF dihasilkan sebagai teks vektor asli (bukan screenshot), sehingga tetap bisa diseleksi & terbaca mesin ATS."
      >
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            disabled={exportingDocx}
            onClick={handleDownloadWord}
            className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-brand-700 disabled:opacity-60 dark:bg-brand-500 dark:text-slate-950 dark:hover:bg-brand-400"
          >
            <FileText className="h-4 w-4" />
            {exportingDocx ? 'Membuat File Word...' : 'Unduh Word (.docx)'}
          </button>

          <button
            type="button"
            onClick={handleExportPdf}
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
          >
            <Printer className="h-4 w-4" />
            Simpan / Cetak PDF (A4)
          </button>
        </div>

        <div className="mt-4 flex items-start gap-2 rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs leading-relaxed text-slate-600 dark:bg-slate-800/60 dark:text-slate-400">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
          <span>
            Tips melamar: gunakan template <strong>ATS-Friendly</strong> saat mengunggah ke portal
            kerja online, dan <strong>Berwarna Profesional</strong> saat mengirim langsung via Email
            atau WhatsApp HRD. Untuk hasil PDF terbaik, pilih <strong>Destination: Save as PDF</strong>,
            matikan <strong>Headers and footers</strong>, dan aktifkan{' '}
            <strong>Background graphics</strong>.
          </span>
        </div>
      </SectionCard>

      <SectionCard
        title="Pratinjau Langsung (Ukuran A4)"
        description="Tampilan ini identik dengan hasil cetak PDF Anda."
        action={
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            <FileDown className="h-3.5 w-3.5" />
            {template === 'ats' ? 'Template ATS' : `Modern · ${CV_COLOR_PALETTES[paletteId]?.label}`}
          </span>
        }
      >
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-slate-200/70 p-3 dark:border-slate-700 dark:bg-slate-950 sm:p-6">
          <div className="mx-auto w-[210mm] max-w-full overflow-hidden rounded-xl bg-white shadow-xl ring-1 ring-slate-300/70">
            <iframe
              title="Pratinjau CV A4"
              srcDoc={previewHtml}
              className="h-[1120px] w-full border-0 bg-white"
            />
          </div>
        </div>
      </SectionCard>
    </div>
  );
}
