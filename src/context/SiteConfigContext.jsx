import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { DEFAULT_SITE_CONFIG } from '../data/portfolioData';
import { ACCENT_PRESETS, FONT_OPTIONS, RADIUS_OPTIONS } from '../data/themePresets';

const STORAGE_KEY = 'umar_portfolio_config_v1';

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function deepMerge(defaults, overrides) {
  if (!overrides || typeof overrides !== 'object') return deepClone(defaults);
  const result = deepClone(defaults);

  Object.keys(overrides).forEach((key) => {
    const val = overrides[key];
    if (
      val !== null &&
      typeof val === 'object' &&
      !Array.isArray(val) &&
      result[key] &&
      typeof result[key] === 'object' &&
      !Array.isArray(result[key])
    ) {
      result[key] = deepMerge(result[key], val);
    } else if (val !== undefined) {
      result[key] = val;
    }
  });

  return result;
}

function mergeWithDefaults(defaults, overrides) {
  const result = deepMerge(defaults, overrides);

  // Ensure sectionOrder always contains all known section IDs
  const knownSections = Array.isArray(defaults?.theme?.sectionOrder)
    ? defaults.theme.sectionOrder
    : [];
  if (knownSections.length > 0 && result.theme) {
    const currentOrder = Array.isArray(result.theme.sectionOrder)
      ? result.theme.sectionOrder.filter((id) => knownSections.includes(id))
      : [];
    const missing = knownSections.filter((id) => !currentOrder.includes(id));
    result.theme.sectionOrder = [...currentOrder, ...missing];
  }

  return result;
}

function loadSavedConfig() {
  if (typeof window === 'undefined') return deepClone(DEFAULT_SITE_CONFIG);
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return deepClone(DEFAULT_SITE_CONFIG);
    return mergeWithDefaults(DEFAULT_SITE_CONFIG, JSON.parse(raw));
  } catch {
    return deepClone(DEFAULT_SITE_CONFIG);
  }
}

function applyThemeToDocument(theme) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;

  const preset = ACCENT_PRESETS[theme?.accent] || ACCENT_PRESETS.teal;
  Object.entries(preset.vars).forEach(([shade, rgb]) => {
    root.style.setProperty(`--brand-${shade}`, rgb);
  });

  const radius = RADIUS_OPTIONS.find((r) => r.id === theme?.radius) || RADIUS_OPTIONS[1];
  root.style.setProperty('--radius-card', radius.card);
  root.style.setProperty('--radius-panel', radius.panel);

  const fontOption = FONT_OPTIONS.find((f) => f.id === theme?.font) || FONT_OPTIONS[0];
  root.style.setProperty('--font-sans', `"${fontOption.id}"`);

  const linkId = `dynamic-font-${fontOption.id.toLowerCase().replace(/\s+/g, '-')}`;
  if (!document.getElementById(linkId)) {
    const link = document.createElement('link');
    link.id = linkId;
    link.rel = 'stylesheet';
    link.href = fontOption.href;
    document.head.appendChild(link);
  }
}

const SiteConfigContext = createContext(null);

export function SiteConfigProvider({ children }) {
  const [savedConfig, setSavedConfig] = useState(loadSavedConfig);
  const [config, setConfig] = useState(() => deepClone(savedConfig));
  const [isAdminOpen, setIsAdminOpen] = useState(() =>
    typeof window !== 'undefined' ? window.location.hash === '#admin' : false
  );
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() => {
    try {
      return sessionStorage.getItem('umar_admin_auth') === 'true';
    } catch {
      return false;
    }
  });
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  // Apply CSS custom properties whenever theme config changes (live preview!)
  useEffect(() => {
    applyThemeToDocument(config.theme);
  }, [config.theme]);

  // Keep page title synced with profile
  useEffect(() => {
    if (config.profile?.name && config.profile?.headline) {
      document.title = `${config.profile.name} — ${config.profile.headline}`;
    }
  }, [config.profile?.name, config.profile?.headline]);

  // Keep dynamic favicon synced with media.favicon
  useEffect(() => {
    if (typeof document === 'undefined') return;
    let link = document.querySelector("link[rel='icon']");
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    const customFavicon = config.media?.favicon;
    if (customFavicon) {
      link.type = customFavicon.startsWith('data:image/png')
        ? 'image/png'
        : customFavicon.startsWith('data:image/jpeg')
        ? 'image/jpeg'
        : 'image/x-icon';
      link.href = customFavicon;
    } else {
      link.type = 'image/svg+xml';
      link.href = '/favicon.svg';
    }
  }, [config.media?.favicon]);

  // Sync admin panel open/close with #admin hash
  useEffect(() => {
    const handleHashChange = () => {
      setIsAdminOpen(window.location.hash === '#admin');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Sync saved config across browser tabs
  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key !== STORAGE_KEY) return;
      const latest = loadSavedConfig();
      setSavedConfig(latest);
      setConfig(deepClone(latest));
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const hasUnsavedChanges = useMemo(
    () => JSON.stringify(config) !== JSON.stringify(savedConfig),
    [config, savedConfig]
  );

  const saveConfig = useCallback(
    (overrideConfig) => {
      const next = overrideConfig ? deepClone(overrideConfig) : deepClone(config);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        setSavedConfig(next);
        setConfig(deepClone(next));
        showToast('Perubahan berhasil disimpan di browser.');
        return true;
      } catch (error) {
        showToast(
          error?.name === 'QuotaExceededError'
            ? 'Penyimpanan browser penuh. Gunakan gambar lebih kecil atau path /images/.'
            : 'Gagal menyimpan perubahan ke browser.',
          'error'
        );
        return false;
      }
    },
    [config, showToast]
  );

  const discardChanges = useCallback(() => {
    setConfig(deepClone(savedConfig));
    showToast('Perubahan belum disimpan dibatalkan.', 'info');
  }, [savedConfig, showToast]);

  const resetToDefault = useCallback(() => {
    const fresh = deepClone(DEFAULT_SITE_CONFIG);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setSavedConfig(fresh);
    setConfig(deepClone(fresh));
    showToast('Tampilan & data dikembalikan ke bawaan awal.', 'info');
  }, [showToast]);

  const importConfigJson = useCallback(
    (parsed) => {
      const merged = mergeWithDefaults(DEFAULT_SITE_CONFIG, parsed);
      return saveConfig(merged);
    },
    [saveConfig]
  );

  const openAdmin = useCallback(() => {
    window.location.hash = 'admin';
    setIsAdminOpen(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const closeAdmin = useCallback(() => {
    if (window.location.hash === '#admin') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    setIsAdminOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const authenticateAdmin = useCallback(
    (passphrase) => {
      const expected = config.admin?.passphrase || DEFAULT_SITE_CONFIG.admin.passphrase;
      if (passphrase === expected) {
        setIsAdminAuthenticated(true);
        try {
          sessionStorage.setItem('umar_admin_auth', 'true');
        } catch {
          // ignore
        }
        return true;
      }
      return false;
    },
    [config.admin?.passphrase]
  );

  const logoutAdmin = useCallback(() => {
    setIsAdminAuthenticated(false);
    try {
      sessionStorage.removeItem('umar_admin_auth');
    } catch {
      // ignore
    }
  }, []);

  const storageSizeBytes = useMemo(() => {
    try {
      return new Blob([JSON.stringify(config)]).size;
    } catch {
      return 0;
    }
  }, [config]);

  const value = {
    config,
    setConfig,
    savedConfig,
    hasUnsavedChanges,
    saveConfig,
    discardChanges,
    resetToDefault,
    importConfigJson,
    isAdminOpen,
    openAdmin,
    closeAdmin,
    isAdminAuthenticated,
    authenticateAdmin,
    logoutAdmin,
    storageSizeBytes,
    toast,
    showToast,
  };

  return <SiteConfigContext.Provider value={value}>{children}</SiteConfigContext.Provider>;
}

export function useSiteConfig() {
  const ctx = useContext(SiteConfigContext);
  if (!ctx) {
    throw new Error('useSiteConfig must be used inside SiteConfigProvider');
  }
  return ctx;
}
