import {
  PORTFOLIO_ITEMS,
  type EducationItem,
  type ExperienceItem,
  type FilterCategory,
  type LegalItem,
  type PortfolioCategory,
  type PortfolioItem,
  type ServiceItem,
  type WorkflowStep,
} from './portfolio';

export type Lang = 'id' | 'en';

export interface LocalizedContent {
  metaTitle: string;
  nav: {
    links: { href: string; label: string }[];
    cta: string;
    openMenu: string;
    closeMenu: string;
    switchToLight: string;
    switchToDark: string;
    switchToLightTitle: string;
    switchToDarkTitle: string;
    mainNavLabel: string;
    mobileNavLabel: string;
    langGroupLabel: string;
  };
  hero: {
    kickerLeft: string;
    kickerRight: string;
    subtitle: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    printBtn: string;
    sceneHint: string;
    stats: { value: string; label: string }[];
  };
  about: {
    kicker: string;
    title: string;
    paragraphs: string[];
    skillTags: string[];
    principles: { id: 'clarity' | 'detail' | 'process'; title: string; desc: string }[];
  };
  apps: {
    kicker: string;
    note: string;
  };
  services: {
    kicker: string;
    title: string;
    lead: string;
    cta: string;
    items: ServiceItem[];
    otherOption: string;
  };
  portfolio: {
    kicker: string;
    title: string;
    lead: string;
    driveBtn: string;
    filterAriaLabel: string;
    searchPlaceholder: string;
    searchAriaLabel: string;
    clearSearchLabel: string;
    emptyPrefix: string;
    emptySuffix: string;
    resetFilter: string;
    previewCta: string;
    previewAriaPrefix: string;
    loadMore: string;
    showLess: string;
    showingPrefix: string;
    showingOf: string;
    showingSuffix: string;
    remainingSuffix: string;
    categoryLabels: Record<FilterCategory, string>;
    modal: {
      loading: string;
      loadingYoutube: string;
      closeLabel: string;
      client: string;
      type: string;
      year: string;
      description: string;
      openDrive: string;
      openYoutube: string;
      prev: string;
      next: string;
    };
  };
  workflow: {
    kicker: string;
    title: string;
    lead: string;
    steps: WorkflowStep[];
  };
  legality: {
    kicker: string;
    title: string;
    lead: string;
    copy: string;
    copied: string;
    items: LegalItem[];
    educationTitle: string;
    education: EducationItem[];
  };
  experience: {
    kicker: string;
    title: string;
    lead: string;
    items: ExperienceItem[];
    referenceNote: string;
  };
  contact: {
    kicker: string;
    title: string;
    lead: string;
    infoTitle: string;
    infoLead: string;
    providerNameLabel: string;
    whatsappLabel: string;
    emailLabel: string;
    locationLabel: string;
    locationValue: string;
    archiveLabel: string;
    archiveCta: string;
    formTitle: string;
    formLead: string;
    formAriaLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    serviceLabel: string;
    timelineLabel: string;
    timelinePlaceholder: string;
    descLabel: string;
    descPlaceholder: string;
    sendWa: string;
    sendEmail: string;
    copyBrief: string;
    briefCopied: string;
    copy: string;
    copied: string;
    briefGreeting: string;
    briefIntro: string;
    briefNotProvided: string;
    briefFlexible: string;
    briefFieldName: string;
    briefFieldService: string;
    briefFieldTimeline: string;
    briefFieldDesc: string;
    briefClosing: string;
    emailSubjectPrefix: string;
    emailFallbackClient: string;
  };
  whatsappFab: {
    label: string;
    ariaLabel: string;
    message: string;
  };
  footer: {
    copyright: string;
    driveLink: string;
    backToTop: string;
  };
}

export const COPY: Record<Lang, LocalizedContent> = {
  id: {
    metaTitle: 'Gelar Rizki Nugraha, S.Kom — Jasa Multimedia Kreatif & Portofolio',
    nav: {
      links: [
        { href: '#tentang', label: 'Tentang' },
        { href: '#layanan', label: 'Layanan' },
        { href: '#portofolio', label: 'Portofolio' },
        { href: '#legalitas', label: 'Legalitas' },
        { href: '#pengalaman', label: 'Pengalaman' },
      ],
      cta: 'Minta Penawaran',
      openMenu: 'Buka menu navigasi',
      closeMenu: 'Tutup menu navigasi',
      switchToLight: 'Aktifkan light mode',
      switchToDark: 'Aktifkan dark mode',
      switchToLightTitle: 'Ganti ke Light Mode',
      switchToDarkTitle: 'Ganti ke Dark Mode',
      mainNavLabel: 'Navigasi utama',
      mobileNavLabel: 'Navigasi mobile',
      langGroupLabel: 'Pilih bahasa',
    },
    hero: {
      kickerLeft: 'Tersertifikasi BNSP',
      kickerRight: 'Terdaftar INAPROC / LPSE',
      subtitle: 'Penyedia Jasa Multimedia Kreatif (Perorangan)',
      lead: 'Membantu instansi pemerintah, lembaga publik, dan korporat memproduksi identitas visual, video profil, dokumentasi resmi, serta aset digital yang komunikatif dan siap tayang.',
      primaryCta: 'Lihat Portofolio',
      secondaryCta: 'Folder Google Drive',
      printBtn: 'Cetak Profil',
      sceneHint: 'Geser untuk memutar, atau klik untuk sentuhan pena',
      stats: [
        { value: 'Sejak 2020', label: 'Pengalaman' },
        { value: 'BNSP Madya', label: 'Desainer Multimedia' },
        { value: 'NIB & INAPROC', label: 'Siap Pengadaan' },
        { value: '25+ Karya', label: 'Portofolio Terkurasi' },
      ],
    },
    about: {
      kicker: 'Profil Penyedia',
      title: 'Multimedia Kreatif yang Komunikatif',
      paragraphs: [
        'Halo! Saya Gelar Rizki Nugraha, lulusan Sistem Informasi yang berfokus pada multimedia kreatif untuk instansi pemerintah, lembaga publik, dan korporat. Saya membantu menerjemahkan kebutuhan komunikasi menjadi identitas visual, video profil, dokumentasi kegiatan, serta aset digital yang jelas pesannya dan siap digunakan.',
        'Pengalaman sebagai Multimedia Developer di Dinas Komunikasi dan Informatika Kabupaten Subang membentuk cara kerja saya: mengutamakan ketepatan detail, kejelasan pesan visual, dan kepatuhan administrasi dalam setiap proyek. Setiap keluaran disusun secara terukur mengikuti Kerangka Acuan Kerja (KAK), pedoman identitas lembaga, dan jadwal pelaksanaan yang disepakati — dari tahap konsep dan praproduksi, produksi dan penyuntingan, hingga finalisasi dan serah terima file master.',
        'Bagi saya, karya multimedia yang baik bukan hanya menarik dilihat, tetapi juga mudah dipahami audiens, tepat guna bagi pemberi tugas, dan tertib secara administrasi. Karena itu saya terus mengembangkan keterampilan di bidang desain, videografi, dan teknologi digital agar setiap proyek memberi dampak komunikasi yang nyata.',
      ],
      skillTags: [
        'Desain Grafis',
        'Identitas Visual',
        'Video Profil Instansi',
        'Editing Video',
        'Dokumentasi Kegiatan',
        'Fotografi',
        'Live Streaming',
        'UI/UX',
      ],
      principles: [
        {
          id: 'clarity',
          title: 'Pesan Jelas, Visual Kuat',
          desc: 'Setiap desain dan video dirancang agar pesan utamanya langsung tertangkap audiens, dengan komposisi, tipografi, dan ritme visual yang terarah.',
        },
        {
          id: 'detail',
          title: 'Detail Kecil, Dampak Besar',
          desc: 'Saya memperhatikan hal-hal yang sering luput: komposisi frame, konsistensi warna, kerapian tipografi, kejernihan audio, sampai timing subtitle dan transisi. Detail kecil yang dijaga dengan benar membuat karya terasa lebih profesional, nyaman ditonton, dan tetap enak dilihat berulang kali.',
        },
        {
          id: 'process',
          title: 'Proses Terukur',
          desc: 'Alur kerja terdokumentasi dari konsultasi, konsep, produksi, revisi terarah, sampai serah terima — sehingga mutu dan ketepatan waktu tetap terjaga.',
        },
      ],
    },
    apps: {
      kicker: 'Aplikasi & Perangkat Lunak',
      note: 'Perangkat utama yang digunakan dalam produksi harian',
    },
    services: {
      kicker: 'Ruang Lingkup',
      title: 'Layanan Multimedia Kreatif',
      lead: 'Solusi terpadu mulai dari perancangan identitas visual hingga dokumentasi dan produksi audio-visual siap tayang bagi instansi pemerintah maupun klien korporat.',
      cta: 'Konsultasikan layanan ini',
      otherOption: 'Kebutuhan Lainnya',
      items: [
        {
          index: '01',
          title: 'Desain Grafis & Identitas Visual',
          desc: 'Logo instansi/brand, ID card kedinasan, flyer resmi, poster, spanduk, katalog, dan materi publikasi kampanye.',
        },
        {
          index: '02',
          title: 'Produksi Video & Profil Instansi',
          desc: 'Perencanaan, pengambilan gambar, hingga penyelesaian video profil lembaga, tutorial layanan publik, dan promosi pariwisata daerah.',
        },
        {
          index: '03',
          title: 'Penyuntingan Video & Konten Digital',
          desc: 'Editing format lanskap (YouTube/presentasi) maupun vertikal (Reels/TikTok), penataan ritme, subtitle, dan audio mixing.',
        },
        {
          index: '04',
          title: 'Desain UI/UX & Aset Aplikasi',
          desc: 'Riset pengguna, wireframe, prototipe interaktif di Figma, serta pembuatan aset visual antarmuka aplikasi.',
        },
        {
          index: '05',
          title: 'Fotografi & Dokumentasi Kegiatan',
          desc: 'Liputan acara resmi pemerintahan, seremonial, event korporat, olahraga, dan komunitas dengan kualitas siap publikasi.',
        },
        {
          index: '06',
          title: 'Dukungan Live Streaming & Acara',
          desc: 'Pengaturan dan operasional siaran langsung berbasis OBS Studio untuk webinar, rapat koordinasi, maupun kegiatan publik.',
        },
      ],
    },
    portfolio: {
      kicker: 'Arsip Terkurasi',
      title: 'Portofolio Karya Terpilih',
      lead: 'Kumpulan karya nyata yang telah dikerjakan dan terhubung langsung ke arsip Google Drive serta YouTube resmi. Klik setiap kartu untuk melihat pratinjau detail karya.',
      driveBtn: 'Buka Semua di Google Drive',
      filterAriaLabel: 'Filter kategori portofolio',
      searchPlaceholder: 'Cari judul, klien, atau tahun...',
      searchAriaLabel: 'Cari karya portofolio',
      clearSearchLabel: 'Hapus pencarian',
      emptyPrefix: 'Tidak ada karya yang sesuai dengan pencarian',
      emptySuffix: '. Coba kata kunci atau kategori lain.',
      resetFilter: 'Reset Filter',
      previewCta: 'Pratinjau',
      previewAriaPrefix: 'Lihat pratinjau',
      loadMore: 'Muat Lebih Banyak',
      showLess: 'Tampilkan Lebih Sedikit',
      showingPrefix: 'Menampilkan',
      showingOf: 'dari',
      showingSuffix: 'karya',
      remainingSuffix: 'tersisa',
      categoryLabels: {
        Semua: 'Semua',
        'Desain & Fotografi': 'Desain & Fotografi',
        'Video Instansi': 'Video Instansi',
        'Event & Komersial': 'Event & Komersial',
        'UI/UX & Profil': 'UI/UX & Profil',
        'Live Stream & YouTube': 'Live Stream & YouTube',
      },
      modal: {
        loading: 'Memuat pratinjau Google Drive...',
        loadingYoutube: 'Memuat pemutar YouTube...',
        closeLabel: 'Tutup pratinjau',
        client: 'Klien',
        type: 'Jenis Karya',
        year: 'Tahun',
        description: 'Deskripsi Karya',
        openDrive: 'Buka di Google Drive',
        openYoutube: 'Tonton di YouTube',
        prev: 'Sebelumnya',
        next: 'Berikutnya',
      },
    },
    workflow: {
      kicker: 'Metodologi',
      title: 'Alur Kerja Proyek',
      lead: 'Tahapan kerja yang terstruktur dan terdokumentasi untuk menjamin mutu hasil serta ketepatan waktu serah terima.',
      steps: [
        {
          index: '01',
          title: 'Konsultasi & Pemetaan Kebutuhan',
          desc: 'Penelaahan brief, Kerangka Acuan Kerja (KAK), tujuan komunikasi, target audiens, dan jadwal pelaksanaan.',
        },
        {
          index: '02',
          title: 'Penyusunan Konsep, Naskah & Praproduksi',
          desc: 'Pengembangan konsep visual, draf desain/naskah, dan persetujuan awal sebelum proses produksi dimulai.',
        },
        {
          index: '03',
          title: 'Produksi, Penyuntingan & Revisi Terukur',
          desc: 'Pelaksanaan desain atau pengambilan gambar, penyuntingan audio-visual, dan revisi sesuai masukan tim teknis.',
        },
        {
          index: '04',
          title: 'Finalisasi & Serah Terima File Master',
          desc: 'Penyerahan seluruh berkas akhir (siap tayang & cetak) beserta laporan kelengkapan administrasi BAST.',
        },
      ],
    },
    legality: {
      kicker: 'Kesiapan Pengadaan',
      title: 'Legalitas, Sertifikasi & Kepatuhan',
      lead: 'Dokumen identitas resmi dan sertifikasi kompetensi terverifikasi untuk mendukung proses pengadaan barang dan jasa pemerintah maupun kerja sama korporat.',
      copy: 'Salin',
      copied: 'Tersalin',
      items: [
        {
          title: 'Sertifikasi Kompetensi BNSP',
          subtitle: 'Desainer Multimedia Madya (Intermediate Multimedia Designer)',
          desc: 'Diterbitkan oleh LSP Digital Teknologi Informasi Indonesia (DITEKINDO).',
          details: [
            { label: 'Status', value: 'Terverifikasi & Aktif' },
            { label: 'Masa Berlaku', value: '23 Des 2025 – 23 Des 2028' },
            { label: 'No. Sertifikat', value: 'Terlampir pada dokumen penawaran resmi' },
          ],
        },
        {
          title: 'NIB Perorangan (OSS)',
          subtitle: 'Skala Usaha Mikro — Risiko Rendah',
          desc: 'Bidang usaha KBLI 2025 — 74192 (Aktivitas Desain Grafis/Komunikasi Visual) untuk jasa desain manual maupun digital (brand, logo, iklan, infografik, stasioneri).',
          details: [
            { label: 'Status', value: 'Terbit & Aktif (sejak Jan 2020)' },
            { label: 'KBLI 2025', value: '74192', copyable: true },
            { label: 'Tanggal Terbit', value: '23 Juni 2025' },
            { label: 'Nomor NIB', value: 'Terlampir pada dokumen penawaran resmi' },
          ],
        },
        {
          title: 'Akun INAPROC / LPSE',
          subtitle: 'Pelaku Usaha / Penyedia Non-ASN',
          desc: 'Terdaftar pada Manajemen Akun INAPROC (akun.inaproc.id) dan siap mengikuti proses pengadaan secara elektronik.',
          details: [
            { label: 'Status', value: 'Terdaftar & Siap Pengadaan' },
            { label: 'Kredensial', value: 'Diberikan pada proses pengadaan resmi' },
          ],
        },
        {
          title: 'Kepatuhan Administrasi & Pajak',
          subtitle: 'Dokumen Penawaran Lengkap',
          desc: 'KTP Kabupaten Subang, NPWP terdaftar di KPP Pratama Subang, serta Rekening Bank BJB & Bank BCA a.n. Gelar Rizki Nugraha.',
          details: [
            {
              label: 'Status Berkas',
              value: 'Tersedia & lengkap untuk lampiran penawaran resmi.',
            },
          ],
        },
      ],
      educationTitle: 'Pendidikan & Pelatihan',
      education: [
        {
          period: '2016 – 2021',
          title: 'S1 Sistem Informasi',
          institution: 'Universitas Subang',
          note: 'Lulus 28 Jan 2021',
        },
        {
          period: '2024 – 2025',
          title: 'Intensive Bootcamp Graphic Design & Canva',
          institution: 'MySkill',
        },
        {
          period: '2022',
          title: 'Bootcamp Fullstack UI/UX Design',
          institution: 'MySkill',
        },
      ],
    },
    experience: {
      kicker: 'Rekam Jejak',
      title: 'Riwayat Pengalaman & Penugasan',
      lead: 'Pengalaman profesional dan organisasi sejak tahun 2020 di sektor pemerintahan, manufaktur, dan komunitas kreatif.',
      items: [
        {
          period: 'Okt 2025 – Sekarang',
          role: 'Multimedia Developer',
          organization: 'Dinas Komunikasi dan Informatika Kab. Subang',
          desc: 'Pengembangan aset visual, desain grafis, ilustrasi, aset aplikasi, fotografi, videografi, dan dukungan informasi multimedia instansi.',
        },
        {
          period: 'Agu 2023 – Mei 2025',
          role: 'Production Planning Staff',
          organization: 'PT. TKG Taekwang Indonesia',
          desc: 'Perencanaan produksi, alokasi sumber daya, penjadwalan operasional, koordinasi lintas tim, dan pelaporan target.',
        },
        {
          period: 'Feb 2022 – Des 2022',
          role: 'Multimedia Developer',
          organization: 'Dinas Komunikasi dan Informatika Kab. Subang',
          desc: 'Pembuatan logo, ilustrasi, aset aplikasi, serta materi informasi publik berbasis multimedia.',
        },
        {
          period: 'Jan 2020 – Jan 2024',
          role: 'Creative Division',
          organization: 'United Indonesia Chapter Subang',
          desc: 'Perancangan materi publikasi kegiatan dan konten media sosial komunitas.',
        },
      ],
      referenceNote:
        'Referensi profesional dari instansi pemerintah dan industri tersedia atas permintaan.',
    },
    contact: {
      kicker: 'Narahubung Resmi',
      title: 'Kontak & Permintaan Penawaran',
      lead: 'Silakan hubungi untuk diskusi kebutuhan proyek, undangan paparan teknis, maupun permintaan dokumen penawaran resmi.',
      infoTitle: 'Informasi Kontak',
      infoLead: 'Respons cepat untuk kebutuhan instansi pemerintah, lembaga publik, dan korporat.',
      providerNameLabel: 'Nama Penyedia',
      whatsappLabel: 'WhatsApp / Telepon',
      emailLabel: 'Email',
      locationLabel: 'Domisili',
      locationValue: 'Kalijati, Kabupaten Subang, Provinsi Jawa Barat 41271',
      archiveLabel: 'Arsip Portofolio',
      archiveCta: 'Buka Folder Google Drive',
      formTitle: 'Kirim Brief / Minta Penawaran',
      formLead:
        'Isi ringkasan kebutuhan Anda, lalu lanjutkan pengiriman melalui WhatsApp atau Email.',
      formAriaLabel: 'Formulir permintaan penawaran',
      nameLabel: 'Nama / Instansi',
      namePlaceholder: 'Contoh: Budi — Diskominfo Subang',
      serviceLabel: 'Jenis Layanan',
      timelineLabel: 'Perkiraan Jadwal',
      timelinePlaceholder: 'Contoh: 15 Feb 2027 / durasi 2 minggu kerja',
      descLabel: 'Deskripsi Kebutuhan',
      descPlaceholder:
        'Tuliskan ruang lingkup pekerjaan, output yang diharapkan, atau tautan KAK/brief...',
      sendWa: 'Kirim via WhatsApp',
      sendEmail: 'Kirim via Email',
      copyBrief: 'Salin Teks Brief',
      briefCopied: 'Brief Tersalin',
      copy: 'Salin',
      copied: 'Tersalin',
      briefGreeting: 'Halo Gelar Rizki Nugraha, S.Kom,',
      briefIntro:
        'Saya ingin berkonsultasi / meminta penawaran jasa multimedia kreatif dengan rincian sebagai berikut:',
      briefNotProvided: '(Belum diisi)',
      briefFlexible: 'Menyesuaikan',
      briefFieldName: 'Nama / Instansi',
      briefFieldService: 'Jenis Layanan',
      briefFieldTimeline: 'Perkiraan Jadwal',
      briefFieldDesc: 'Deskripsi Kebutuhan',
      briefClosing: 'Terima kasih.',
      emailSubjectPrefix: 'Permintaan Penawaran',
      emailFallbackClient: 'Calon Klien',
    },
    whatsappFab: {
      label: 'Diskusi via WhatsApp',
      ariaLabel: 'Hubungi Gelar Rizki Nugraha melalui WhatsApp',
      message: 'Halo Gelar Rizki Nugraha, saya ingin berkonsultasi mengenai kebutuhan jasa multimedia.',
    },
    footer: {
      copyright:
        '© 2026 Gelar Rizki Nugraha, S.Kom — Jasa Multimedia Kreatif Perorangan · Subang, Jawa Barat',
      driveLink: 'Google Drive Portofolio',
      backToTop: 'Kembali ke Atas',
    },
  },
  en: {
    metaTitle: 'Gelar Rizki Nugraha, S.Kom — Creative Multimedia Services & Portfolio',
    nav: {
      links: [
        { href: '#tentang', label: 'About' },
        { href: '#layanan', label: 'Services' },
        { href: '#portofolio', label: 'Portfolio' },
        { href: '#legalitas', label: 'Credentials' },
        { href: '#pengalaman', label: 'Experience' },
      ],
      cta: 'Request Quote',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      switchToLight: 'Switch to light mode',
      switchToDark: 'Switch to dark mode',
      switchToLightTitle: 'Switch to Light Mode',
      switchToDarkTitle: 'Switch to Dark Mode',
      mainNavLabel: 'Primary navigation',
      mobileNavLabel: 'Mobile navigation',
      langGroupLabel: 'Select language',
    },
    hero: {
      kickerLeft: 'BNSP Certified',
      kickerRight: 'Registered on INAPROC / LPSE',
      subtitle: 'Independent Creative Multimedia Provider',
      lead: 'Helping government institutions, public agencies, and businesses produce clear, publication-ready visual identities, institutional profile videos, official event documentation, and digital assets.',
      primaryCta: 'View Portfolio',
      secondaryCta: 'Google Drive Folder',
      printBtn: 'Print Profile',
      sceneHint: 'Drag to rotate, or click for a stylus pulse',
      stats: [
        { value: 'Since 2020', label: 'Experience' },
        { value: 'BNSP Mid-Level', label: 'Multimedia Designer' },
        { value: 'NIB & INAPROC', label: 'Procurement Ready' },
        { value: '25+ Works', label: 'Curated Portfolio' },
      ],
    },
    about: {
      kicker: 'Provider Profile',
      title: 'Communicative Creative Multimedia',
      paragraphs: [
        "Hello! I'm Gelar Rizki Nugraha, an Information Systems graduate focused on creative multimedia for government institutions, public agencies, and businesses. I help turn communication goals into clear, ready-to-use visual identities, institutional profile videos, event documentation, and digital assets.",
        'My experience as a Multimedia Developer at the Department of Communication and Informatics (Diskominfo) of Subang Regency shaped how I work: prioritizing precision, visual clarity, and administrative compliance in every project. Every deliverable is structured carefully around the Terms of Reference (ToR), institutional brand guidelines, and agreed timelines — from concept and pre-production, production and editing, through final delivery of master files.',
        'To me, great multimedia work is not only visually appealing, but also easy for audiences to understand, purposeful for stakeholders, and administratively sound. That is why I continuously sharpen my skills across design, videography, and digital technology so every project delivers real communication impact.',
      ],
      skillTags: [
        'Graphic Design',
        'Visual Identity',
        'Institutional Video',
        'Video Editing',
        'Event Documentation',
        'Photography',
        'Live Streaming',
        'UI/UX',
      ],
      principles: [
        {
          id: 'clarity',
          title: 'Clear Message, Strong Visuals',
          desc: 'Every design and video is crafted so its core message lands immediately, driven by intentional composition, typography, and visual pacing.',
        },
        {
          id: 'detail',
          title: 'Small Details, Big Impact',
          desc: 'I pay close attention to details that are often overlooked: frame composition, color consistency, typographic polish, audio clarity, subtitle timing, and transitions. Getting the small things right makes every piece feel more professional, effortless to watch, and rewarding to revisit.',
        },
        {
          id: 'process',
          title: 'Structured Process',
          desc: 'A documented workflow from consultation, concept, production, and focused revisions through final handover — keeping quality and deadlines on track.',
        },
      ],
    },
    apps: {
      kicker: 'Tools & Software',
      note: 'Core creative applications used in daily production',
    },
    services: {
      kicker: 'Scope of Work',
      title: 'Creative Multimedia Services',
      lead: 'End-to-end solutions from visual identity design to broadcast-ready audio-visual production for public institutions and corporate clients.',
      cta: 'Discuss this service',
      otherOption: 'Other Requirements',
      items: [
        {
          index: '01',
          title: 'Graphic Design & Visual Identity',
          desc: 'Institutional/brand logos, official ID cards, flyers, posters, banners, catalogs, and campaign communication assets.',
        },
        {
          index: '02',
          title: 'Video Production & Institutional Profiles',
          desc: 'Concept planning, filming, and post-production for agency profiles, public service tutorials, and tourism promotion.',
        },
        {
          index: '03',
          title: 'Video Editing & Digital Content',
          desc: 'Landscape (YouTube/presentations) and vertical (Reels/TikTok) editing, pacing, subtitles, and audio mixing.',
        },
        {
          index: '04',
          title: 'UI/UX Design & Application Assets',
          desc: 'User research, wireframing, interactive Figma prototypes, and tailored visual assets for digital applications.',
        },
        {
          index: '05',
          title: 'Photography & Event Documentation',
          desc: 'Coverage for official government events, ceremonies, corporate gatherings, sports, and community programs.',
        },
        {
          index: '06',
          title: 'Live Streaming & Event Support',
          desc: 'OBS Studio setup and live broadcast operations for webinars, coordination meetings, and public events.',
        },
      ],
    },
    portfolio: {
      kicker: 'Curated Archive',
      title: 'Selected Portfolio Works',
      lead: 'Real completed projects linked directly to the official Google Drive and YouTube archives. Click any card to preview full project details.',
      driveBtn: 'Open All in Google Drive',
      filterAriaLabel: 'Filter portfolio categories',
      searchPlaceholder: 'Search title, client, or year...',
      searchAriaLabel: 'Search portfolio items',
      clearSearchLabel: 'Clear search',
      emptyPrefix: 'No portfolio items match',
      emptySuffix: '. Try another keyword or category.',
      resetFilter: 'Reset Filter',
      previewCta: 'Preview',
      previewAriaPrefix: 'Preview',
      loadMore: 'Load More',
      showLess: 'Show Less',
      showingPrefix: 'Showing',
      showingOf: 'of',
      showingSuffix: 'works',
      remainingSuffix: 'remaining',
      categoryLabels: {
        Semua: 'All',
        'Desain & Fotografi': 'Design & Photo',
        'Video Instansi': 'Institutional Video',
        'Event & Komersial': 'Events & Commercial',
        'UI/UX & Profil': 'UI/UX & Profile',
        'Live Stream & YouTube': 'Live Stream & YouTube',
      },
      modal: {
        loading: 'Loading Google Drive preview...',
        loadingYoutube: 'Loading YouTube player...',
        closeLabel: 'Close preview',
        client: 'Client',
        type: 'Format',
        year: 'Year',
        description: 'Project Description',
        openDrive: 'Open in Google Drive',
        openYoutube: 'Watch on YouTube',
        prev: 'Previous',
        next: 'Next',
      },
    },
    workflow: {
      kicker: 'Methodology',
      title: 'Project Workflow',
      lead: 'A structured and documented workflow ensuring consistent output quality and on-time delivery.',
      steps: [
        {
          index: '01',
          title: 'Consultation & Needs Mapping',
          desc: 'Reviewing the brief, Terms of Reference (ToR), communication goals, target audience, and timeline.',
        },
        {
          index: '02',
          title: 'Concept, Script & Pre-Production',
          desc: 'Developing visual concepts, design/script drafts, and initial sign-off before production begins.',
        },
        {
          index: '03',
          title: 'Production, Editing & Measured Revisions',
          desc: 'Executing design or filming, audio-visual editing, and structured revisions based on feedback.',
        },
        {
          index: '04',
          title: 'Finalization & Master File Handover',
          desc: 'Delivering all final print- and broadcast-ready files along with handover documentation.',
        },
      ],
    },
    legality: {
      kicker: 'Procurement Readiness',
      title: 'Legality, Certifications & Compliance',
      lead: 'Verified identity documents and professional competency certifications supporting government procurement and corporate partnerships.',
      copy: 'Copy',
      copied: 'Copied',
      items: [
        {
          title: 'BNSP Competency Certification',
          subtitle: 'Intermediate Multimedia Designer',
          desc: 'Issued by LSP Digital Teknologi Informasi Indonesia (DITEKINDO).',
          details: [
            { label: 'Status', value: 'Verified & Active' },
            { label: 'Validity', value: 'Dec 23, 2025 – Dec 23, 2028' },
            { label: 'Certificate No.', value: 'Attached privately with official quotation' },
          ],
        },
        {
          title: 'Business Registration (NIB / OSS)',
          subtitle: 'Micro Enterprise — Low Risk',
          desc: 'Registered under KBLI 2025 — 74192 (Graphic Design / Visual Communication Activities) covering manual and digital design for brand identity, logos, advertising, infographics, and stationery.',
          details: [
            { label: 'Status', value: 'Issued & Active (since Jan 2020)' },
            { label: 'KBLI 2025', value: '74192', copyable: true },
            { label: 'Issued Date', value: 'June 23, 2025' },
            { label: 'NIB Number', value: 'Attached privately with official quotation' },
          ],
        },
        {
          title: 'INAPROC / LPSE Account',
          subtitle: 'Registered Vendor / Non-ASN Provider',
          desc: 'Listed in INAPROC Account Management (akun.inaproc.id) and ready to participate in e-procurement processes.',
          details: [
            { label: 'Status', value: 'Registered & Procurement Ready' },
            { label: 'Credentials', value: 'Provided during official procurement' },
          ],
        },
        {
          title: 'Administrative & Tax Compliance',
          subtitle: 'Complete Proposal Package',
          desc: 'Subang Regency ID (KTP), NPWP registered at KPP Pratama Subang, and Bank BJB & BCA accounts under Gelar Rizki Nugraha.',
          details: [
            {
              label: 'Document Status',
              value: 'Available and complete for official quotation packages.',
            },
          ],
        },
      ],
      educationTitle: 'Education & Training',
      education: [
        {
          period: '2016 – 2021',
          title: 'Bachelor of Information Systems (S.Kom)',
          institution: 'Universitas Subang',
          note: 'Graduated Jan 28, 2021',
        },
        {
          period: '2024 – 2025',
          title: 'Intensive Bootcamp Graphic Design & Canva',
          institution: 'MySkill',
        },
        {
          period: '2022',
          title: 'Bootcamp Fullstack UI/UX Design',
          institution: 'MySkill',
        },
      ],
    },
    experience: {
      kicker: 'Track Record',
      title: 'Experience & Assignments',
      lead: 'Professional and organizational experience since 2020 across government, manufacturing, and creative communities.',
      items: [
        {
          period: 'Oct 2025 – Present',
          role: 'Multimedia Developer',
          organization: 'Diskominfo Subang Regency',
          desc: 'Visual asset development, graphic design, illustration, app assets, photography, videography, and public multimedia support.',
        },
        {
          period: 'Aug 2023 – May 2025',
          role: 'Production Planning Staff',
          organization: 'PT. TKG Taekwang Indonesia',
          desc: 'Production planning, resource allocation, operational scheduling, cross-team coordination, and target reporting.',
        },
        {
          period: 'Feb 2022 – Dec 2022',
          role: 'Multimedia Developer',
          organization: 'Diskominfo Subang Regency',
          desc: 'Created logos, illustrations, app assets, and multimedia public information materials.',
        },
        {
          period: 'Jan 2020 – Jan 2024',
          role: 'Creative Division',
          organization: 'United Indonesia Chapter Subang',
          desc: 'Designed event promotional materials and social media content for the community.',
        },
      ],
      referenceNote:
        'Professional references from government agencies and industry partners are available upon request.',
    },
    contact: {
      kicker: 'Official Contact',
      title: 'Contact & Request a Quote',
      lead: 'Reach out to discuss project requirements, technical presentation invitations, or official quotation requests.',
      infoTitle: 'Contact Information',
      infoLead: 'Fast response for government institutions, public agencies, and corporate teams.',
      providerNameLabel: 'Provider Name',
      whatsappLabel: 'WhatsApp / Phone',
      emailLabel: 'Email',
      locationLabel: 'Location',
      locationValue: 'Kalijati, Subang Regency, West Java 41271, Indonesia',
      archiveLabel: 'Portfolio Archive',
      archiveCta: 'Open Google Drive Folder',
      formTitle: 'Send a Brief / Request a Quote',
      formLead:
        'Fill out your project summary below, then send it directly via WhatsApp or Email.',
      formAriaLabel: 'Quote request form',
      nameLabel: 'Name / Organization',
      namePlaceholder: 'Example: Alex — Communications Dept.',
      serviceLabel: 'Service Type',
      timelineLabel: 'Estimated Timeline',
      timelinePlaceholder: 'e.g., Feb 15, 2027 / 2 working weeks',
      descLabel: 'Project Description',
      descPlaceholder:
        'Outline the scope of work, expected deliverables, or share a brief/ToR link...',
      sendWa: 'Send via WhatsApp',
      sendEmail: 'Send via Email',
      copyBrief: 'Copy Brief Text',
      briefCopied: 'Brief Copied',
      copy: 'Copy',
      copied: 'Copied',
      briefGreeting: 'Hello Gelar Rizki Nugraha, S.Kom,',
      briefIntro:
        'I would like to inquire / request a quote for creative multimedia services with the following details:',
      briefNotProvided: '(Not provided)',
      briefFlexible: 'Flexible',
      briefFieldName: 'Name / Organization',
      briefFieldService: 'Service Type',
      briefFieldTimeline: 'Estimated Timeline',
      briefFieldDesc: 'Project Description',
      briefClosing: 'Thank you.',
      emailSubjectPrefix: 'Quote Request',
      emailFallbackClient: 'Prospective Client',
    },
    whatsappFab: {
      label: 'Chat on WhatsApp',
      ariaLabel: 'Contact Gelar Rizki Nugraha via WhatsApp',
      message: 'Hello Gelar Rizki Nugraha, I would like to discuss a multimedia project.',
    },
    footer: {
      copyright:
        '© 2026 Gelar Rizki Nugraha, S.Kom — Independent Creative Multimedia Provider · Subang, West Java',
      driveLink: 'Google Drive Portfolio',
      backToTop: 'Back to Top',
    },
  },
};

const PORTFOLIO_EN: Record<
  string,
  Pick<PortfolioItem, 'title' | 'type' | 'client' | 'desc'>
> = {
  '1Z8EJe9foD8jEDkBnmg2W9Wfgqx-W922D': {
    title: 'ePresensi PPPK Subang Regency Logo',
    type: 'Visual Identity',
    client: 'Subang Regency Government',
    desc: 'Official logo design for the PPPK digital attendance application of Subang Regency.',
  },
  '1SGfRMO94L044MFNiPNprlf_IV_9imunt': {
    title: 'Subang Command Center Logo',
    type: 'Visual Identity',
    client: 'Government Agency',
    desc: 'Visual identity and official logo design for the Subang Command Center.',
  },
  '12-UVpewxHWVVQdZW-7HmM92B8j19iZzF': {
    title: 'Diskominfo Subang ID Card',
    type: 'Print Design',
    client: 'Diskominfo Subang Regency',
    desc: 'Clean, structured, print-ready official staff identification card layout.',
  },
  '1B4Uqe0L_or1gmxcpPwp65_hIw7WL908p': {
    title: '54th Birthday Flyer — Vice Regent of Subang',
    type: 'Official Publication',
    client: 'Diskominfo Subang Regency',
    desc: 'Official government greeting graphic featuring formal typographic hierarchy.',
  },
  '1dppHGBOTGlPK7m9LOI7tJvrDa-YFAdTJ': {
    title: 'Underrated Player Catalog Flyer',
    type: 'Apparel Campaign',
    client: 'Yeuh Industries',
    desc: 'Catalog visuals and jersey launch graphics with a sports editorial direction.',
  },
  '1LURB7Gd1jEDCfV12TRybFKN8qWa57SB3': {
    title: '10th Anniversary Jersey Launch Flyer',
    type: 'Promotional Design',
    client: 'KZ Excelina FC',
    desc: 'Visual release poster for a decade-anniversary kit highlighting product specs.',
  },
  '1ZY5vC_RiTQurioL1mstLfmVbzyyOLbHh': {
    title: 'Internal Game 2026 Tabloid Poster',
    type: 'Editorial & Poster',
    client: 'KZ Excelina FC',
    desc: 'Sports newspaper-inspired poster concept promoting an internal match.',
  },
  '1vcGgQ7WfD9k9x2cWfo69xG6y44DZgteP': {
    title: 'Sound of War — Photography',
    type: 'Photography',
    client: 'Creative Documentation',
    desc: 'Atmospheric editorial photography series exploring the Sound of War theme.',
  },
  '1tjZePmHEoTh2hG-OX9TT1WrnY6ORZdq3': {
    title: 'Subang District Court Profile Video',
    type: 'Profile Video',
    client: 'Subang District Court',
    desc: 'Official institutional profile video for public information and communications.',
  },
  '1mpvUo81w4NGtkULxw7vE1m_QDVYUKbt_': {
    title: '112 Emergency Service Tutorial Video',
    type: 'Educational Video',
    client: 'Subang Public Service',
    desc: 'Step-by-step visual guide explaining how citizens can use the 112 emergency hotline.',
  },
  '1WtDkLE_xbfZtBaR10cVZDVDLrP450ZTT': {
    title: 'Hyterra PNC380 Tutorial (Wi-Fi)',
    type: 'Tutorial Video',
    client: 'Technical Showcase',
    desc: 'Visual guide demonstrating Wi-Fi configuration on the Hyterra PNC380 device.',
  },
  '1ksoRqSWzd-umIaSYPh_VYQGbpOQy7qcj': {
    title: 'Hyterra PNC380 Tutorial Video',
    type: 'Tutorial Video',
    client: 'Technical Showcase',
    desc: 'Feature walkthrough and operational demonstration of the Hyterra PNC380 unit.',
  },
  '1AxAZqEKLWBrXg_KFT3nuUJTgbE6JBawB': {
    title: 'CSIRT Subang Animated Video',
    type: 'Animated Video',
    client: 'Diskominfo Subang Regency',
    desc: 'Animated awareness video introducing the local cybersecurity incident response team.',
  },
  '1MFQktXCggi0zT2mR2E6OsL8_w8Lc6J-l': {
    title: '62nd Golkar Anniversary Highlight Video',
    type: 'Event Coverage',
    client: 'Regional Event',
    desc: 'Event highlight production and documentation for a large-scale celebration.',
  },
  '1lI2AqCRDqd55MSSQrkblwuBbTIi_cFZw': {
    title: 'Senam Subang Ngabret — RANS Carnival',
    type: 'Event Video',
    client: 'Subang Public Event',
    desc: 'Dynamic video recap capturing crowd energy and public entertainment in Subang.',
  },
  '1wkP0vjWwU7NpcMjQJPC459LFLyMzhKdg': {
    title: 'SOW Kecil Tapi Party',
    type: 'Event Video',
    client: 'Community Event',
    desc: 'Highlight video showcasing the energy and atmosphere of the SOW community event.',
  },
  '1GNF98ZLmbscaUXBzMSyv-qTp_D4ABfRj': {
    title: 'SOW United Day 9',
    type: 'Event Video',
    client: 'Community Event',
    desc: 'Visual coverage and recap of the SOW United Day 9 community gathering.',
  },
  '1OTyJ2v_0OJTUZXFjrVeu1OdFoLAW2uFM': {
    title: 'SIC 22nd Anniversary',
    type: 'Event Coverage',
    client: 'SIC Community',
    desc: 'Celebration video and highlight moments from SIC’s 22nd anniversary.',
  },
  '1Q3HkFoId5FeVBfb_GaCnEK3fGEyN1uC_': {
    title: 'Aerial Footage — Drone Kalijati',
    type: 'Drone Videography',
    client: 'Regional Documentation',
    desc: 'Aerial landscape footage capturing the Kalijati area of Subang Regency.',
  },
  '1CQZ_wUScfH3qVixEhi5Wre8tLix9ge9Q': {
    title: 'Independence Day Pokja 06 (Full Version)',
    type: 'Event Coverage',
    client: 'Pokja 06',
    desc: 'Full event documentation of the Indonesian Independence Day celebration.',
  },
  '11isUwvO-FKt80wFgSEvpOVvtdN-zaRqy': {
    title: 'Prewedding Video — Susi & Royan',
    type: 'Prewedding Video',
    client: 'Private Client',
    desc: 'Cinematic prewedding video production and editing with a warm, personal tone.',
  },
  '1DfrCAeuIwFryVp30QvpklmGVxfHKvfbg': {
    title: 'Oniku Cup Race — Gery Mang Subang',
    type: 'Sports Coverage',
    client: 'Motorsport Event',
    desc: 'Action recap capturing race atmosphere at Gery Mang Circuit, Subang.',
  },
  '1De9zPxOAOVXTC54mdx5C_lPDE3qxYc3d': {
    title: 'Kihiyang United Event',
    type: 'Event Video',
    client: 'Kihiyang United',
    desc: 'Event documentation and community highlights for Kihiyang United.',
  },
  '1geezsVkdOpgyJExsYKv2MJj5VwENJQOI': {
    title: 'Helix — Family Gathering',
    type: 'Corporate Event',
    client: 'Corporate',
    desc: 'Documentation and recap video highlighting a company family gathering.',
  },
  '1Rpo3vplAESp19i1m0Yhp3nx3QEpmbl29': {
    title: 'Yeuh Industries Promotional Video',
    type: 'Brand Video',
    client: 'Yeuh Industries',
    desc: 'Short commercial video introducing custom apparel manufacturing services.',
  },
  '1s6AqDXBQcWQ_467dhKfvPbJ_HAfqBqvL': {
    title: 'Yeuh — New Product Promo Video',
    type: 'Product Video',
    client: 'Yeuh Industries',
    desc: 'Product launch promo video designed to elevate brand catalog presentation.',
  },
  '17CahAxhgHPrVVbEpLBs226QRLNssvsGx': {
    title: 'Company Profile — Universal Payment',
    type: 'Company Profile (PDF)',
    client: 'Universal Payment',
    desc: 'Structured corporate profile document (PDF) layout and presentation design.',
  },
  '1MDatOZLc6vqzDi_zA93Ifh_epRZJuXfD': {
    title: 'UI/UX Case Study — Shopee Sizing Feature',
    type: 'UI/UX Research & Design',
    client: 'Case Study Project',
    desc: 'Design thinking case study: user interviews, journey map, wireframes, and hi-fi prototype for size selection.',
  },
  rUrausd4tlM: {
    title: 'LIVE: Subang CSR Award 2026',
    type: 'Live Streaming',
    client: 'Subang Regency Govt.',
    desc: 'YouTube live stream operations for the Subang CSR Award 2026 ceremony on the official Pemkab Subang channel.',
  },
  Wxpp3I4Zsnk: {
    title: 'HIV/AIDS Prevention Seminar for School Counselors',
    type: 'Live Streaming',
    client: 'Subang Regency Govt.',
    desc: 'Live broadcast of an HIV/AIDS prevention education session for school counselors marking World AIDS Day.',
  },
  iGQI40f2oSs: {
    title: '55th KORPRI Anniversary 2026 — Subang Regency',
    type: 'Live Streaming',
    client: 'Subang Regency Govt.',
    desc: 'Coverage and live streaming of the 55th Indonesian Civil Servants Corps anniversary at the regency level.',
  },
  dqnAp5uTcgc: {
    title: 'LIVE: Subang Innovation Festival 2026',
    type: 'Live Streaming',
    client: 'Subang Regency Govt.',
    desc: 'Live streaming coverage of regional innovation showcases at Subang Innovation Festival 2026.',
  },
  AParOkbLVW8: {
    title: '81st Independence Day Flag Ceremony — Subang',
    type: 'Live Streaming',
    client: 'Subang Regency Govt.',
    desc: 'Official live broadcast production of Indonesia’s 81st Independence Day flag ceremony in Subang Regency.',
  },
  '9R2JM2IZYp4': {
    title: 'Subang Paskibraka Inauguration 2026',
    type: 'Live Streaming',
    client: 'Subang Regency Govt.',
    desc: 'Live broadcast of the official 2026 flag-raising troop inauguration ceremony in Subang Regency.',
  },
  IHb52RZ5w1I: {
    title: 'DPRD Subang Special Plenary Session',
    type: 'Live Streaming',
    client: 'Subang Regency Govt.',
    desc: 'Technical support and live streaming for the Special Plenary Session of the Subang Regional Council.',
  },
  cLqV4BJLnPU: {
    title: 'Outstanding Civil Servant Awards',
    type: 'Live Streaming',
    client: 'Subang Regency Govt.',
    desc: 'Live streaming of the Outstanding ASN Employee Awards ceremony in Subang Regency.',
  },
  GiGbBUp7qlI: {
    title: 'KORPRI Subang Podcast — "Behind the Secretary’s Desk"',
    type: 'Video Editing',
    client: 'Subang Regency Govt.',
    desc: 'Video editing for the Ekspos Inspirasi podcast episode published on the official Pemkab Subang YouTube channel.',
  },
  '7JNgdxKR9RY': {
    title: 'KORPRI Subang Podcast — "Behind the Secretary’s Desk" Ch. 2',
    type: 'Video Editing',
    client: 'Subang Regency Govt.',
    desc: 'Video editing for Chapter 2 of the Ekspos Inspirasi podcast published on the official Pemkab Subang YouTube channel.',
  },
};

export function getLocalizedPortfolioItems(lang: Lang): PortfolioItem[] {
  if (lang === 'id') return PORTFOLIO_ITEMS;
  return PORTFOLIO_ITEMS.map((item) => {
    const tr = PORTFOLIO_EN[item.id];
    if (!tr) return item;
    return { ...item, ...tr };
  });
}

export function getCategoryLabel(category: PortfolioCategory | FilterCategory, lang: Lang): string {
  return COPY[lang].portfolio.categoryLabels[category];
}
