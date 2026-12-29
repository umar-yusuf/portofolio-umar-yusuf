export const DEFAULT_SITE_CONFIG = {
  theme: {
    accent: 'teal',
    font: 'Plus Jakarta Sans',
    radius: 'rounded',
    containerWidth: '6xl',
    heroPattern: 'dots',
    enable3DBackground: true,
    defaultMode: 'light',
    sectionOrder: [
      'hero',
      'about',
      'certifications',
      'experience',
      'portfolio',
      'education',
      'skills',
      'contact',
    ],
    visibleSections: {
      hero: true,
      about: true,
      certifications: true,
      experience: true,
      portfolio: true,
      education: true,
      skills: true,
      contact: true,
    },
  },
  admin: {
    passphrase: 'umar2026',
  },
  media: {
    favicon: '',
    navbarLogo: '',
    heroBackground: '',
    heroBgOpacity: 18,
    aboutBanner: '',
    certificationImage: '',
    certificationBg: '',
    contactBackground: '',
    contactBgOpacity: 22,
  },
  profile: {
    name: 'Umar Yusuf, S.Tr.T.',
    shortName: 'Umar Yusuf',
    monogram: 'UY',
    heroBadge: 'Tersertifikasi BNSP · Pembuatan Pemrograman Web',
    headline: 'IT Infrastructure, Network & ERP Support | Web Developer',
    location: 'Soppeng, Sulawesi Selatan',
    currentLocation: 'Sampit, Kalimantan Tengah',
    currentCompany: '',
    heroDescription:
      'Lulusan D4 Teknik Komputer dan Jaringan yang berfokus pada keandalan infrastruktur IT, jaringan komputer, dukungan sistem ERP, pengelolaan aset IT, serta pengembangan aplikasi web internal yang berdampak nyata bagi operasional perusahaan.',
    phoneDisplay: '085137164464',
    phoneInternational: '6285137164464',
    email: 'umaryusufra@gmail.com',
    instagramUrl: '',
    linkedinUrl: '',
    whatsappMessage:
      'Halo Umar Yusuf, saya melihat portofolio Anda dan ingin berdiskusi lebih lanjut.',
    emailSubject: 'Diskusi / Kolaborasi - Portofolio',
    profileImage: '/images/profile-umar.jpg',
    summary:
      'Lulusan D4 Teknik Komputer dan Jaringan dengan keahlian di bidang infrastruktur IT, instalasi dan manajemen jaringan, pemeliharaan hardware dan software, serta troubleshooting cepat. Berpengalaman dalam implementasi dan dukungan sistem ERP, pengelolaan aset IT, pengembangan sistem internal, serta IT Support di lingkungan industri maupun korporasi. Siap berkontribusi secara profesional sebagai Staff IT.',
    heroHighlights: [
      { label: 'Lulusan PNUP · IPK 3.59', value: 'D4 TKJ' },
      { label: 'IT, Network, ERP & Web', value: 'Fokus Utama' },
      { label: 'Pemrograman Web', value: 'BNSP' },
    ],
  },
  aboutSection: {
    eyebrow: 'Tentang Saya',
    title: 'Profil Profesional',
    showCertification: true,
  },
  certificationsSection: {
    eyebrow: 'Sertifikasi & Lisensi',
    title: 'Sertifikasi Kompetensi',
    subtitle: 'Daftar sertifikasi resmi dan lisensi profesional yang telah diraih.',
  },
  certifications: [
    {
      id: 'bnsp-web-2024',
      badge: 'Sertifikasi Kompetensi BNSP',
      title: 'Pembuatan Pemrograman Web',
      field: 'Bidang Pekerjaan Programmer Komputer',
      organization: 'Badan Nasional Sertifikasi Profesi (BNSP)',
      issuer: 'LSP Politeknik Negeri Ujung Pandang',
      issuedDate: '24 Desember 2024',
      validity: 'Berlaku 3 tahun',
      yearShort: '2024',
      credentialId: '',
      credentialUrl: '',
      image: '',
      featured: true,
    },
  ],
  certification: {
    badge: 'Sertifikasi Kompetensi BNSP',
    title: 'Pembuatan Pemrograman Web',
    field: 'Bidang Pekerjaan Programmer Komputer',
    organization: 'Badan Nasional Sertifikasi Profesi (BNSP)',
    issuer: 'LSP Politeknik Negeri Ujung Pandang',
    issuedDate: '24 Desember 2024',
    validity: 'Berlaku 3 tahun',
    yearShort: '2024',
  },
  aboutPillars: [
    {
      icon: 'network',
      title: 'Infrastruktur & Jaringan',
      description:
        'Instalasi, migrasi router MikroTik, VLAN, monitoring LAN/WiFi, evaluasi ISP, server, dan integrasi CCTV IP Camera.',
    },
    {
      icon: 'database',
      title: 'Dukungan ERP & Aset IT',
      description:
        'Pendampingan pengguna first-level support, pemahaman alur modul ERP, stock opname berbasis web, dan pemeliharaan sesuai SLA.',
    },
    {
      icon: 'code',
      title: 'Pengembangan Sistem Web',
      description:
        'Pembuatan aplikasi internal perusahaan seperti sistem penilaian KPI 360°, dashboard kinerja pembangkit, dan SPK berbasis web.',
    },
    {
      icon: 'palette',
      title: 'Media & Dokumentasi',
      description:
        'Desain grafis publikasi perusahaan, flyer kegiatan & CSR, produksi video dokumenter, serta desain seragam dengan CorelDRAW.',
    },
  ],
  experienceSection: {
    eyebrow: 'Pengalaman Kerja',
    title: 'Perjalanan Karier',
    subtitle: 'Diurutkan dari pengalaman terbaru hingga magang',
  },
  experiences: [
    {
      id: 'dwi-mitra-adiusaha',
      role: 'Pelaksana IT Region',
      company: 'PT Dwi Mitra Adiusaha',
      logo: '',
      industry: 'Perkebunan Kelapa Sawit',
      website: '',
      companyProfile: '',
      companyImages: [],
      achievements: [],
      placement: '',
      location: 'Sampit, Kalimantan Tengah',
      period: 'Oktober 2026 – Sekarang',
      isCurrent: true,
      highlights: [
        {
          label: 'Implementasi & Dukungan ERP',
          detail:
            'Mendorong digitalisasi proses kerja industri perkebunan kelapa sawit di Region Sampit melalui pendampingan pengguna (first-level support), pemahaman alur modul sistem ERP, eskalasi kendala teknis, serta penjagaan kerahasiaan data ERP.',
        },
        {
          label: 'Manajemen Jaringan & Infrastruktur',
          detail:
            'Memantau kestabilan jaringan LAN, WiFi, dan koneksi internet di seluruh unit kerja, berkoordinasi dengan ISP saat terjadi gangguan, serta melaksanakan pemasangan dan dokumentasi topologi infrastruktur IT baru.',
        },
        {
          label: 'IT Support & Maintenance Perangkat',
          detail:
            'Menangani troubleshooting langsung pada perangkat end-user (PC, laptop, printer) serta menjalankan jadwal maintenance rutin dan pencatatan log perbaikan sesuai standar SLA.',
        },
        {
          label: 'Manajemen Aset IT & Pelaporan',
          detail:
            'Melakukan pendataan, pembaruan mutasi, pelabelan penanggung jawab, dan stock opname berkala aset IT Region Sampit berbasis website.',
        },
      ],
    },
    {
      id: 'reka-solusi-arthamedia',
      role: 'Staff IT Site (Outsourcing)',
      company: 'PT Reka Solusi Arthamedia',
      logo: '',
      industry: 'Pembangkit Listrik (PLTU) & Layanan IT',
      website: '',
      companyProfile: '',
      companyImages: [],
      achievements: [
        {
          title: 'Optimalisasi Layanan Internet & Efisiensi Biaya ISP',
          year: '2025 – 2026',
          description:
            'Meningkatkan kualitas jaringan Site PLTU Mamuju dari 30 Mbps menjadi 100 Mbps Dedicated sekaligus menghasilkan efisiensi biaya operasional sebesar Rp10 juta per bulan.',
        },
        {
          title: 'Implementasi Resmi Sistem RESPEK (KPI & 360° Feedback)',
          year: 'Februari 2026',
          description:
            'Mengembangkan dan meluncurkan sistem informasi penilaian perilaku karyawan & KPI internal yang digunakan secara resmi sejak Februari 2026.',
        },
      ],
      placement: 'PT Rekind Daya Mamuju (Site PLTU Mamuju)',
      location: 'Mamuju, Sulawesi Barat',
      period: 'Mei 2025 – Oktober 2026',
      isCurrent: false,
      highlights: [
        {
          label: 'IT Support & Pemeliharaan Sistem',
          detail:
            'Melakukan instalasi, perawatan berkala, dan troubleshooting hardware maupun software guna menjaga kelancaran operasional harian seluruh karyawan di lingkungan pembangkit listrik.',
        },
        {
          label: 'Administrasi Jaringan, Server & Keamanan',
          detail:
            'Mengelola jaringan lokal (LAN), server, serta sistem keamanan IP Camera CCTV untuk memastikan stabilitas konektivitas dan pemantauan operasional antar unit kerja tetap optimal.',
        },
        {
          label: 'Manajemen Aset IT',
          detail:
            'Melakukan inventarisasi, pelabelan, pemantauan kondisi perangkat, serta pencatatan mutasi dan pemeliharaan aset IT di lingkungan site.',
        },
        {
          label: 'Pengembangan Sistem Internal & Digital',
          detail:
            'Mengembangkan dan mengimplementasikan aplikasi sistem internal perusahaan untuk efisiensi alur kerja site serta mengelola publikasi media sosial resmi perusahaan.',
        },
      ],
    },
    {
      id: 'sena-barokah-abadi',
      role: 'Skul.id Specialist (Outsourcing)',
      company: 'PT Sena Barokah Abadi',
      logo: '',
      industry: 'Telekomunikasi & Platform Pendidikan Digital',
      website: '',
      companyProfile: '',
      companyImages: [],
      achievements: [],
      placement: 'PT Telekomunikasi Seluler',
      location: 'Makassar, Sulawesi Selatan',
      period: 'November 2024 – Mei 2025',
      isCurrent: false,
      highlights: [
        {
          label: 'Implementasi & Onboarding Aplikasi',
          detail:
            'Melaksanakan penerapan dan aktivasi platform digital pendidikan Skul.id di berbagai sekolah mitra sesuai target proyek.',
        },
        {
          label: 'Pelatihan & Pendampingan Pengguna',
          detail:
            'Menyelenggarakan sosialisasi serta pelatihan teknis penggunaan fitur aplikasi kepada guru, operator sekolah, dan siswa.',
        },
        {
          label: 'Dukungan Teknis & Koordinasi Pengembang',
          detail:
            'Menangani troubleshooting kendala penggunaan di lapangan serta berkolaborasi langsung dengan tim pengembang terkait evaluasi dan perbaikan bug sistem.',
        },
      ],
    },
    {
      id: 'media-simak-berita',
      role: 'IT dan Sosial Media (Magang)',
      company: 'CV Media Simak Berita',
      logo: '',
      industry: 'Media & Portal Berita Digital',
      website: '',
      companyProfile: '',
      companyImages: [],
      achievements: [],
      placement: '',
      location: 'Makassar, Sulawesi Selatan',
      period: 'Oktober 2023 – Desember 2023',
      isCurrent: false,
      highlights: [
        {
          label: 'Pemeliharaan Infrastruktur IT',
          detail:
            'Mengelola dan merawat server, jaringan kantor, serta perangkat keras guna mendukung produktivitas harian tim redaksi dan editorial.',
        },
        {
          label: 'Operasional Web & Optimasi Sistem',
          detail:
            'Memastikan ketersediaan situs web dan aplikasi portal berita tetap aktif sekaligus melakukan optimasi kecepatan akses serta keamanan sistem.',
        },
        {
          label: 'Dukungan Teknis & Konten Digital',
          detail:
            'Memberikan bantuan teknis operasional kepada jurnalis serta mendukung pengelolaan distribusi konten pada kanal media sosial perusahaan.',
        },
      ],
    },
  ],
  portfolioSection: {
    eyebrow: 'Portofolio Proyek',
    title: 'Proyek & Karya Terpilih',
    subtitle:
      'Rangkuman 7 proyek infrastruktur IT, pengembangan aplikasi berbasis web, serta karya desain grafis & dokumentasi media sosial.',
  },
  projectCategories: ['Semua', 'Infrastruktur IT', 'Software Development', 'Media & Desain'],
  projects: [
    {
      id: 'isp-optimization',
      number: '01',
      title: 'Optimalisasi Layanan Internet & Evaluasi Vendor ISP',
      category: 'Infrastruktur IT',
      subCategory: 'Infrastruktur IT & Jaringan',
      icon: 'wifi',
      image: '/images/project-1-isp-optimization.jpg',
      imageHint: 'project-1-isp-optimization.jpg',
      context: 'PT Rekind Daya Mamuju (Site PLTU Mamuju)',
      summary:
        'Melakukan evaluasi vendor dan mengganti penyedia layanan internet yang sebelumnya digunakan lebih dari 5 tahun tanpa perubahan di PT Rekind Daya Mamuju (Site PLTU Mamuju). Hasilnya, kualitas jaringan meningkat dari 30 Mbps menjadi 100 Mbps Dedicated sekaligus menghasilkan efisiensi biaya operasional sebesar Rp10 juta per bulan.',
      metrics: ['30 → 100 Mbps Dedicated', 'Efisiensi Rp10 Juta / bln', 'Evaluasi Vendor >5 Thn'],
      details: [
        {
          label: 'Latar Belakang',
          text: 'Evaluasi menyeluruh terhadap penyedia layanan internet yang telah digunakan lebih dari 5 tahun tanpa pembaruan kualitas maupun harga.',
        },
        {
          label: 'Peningkatan Kapasitas',
          text: 'Migrasi koneksi dari 30 Mbps menjadi 100 Mbps Dedicated untuk mendukung stabilitas operasional harian Site PLTU Mamuju.',
        },
        {
          label: 'Dampak Finansial',
          text: 'Berhasil menghasilkan efisiensi biaya operasional internet sebesar Rp10 juta per bulan.',
        },
      ],
    },
    {
      id: 'mikrotik-core-router',
      number: '02',
      title: 'Upgrade Core Router ke MikroTik RouterBOARD',
      category: 'Infrastruktur IT',
      subCategory: 'Infrastruktur IT & Jaringan',
      icon: 'router',
      image: '/images/project-2-mikrotik-router.jpg',
      imageHint: 'project-2-mikrotik-router.jpg',
      context: 'Infrastruktur Jaringan Lokal Perusahaan',
      summary:
        'Melakukan migrasi dan konfigurasi ulang perangkat core router perusahaan dari perangkat lama TP-Link ke MikroTik RouterOS (pengelolaan interface, VLAN, tunnel, dan monitoring trafik) guna meningkatkan stabilitas, keamanan, dan keandalan jaringan lokal.',
      metrics: ['TP-Link → MikroTik RouterOS', 'VLAN & Tunnel', 'Monitoring Trafik'],
      details: [
        {
          label: 'Migrasi Perangkat',
          text: 'Pergantian dan konfigurasi ulang core router perusahaan dari perangkat lama TP-Link menuju MikroTik RouterOS.',
        },
        {
          label: 'Arsitektur & Keamanan',
          text: 'Pengelolaan interface jaringan, segmentasi VLAN, konfigurasi tunnel, serta pemantauan trafik secara berkelanjutan.',
        },
        {
          label: 'Hasil Implementasi',
          text: 'Meningkatkan stabilitas, keamanan, dan keandalan koneksi jaringan lokal di seluruh unit kerja.',
        },
      ],
    },
    {
      id: 'cctv-ip-camera',
      number: '03',
      title: 'Setup & Integrasi Sistem CCTV IP Camera',
      category: 'Infrastruktur IT',
      subCategory: 'Infrastruktur IT & Keamanan',
      icon: 'cctv',
      image: '/images/project-3-cctv-ip.jpg',
      imageHint: 'project-3-cctv-ip.jpg',
      context: 'Area Operasional Site',
      summary:
        'Melaksanakan instalasi dan konfigurasi sistem keamanan CCTV IP Camera multi-titik untuk area operasional (gudang, ruang panel, dan kantor) dengan akses pemantauan terintegrasi pada perangkat desktop maupun mobile.',
      metrics: ['Multi-Titik Operasional', 'Gudang, Panel & Kantor', 'Desktop & Mobile'],
      details: [
        {
          label: 'Cakupan Area',
          text: 'Instalasi CCTV IP Camera multi-titik pada area strategis meliputi gudang, ruang panel, dan kantor.',
        },
        {
          label: 'Integrasi Pemantauan',
          text: 'Konfigurasi akses monitoring terintegrasi sehingga dapat dipantau secara langsung melalui perangkat desktop maupun mobile.',
        },
      ],
    },
    {
      id: 'respek-kpi',
      number: '04',
      title: 'RESPEK (Sistem Penilaian Kinerja 360° & KPI)',
      category: 'Software Development',
      subCategory: 'Software Development',
      icon: 'clipboardCheck',
      image: '/images/project-4-respek-kpi.jpg',
      imageHint: 'project-4-respek-kpi.jpg',
      context: 'PT Rekind Daya Mamuju · Live sejak Februari 2026',
      summary:
        'Mengembangkan sistem informasi penilaian perilaku karyawan berbasis 360° feedback untuk PT Rekind Daya Mamuju yang digunakan secara resmi sejak Februari 2026. Fitur mencakup dashboard admin (statistik per divisi/departemen/unit kerja), manajemen Master KPI & penugasan KPI individu/kolegial, input realisasi dengan bukti eviden, fitur approval/verifikasi atasan, serta monitoring keterlambatan pengisian.',
      metrics: ['360° Feedback & KPI', 'Live Februari 2026', 'Approval & Bukti Eviden'],
      details: [
        {
          label: 'Dashboard Admin',
          text: 'Menampilkan statistik penilaian per divisi, departemen, dan unit kerja secara terstruktur.',
        },
        {
          label: 'Manajemen Master KPI',
          text: 'Pengelolaan Master KPI beserta penugasan KPI individu maupun kolegial.',
        },
        {
          label: 'Realisasi & Verifikasi',
          text: 'Input realisasi capaian dilengkapi bukti eviden serta alur approval dan verifikasi oleh atasan.',
        },
        {
          label: 'Monitoring Kepatuhan',
          text: 'Fitur pemantauan keterlambatan pengisian untuk memastikan disiplin siklus evaluasi kinerja.',
        },
      ],
    },
    {
      id: 'dashboard-pltu-mamuju',
      number: '05',
      title: 'Dashboard Kinerja Pembangkit PLTU Mamuju 2x25 MW',
      category: 'Software Development',
      subCategory: 'Software Development',
      icon: 'gauge',
      image: '/images/project-5-dashboard-pltu.jpg',
      imageHint: 'project-5-dashboard-pltu.jpg',
      context: 'Operasional PLTU Mamuju 2x25 MW',
      summary:
        'Mengembangkan dashboard web untuk menampilkan statistik operasional pembangkit secara visual dan terkini, meliputi halaman Kinerja Unit (Gross Load, Net Load, EAF, EFOR, CF, SFC), Fuel & Ash Handling (stok batubara, status HSD, status alat berat), Water Treatment Plant (produksi dan pemakaian air demin & firefighting), serta Rekapitulasi Kinerja bulanan.',
      metrics: ['EAF · EFOR · CF · SFC', 'Fuel & Ash Handling', 'Water Treatment Plant'],
      details: [
        {
          label: 'Kinerja Unit',
          text: 'Visualisasi indikator utama pembangkit meliputi Gross Load, Net Load, EAF, EFOR, CF, dan SFC.',
        },
        {
          label: 'Fuel & Ash Handling',
          text: 'Pemantauan stok batubara, status HSD, dan kondisi operasional alat berat.',
        },
        {
          label: 'Water Treatment Plant',
          text: 'Ringkasan produksi serta pemakaian air demin dan kebutuhan firefighting.',
        },
        {
          label: 'Rekapitulasi Bulanan',
          text: 'Halaman rekapitulasi kinerja bulanan untuk mempermudah evaluasi operasional.',
        },
      ],
    },
    {
      id: 'spk-saw',
      number: '06',
      title: 'Sistem Pendukung Keputusan Pemilihan Karyawan Terbaik (SAW)',
      category: 'Software Development',
      subCategory: 'Software Development (Skripsi)',
      icon: 'award',
      image: '/images/project-6-spk-saw.jpg',
      imageHint: 'project-6-spk-saw.jpg',
      context: 'Skripsi D4 TKJ · Studi Kasus: PT Makassar Tene',
      summary:
        'Merancang dan membangun aplikasi sistem pendukung keputusan berbasis metode Simple Additive Weighting (SAW) dengan studi kasus pada PT Makassar Tene.',
      metrics: ['Metode SAW', 'PT Makassar Tene', 'Skripsi D4 TKJ'],
      details: [
        {
          label: 'Metode Pengambilan Keputusan',
          text: 'Menerapkan algoritma Simple Additive Weighting (SAW) untuk proses pembobotan kriteria dan perankingan kandidat karyawan secara objektif.',
        },
        {
          label: 'Studi Kasus Nyata',
          text: 'Dirancang dan diuji menggunakan studi kasus pada PT Makassar Tene sebagai tugas akhir Diploma IV Teknik Komputer dan Jaringan.',
        },
      ],
    },
    {
      id: 'media-desain-dokumentasi',
      number: '07',
      title: 'Publikasi Digital, Video Dokumenter & Desain Seragam Perusahaan',
      category: 'Media & Desain',
      subCategory: 'Media Sosial, Desain Grafis & Dokumentasi',
      icon: 'film',
      image: '/images/project-7-media-desain.jpg',
      imageHint: 'project-7-media-desain.jpg',
      context: 'PLTU Mamuju / PT Rekind Daya Mamuju',
      summary:
        'Rangkaian karya desain grafis publikasi kegiatan, produksi video dokumenter resmi, serta desain apparel dan seragam internal untuk kebutuhan PLTU Mamuju / PT Rekind Daya Mamuju.',
      metrics: ['Flyer & Konten CSR', 'Video Dokumenter', 'Desain CorelDRAW'],
      details: [
        {
          label: 'Flyer & Konten Visual',
          text: 'Mendesain flyer kegiatan perusahaan dan peringatan hari besar (Selamat Hari Raya Idul Adha, HUT ke-13 PT Rekind Daya Mamuju, Bulan K3 Nasional 2026, serta highlight kegiatan CSR).',
        },
        {
          label: 'Produksi Video Dokumenter',
          text: 'Membuat dan mengedit video dokumentasi kegiatan perusahaan seperti Video Emergency Drill, Upacara Kemerdekaan 17 Agustus, dan Video HUT ke-13 Perusahaan.',
        },
        {
          label: 'Desain Apparel/Seragam',
          text: 'Mendesain jersey olahraga, seragam training, dan kaos polo perusahaan menggunakan CorelDRAW untuk kebutuhan internal PLTU Mamuju / PT Rekind Daya Mamuju.',
        },
      ],
    },
  ],
  educationSection: {
    eyebrow: 'Pendidikan & Organisasi',
    title: 'Latar Akademik & Kepemimpinan',
  },
  education: {
    institution: 'Politeknik Negeri Ujung Pandang',
    logo: '',
    degree: 'Diploma IV Teknik Komputer dan Jaringan',
    period: '2020 – 2024',
    location: 'Makassar, Sulawesi Selatan',
    gpa: '3.59 / 4.00',
    predicate: 'Sangat Memuaskan',
    thesisTitle:
      'Sistem Pendukung Keputusan Pemilihan Karyawan Terbaik Menggunakan Metode Simple Additive Weighting (Studi Kasus: PT Makassar Tene).',
  },
  organizations: [
    {
      role: 'Ketua',
      organization: 'Dewan Mahasiswa (DEMA KMPNUP)',
      period: '2023 – 2024',
      logo: '',
    },
    {
      role: 'Menteri Komunikasi dan Informasi',
      organization: 'Badan Eksekutif Mahasiswa (BEM KMPNUP)',
      period: '2022 – 2023',
      logo: '',
    },
    {
      role: 'Ketua Umum',
      organization: 'Ikatan Mahasiswa Soppeng (IMS PNUP)',
      period: '2022 – 2023',
      logo: '',
    },
    {
      role: 'Anggota Divisi Kesekretariatan',
      organization: 'Unit Kegiatan Mahasiswa Wirausaha (UKM Wirausaha PNUP)',
      period: '2022 – 2023',
      logo: '',
    },
    {
      role: 'Anggota Departemen Dana dan Logistik',
      organization: 'Himpunan Mahasiswa Elektro (HME-PNUP)',
      period: '2021 – 2022',
      logo: '',
    },
  ],
  skillsSection: {
    eyebrow: 'Keterampilan',
    title: 'Kompetensi Teknis & Non-Teknis',
  },
  skills: {
    technicalSubtitle: 'Infrastruktur, Jaringan, Software & Media',
    technical: [
      'Software',
      'Hardware',
      'Networking',
      'Web Development',
      'Administrasi Sistem',
      'Manajemen Infrastruktur IT',
      'Dukungan ERP',
      'Manajemen Aset IT',
      'Desain Grafis',
      'Editing Video',
      'Administrasi Pengelolaan Dokumen',
      'Pengelolaan Data',
    ],
    nonTechnicalSubtitle: 'Komunikasi, Kepemimpinan & Kolaborasi',
    nonTechnical: [
      'Copywriting',
      'Kepemimpinan',
      'Public Speaking',
      'Manajemen Waktu',
      'Pemecahan Masalah',
      'Kemampuan Adaptasi',
      'Kerja Sama Tim',
      'Negosiasi',
    ],
  },
  contactSection: {
    eyebrow: 'Kontak',
    title: 'Mari Terhubung & Berkolaborasi',
    description:
      'Tertarik berdiskusi mengenai kebutuhan infrastruktur IT, dukungan jaringan & ERP, atau pengembangan sistem berbasis web? Jangan ragu untuk menghubungi saya melalui WhatsApp maupun email.',
    whatsappButtonLabel: 'Kirim Pesan WhatsApp',
    emailButtonLabel: 'Kirim Email',
  },
  footer: {
    copyrightText: 'All rights reserved.',
  },
};

export function buildWhatsappUrl(profile) {
  const digits = String(profile.phoneInternational || profile.phoneDisplay || '').replace(/\D/g, '');
  const normalized = digits.startsWith('0') ? `62${digits.slice(1)}` : digits;
  const text = encodeURIComponent(profile.whatsappMessage || '');
  return `https://wa.me/${normalized}${text ? `?text=${text}` : ''}`;
}

export function buildMailtoUrl(profile) {
  const email = profile.email || '';
  const subject = encodeURIComponent(profile.emailSubject || '');
  return `mailto:${email}${subject ? `?subject=${subject}` : ''}`;
}

export function generatePortfolioDataSource(config) {
  return `export const DEFAULT_SITE_CONFIG = ${JSON.stringify(config, null, 2)};

export ${buildWhatsappUrl.toString()}

export ${buildMailtoUrl.toString()}

export ${generatePortfolioDataSource.toString()}
`;
}
