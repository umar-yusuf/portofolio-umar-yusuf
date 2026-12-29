import { useState } from 'react';
import {
  ArrowLeft,
  Cloud,
  CloudOff,
  Eye,
  EyeOff,
  Info,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import { useSiteConfig } from '../../context/SiteConfigContext';

export default function AdminLogin() {
  const { config, isFirebaseEnabled, authenticateAdmin, closeAdmin } = useSiteConfig();
  const [passphrase, setPassphrase] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!passphrase) {
      setError('Masukkan kata sandi admin.');
      return;
    }
    const result = await authenticateAdmin(passphrase);
    if (!result?.ok) {
      setError(result?.error || 'Kata sandi salah. Silakan coba lagi.');
    } else {
      setError('');
    }
  };

  return (
    <div className="bg-dot-grid flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 py-12 dark:bg-slate-950">
      <div className="w-full max-w-md">
        <button
          type="button"
          onClick={closeAdmin}
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-brand-700 dark:text-slate-400 dark:hover:text-brand-300"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Portofolio
        </button>

        <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-elevated dark:border-slate-800 dark:bg-slate-900 sm:p-8">
          <div className="flex items-start justify-between gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-brand-400 dark:bg-brand-500/15 dark:text-brand-300">
              <Lock className="h-6 w-6" />
            </div>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                isFirebaseEnabled
                  ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-500/30'
                  : 'bg-amber-50 text-amber-700 ring-1 ring-amber-600/20 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-500/30'
              }`}
            >
              {isFirebaseEnabled ? (
                <>
                  <Cloud className="h-3.5 w-3.5" />
                  Sync Firestore
                </>
              ) : (
                <>
                  <CloudOff className="h-3.5 w-3.5" />
                  Mode Lokal
                </>
              )}
            </span>
          </div>

          <h1 className="mt-5 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Panel Admin Pribadi
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Masukkan kata sandi admin untuk mengelola tampilan & isi portofolio{' '}
            <strong className="font-semibold text-slate-900 dark:text-white">
              {config.profile.shortName}
            </strong>
            .
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Kata Sandi Admin
              </label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  value={passphrase}
                  onChange={(e) => {
                    setPassphrase(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Masukkan kata sandi..."
                  autoComplete="current-password"
                  autoFocus
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 pr-11 text-sm text-slate-900 outline-none focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  aria-label={showPass ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                >
                  {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {error && (
                <p className="mt-2 rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700 dark:bg-rose-500/10 dark:text-rose-300">
                  {error}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700 dark:bg-brand-500 dark:text-slate-950 dark:hover:bg-brand-400"
            >
              <ShieldCheck className="h-4 w-4" />
              Buka Panel Admin
            </button>
          </form>

          <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
            <div>
              Kata sandi bawaan:{' '}
              <code className="rounded bg-white px-1.5 py-0.5 font-mono font-semibold text-slate-900 dark:bg-slate-900 dark:text-brand-300">
                umar2026
              </code>{' '}
              (bisa diganti di tab <strong>Kontak &amp; Publish</strong>).
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
