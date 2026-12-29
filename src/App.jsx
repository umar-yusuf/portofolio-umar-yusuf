import { CheckCircle2, Info, SlidersHorizontal, XCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Certifications from './components/Certifications';
import Experience from './components/Experience';
import Portfolio from './components/Portfolio';
import Education from './components/Education';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminPanel from './components/admin/AdminPanel';
import { useSiteConfig } from './context/SiteConfigContext';
import { useTheme } from './hooks/useTheme';

const SECTION_COMPONENTS = {
  hero: Hero,
  about: About,
  certifications: Certifications,
  experience: Experience,
  portfolio: Portfolio,
  education: Education,
  skills: Skills,
  contact: Contact,
};

function ToastNotification({ toast }) {
  if (!toast) return null;

  const styles =
    toast.type === 'error'
      ? 'border-rose-500/30 bg-rose-950 text-rose-100'
      : toast.type === 'info'
      ? 'border-slate-600 bg-slate-900 text-slate-100'
      : 'border-emerald-500/30 bg-slate-900 text-emerald-200';

  const Icon =
    toast.type === 'error' ? XCircle : toast.type === 'info' ? Info : CheckCircle2;

  return (
    <div
      className="pointer-events-none fixed bottom-5 left-1/2 z-50 -translate-x-1/2 px-4"
      role="status"
      aria-live="polite"
    >
      <div
        className={`flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-sm font-medium shadow-2xl backdrop-blur-md ${styles}`}
      >
        <Icon className="h-4 w-4 shrink-0" />
        <span>{toast.message}</span>
      </div>
    </div>
  );
}

export default function App() {
  const { config, isAdminOpen, openAdmin, isAdminAuthenticated, toast } = useSiteConfig();
  const { theme, toggleTheme, applyThemeMode } = useTheme(config.theme?.defaultMode || 'light');

  const sectionOrder = config.theme?.sectionOrder || Object.keys(SECTION_COMPONENTS);
  const visibleSections = config.theme?.visibleSections || {};

  return (
    <>
      {isAdminOpen ? (
        <AdminPanel onApplyThemeMode={applyThemeMode} />
      ) : (
        <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
          <Navbar theme={theme} onToggleTheme={toggleTheme} />
          <main>
            {sectionOrder.map((sectionId) => {
              if (visibleSections[sectionId] === false) return null;
              const Component = SECTION_COMPONENTS[sectionId];
              return Component ? <Component key={sectionId} /> : null;
            })}
          </main>
          <Footer />

          {isAdminAuthenticated && (
            <button
              type="button"
              onClick={openAdmin}
              className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white shadow-elevated ring-1 ring-white/15 transition-all hover:-translate-y-0.5 hover:bg-brand-700 dark:bg-brand-500 dark:text-slate-950"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Kembali ke Admin
            </button>
          )}
        </div>
      )}

      <ToastNotification toast={toast} />
    </>
  );
}
