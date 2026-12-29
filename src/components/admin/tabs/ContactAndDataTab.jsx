import { useRef, useState } from 'react';
import {
  AlertTriangle,
  Cloud,
  Download,
  FileCode2,
  HardDrive,
  RotateCcw,
  Shield,
  Upload,
} from 'lucide-react';
import { generatePortfolioDataSource } from '../../../data/portfolioData';
import { downloadTextFile, formatBytes } from '../../../utils/imageUtils';
import { useSiteConfig } from '../../../context/SiteConfigContext';
import { ImageUploaderField, SectionCard, TextAreaField, TextField } from '../AdminFields';

export default function ContactAndDataTab({ config, setConfig }) {
  const {
    resetToDefault,
    importConfigJson,
    storageSizeBytes,
    storageLimitBytes,
    isFirebaseEnabled,
    adminUser,
    lastSyncedAt,
    showToast,
  } = useSiteConfig();
  const { contactSection, footer, admin, media = {} } = config;
  const fileInputRef = useRef(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const updateMedia = (patch) => {
    setConfig((prev) => ({
      ...prev,
      media: { ...(prev.media || {}), ...patch },
    }));
  };

  const updateContact = (patch) => {
    setConfig((prev) => ({
      ...prev,
      contactSection: { ...prev.contactSection, ...patch },
    }));
  };

  const updateFooter = (patch) => {
    setConfig((prev) => ({
      ...prev,
      footer: { ...prev.footer, ...patch },
    }));
  };

  const handleExportSourceJs = () => {
    const content = generatePortfolioDataSource(config);
    downloadTextFile('portfolioData.js', content, 'application/javascript;charset=utf-8');
    showToast('File portfolioData.js diunduh! Ganti src/data/portfolioData.js lalu push ke GitHub.');
  };

  const handleExportJson = () => {
    downloadTextFile(
      'umar-portfolio-backup.json',
      JSON.stringify(config, null, 2),
      'application/json;charset=utf-8'
    );
    showToast('Backup JSON berhasil diunduh.');
  };

  const handleImportJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        importConfigJson(parsed);
      } catch {
        showToast('File JSON tidak valid.', 'error');
      } finally {
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6">
      <SectionCard title="Teks Bagian Kontak & Footer">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            label="Label Kecil (Eyebrow)"
            value={contactSection.eyebrow}
            onChange={(val) => updateContact({ eyebrow: val })}
          />
          <TextField
            label="Judul Seksi Kontak"
            value={contactSection.title}
            onChange={(val) => updateContact({ title: val })}
          />
          <TextField
            label="Label Tombol WhatsApp"
            value={contactSection.whatsappButtonLabel}
            onChange={(val) => updateContact({ whatsappButtonLabel: val })}
          />
          <TextField
            label="Label Tombol Email"
            value={contactSection.emailButtonLabel}
            onChange={(val) => updateContact({ emailButtonLabel: val })}
          />
        </div>
        <div className="mt-4 space-y-4">
          <TextAreaField
            label="Deskripsi Ajakan Kontak"
            rows={2}
            value={contactSection.description}
            onChange={(val) => updateContact({ description: val })}
          />
          <TextField
            label="Teks Hak Cipta Footer"
            value={footer.copyrightText}
            onChange={(val) => updateFooter({ copyrightText: val })}
          />
          <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
            <ImageUploaderField
              label="Latar Belakang Kartu Kontak (Opsional)"
              value={media.contactBackground || ''}
              onChange={(val) => updateMedia({ contactBackground: val })}
              maxWidth={1200}
              quality={0.72}
              aspectClass="aspect-[16/9]"
              placeholder="/images/contact-bg.jpg"
            />
          </div>
        </div>
      </SectionCard>

      <SectionCard
        title={
          isFirebaseEnabled
            ? 'Sinkronisasi Cloud & Backup Data'
            : 'Publish Permanen ke Vercel (Tanpa Backend)'
        }
        description={
          isFirebaseEnabled
            ? 'Seluruh perubahan yang disimpan di Admin langsung tersimpan di Firebase Firestore (portfolio/main) dan otomatis tampil di semua HP & laptop secara real-time. Tombol di bawah berguna untuk backup/cadangan atau export ke GitHub.'
            : 'Perubahan yang Anda simpan di browser hanya tersimpan di perangkat ini. Untuk membuatnya tampil permanen bagi semua pengunjung di Vercel, unduh file portfolioData.js lalu ganti src/data/portfolioData.js di repositori GitHub Anda.'
        }
      >
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleExportSourceJs}
            className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700 dark:bg-brand-500 dark:text-slate-950 dark:hover:bg-brand-400"
          >
            <FileCode2 className="h-4 w-4" />
            Unduh portfolioData.js (Backup Kode)
          </button>

          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <Download className="h-4 w-4" />
            Backup JSON
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleImportJson}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <Upload className="h-4 w-4" />
            Impor JSON
          </button>
        </div>

        <div className="mt-4 space-y-2">
          <div className="flex items-center gap-2 rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600 dark:bg-slate-800/60 dark:text-slate-400">
            <HardDrive className="h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
            <span>
              Ukuran data saat ini:{' '}
              <strong className="font-mono text-slate-900 dark:text-white">
                {formatBytes(storageSizeBytes)}
              </strong>{' '}
              / batas aman{' '}
              <strong className="font-mono text-slate-900 dark:text-white">
                {formatBytes(storageLimitBytes || 950 * 1024)}
              </strong>
              {isFirebaseEnabled ? ' (Firebase Firestore).' : ' (browser lokal).'}
            </span>
          </div>

          {isFirebaseEnabled && lastSyncedAt && (
            <div className="flex items-center gap-2 rounded-xl bg-emerald-50 px-3.5 py-2 text-xs text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-300">
              <Cloud className="h-4 w-4 shrink-0" />
              <span>
                Sinkron terakhir:{' '}
                <strong className="font-mono">
                  {new Date(lastSyncedAt).toLocaleString('id-ID')}
                </strong>
              </span>
            </div>
          )}
        </div>
      </SectionCard>

      <SectionCard
        title={isFirebaseEnabled ? 'Akun Admin Firebase' : 'Keamanan Lokal Panel Admin'}
        description={
          isFirebaseEnabled
            ? 'Login panel admin diamankan oleh Firebase Authentication. Password dikelola langsung di Firebase Console → Authentication → Users.'
            : 'Kata sandi dipakai saat membuka halaman #admin di browser ini.'
        }
      >
        {isFirebaseEnabled ? (
          <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm dark:border-slate-800 dark:bg-slate-800/50">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
              <Shield className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="text-xs text-slate-500 dark:text-slate-400">Login sebagai</p>
              <p className="truncate font-mono text-sm font-semibold text-slate-900 dark:text-white">
                {adminUser?.email || 'Firebase Admin'}
              </p>
            </div>
          </div>
        ) : (
          <div className="flex items-end gap-3">
            <div className="max-w-xs flex-1">
              <TextField
                label="Kata Sandi Admin"
                value={admin?.passphrase || ''}
                onChange={(val) =>
                  setConfig((prev) => ({
                    ...prev,
                    admin: { ...prev.admin, passphrase: val },
                  }))
                }
                hint="Jangan lupa klik Simpan Perubahan di atas."
              />
            </div>
            <span className="mb-6 flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
              <Shield className="h-4 w-4" />
            </span>
          </div>
        )}
      </SectionCard>

      <SectionCard
        title="Reset ke Data Bawaan"
        description={
          isFirebaseEnabled
            ? 'Mengembalikan seluruh tampilan & data ke isi asli dari CV PDF di Firebase (berlaku untuk semua perangkat).'
            : 'Menghapus seluruh perubahan lokal di browser dan mengembalikan isi serta tampilan asli dari CV PDF.'
        }
      >
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm font-semibold text-rose-700 hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300"
          >
            <RotateCcw className="h-4 w-4" />
            Reset ke Pengaturan Awal
          </button>
        ) : (
          <div className="flex flex-wrap items-center gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 dark:border-rose-500/30 dark:bg-rose-500/10">
            <AlertTriangle className="h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
            <span className="text-xs font-medium text-rose-800 dark:text-rose-200">
              {isFirebaseEnabled
                ? 'Yakin ingin mereset data online di Firebase ke pengaturan awal?'
                : 'Yakin ingin mereset semua perubahan lokal di browser?'}
            </span>
            <div className="ml-auto flex gap-2">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  resetToDefault();
                  setConfirmReset(false);
                }}
                className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700"
              >
                Ya, Reset Sekarang
              </button>
            </div>
          </div>
        )}
      </SectionCard>
    </div>
  );
}
