export type PortfolioCategory =
  | 'Desain & Fotografi'
  | 'Video Instansi'
  | 'Event & Komersial'
  | 'UI/UX & Profil'
  | 'Live Stream & YouTube';

export type FilterCategory = 'Semua' | PortfolioCategory;

export type PortfolioSource = 'drive' | 'youtube';

export interface PortfolioItem {
  id: string;
  title: string;
  category: PortfolioCategory;
  type: string;
  year: string;
  client: string;
  desc: string;
  source?: PortfolioSource;
  externalUrl?: string;
  posterUrl?: string;
  duration?: string;
  isVideo?: boolean;
  isLive?: boolean;
}

export interface ServiceItem {
  index: string;
  title: string;
  desc: string;
}

export interface WorkflowStep {
  index: string;
  title: string;
  desc: string;
}

export interface LegalItem {
  title: string;
  subtitle: string;
  desc: string;
  details: { label: string; value: string; copyable?: boolean }[];
}

export interface EducationItem {
  period: string;
  title: string;
  institution: string;
  note?: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  desc: string;
}

export const DRIVE_FOLDER_URL =
  'https://drive.google.com/drive/folders/1nQed9o4AsbGijy-spqY9V2k6jmLgi4iK?usp=sharing';

export const WHATSAPP_NUMBER = '6281222244750';
export const WHATSAPP_DISPLAY = '+62 812-2224-4750';
export const CONTACT_EMAIL = 'gelariturizki@gmail.com';

export const HERO_STATS = [
  { value: 'Sejak 2020', label: 'Pengalaman' },
  { value: 'BNSP Madya', label: 'Desainer Multimedia' },
  { value: 'NIB & INAPROC', label: 'Siap Pengadaan' },
  { value: '25+ Karya', label: 'Portofolio Terkurasi' },
];

export interface CreativeApp {
  name: string;
  src: string;
}

export const CREATIVE_APPS: CreativeApp[] = [
  { name: 'Premiere Pro', src: './assets/apps/premiere.svg' },
  { name: 'Photoshop', src: './assets/apps/photoshop.svg' },
  { name: 'After Effects', src: './assets/apps/after_effects.svg' },
  { name: 'Lightroom', src: './assets/apps/lightroom.svg' },
  { name: 'CorelDRAW', src: './assets/apps/coreldraw.svg' },
  { name: 'Figma', src: './assets/apps/figma.svg' },
  { name: 'OBS Studio', src: './assets/apps/obs.svg' },
  { name: 'CapCut', src: './assets/apps/capcut.svg' },
];

export const QUALIFICATIONS = [
  { label: 'Bahasa', value: 'Indonesia (Mahir), Sunda (Fasih), Inggris (Dasar)' },
  { label: 'Perangkat', value: 'DSLR Camera · Mirrorless Camera · Action Camera · Drone DJI' },
];

export const SOFTWARE_LIST = [
  'Figma',
  'Adobe Family',
  'CorelDRAW',
  'OBS Studio',
  'VN / CapCut',
  'Google Workspace',
  'Microsoft Office',
];

export const SERVICES: ServiceItem[] = [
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
];

export const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  'Kebutuhan Lainnya',
];

export const CATEGORIES: FilterCategory[] = [
  'Semua',
  'Desain & Fotografi',
  'Video Instansi',
  'Event & Komersial',
  'UI/UX & Profil',
  'Live Stream & YouTube',
];

// 6 karya unggulan untuk tampilan awal arsip terkurasi
export const FEATURED_PORTFOLIO_IDS: string[] = [
  '1SGfRMO94L044MFNiPNprlf_IV_9imunt', // Logo Subang Command Center (Desain & Fotografi)
  '1tjZePmHEoTh2hG-OX9TT1WrnY6ORZdq3', // Video Profil Pengadilan Negeri Subang (Video Instansi)
  'GiGbBUp7qlI', // Podcast KORPRI Subang — "Di Balik Meja Sekda" (Live Stream & YouTube)
  '1Z8EJe9foD8jEDkBnmg2W9Wfgqx-W922D', // Logo ePresensi PPPK Kabupaten Subang (Desain & Fotografi)
  '1vcGgQ7WfD9k9x2cWfo69xG6y44DZgteP', // Sound of War — Fotografi (Desain & Fotografi)
  '1dppHGBOTGlPK7m9LOI7tJvrDa-YFAdTJ', // Flyer Katalog Underrated Player (Desain & Fotografi)
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  // Desain & Fotografi (8)
  {
    id: '1Z8EJe9foD8jEDkBnmg2W9Wfgqx-W922D',
    title: 'Logo ePresensi PPPK Kabupaten Subang',
    category: 'Desain & Fotografi',
    type: 'Identitas Visual',
    year: '2026',
    client: 'Pemerintah Kab. Subang',
    desc: 'Perancangan logo resmi untuk aplikasi layanan presensi digital PPPK Kabupaten Subang.',
  },
  {
    id: '1SGfRMO94L044MFNiPNprlf_IV_9imunt',
    title: 'Logo Subang Command Center',
    category: 'Desain & Fotografi',
    type: 'Identitas Visual',
    year: '2026',
    client: 'Instansi Pemerintahan',
    desc: 'Perancangan identitas visual dan logo resmi untuk Subang Command Center.',
  },
  {
    id: '12-UVpewxHWVVQdZW-7HmM92B8j19iZzF',
    title: 'ID Card Diskominfo Subang',
    category: 'Desain & Fotografi',
    type: 'Desain Cetak',
    year: '2026',
    client: 'Diskominfo Kab. Subang',
    desc: 'Tata letak kartu identitas resmi kedinasan yang rapi, terstruktur, dan siap cetak.',
  },
  {
    id: '1B4Uqe0L_or1gmxcpPwp65_hIw7WL908p',
    title: 'Flyer Resmi HUT ke-54 Wakil Bupati Subang',
    category: 'Desain & Fotografi',
    type: 'Publikasi Resmi',
    year: '2026',
    client: 'Diskominfo Kab. Subang',
    desc: 'Desain ucapan resmi instansi pemerintah dengan hierarki tipografi formal.',
  },
  {
    id: '1dppHGBOTGlPK7m9LOI7tJvrDa-YFAdTJ',
    title: 'Flyer Katalog Underrated Player',
    category: 'Desain & Fotografi',
    type: 'Kampanye Apparel',
    year: '2026',
    client: 'Yeuh Industries',
    desc: 'Materi visual katalog dan peluncuran produk jersey dengan pendekatan editorial olahraga.',
  },
  {
    id: '1LURB7Gd1jEDCfV12TRybFKN8qWa57SB3',
    title: 'Flyer Peluncuran Jersey 10th Anniversary',
    category: 'Desain & Fotografi',
    type: 'Desain Promosi',
    year: '2025',
    client: 'KZ Excelina FC',
    desc: 'Desain visual rilis kit edisi satu dekade lengkap dengan detail spesifikasi produk.',
  },
  {
    id: '1ZY5vC_RiTQurioL1mstLfmVbzyyOLbHh',
    title: 'Poster Tabloid Internal Game 2026',
    category: 'Desain & Fotografi',
    type: 'Editorial & Poster',
    year: '2026',
    client: 'KZ Excelina FC',
    desc: 'Konsep poster bergaya surat kabar olahraga untuk promosi pertandingan internal.',
  },
  {
    id: '1vcGgQ7WfD9k9x2cWfo69xG6y44DZgteP',
    title: 'Sound of War — Fotografi',
    category: 'Desain & Fotografi',
    type: 'Fotografi',
    year: '2026',
    client: 'Dokumentasi Kreatif',
    desc: 'Karya fotografi suasana dan komposisi visual bertema Sound of War.',
  },

  // Video Instansi & Tutorial (5)
  {
    id: '1tjZePmHEoTh2hG-OX9TT1WrnY6ORZdq3',
    title: 'Video Profil Pengadilan Negeri Subang',
    category: 'Video Instansi',
    type: 'Video Profil',
    year: '2026',
    client: 'Pengadilan Negeri Subang',
    desc: 'Produksi video profil resmi lembaga peradilan untuk kebutuhan publikasi dan informasi layanan.',
    isVideo: true,
    duration: '16:58',
    posterUrl: './assets/posters/pn_subang.jpg',
  },
  {
    id: '1mpvUo81w4NGtkULxw7vE1m_QDVYUKbt_',
    title: 'Video Tutorial Layanan Darurat 112',
    category: 'Video Instansi',
    type: 'Video Edukasi',
    year: '2026',
    client: 'Layanan Publik Subang',
    desc: 'Panduan visual penggunaan layanan panggilan darurat 112 agar mudah dipahami masyarakat.',
    isVideo: true,
    duration: '6:02',
  },
  {
    id: '1WtDkLE_xbfZtBaR10cVZDVDLrP450ZTT',
    title: 'Video Tutorial Hyterra PNC380 (Wi-Fi)',
    category: 'Video Instansi',
    type: 'Video Tutorial',
    year: '2026',
    client: 'Showcase Teknis',
    desc: 'Panduan visual konfigurasi koneksi Wi-Fi pada perangkat komunikasi Hyterra PNC380.',
    isVideo: true,
    duration: '0:46',
  },
  {
    id: '1ksoRqSWzd-umIaSYPh_VYQGbpOQy7qcj',
    title: 'Video Tutorial Hyterra PNC380',
    category: 'Video Instansi',
    type: 'Video Tutorial',
    year: '2025',
    client: 'Showcase Teknis',
    desc: 'Video pengenalan fitur dan demonstrasi penggunaan perangkat komunikasi Hyterra PNC380.',
    isVideo: true,
    duration: '2:51',
  },
  {
    id: '1AxAZqEKLWBrXg_KFT3nuUJTgbE6JBawB',
    title: 'Video Animasi CSIRT Subang',
    category: 'Video Instansi',
    type: 'Video Animasi',
    year: '2023',
    client: 'Diskominfo Kab. Subang',
    desc: 'Video animasi sosialisasi tim tanggap insiden siber pemerintah daerah dan alur pelaporannya.',
    isVideo: true,
    duration: '5:24',
    posterUrl: './assets/posters/csirt_subang.jpg',
  },

  // Event, Komersial & Drone (13)
  {
    id: '1MFQktXCggi0zT2mR2E6OsL8_w8Lc6J-l',
    title: 'Highlight Event HUT Golkar ke-62',
    category: 'Event & Komersial',
    type: 'Liputan Event',
    year: '2026',
    client: 'Event Daerah',
    desc: 'Produksi video highlight dan dokumentasi rangkaian perayaan acara berskala besar.',
    isVideo: true,
    duration: '16:24',
  },
  {
    id: '1lI2AqCRDqd55MSSQrkblwuBbTIi_cFZw',
    title: 'Senam Subang Ngabret — RANS Carnival',
    category: 'Event & Komersial',
    type: 'Video Event',
    year: '2026',
    client: 'Event Publik Subang',
    desc: 'Dokumentasi dinamis suasana acara massa dan hiburan publik di Kabupaten Subang.',
    isVideo: true,
    duration: '0:56',
  },
  {
    id: '1wkP0vjWwU7NpcMjQJPC459LFLyMzhKdg',
    title: 'SOW Kecil Tapi Party',
    category: 'Event & Komersial',
    type: 'Video Event',
    year: '2026',
    client: 'Komunitas / Event',
    desc: 'Video highlight keseruan dan atmosfer acara komunitas SOW Kecil Tapi Party.',
    isVideo: true,
    duration: '1:49',
  },
  {
    id: '1GNF98ZLmbscaUXBzMSyv-qTp_D4ABfRj',
    title: 'SOW United Day 9',
    category: 'Event & Komersial',
    type: 'Video Event',
    year: '2026',
    client: 'Komunitas / Event',
    desc: 'Dokumentasi visual dan recap rangkaian kegiatan SOW United Day 9.',
    isVideo: true,
    duration: '2:43',
    posterUrl: './assets/posters/sow_day9.jpg',
  },
  {
    id: '1OTyJ2v_0OJTUZXFjrVeu1OdFoLAW2uFM',
    title: 'Anniversary SIC ke-22',
    category: 'Event & Komersial',
    type: 'Liputan Event',
    year: '2026',
    client: 'Komunitas SIC',
    desc: 'Video perayaan dan dokumentasi momen peringatan hari jadi SIC ke-22.',
    isVideo: true,
    duration: '1:16',
  },
  {
    id: '1Q3HkFoId5FeVBfb_GaCnEK3fGEyN1uC_',
    title: 'Aerial Footage — Drone Kalijati',
    category: 'Event & Komersial',
    type: 'Videografi Drone',
    year: '2025',
    client: 'Dokumentasi Wilayah',
    desc: 'Pengambilan gambar udara kawasan Kalijati, Kabupaten Subang dengan komposisi lanskap.',
    isVideo: true,
    duration: '0:20',
    posterUrl: './assets/posters/drone_kalijati.jpg',
  },
  {
    id: '1CQZ_wUScfH3qVixEhi5Wre8tLix9ge9Q',
    title: '17 Agustus Pokja 06 (Full Version)',
    category: 'Event & Komersial',
    type: 'Liputan Event',
    year: '2025',
    client: 'Pokja 06',
    desc: 'Dokumentasi lengkap rangkaian acara peringatan HUT Kemerdekaan RI oleh Pokja 06.',
    isVideo: true,
    duration: '4:12',
    posterUrl: './assets/posters/17_agustus_pokja.jpg',
  },
  {
    id: '11isUwvO-FKt80wFgSEvpOVvtdN-zaRqy',
    title: 'Video Prewedding — Susi & Royan',
    category: 'Event & Komersial',
    type: 'Video Prewedding',
    year: '2025',
    client: 'Klien Personal',
    desc: 'Produksi dan penyuntingan video prewedding sinematik dengan nuansa hangat dan personal.',
    isVideo: true,
    duration: '2:11',
    posterUrl: './assets/posters/prewedding_susi_royan.jpg',
  },
  {
    id: '1DfrCAeuIwFryVp30QvpklmGVxfHKvfbg',
    title: 'Oniku Cup Race — Gery Mang Subang',
    category: 'Event & Komersial',
    type: 'Liputan Olahraga',
    year: '2025',
    client: 'Event Otomotif',
    desc: 'Video recap aksi dan atmosfer kompetisi balap di Sirkuit Gery Mang Subang.',
    isVideo: true,
    duration: '1:11',
    posterUrl: './assets/posters/oniku_cup_race.jpg',
  },
  {
    id: '1De9zPxOAOVXTC54mdx5C_lPDE3qxYc3d',
    title: 'Event Kihiyang United',
    category: 'Event & Komersial',
    type: 'Video Event',
    year: '2025',
    client: 'Kihiyang United',
    desc: 'Dokumentasi kegiatan dan highlight kebersamaan acara Kihiyang United.',
    isVideo: true,
    duration: '1:14',
    posterUrl: './assets/posters/kihiyang_united.jpg',
  },
  {
    id: '1geezsVkdOpgyJExsYKv2MJj5VwENJQOI',
    title: 'Helix — Family Gathering',
    category: 'Event & Komersial',
    type: 'Event Korporat',
    year: '2023',
    client: 'Korporat',
    desc: 'Dokumentasi kebersamaan dan rangkuman momen kegiatan gathering perusahaan.',
    isVideo: true,
    duration: '4:36',
  },
  {
    id: '1Rpo3vplAESp19i1m0Yhp3nx3QEpmbl29',
    title: 'Video Promosi Yeuh Industries',
    category: 'Event & Komersial',
    type: 'Video Brand',
    year: '2023',
    client: 'Yeuh Industries',
    desc: 'Video komersial singkat untuk memperkenalkan layanan produksi apparel kustom.',
    isVideo: true,
    duration: '0:29',
  },
  {
    id: '1s6AqDXBQcWQ_467dhKfvPbJ_HAfqBqvL',
    title: 'Video Promosi Yeuh — New Product',
    category: 'Event & Komersial',
    type: 'Video Produk',
    year: '2021',
    client: 'Yeuh Industries',
    desc: 'Video promosi peluncuran produk baru untuk memperkuat tampilan katalog brand.',
    isVideo: true,
    duration: '0:14',
    posterUrl: './assets/posters/yeuh_new_product.jpg',
  },

  // UI/UX & Profil (2)
  {
    id: '17CahAxhgHPrVVbEpLBs226QRLNssvsGx',
    title: 'Company Profile — Universal Payment',
    category: 'UI/UX & Profil',
    type: 'Company Profile (PDF)',
    year: '2023',
    client: 'Universal Payment',
    desc: 'Penyusunan dan tata letak dokumen profil perusahaan (PDF) yang informatif dan profesional.',
  },
  {
    id: '1MDatOZLc6vqzDi_zA93Ifh_epRZJuXfD',
    title: 'UI/UX Case Study — Fitur Sizing Shopee',
    category: 'UI/UX & Profil',
    type: 'Riset & Desain UI/UX',
    year: '2023',
    client: 'Proyek Studi Kasus',
    desc: 'Studi kasus design thinking: user interview, journey map, wireframe, dan prototipe hi-fi fitur pemilihan ukuran.',
  },

  // Live Stream & YouTube (10)
  {
    id: 'rUrausd4tlM',
    title: 'LIVE: Subang CSR Award 2026',
    category: 'Live Stream & YouTube',
    type: 'Live Streaming',
    year: '2026',
    client: 'Pemkab Subang',
    desc: 'Operasional siaran langsung YouTube acara penganugerahan Subang CSR Award 2026 bersama kanal resmi Pemkab Subang.',
    source: 'youtube',
    externalUrl: 'https://www.youtube.com/live/rUrausd4tlM?si=Cbh57f9b7x79Ffn0',
    isVideo: true,
    isLive: true,
  },
  {
    id: 'Wxpp3I4Zsnk',
    title: 'Edukasi Pencegahan HIV/AIDS Bagi Guru BK',
    category: 'Live Stream & YouTube',
    type: 'Live Streaming',
    year: '2026',
    client: 'Pemkab Subang',
    desc: 'Siaran langsung kegiatan edukasi pencegahan HIV/AIDS bagi Guru BK dalam rangka memperingati Hari AIDS Sedunia.',
    source: 'youtube',
    externalUrl: 'https://www.youtube.com/live/Wxpp3I4Zsnk?si=22re1Ge789t2wuPS',
    isVideo: true,
    isLive: true,
  },
  {
    id: 'iGQI40f2oSs',
    title: 'HUT Ke-55 KORPRI Tahun 2026 Tingkat Kab. Subang',
    category: 'Live Stream & YouTube',
    type: 'Live Streaming',
    year: '2026',
    client: 'Pemkab Subang',
    desc: 'Liputan dan siaran langsung peringatan HUT ke-55 Korps Pegawai Republik Indonesia tingkat Kabupaten Subang.',
    source: 'youtube',
    externalUrl: 'https://www.youtube.com/live/iGQI40f2oSs?si=Ikcm9dOozAgC45d3',
    isVideo: true,
    isLive: true,
  },
  {
    id: 'dqnAp5uTcgc',
    title: 'LIVE: Subang Innovation Festival 2026',
    category: 'Live Stream & YouTube',
    type: 'Live Streaming',
    year: '2026',
    client: 'Pemkab Subang',
    desc: 'Siaran langsung rangkaian kegiatan pameran dan inovasi daerah Subang Innovation Festival 2026.',
    source: 'youtube',
    externalUrl: 'https://www.youtube.com/live/dqnAp5uTcgc?si=4pYShAu06ZteIPS6',
    isVideo: true,
    isLive: true,
  },
  {
    id: 'AParOkbLVW8',
    title: 'Upacara Bendera HUT Ke-81 RI — Kab. Subang',
    category: 'Live Stream & YouTube',
    type: 'Live Streaming',
    year: '2026',
    client: 'Pemkab Subang',
    desc: 'Operasional live streaming resmi Upacara Bendera peringatan HUT ke-81 Republik Indonesia di Kabupaten Subang.',
    source: 'youtube',
    externalUrl: 'https://www.youtube.com/live/AParOkbLVW8?si=c6kHwsMMlelhvNEE',
    isVideo: true,
    isLive: true,
  },
  {
    id: '9R2JM2IZYp4',
    title: 'Pengukuhan Paskibraka Kab. Subang 2026',
    category: 'Live Stream & YouTube',
    type: 'Live Streaming',
    year: '2026',
    client: 'Pemkab Subang',
    desc: 'Siaran langsung prosesi resmi pengukuhan Pasukan Pengibar Bendera Pusaka Kabupaten Subang tahun 2026.',
    source: 'youtube',
    externalUrl: 'https://www.youtube.com/live/9R2JM2IZYp4?si=DdoN4CEFNFcfIZmq',
    isVideo: true,
    isLive: true,
  },
  {
    id: 'IHb52RZ5w1I',
    title: 'Rapat Paripurna Istimewa DPRD Kab. Subang',
    category: 'Live Stream & YouTube',
    type: 'Live Streaming',
    year: '2026',
    client: 'Pemkab Subang',
    desc: 'Dukungan teknis dan siaran langsung sidang Rapat Paripurna Istimewa DPRD Kabupaten Subang.',
    source: 'youtube',
    externalUrl: 'https://www.youtube.com/live/IHb52RZ5w1I?si=xYsJTU-XAtZRElWe',
    isVideo: true,
    isLive: true,
  },
  {
    id: 'cLqV4BJLnPU',
    title: 'Anugerah Pegawai ASN Berprestasi',
    category: 'Live Stream & YouTube',
    type: 'Live Streaming',
    year: '2025',
    client: 'Pemkab Subang',
    desc: 'Siaran langsung acara penghargaan Anugerah Pegawai ASN Berprestasi Kabupaten Subang.',
    source: 'youtube',
    externalUrl: 'https://www.youtube.com/live/cLqV4BJLnPU?si=Ul9kOEaWfU37zEis',
    isVideo: true,
    isLive: true,
  },
  {
    id: 'GiGbBUp7qlI',
    title: 'Podcast KORPRI Subang — "Di Balik Meja Sekda"',
    category: 'Live Stream & YouTube',
    type: 'Video Editing',
    year: '2026',
    client: 'Pemkab Subang',
    desc: 'Penyuntingan video podcast Ekspos Inspirasi "Di Balik Meja Sekda" untuk publikasi kanal resmi YouTube Pemkab Subang.',
    source: 'youtube',
    externalUrl: 'https://youtu.be/GiGbBUp7qlI?si=Qkqc3Mgj3E5eVuNW',
    isVideo: true,
  },
  {
    id: '7JNgdxKR9RY',
    title: 'Podcast KORPRI Subang — "Di Balik Meja Sekda" Ch. 2',
    category: 'Live Stream & YouTube',
    type: 'Video Editing',
    year: '2026',
    client: 'Pemkab Subang',
    desc: 'Penyuntingan episode kedua podcast Ekspos Inspirasi "Di Balik Meja Sekda, Ada Rumah yang Tenang" di YouTube Pemkab Subang.',
    source: 'youtube',
    externalUrl: 'https://youtu.be/7JNgdxKR9RY?si=dSfxlP79TtepmJ__',
    isVideo: true,
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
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
];

export const LEGAL_ITEMS: LegalItem[] = [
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
];

export const EDUCATION_ITEMS: EducationItem[] = [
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
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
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
];

export function getDriveThumbUrl(id: string): string {
  return `https://drive.google.com/thumbnail?id=${encodeURIComponent(id)}&sz=w800`;
}

export function getDrivePreviewUrl(id: string): string {
  return `https://drive.google.com/file/d/${encodeURIComponent(id)}/preview`;
}

export function getDriveViewUrl(id: string): string {
  return `https://drive.google.com/file/d/${encodeURIComponent(id)}/view?usp=sharing`;
}

export function getPortfolioThumbUrl(item: PortfolioItem): string {
  if (item.posterUrl) return item.posterUrl;
  if (item.source === 'youtube') {
    return `https://i.ytimg.com/vi/${encodeURIComponent(item.id)}/maxresdefault.jpg`;
  }
  return getDriveThumbUrl(item.id);
}

export function getPortfolioThumbFallbackUrl(item: PortfolioItem): string | null {
  if (item.posterUrl) {
    return item.source === 'youtube'
      ? `https://i.ytimg.com/vi/${encodeURIComponent(item.id)}/hqdefault.jpg`
      : getDriveThumbUrl(item.id);
  }
  if (item.source === 'youtube') {
    return `https://i.ytimg.com/vi/${encodeURIComponent(item.id)}/hqdefault.jpg`;
  }
  return null;
}

export function getPortfolioEmbedUrl(item: PortfolioItem): string {
  if (item.source === 'youtube') {
    return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(item.id)}?rel=0&modestbranding=1`;
  }
  return getDrivePreviewUrl(item.id);
}

export function getPortfolioExternalUrl(item: PortfolioItem): string {
  if (item.externalUrl) return item.externalUrl;
  if (item.source === 'youtube') {
    return `https://www.youtube.com/watch?v=${encodeURIComponent(item.id)}`;
  }
  return getDriveViewUrl(item.id);
}
