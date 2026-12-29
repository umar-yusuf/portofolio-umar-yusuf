import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { DEFAULT_SITE_CONFIG } from '../data/portfolioData';
import { ACCENT_PRESETS, FONT_OPTIONS, RADIUS_OPTIONS } from '../data/themePresets';
import {
  ADMIN_EMAIL,
  FIRESTORE_SAFE_LIMIT_BYTES,
  estimateJsonBytes,
  isFirebaseConfigured,
  loginAdminWithFirebase,
  logoutAdminFromFirebase,
  sanitizeConfigForCloud,
  saveRemoteConfig,
  subscribeAdminAuth,
  subscribeRemoteConfig,
} from '../lib/firebase';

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

  // Backward-compatible migration: legacy singular `certification` -> `certifications` array
  const hasSavedCertsArray =
    overrides && Array.isArray(overrides.certifications) && overrides.certifications.length > 0;
  if (!hasSavedCertsArray && overrides?.certification?.title) {
    const legacy = overrides.certification;
    result.certifications = [
      {
        id: 'legacy-cert-1',
        badge: legacy.badge || 'Sertifikasi',
        title: legacy.title || '',
        field: legacy.field || '',
        organization: legacy.organization || '',
        issuer: legacy.issuer || '',
        issuedDate: legacy.issuedDate || '',
        validity: legacy.validity || '',
        yearShort: legacy.yearShort || '',
        credentialId: legacy.credentialId || '',
        credentialUrl: legacy.credentialUrl || '',
        image: overrides?.media?.certificationImage || legacy.image || '',
        featured: true,
      },
    ];
  } else if (
    Array.isArray(result.certifications) &&
    result.certifications.length > 0 &&
    !result.certifications[0].image &&
    result.media?.certificationImage
  ) {
    result.certifications[0].image = result.media.certificationImage;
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

function persistLocalCache(cfg) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));
  } catch {
    // ignore storage quota errors on local cache when cloud sync is active
  }
}

const SiteConfigContext = createContext(null);

export function SiteConfigProvider({ children }) {
  const [savedConfig, setSavedConfig] = useState(loadSavedConfig);
  const [config, setConfig] = useState(() => deepClone(savedConfig));
  const [isAdminOpen, setIsAdminOpen] = useState(() =>
    typeof window !== 'undefined' ? window.location.hash === '#admin' : false
  );
  const [authReady, setAuthReady] = useState(!isFirebaseConfigured);
  const [adminUser, setAdminUser] = useState(null);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() => {
    if (isFirebaseConfigured) return false;
    try {
      return sessionStorage.getItem('umar_admin_auth') === 'true';
    } catch {
      return false;
    }
  });
  const [cloudStatus, setCloudStatus] = useState(isFirebaseConfigured ? 'syncing' : 'local');
  const [cloudError, setCloudError] = useState('');
  const [lastSyncedAt, setLastSyncedAt] = useState(null);
  const [remoteDocExists, setRemoteDocExists] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [toast, setToast] = useState(null);

  const hasUnsavedRef = useRef(false);
  const hasUnsavedChanges = useMemo(
    () => JSON.stringify(config) !== JSON.stringify(savedConfig),
    [config, savedConfig]
  );
  useEffect(() => {
    hasUnsavedRef.current = hasUnsavedChanges;
  }, [hasUnsavedChanges]);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3800);
    return () => clearTimeout(timer);
  }, [toast]);

  // 1. Real-time sync with Firebase Firestore (/portfolio/main) across all devices
  useEffect(() => {
    if (!isFirebaseConfigured) {
      setCloudStatus('local');
      return undefined;
    }

    setCloudStatus('syncing');
    const unsubscribe = subscribeRemoteConfig(
      (remote, meta) => {
        if (meta?.empty || !remote) {
          setRemoteDocExists(false);
          setCloudStatus('empty');
          setCloudError('');
          return;
        }

        const { updatedAt, ...remoteContent } = remote;
        const merged = mergeWithDefaults(DEFAULT_SITE_CONFIG, remoteContent);
        // Never keep any remote admin.passphrase field
        if (merged.admin) delete merged.admin.passphrase;

        setRemoteDocExists(true);
        setCloudStatus('synced');
        setCloudError('');
        setLastSyncedAt(updatedAt || new Date().toISOString());
        setSavedConfig(merged);
        persistLocalCache(merged);

        // Only overwrite the editor draft if user has no unsaved edits in progress
        if (!hasUnsavedRef.current) {
          setConfig(deepClone(merged));
        }
      },
      (err) => {
        console.error('Gagal sinkronisasi Firestore:', err);
        setCloudStatus('error');
        setCloudError(
          err?.code === 'permission-denied'
            ? 'Akses baca Firestore ditolak. Periksa Firestore Rules untuk /portfolio/main.'
            : err?.message || 'Tidak dapat terhubung ke Firebase Firestore.'
        );
      }
    );

    return () => unsubscribe();
  }, []);

  // 2. Track Firebase Auth session
  useEffect(() => {
    if (!isFirebaseConfigured) {
      setAuthReady(true);
      return undefined;
    }

    const unsubscribe = subscribeAdminAuth((user) => {
      setAdminUser(user);
      setIsAdminAuthenticated(Boolean(user));
      setAuthReady(true);
    });

    return () => unsubscribe();
  }, []);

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
        : customFavicon.startsWith('data:image/svg')
        ? 'image/svg+xml'
        : customFavicon.startsWith('data:image/webp')
        ? 'image/webp'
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

  // Sync localStorage cache across same-device browser tabs
  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key !== STORAGE_KEY || isFirebaseConfigured) return;
      const latest = loadSavedConfig();
      setSavedConfig(latest);
      if (!hasUnsavedRef.current) {
        setConfig(deepClone(latest));
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const saveConfig = useCallback(
    async (overrideConfig) => {
      const next = overrideConfig ? deepClone(overrideConfig) : deepClone(config);
      setIsSaving(true);

      if (isFirebaseConfigured) {
        try {
          const updatedAt = await saveRemoteConfig(next);
          persistLocalCache(next);
          setSavedConfig(next);
          setConfig(deepClone(next));
          setRemoteDocExists(true);
          setCloudStatus('synced');
          setCloudError('');
          setLastSyncedAt(updatedAt);
          showToast('Tersimpan online & langsung sinkron ke semua perangkat!');
          return true;
        } catch (error) {
          console.error('Gagal menyimpan ke Firestore:', error);
          setCloudStatus('error');
          if (error?.code === 'permission-denied') {
            showToast('Sesi login admin berakhir atau ditolak Firestore Rules. Silakan login ulang.', 'error');
          } else if (error?.code === 'payload-too-large' || error?.code === 'resource-exhausted') {
            showToast(error.message || 'Ukuran gambar/data melebihi batas 1 MB Firestore.', 'error');
          } else {
            showToast(`Gagal menyimpan ke cloud: ${error?.message || 'periksa koneksi internet.'}`, 'error');
          }
          return false;
        } finally {
          setIsSaving(false);
        }
      }

      // Offline / local fallback when VITE_FIREBASE_* env vars are not set
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        setSavedConfig(next);
        setConfig(deepClone(next));
        showToast('Tersimpan lokal (mode offline — Firebase belum dikonfigurasi).', 'info');
        return true;
      } catch (error) {
        showToast(
          error?.name === 'QuotaExceededError'
            ? 'Penyimpanan browser penuh. Gunakan gambar lebih kecil atau path /images/.'
            : 'Gagal menyimpan perubahan ke browser.',
          'error'
        );
        return false;
      } finally {
        setIsSaving(false);
      }
    },
    [config, showToast]
  );

  const discardChanges = useCallback(() => {
    setConfig(deepClone(savedConfig));
    showToast('Perubahan belum disimpan dibatalkan.', 'info');
  }, [savedConfig, showToast]);

  const resetToDefault = useCallback(async () => {
    const fresh = deepClone(DEFAULT_SITE_CONFIG);
    if (isFirebaseConfigured && isAdminAuthenticated) {
      const ok = await saveConfig(fresh);
      if (ok) {
        showToast('Tampilan & data di semua perangkat dikembalikan ke bawaan awal.', 'info');
      }
      return ok;
    }

    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setSavedConfig(fresh);
    setConfig(deepClone(fresh));
    showToast('Tampilan & data dikembalikan ke bawaan awal.', 'info');
    return true;
  }, [isAdminAuthenticated, saveConfig, showToast]);

  const importConfigJson = useCallback(
    async (parsed) => {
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
    async (emailOrPassword, maybePassword) => {
      // Support both (email, password) and legacy (password) signatures
      const email = maybePassword !== undefined ? emailOrPassword : ADMIN_EMAIL;
      const password = maybePassword !== undefined ? maybePassword : emailOrPassword;

      if (isFirebaseConfigured) {
        const result = await loginAdminWithFirebase(email, password);
        if (result.ok) {
          setIsAdminAuthenticated(true);
        }
        return result;
      }

      const expected = config.admin?.passphrase || DEFAULT_SITE_CONFIG.admin.passphrase;
      if (password === expected) {
        setIsAdminAuthenticated(true);
        try {
          sessionStorage.setItem('umar_admin_auth', 'true');
        } catch {
          // ignore
        }
        return { ok: true, error: '' };
      }
      return { ok: false, error: 'Kata sandi lokal salah.' };
    },
    [config.admin?.passphrase]
  );

  const logoutAdmin = useCallback(async () => {
    if (isFirebaseConfigured) {
      await logoutAdminFromFirebase();
    } else {
      try {
        sessionStorage.removeItem('umar_admin_auth');
      } catch {
        // ignore
      }
    }
    setAdminUser(null);
    setIsAdminAuthenticated(false);
  }, []);

  const storageSizeBytes = useMemo(
    () => estimateJsonBytes(isFirebaseConfigured ? sanitizeConfigForCloud(config) : config),
    [config]
  );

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
    authReady,
    adminUser,
    adminEmail: ADMIN_EMAIL,
    isAdminAuthenticated,
    authenticateAdmin,
    logoutAdmin,
    isFirebaseEnabled: isFirebaseConfigured,
    cloudStatus,
    cloudError,
    lastSyncedAt,
    remoteDocExists,
    isSaving,
    storageLimitBytes: isFirebaseConfigured ? FIRESTORE_SAFE_LIMIT_BYTES : 4.5 * 1024 * 1024,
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
