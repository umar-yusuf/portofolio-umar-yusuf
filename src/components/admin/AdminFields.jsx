import { useEffect, useRef, useState } from 'react';
import { ImageIcon, Plus, Trash2, Upload, X } from 'lucide-react';
import { compressImageFile, formatBytes } from '../../utils/imageUtils';

export function SectionCard({ title, description, action, children }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-subtle dark:border-slate-800 dark:bg-slate-900 sm:p-6">
      {(title || description || action) && (
        <div className="mb-5 flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
          <div>
            {title && (
              <h3 className="text-base font-bold text-slate-900 dark:text-white">{title}</h3>
            )}
            {description && (
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{description}</p>
            )}
          </div>
          {action}
        </div>
      )}
      {children}
    </div>
  );
}

export function TextField({ label, value, onChange, placeholder, type = 'text', hint }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
        {label}
      </span>
      <input
        type={type}
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/20 dark:border-slate-700 dark:bg-slate-800/70 dark:text-white dark:focus:border-brand-400 dark:focus:bg-slate-800"
      />
      {hint && <span className="mt-1 block text-[11px] text-slate-500 dark:text-slate-400">{hint}</span>}
    </label>
  );
}

export function TextAreaField({ label, value, onChange, rows = 3, placeholder, hint }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
        {label}
      </span>
      <textarea
        rows={rows}
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm leading-relaxed text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/20 dark:border-slate-700 dark:bg-slate-800/70 dark:text-white dark:focus:border-brand-400 dark:focus:bg-slate-800"
      />
      {hint && <span className="mt-1 block text-[11px] text-slate-500 dark:text-slate-400">{hint}</span>}
    </label>
  );
}

export function SelectField({ label, value, onChange, options, hint }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
        {label}
      </span>
      <select
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/20 dark:border-slate-700 dark:bg-slate-800/70 dark:text-white dark:focus:border-brand-400 dark:focus:bg-slate-800"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {hint && <span className="mt-1 block text-[11px] text-slate-500 dark:text-slate-400">{hint}</span>}
    </label>
  );
}

export function ToggleField({ label, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/50">
      <div>
        <p className="text-sm font-semibold text-slate-900 dark:text-white">{label}</p>
        {description && (
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{description}</p>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors ${
          checked ? 'bg-brand-600 dark:bg-brand-500' : 'bg-slate-300 dark:bg-slate-700'
        }`}
      >
        <span
          className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
            checked ? 'translate-x-5' : 'translate-x-0.5'
          } mt-0.5`}
        />
      </button>
    </div>
  );
}

export function TagListEditor({ label, items = [], onChange, placeholder = 'Tambah item baru...' }) {
  const [draft, setDraft] = useState('');

  const handleAdd = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    if (items.includes(trimmed)) {
      setDraft('');
      return;
    }
    onChange([...items, trimmed]);
    setDraft('');
  };

  const handleRemove = (index) => {
    onChange(items.filter((_, idx) => idx !== index));
  };

  return (
    <div>
      {label && (
        <span className="mb-2 block text-xs font-semibold text-slate-700 dark:text-slate-300">
          {label} ({items.length})
        </span>
      )}

      <div className="mb-3 flex flex-wrap gap-2">
        {items.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            {item}
            <button
              type="button"
              onClick={() => handleRemove(idx)}
              aria-label={`Hapus ${item}`}
              className="rounded text-slate-400 transition-colors hover:text-rose-600 dark:hover:text-rose-400"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </span>
        ))}
        {items.length === 0 && (
          <span className="text-xs italic text-slate-400">Belum ada item.</span>
        )}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              handleAdd();
            }
          }}
          placeholder={placeholder}
          className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/20 dark:border-slate-700 dark:bg-slate-800/70 dark:text-white"
        />
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-700 dark:bg-brand-500 dark:text-slate-950 dark:hover:bg-brand-400"
        >
          <Plus className="h-4 w-4" />
          Tambah
        </button>
      </div>
    </div>
  );
}

export function ImageUploaderField({
  label,
  value,
  onChange,
  maxWidth = 1100,
  quality = 0.78,
  preserveAlpha = false,
  fit = 'cover',
  placeholder = '/images/nama-file.jpg',
  aspectClass = 'aspect-[16/10]',
  hint,
}) {
  const inputRef = useRef(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [previewError, setPreviewError] = useState(false);

  useEffect(() => {
    setPreviewError(false);
  }, [value]);

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setLoading(true);
    try {
      const dataUrl = await compressImageFile(file, { maxWidth, quality, preserveAlpha });
      setPreviewError(false);
      onChange(dataUrl);
    } catch (err) {
      setError(err.message || 'Gagal memproses gambar.');
    } finally {
      setLoading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  const isDataUrl = typeof value === 'string' && value.startsWith('data:image/');
  const approxBytes = isDataUrl ? Math.round(((value.split(',')[1] || '').length * 3) / 4) : 0;

  return (
    <div className="space-y-2.5">
      <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300">{label}</span>
      <div className="grid gap-3 sm:grid-cols-12">
        <div className="sm:col-span-4">
          <div
            className={`${aspectClass} flex w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-100 text-center dark:border-slate-700 dark:bg-slate-800 ${
              fit === 'contain' ? 'p-2' : ''
            }`}
          >
            {value && !previewError ? (
              <img
                key={value}
                src={value}
                alt="Pratinjau"
                className={`h-full w-full ${fit === 'contain' ? 'object-contain' : 'object-cover'}`}
                onLoad={() => setPreviewError(false)}
                onError={() => setPreviewError(true)}
              />
            ) : (
              <div className="flex flex-col items-center gap-1 p-2 text-slate-400">
                <ImageIcon className="h-6 w-6" />
                {value && previewError && (
                  <span className="text-[10px] leading-tight text-slate-500 dark:text-slate-400">
                    {isDataUrl ? 'Gagal memuat' : 'File belum ada'}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-2 sm:col-span-8">
          <input
            type="text"
            value={
              isDataUrl
                ? `[Gambar diunggah — ${preserveAlpha ? 'WebP/SVG' : 'JPEG'} ~${formatBytes(approxBytes)}]`
                : value ?? ''
            }
            readOnly={isDataUrl}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 font-mono text-xs text-slate-800 outline-none focus:border-brand-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100"
          />

          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              onChange={handleFile}
              className="hidden"
            />
            <button
              type="button"
              disabled={loading}
              onClick={() => inputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-brand-400 hover:text-brand-700 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <Upload className="h-3.5 w-3.5" />
              {loading ? 'Memproses...' : 'Import Gambar'}
            </button>
            {value && (
              <button
                type="button"
                onClick={() => onChange('')}
                className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Hapus
              </button>
            )}
          </div>

          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {hint || (
              <>
                Bisa isi path <code className="font-mono">/images/nama.jpg</code>, URL online, atau
                import file langsung (otomatis dikompres).
              </>
            )}
          </p>
          {error && <p className="text-[11px] font-medium text-rose-600">{error}</p>}
        </div>
      </div>
    </div>
  );
}
