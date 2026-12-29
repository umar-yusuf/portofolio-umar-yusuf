export const ACCENT_PRESETS = {
  teal: {
    id: 'teal',
    label: 'Teal',
    swatch: '#0d9488',
    vars: {
      50: '240 253 250',
      100: '204 251 241',
      200: '153 246 228',
      300: '94 234 212',
      400: '45 212 191',
      500: '20 184 166',
      600: '13 148 136',
      700: '15 118 110',
      800: '17 94 89',
      900: '19 78 74',
      950: '4 47 46',
    },
  },
  blue: {
    id: 'blue',
    label: 'Biru',
    swatch: '#2563eb',
    vars: {
      50: '239 246 255',
      100: '219 234 254',
      200: '191 219 254',
      300: '147 197 253',
      400: '96 165 250',
      500: '59 130 246',
      600: '37 99 235',
      700: '29 78 216',
      800: '30 64 175',
      900: '30 58 138',
      950: '23 37 84',
    },
  },
  indigo: {
    id: 'indigo',
    label: 'Indigo',
    swatch: '#4f46e5',
    vars: {
      50: '238 242 255',
      100: '224 231 255',
      200: '199 210 254',
      300: '165 180 252',
      400: '129 140 248',
      500: '99 102 241',
      600: '79 70 229',
      700: '67 56 202',
      800: '55 48 163',
      900: '49 46 129',
      950: '30 27 75',
    },
  },
  emerald: {
    id: 'emerald',
    label: 'Emerald',
    swatch: '#059669',
    vars: {
      50: '236 253 245',
      100: '209 250 229',
      200: '167 243 208',
      300: '110 231 183',
      400: '52 211 153',
      500: '16 185 129',
      600: '5 150 105',
      700: '4 120 87',
      800: '6 95 70',
      900: '6 78 59',
      950: '2 44 34',
    },
  },
  amber: {
    id: 'amber',
    label: 'Amber',
    swatch: '#d97706',
    vars: {
      50: '255 251 235',
      100: '254 243 199',
      200: '253 230 138',
      300: '252 211 77',
      400: '251 191 36',
      500: '245 158 11',
      600: '217 119 6',
      700: '180 83 9',
      800: '146 64 14',
      900: '120 53 15',
      950: '69 26 3',
    },
  },
  rose: {
    id: 'rose',
    label: 'Rose',
    swatch: '#e11d48',
    vars: {
      50: '255 241 242',
      100: '255 228 230',
      200: '254 205 211',
      300: '253 164 175',
      400: '251 113 133',
      500: '244 63 94',
      600: '225 29 72',
      700: '190 18 60',
      800: '159 18 57',
      900: '136 19 55',
      950: '76 5 25',
    },
  },
  cyan: {
    id: 'cyan',
    label: 'Cyan',
    swatch: '#0891b2',
    vars: {
      50: '236 254 255',
      100: '207 250 254',
      200: '165 243 252',
      300: '103 232 249',
      400: '34 211 238',
      500: '6 182 212',
      600: '8 145 178',
      700: '14 116 144',
      800: '21 94 117',
      900: '22 78 99',
      950: '8 51 68',
    },
  },
};

export const FONT_OPTIONS = [
  {
    id: 'Plus Jakarta Sans',
    label: 'Plus Jakarta Sans',
    description: 'Modern & Profesional (Bawaan)',
    href: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap',
  },
  {
    id: 'Inter',
    label: 'Inter',
    description: 'Bersih & Sangat Terbaca',
    href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap',
  },
  {
    id: 'DM Sans',
    label: 'DM Sans',
    description: 'Geometris & Minimalis',
    href: 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap',
  },
  {
    id: 'Poppins',
    label: 'Poppins',
    description: 'Ramah & Tegas',
    href: 'https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap',
  },
  {
    id: 'Outfit',
    label: 'Outfit',
    description: 'Kontemporer & Tajam',
    href: 'https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&display=swap',
  },
];

export const RADIUS_OPTIONS = [
  { id: 'sharp', label: 'Tajam', card: '0.5rem', panel: '0.375rem' },
  { id: 'rounded', label: 'Halus (Bawaan)', card: '1.5rem', panel: '1rem' },
  { id: 'soft', label: 'Ekstra Bulat', card: '2rem', panel: '1.25rem' },
];

export const CONTAINER_OPTIONS = [
  { id: '5xl', label: 'Ringkas', className: 'max-w-5xl' },
  { id: '6xl', label: 'Standar (Bawaan)', className: 'max-w-6xl' },
  { id: '7xl', label: 'Lebar', className: 'max-w-7xl' },
];

export const HERO_PATTERN_OPTIONS = [
  { id: 'dots', label: 'Dot Grid (Bawaan)' },
  { id: 'blueprint', label: 'Blueprint Grid' },
  { id: 'none', label: 'Polos' },
];

export const SECTION_LABELS = {
  hero: 'Hero & Foto Profil',
  about: 'Tentang Saya',
  certifications: 'Sertifikasi & Lisensi',
  experience: 'Pengalaman Kerja',
  portfolio: 'Portofolio Proyek',
  education: 'Pendidikan & Organisasi',
  skills: 'Keterampilan',
  contact: 'Kontak',
};

export function getContainerClass(containerWidth) {
  const found = CONTAINER_OPTIONS.find((item) => item.id === containerWidth);
  return found ? found.className : 'max-w-6xl';
}
