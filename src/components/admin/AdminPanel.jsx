import { lazy, Suspense, useState } from 'react';
import {
  Award,
  BadgeCheck,
  Briefcase,
  Cloud,
  CloudOff,
  Cpu,
  ExternalLink,
  FileDown,
  FolderKanban,
  GraduationCap,
  Image as ImageIcon,
  Loader2,
  LogOut,
  Palette,
  Save,
  Settings2,
  Undo2,
  User,
} from 'lucide-react';
import { useSiteConfig } from '../../context/SiteConfigContext';
import AdminLogin from './AdminLogin';
import ThemeTab from './tabs/ThemeTab';
import MediaTab from './tabs/MediaTab';
import ProfileTab from './tabs/ProfileTab';
import AboutTab from './tabs/AboutTab';
import CertificationsTab from './tabs/CertificationsTab';
import ExperienceTab from './tabs/ExperienceTab';
import PortfolioTab from './tabs/PortfolioTab';
import EducationTab from './tabs/EducationTab';
import SkillsTab from './tabs/SkillsTab';
import ContactAndDataTab from './tabs/ContactAndDataTab';

const ExportCvTab = lazy(() => import('./tabs/ExportCvTab'));

const ADMIN_TABS = [
  { id: 'theme', label: 'Tema & Tampilan', icon: Palette },
  { id: 'media', label: 'Gambar & Media', icon: ImageIcon },
  { id: 'profile', label: 'Hero & Profil', icon: User },
  { id: 'about', label: 'Tentang Saya', icon: Award },
  { id: 'certifications', label: 'Sertifikasi', icon: BadgeCheck },
  { id: 'experience', label: 'Pengalaman', icon: Briefcase },
  { id: 'portfolio', label: 'Portofolio', icon: FolderKanban },
  { id: 'education', label: 'Pendidikan', icon: GraduationCap },
  { id: 'skills', label: 'Keterampilan', icon: Cpu },
  { id: 'export-cv', label: 'Export CV', icon: FileDown },
  { id: 'data', label: 'Kontak & Publish', icon: Settings2 },
];

function CloudBadge({ isFirebaseEnabled, cloudStatus, remoteDocExists }) {
  if (!isFirebaseEnabled) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600 ring-1 ring-slate-300/60 dark:bg-slate-800 dark:text-slate-300">
        <CloudOff className="h-3 w-3" />
        Lokal
      </span>
    );
  }
  if (cloudStatus === 'syncing') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-sky-50 px-2 py-0.5 text-[11px] font-semibold text-sky-700 ring-1 ring-sky-600/20 dark:bg-sky-500/15 dark:text-sky-300">
        <Loader2 className="h-3 w-3 animate-spin" />
        Sinkron...
      </span>
    );
  }
  if (cloudStatus === 'error') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2 py-0.5 text-[11px] font-semibold text-rose-700 ring-1 ring-rose-600/20 dark:bg-rose-500/15 dark:text-rose-300">
        <CloudOff className="h-3 w-3" />
        Gangguan Sync
      </span>
    );
  }
  if (!remoteDocExists) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700 ring-1 ring-amber-600/20 dark:bg-amber-500/15 dark:text-amber-300">
        <Cloud className="h-3 w-3" />
        Belum Disimpan Online
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-600/20 dark:bg-emerald-500/15 dark:text-emerald-300">
      <Cloud className="h-3 w-3" />
      Online Global
    </span>
  );
}

export default function AdminPanel({ onApplyThemeMode }) {
  const {
    config,
    setConfig,
    hasUnsavedChanges,
    saveConfig,
    discardChanges,
    closeAdmin,
    authReady,
    isAdminAuthenticated,
    logoutAdmin,
    isFirebaseEnabled,
    cloudStatus,
    cloudError,
    remoteDocExists,
    isSaving,
  } = useSiteConfig();

  const [activeTab, setActiveTab] = useState('theme');

  if (!authReady) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-slate-50 text-slate-600 dark:bg-slate-950 dark:text-slate-300">
        <Loader2 className="h-6 w-6 animate-spin text-brand-600 dark:text-brand-400" />
        <p className="text-sm font-medium">Memeriksa sesi admin...</p>
      </div>
    );
  }

  if (!isAdminAuthenticated) {
    return <AdminLogin />;
  }

  const activeMeta = ADMIN_TABS.find((t) => t.id === activeTab) || ADMIN_TABS[0];
  const needsSeed = isFirebaseEnabled && !remoteDocExists;

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-900 font-mono text-sm font-bold text-brand-400 dark:bg-brand-500/15 dark:text-brand-300">
              {config.profile.monogram}
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <h1 className="truncate text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                  Admin Portofolio
                </h1>
                <CloudBadge
                  isFirebaseEnabled={isFirebaseEnabled}
                  cloudStatus={cloudStatus}
                  remoteDocExists={remoteDocExists}
                />
                {hasUnsavedChanges && (
                  <span className="hidden items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700 ring-1 ring-amber-600/20 dark:bg-amber-500/15 dark:text-amber-300 md:inline-flex">
                    Belum disimpan
                  </span>
                )}
              </div>
              <p className="hidden truncate text-[11px] text-slate-500 dark:text-slate-400 sm:block">
                {isFirebaseEnabled
                  ? 'Perubahan yang disimpan langsung sinkron ke semua HP & laptop secara real-time'
                  : 'Mode lokal — pasang VITE_FIREBASE_* agar perubahan sinkron ke semua perangkat'}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {hasUnsavedChanges && !isSaving && (
              <button
                type="button"
                onClick={discardChanges}
                className="hidden items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 sm:inline-flex"
              >
                <Undo2 className="h-3.5 w-3.5" />
                Batalkan
              </button>
            )}

            <button
              type="button"
              disabled={isSaving}
              onClick={() => saveConfig()}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold shadow-sm transition-colors disabled:opacity-70 sm:px-3.5 ${
                hasUnsavedChanges || needsSeed
                  ? 'bg-brand-600 text-white hover:bg-brand-700 dark:bg-brand-500 dark:text-slate-950 dark:hover:bg-brand-400'
                  : 'bg-slate-900 text-white hover:bg-slate-800 dark:bg-slate-800 dark:text-white'
              }`}
            >
              {isSaving ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Save className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">
                {isSaving
                  ? 'Menyimpan...'
                  : needsSeed
                  ? 'Simpan ke Cloud'
                  : 'Simpan Perubahan'}
              </span>
              <span className="sm:hidden">{isSaving ? '...' : 'Simpan'}</span>
            </button>

            <button
              type="button"
              onClick={closeAdmin}
              aria-label="Lihat Website"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 hover:border-brand-400 hover:text-brand-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 sm:px-3"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Lihat Website</span>
            </button>

            <button
              type="button"
              onClick={logoutAdmin}
              title="Keluar & Kunci Panel Admin"
              aria-label="Keluar & Kunci Panel Admin"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-500 hover:border-rose-300 hover:text-rose-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Mobile horizontal tabs */}
        <div className="no-scrollbar flex gap-1.5 overflow-x-auto border-t border-slate-100 px-3 py-2 dark:border-slate-800 lg:hidden">
          {ADMIN_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-slate-900 text-white dark:bg-brand-500 dark:text-slate-950'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-3 py-5 sm:px-6 lg:grid-cols-12 lg:py-8">
        <aside className="hidden lg:col-span-3 lg:block">
          <nav className="sticky top-24 space-y-1 rounded-2xl border border-slate-200 bg-white p-2.5 shadow-subtle dark:border-slate-800 dark:bg-slate-900">
            {ADMIN_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition-colors ${
                    active
                      ? 'bg-brand-50 text-brand-800 dark:bg-brand-500/15 dark:text-brand-300'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white'
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 ${
                      active ? 'text-brand-600 dark:text-brand-400' : 'text-slate-400'
                    }`}
                  />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </aside>

        <main className="min-w-0 lg:col-span-9">
          {cloudError && (
            <div className="mb-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200">
              {cloudError}
            </div>
          )}

          {needsSeed && cloudStatus !== 'syncing' && (
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
              <span>
                Dokumen <strong>portfolio/main</strong> di Firebase belum ada. Klik{' '}
                <strong>Simpan ke Cloud</strong> sekali agar data awal langsung online ke semua
                perangkat.
              </span>
              <button
                type="button"
                disabled={isSaving}
                onClick={() => saveConfig()}
                className="rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-700 disabled:opacity-60"
              >
                {isSaving ? 'Menyimpan...' : 'Simpan Sekarang'}
              </button>
            </div>
          )}

          <div className="mb-5 flex items-center justify-between gap-2">
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              {activeMeta.label}
            </h2>
            {hasUnsavedChanges && (
              <span className="text-xs font-medium text-amber-600 dark:text-amber-400 md:hidden">
                Belum disimpan
              </span>
            )}
          </div>

          {activeTab === 'theme' && (
            <ThemeTab
              config={config}
              setConfig={setConfig}
              onApplyThemeMode={onApplyThemeMode}
            />
          )}
          {activeTab === 'media' && <MediaTab config={config} setConfig={setConfig} />}
          {activeTab === 'profile' && <ProfileTab config={config} setConfig={setConfig} />}
          {activeTab === 'about' && <AboutTab config={config} setConfig={setConfig} />}
          {activeTab === 'certifications' && (
            <CertificationsTab config={config} setConfig={setConfig} />
          )}
          {activeTab === 'experience' && <ExperienceTab config={config} setConfig={setConfig} />}
          {activeTab === 'portfolio' && <PortfolioTab config={config} setConfig={setConfig} />}
          {activeTab === 'education' && <EducationTab config={config} setConfig={setConfig} />}
          {activeTab === 'skills' && <SkillsTab config={config} setConfig={setConfig} />}
          {activeTab === 'export-cv' && (
            <Suspense
              fallback={
                <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
                  Memuat generator CV...
                </div>
              }
            >
              <ExportCvTab config={config} />
            </Suspense>
          )}
          {activeTab === 'data' && <ContactAndDataTab config={config} setConfig={setConfig} />}
        </main>
      </div>
    </div>
  );
}
