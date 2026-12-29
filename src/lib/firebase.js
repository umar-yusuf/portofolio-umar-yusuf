import { initializeApp, getApps } from 'firebase/app';
import { getFirestore, doc, getDoc, setDoc, onSnapshot } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Batas aman Firestore 1 MiB (1,048,576 bytes) per dokumen, sisakan ruang untuk metadata
export const FIRESTORE_SAFE_LIMIT_BYTES = 950 * 1024;

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
    firebaseConfig.projectId &&
    firebaseConfig.authDomain &&
    firebaseConfig.appId
);

const app = isFirebaseConfigured
  ? getApps().length > 0
    ? getApps()[0]
    : initializeApp(firebaseConfig)
  : null;

export const db = app ? getFirestore(app) : null;

const CONFIG_DOC_REF = db ? doc(db, 'portfolio', 'main') : null;

export function estimateJsonBytes(obj) {
  try {
    return new Blob([JSON.stringify(obj)]).size;
  } catch {
    return 0;
  }
}

export function sanitizeConfigForCloud(configObj) {
  const clone = JSON.parse(JSON.stringify(configObj || {}));
  // Jangan pernah simpan passphrase lokal ke Firestore publik
  delete clone.admin;
  return clone;
}

export async function fetchRemoteConfig() {
  if (!CONFIG_DOC_REF) return null;
  const snap = await getDoc(CONFIG_DOC_REF);
  return snap.exists() ? snap.data() : null;
}

export function subscribeRemoteConfig(onData, onError) {
  if (!CONFIG_DOC_REF) return () => {};
  return onSnapshot(
    CONFIG_DOC_REF,
    (snap) => {
      if (snap.exists()) {
        onData(snap.data(), { hasPendingWrites: snap.metadata.hasPendingWrites });
      } else {
        onData(null, { empty: true });
      }
    },
    (err) => {
      if (onError) onError(err);
    }
  );
}

export async function saveRemoteConfig(configObj) {
  if (!CONFIG_DOC_REF) {
    throw new Error('Firebase belum dikonfigurasi pada environment build ini.');
  }

  const cleanConfig = sanitizeConfigForCloud(configObj);
  const payload = {
    ...cleanConfig,
    updatedAt: new Date().toISOString(),
  };

  const payloadBytes = estimateJsonBytes(payload);
  if (payloadBytes > FIRESTORE_SAFE_LIMIT_BYTES) {
    const sizeKb = Math.round(payloadBytes / 1024);
    const limitKb = Math.round(FIRESTORE_SAFE_LIMIT_BYTES / 1024);
    const error = new Error(
      `Ukuran total data (${sizeKb} KB) melebihi batas sinkronisasi cloud (${limitKb} KB). Kurangi beberapa gambar unggahan atau pakai path /images/ di GitHub.`
    );
    error.code = 'payload-too-large';
    throw error;
  }

  await setDoc(CONFIG_DOC_REF, payload);
  return payload.updatedAt;
}
