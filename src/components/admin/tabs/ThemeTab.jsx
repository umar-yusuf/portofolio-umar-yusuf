import { ArrowDown, ArrowUp, Check, Eye, EyeOff, Moon, Monitor, Sun } from 'lucide-react';
import {
  ACCENT_PRESETS,
  CONTAINER_OPTIONS,
  FONT_OPTIONS,
  HERO_PATTERN_OPTIONS,
  RADIUS_OPTIONS,
  SECTION_LABELS,
} from '../../../data/themePresets';
import { SectionCard, ToggleField } from '../AdminFields';

export default function ThemeTab({ config, setConfig, onApplyThemeMode }) {
  const { theme } = config;

  const updateTheme = (patch) => {
    setConfig((prev) => ({
      ...prev,
      theme: { ...prev.theme, ...patch },
    }));
  };

  const toggleSection = (sectionId) => {
    setConfig((prev) => ({
      ...prev,
      theme: {
        ...prev.theme,
        visibleSections: {
          ...prev.theme.visibleSections,
          [sectionId]: prev.theme.visibleSections?.[sectionId] === false,
        },
      },
    }));
  };

  const moveSection = (index, direction) => {
    const nextOrder = [...theme.sectionOrder];
    const target = index + direction;
    if (target < 0 || target >= nextOrder.length) return;
    [nextOrder[index], nextOrder[target]] = [nextOrder[target], nextOrder[index]];
    updateTheme({ sectionOrder: nextOrder });
  };

  return (
    <div className="space-y-6">
      <SectionCard
        title="Palet Warna Aksen"
        description="Perubahan warna langsung diterapkan ke tombol, badge, ikon, garis timeline, dan gradient di seluruh halaman."
      >
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {Object.values(ACCENT_PRESETS).map((preset) => {
            const active = theme.accent === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => updateTheme({ accent: preset.id })}
                className={`group flex flex-col items-center gap-2 rounded-2xl border p-3 transition-all ${
                  active
                    ? 'border-brand-600 bg-brand-50 ring-2 ring-brand-500/20 dark:border-brand-400 dark:bg-brand-500/15'
                    : 'border-slate-200 bg-slate-50 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-800/50 dark:hover:border-slate-700'
                }`}
              >
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-full text-white shadow-sm transition-transform group-hover:scale-105"
                  style={{ backgroundColor: preset.swatch }}
                >
                  {active && <Check className="h-5 w-5" />}
                </span>
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                  {preset.label}
                </span>
              </button>
            );
          })}
        </div>
      </SectionCard>

      <SectionCard
        title="Tipografi (Font Utama)"
        description="Pilih jenis huruf Google Fonts yang paling sesuai dengan karakter personal Anda."
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {FONT_OPTIONS.map((font) => {
            const active = theme.font === font.id;
            return (
              <button
                key={font.id}
                type="button"
                onClick={() => updateTheme({ font: font.id })}
                className={`flex flex-col items-start rounded-2xl border p-4 text-left transition-all ${
                  active
                    ? 'border-brand-600 bg-brand-50 ring-2 ring-brand-500/20 dark:border-brand-400 dark:bg-brand-500/15'
                    : 'border-slate-200 bg-slate-50 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-800/50 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="text-base font-bold text-slate-900 dark:text-white">
                    {font.label}
                  </span>
                  {active && <Check className="h-4 w-4 text-brand-700 dark:text-brand-300" />}
                </div>
                <span className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {font.description}
                </span>
              </button>
            );
          })}
        </div>
      </SectionCard>

      <div className="grid gap-6 lg:grid-cols-2">
        <SectionCard
          title="Mode Tema Bawaan"
          description="Menentukan tema terang/gelap yang aktif pertama kali."
        >
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { id: 'light', label: 'Terang', icon: Sun },
              { id: 'dark', label: 'Gelap', icon: Moon },
              { id: 'system', label: 'Sistem', icon: Monitor },
            ].map((mode) => {
              const Icon = mode.icon;
              const active = theme.defaultMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => {
                    updateTheme({ defaultMode: mode.id });
                    if (onApplyThemeMode) onApplyThemeMode(mode.id);
                  }}
                  className={`flex flex-col items-center gap-2 rounded-xl border p-3.5 text-xs font-semibold transition-all ${
                    active
                      ? 'border-brand-600 bg-brand-50 text-brand-800 ring-2 ring-brand-500/20 dark:border-brand-400 dark:bg-brand-500/15 dark:text-brand-300'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-300'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {mode.label}
                </button>
              );
            })}
          </div>
        </SectionCard>

        <SectionCard
          title="Gaya Sudut Kartu (Radius)"
          description="Atur ketajaman sudut kartu dan panel di seluruh website."
        >
          <div className="grid grid-cols-3 gap-2.5">
            {RADIUS_OPTIONS.map((opt) => {
              const active = theme.radius === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => updateTheme({ radius: opt.id })}
                  className={`flex flex-col items-center gap-2 rounded-xl border p-3.5 text-xs font-semibold transition-all ${
                    active
                      ? 'border-brand-600 bg-brand-50 text-brand-800 ring-2 ring-brand-500/20 dark:border-brand-400 dark:bg-brand-500/15 dark:text-brand-300'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-300'
                  }`}
                >
                  <span
                    className="h-6 w-10 border-2 border-current bg-white/60 dark:bg-slate-900/60"
                    style={{ borderRadius: opt.panel }}
                  />
                  {opt.label.replace(' (Bawaan)', '')}
                </button>
              );
            })}
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <SectionCard
          title="Lebar Layout Halaman"
          description="Sesuaikan lebar maksimum kontainer konten di layar desktop."
        >
          <div className="grid grid-cols-3 gap-2.5">
            {CONTAINER_OPTIONS.map((opt) => {
              const active = theme.containerWidth === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => updateTheme({ containerWidth: opt.id })}
                  className={`rounded-xl border px-3 py-3 text-xs font-semibold transition-all ${
                    active
                      ? 'border-brand-600 bg-brand-50 text-brand-800 ring-2 ring-brand-500/20 dark:border-brand-400 dark:bg-brand-500/15 dark:text-brand-300'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-300'
                  }`}
                >
                  {opt.label.replace(' (Bawaan)', '')}
                </button>
              );
            })}
          </div>
        </SectionCard>

        <SectionCard
          title="Pola Latar Bagian Hero"
          description="Pilih tekstur visual halus di belakang bagian Hero."
        >
          <div className="grid grid-cols-3 gap-2.5">
            {HERO_PATTERN_OPTIONS.map((opt) => {
              const active = theme.heroPattern === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => updateTheme({ heroPattern: opt.id })}
                  className={`rounded-xl border px-3 py-3 text-xs font-semibold transition-all ${
                    active
                      ? 'border-brand-600 bg-brand-50 text-brand-800 ring-2 ring-brand-500/20 dark:border-brand-400 dark:bg-brand-500/15 dark:text-brand-300'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-300'
                  }`}
                >
                  {opt.label.replace(' (Bawaan)', '')}
                </button>
              );
            })}
          </div>
          <div className="mt-4">
            <ToggleField
              label="Latar 3D Interaktif (Halus & Natural)"
              description="Menampilkan jaringan perspektif 3D ringan, partikel melayang, serta efek depth tilt pada kartu profil."
              checked={theme.enable3DBackground !== false}
              onChange={(val) => updateTheme({ enable3DBackground: val })}
            />
          </div>
        </SectionCard>
      </div>

      <SectionCard
        title="Urutan & Visibilitas Seksi Halaman"
        description="Atur urutan tampil tiap bagian halaman dari atas ke bawah, atau sembunyikan seksi yang tidak diperlukan."
      >
        <div className="space-y-2.5">
          {theme.sectionOrder.map((sectionId, idx) => {
            const visible = theme.visibleSections?.[sectionId] !== false;
            return (
              <div
                key={sectionId}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/50"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white font-mono text-xs font-bold text-slate-500 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-400 dark:ring-slate-700">
                    {idx + 1}
                  </span>
                  <span
                    className={`text-sm font-semibold ${
                      visible
                        ? 'text-slate-900 dark:text-white'
                        : 'text-slate-400 line-through dark:text-slate-500'
                    }`}
                  >
                    {SECTION_LABELS[sectionId] || sectionId}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveSection(idx, -1)}
                    aria-label="Naikkan seksi"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-brand-700 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === theme.sectionOrder.length - 1}
                    onClick={() => moveSection(idx, 1)}
                    aria-label="Turunkan seksi"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-brand-700 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleSection(sectionId)}
                    className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold transition-colors ${
                      visible
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300'
                        : 'border-slate-200 bg-white text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400'
                    }`}
                  >
                    {visible ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                    <span className="hidden sm:inline">{visible ? 'Tampil' : 'Sembunyi'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </SectionCard>
    </div>
  );
}
