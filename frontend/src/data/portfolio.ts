export type Highlight = {
  value: string
  label: string
}

export type Education = {
  university: string
  major: string
  period: string
  gpa: string
  high_school: string
  high_school_major: string
  high_school_period: string
}

export type Profile = {
  name: string
  shortName: string
  headline: string
  summary: string
  education: Education
  email: string
  phone: string
  linkedin: string
  portraitImage: string
  highlights: Highlight[]
}

export type SkillPill = {
  label: string
  badgeClass: string
  dotClass: string
}

export type MarqueeTool = {
  id: 'git' | 'esp32' | 'python' | 'cpp' | 'pvsyst' | 'etap' | 'matlab'
  label: string
  accentClass: string
}

export type ProjectItem = {
  id: number
  category: string
  status: string
  title: string
  shortTitle: string
  organizer: string
  period: string
  description: string
  image: string
  tags: string[]
}

export type AchievementItem = {
  id: number
  awardLabel: string
  title: string
  organizer: string
  period: string
  description: string
  image?: string
  accent: 'emerald' | 'teal' | 'amber' | 'sky'
  tags: string[]
}

export type ExperienceCategory = 'all' | 'work' | 'organization' | 'committee'

export type Experience = {
  id: number
  category: 'work' | 'organization' | 'committee'
  role: string
  organization: string
  period: string
  description?: string
}

export type SkillGroup = {
  category: string
  items: string[]
}

export const PROFILE_DATA: Profile = {
  name: 'Achmad Sabill Aldandhy Nadjar',
  shortName: 'Achmad Sabill Aldandhy',
  headline: 'ENERGY SYSTEMS & IOT ENGINEER',
  summary:
    'Mahasiswa S1 Teknik Sistem Energi di Institut Teknologi PLN yang memiliki kombinasi pengalaman akademis, teknis, serta pemrograman Python dan C/C++, dengan ketertarikan mendalam pada Internet of Things (IoT), Machine Learning, Microgrid, otomatisasi, dan manajemen energi.',
  education: {
    university: 'Institut Teknologi PLN',
    major: 'S1 Teknik Sistem Energi',
    period: '2024 – 2028',
    gpa: '3.84',
    high_school: 'SMA Negeri Siwalima Ambon',
    high_school_major: 'Matematika dan Ilmu Pengetahuan Alam',
    high_school_period: '2021 – 2024',
  },
  email: 'aldandy0303@gmail.com',
  phone: '+62 822-9985-7767',
  linkedin:
    'https://www.linkedin.com/search/results/people/?keywords=Achmad%20Sabill%20Aldandhy%20Nadjar',
  portraitImage: '/images/profil.jpg.jpeg',
  highlights: [
    { value: '3.84 / 4.00', label: 'IPK Kumulatif — S1 Teknik Sistem Energi ITPLN' },
    { value: 'Silver Medalist', label: 'Vietech International Paper & Expo 2026' },
    { value: 'Vice President', label: 'Society of Renewable Energy (SRE) IT-PLN' },
  ],
}

export const HERO_SKILL_PILLS: SkillPill[] = [
  {
    label: 'Python',
    badgeClass:
      'border-sky-200/90 bg-sky-50/90 text-sky-900 hover:border-sky-400 hover:shadow-[0_6px_20px_-6px_rgba(14,165,233,0.45)]',
    dotClass: 'bg-sky-500',
  },
  {
    label: 'C / C++',
    badgeClass:
      'border-indigo-200/90 bg-indigo-50/90 text-indigo-900 hover:border-indigo-400 hover:shadow-[0_6px_20px_-6px_rgba(99,102,241,0.45)]',
    dotClass: 'bg-indigo-500',
  },
  {
    label: 'ESP32 & IoT',
    badgeClass:
      'border-emerald-200/90 bg-emerald-50/90 text-emerald-900 hover:border-emerald-400 hover:shadow-[0_6px_20px_-6px_rgba(16,185,129,0.45)]',
    dotClass: 'bg-emerald-500',
  },
  {
    label: 'PVsyst & HOMER Pro',
    badgeClass:
      'border-amber-200/90 bg-amber-50/90 text-amber-900 hover:border-amber-400 hover:shadow-[0_6px_20px_-6px_rgba(245,158,11,0.45)]',
    dotClass: 'bg-amber-500',
  },
  {
    label: 'ETAP',
    badgeClass:
      'border-teal-200/90 bg-teal-50/90 text-teal-900 hover:border-teal-400 hover:shadow-[0_6px_20px_-6px_rgba(20,184,166,0.45)]',
    dotClass: 'bg-teal-500',
  },
  {
    label: 'MATLAB',
    badgeClass:
      'border-orange-200/90 bg-orange-50/90 text-orange-900 hover:border-orange-400 hover:shadow-[0_6px_20px_-6px_rgba(249,115,22,0.45)]',
    dotClass: 'bg-orange-500',
  },
]

export const MARQUEE_TOOLS: MarqueeTool[] = [
  { id: 'git', label: 'Git & GitHub', accentClass: 'text-orange-600 bg-orange-50 border-orange-200' },
  { id: 'esp32', label: 'ESP32 & IoT', accentClass: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
  { id: 'python', label: 'Python', accentClass: 'text-sky-700 bg-sky-50 border-sky-200' },
  { id: 'cpp', label: 'C / C++', accentClass: 'text-indigo-700 bg-indigo-50 border-indigo-200' },
  { id: 'pvsyst', label: 'PVsyst', accentClass: 'text-amber-700 bg-amber-50 border-amber-200' },
  { id: 'etap', label: 'ETAP', accentClass: 'text-teal-700 bg-teal-50 border-teal-200' },
  { id: 'matlab', label: 'MATLAB / Simulink', accentClass: 'text-rose-700 bg-rose-50 border-rose-200' },
]

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 1,
    category: 'IoT & Machine Learning',
    status: 'ON PROGRESS',
    title: 'AgriSense — Smart Garden & Automated Irrigation System',
    shortTitle: 'AgriSense IoT',
    organizer: 'Proyek Mandiri IoT, Machine Learning & SQL Database',
    period: '2026 – Sekarang',
    description:
      'Sistem penyiraman tanaman cerdas berbasis ESP32 dengan mode operasi ganda (Manual dan Otomatis berbasis Decision Tree Machine Learning), terintegrasi dengan database MySQL untuk pencatatan historis data cuaca, suhu, kelembapan udara, dan kelembapan tanah secara real-time.',
    image: '/images/project-agrisense.jpg.jpeg',
    tags: ['ESP32', 'Python', 'Machine Learning', 'SQL', 'IoT', 'C/C++'],
  },
  {
    id: 2,
    category: 'Renewable Bioenergy',
    status: 'SILVER MEDALIST & TOP 5 BEST PAPER',
    title: 'BUMIKAS — Geothermal-Assisted Coffee Waste Gasification',
    shortTitle: 'BUMIKAS',
    organizer: 'Vietech International Paper & Expo 2026 · Universitas Diponegoro',
    period: '2026',
    description:
      'Prototipe flowboard 5-tahap dan karya tulis ilmiah "BUMIKAS: Energy-Self-Sufficient Village Transition Solution Via Geothermal-Assisted Coffee Waste Gasification for Sustainable Syngas Production" untuk transisi energi desa mandiri.',
    image: '/images/project-bumikas.jpg.jpeg',
    tags: ['Geothermal', 'Gasification', 'Bioenergy', 'Syngas', 'Best Paper'],
  },
  {
    id: 3,
    category: 'Research & Material Analysis',
    status: 'PERAIH HIBAH PENELITIAN',
    title: 'Riset Koagulasi-Flokulasi Nanopartikel Fe₃O₄ (Student Research Challenge)',
    shortTitle: 'Riset Fe₃O₄ · SRC ITPLN',
    organizer: 'Student Research Challenge — Institut Teknologi PLN',
    period: '2026 – 2027',
    description:
      'Penelitian berjudul "Pengaruh Konsentrasi Dosis Fe3O4 Nanoparticle Sebagai Pengurai Warna Limbah Tekstil Berbasis Koagulasi-Flokulasi", mengevaluasi efisiensi penyisihan warna (Pt-Co) pada rentang pH asam dan basa dengan variasi dosis koagulan.',
    image: '/images/project-lkbap.jpg.jpeg',
    tags: ['Fe3O4 Nanoparticle', 'Koagulasi-Flokulasi', 'Riset Material', 'Data Analysis'],
  },
]

export const ACHIEVEMENTS_DATA: AchievementItem[] = [
  {
    id: 1,
    awardLabel: 'SILVER MEDALIST & TOP 5 BEST PAPER',
    title: 'International Paper and Expo Competition Vietech 2026',
    organizer: 'Universitas Diponegoro',
    period: '2026',
    description:
      'Meraih Silver Medal serta Top 5 Best Paper lewat inovasi BUMIKAS: solusi transisi desa mandiri energi berbasis gasifikasi limbah kopi berbantuan panas bumi untuk produksi syngas berkelanjutan.',
    image: '/images/project-bumikas.jpg.jpeg',
    accent: 'emerald',
    tags: ['International Competition', 'Best Paper', 'Bioenergy', 'Prototype'],
  },
  {
    id: 2,
    awardLabel: 'TOP 5 PEREMPAT FINALIS',
    title: 'Lomba Debat Legislatif Tingkat Nasional',
    organizer: 'Universitas Negeri Semarang (UNNES)',
    period: 'Nasional',
    description:
      'Meraih peringkat Top 5 Perempat Finalis dalam kompetisi Lomba Debat Legislatif tingkat nasional di Universitas Negeri Semarang, mengasah argumentasi hukum, kebijakan publik, dan retorika.',
    accent: 'teal',
    tags: ['Debat Legislatif', 'Public Speaking', 'Analisis Kebijakan'],
  },
  {
    id: 3,
    awardLabel: 'ANGGOTA PASKIBRAKA',
    title: 'Pasukan Pengibar Bendera Pusaka (Paskibraka) Kota Ambon',
    organizer: 'Pemerintah Kota Ambon',
    period: '2023',
    description:
      'Terpilih dan bertugas sebagai Anggota Pasukan Pengibar Bendera Pusaka (Paskibraka) tingkat Kota Ambon tahun 2023 dengan ketahanan fisik, kedisiplinan tinggi, dan koordinasi tim.',
    accent: 'amber',
    tags: ['Kepemimpinan', 'Kedisiplinan', 'Kerja Tim'],
  },
  {
    id: 4,
    awardLabel: 'SILVER MEDALIST & FINALIS',
    title: 'Olimpiade Sains Kota (OSK) Matematika Kota Ambon',
    organizer: 'Olimpiade Sains Nasional — Tingkat Kota Ambon',
    period: '2022 – 2023',
    description:
      'Meraih Silver Medal OSK Matematika Kota Ambon tahun 2023 serta menjadi Finalis OSK Matematika Kota Ambon tahun 2022.',
    accent: 'sky',
    tags: ['Matematika', 'Olimpiade Sains', 'Problem Solving'],
  },
]

export const EXPERIENCES_DATA: Experience[] = [
  {
    id: 1,
    category: 'work',
    role: 'Asisten Laboratorium',
    organization: 'Laboratorium Algoritma dan Pemrograman — Institut Teknologi PLN',
    period: '2025 – Sekarang',
    description:
      'Memfasilitasi instruksi teknis dan debugging kode menggunakan Python serta C/C++ untuk memastikan akurasi logika algoritma dan pemahaman struktur data mahasiswa.',
  },
  {
    id: 2,
    category: 'organization',
    role: 'Vice President',
    organization: 'Society of Renewable Energy (SRE) IT-PLN',
    period: 'Agustus 2026 – Sekarang',
    description:
      'Mengoordinasikan, memantau, dan memastikan program yang dilaksanakan oleh seluruh departemen berjalan selaras dengan visi dan misi organisasi SRE IT-PLN.',
  },
  {
    id: 3,
    category: 'organization',
    role: 'Kepala Departemen Pendidikan, Riset, Teknologi dan Karir (Penristek)',
    organization: 'Himpunan Mahasiswa Teknik Sistem Energi (HIMSNER) IT-PLN',
    period: 'November 2026 – Sekarang',
    description:
      'Mengoordinasikan dan menjalankan program pengembangan akademik, penelitian, teknologi, dan karir mahasiswa guna meningkatkan kualitas sumber daya manusia serta pencapaian target organisasi.',
  },
  {
    id: 4,
    category: 'organization',
    role: 'Staf Kementerian Pendidikan dan Karir',
    organization: 'BEM KBM IT-PLN',
    period: 'Desember 2025 – November 2026',
    description:
      'Mengelola implementasi program kerja strategis di bidang pendidikan dan karir serta mengoptimalkan aset digital kementerian untuk meningkatkan kesiapan profesional mahasiswa di dunia kerja.',
  },
  {
    id: 5,
    category: 'organization',
    role: 'Staf Departemen Human Resource Development (HRD)',
    organization: 'Society of Renewable Energy (SRE) IT-PLN',
    period: 'September 2025 – Agustus 2026',
    description:
      'Mengoordinasikan program pengembangan soft skills dan hard skills anggota serta mengoptimalkan sinergi antardepartemen untuk memastikan kelancaran operasional organisasi.',
  },
  {
    id: 6,
    category: 'organization',
    role: 'Ketua Departemen Kerohanian',
    organization: 'OSIS — SMA Negeri Siwalima Ambon',
    period: '2022 – 2023',
    description:
      'Memimpin perencanaan dan pelaksanaan program pengembangan karakter religius guna membangun lingkungan organisasi yang harmonis dan berintegritas.',
  },
  {
    id: 7,
    category: 'committee',
    role: 'Penanggung Jawab',
    organization: 'Career Day — Badan Pengembangan Karir dan Alumni (BPKA) IT-PLN',
    period: '16 – 17 November 2026',
    description:
      'Memimpin dan mengarahkan mahasiswa relawan (volunteer) agar berkolaborasi sesuai pembagian tugas arahan BPKA IT-PLN serta menjadi narahubung utama antara pihak kampus dan tim relawan.',
  },
  {
    id: 8,
    category: 'committee',
    role: 'Wakil Koordinator Divisi Humas',
    organization: 'KARISMA ITPLN — Institut Teknologi PLN',
    period: '7 – 13 September 2026',
    description:
      'Mendampingi koordinator divisi dalam memantau serta mengoordinasikan anggota menjalankan tugas komunikasi publik sesuai pembagian tanggung jawab dan indikator kinerja (KPI) divisi.',
  },
  {
    id: 9,
    category: 'committee',
    role: 'Koordinator Lapangan',
    organization: 'Kompas Karir Muda — BEM KBM IT-PLN',
    period: '4 Juli 2026',
    description:
      'Memimpin operasional dan mobilisasi tim di lapangan agar kegiatan berjalan lancar, aman, dan tepat waktu sesuai rundown, serta mengambil keputusan cepat dalam mengatasi kendala teknis di lokasi.',
  },
  {
    id: 10,
    category: 'committee',
    role: 'Wakil Koordinator Divisi Perlombaan',
    organization: 'Symposium Energy — BEM KBM IT-PLN',
    period: '24 – 26 Juni 2026',
    description:
      'Mendampingi koordinator dalam merencanakan, mengelola teknis, dan mengawasi seluruh tahapan perlombaan sesuai rundown, mengoordinasikan kebutuhan juri serta peserta, dan membagi alur operasional tim.',
  },
  {
    id: 11,
    category: 'committee',
    role: 'Koordinator Divisi Humas',
    organization: 'Pengabdian Masyarakat — HIMSNER IT-PLN',
    period: '17 Juni 2026',
    description:
      'Memantau dan mengoordinasikan seluruh anggota divisi humas dalam menjalankan tugas hubungan masyarakat serta memastikan pemenuhan target (KPI) divisi.',
  },
  {
    id: 12,
    category: 'committee',
    role: 'Staf Divisi Humas',
    organization: 'Weekly Education — SRE IT-PLN',
    period: '14 Desember 2025',
    description:
      'Mengoordinasikan alur publikasi dan komunikasi strategis untuk mendukung kelancaran program edukasi rutin serta memperluas jangkauan informasi kepada mahasiswa.',
  },
  {
    id: 13,
    category: 'committee',
    role: 'Staf Divisi Humas',
    organization: 'PEMIRA HIMSNER 2025 — Himpunan Mahasiswa Teknik Sistem Energi IT-PLN',
    period: '29 November 2025',
    description:
      'Membangun hubungan kolaboratif dengan pihak eksternal dan mengelola alur informasi publik guna mendukung kelancaran serta kredibilitas pelaksanaan kegiatan.',
  },
  {
    id: 14,
    category: 'committee',
    role: 'Staf Divisi Acara',
    organization: 'Pattimura Cup — Himpunan Mahasiswa Pattimura',
    period: '3 – 5 Juli 2025',
    description:
      'Merancang dan menyusun rundown kegiatan secara terstruktur dari tahap perencanaan hingga pelaksanaan serta menjalin koordinasi lintas pihak agar seluruh rangkaian acara berjalan tepat waktu.',
  },
  {
    id: 15,
    category: 'committee',
    role: 'Ketua Divisi Acara',
    organization: 'SMAFEST Cup — SMA Negeri Siwalima Ambon',
    period: '9 – 21 Agustus 2023',
    description:
      'Memimpin perencanaan dan eksekusi teknis rangkaian kegiatan HUT sekolah dan turnamen basket, termasuk penyusunan manajemen alur acara (rundown) sesuai target operasional.',
  },
  {
    id: 16,
    category: 'committee',
    role: 'Ketua Pelaksana',
    organization: "Peringatan Isra Mi'raj — SMA Negeri Siwalima Ambon",
    period: '18 Februari 2023',
    description:
      'Mengoordinasikan perencanaan strategis dan eksekusi teknis kegiatan dengan mengoptimalkan sumber daya panitia guna mencapai keberhasilan acara.',
  },
]

export const SKILLS_CERTIFICATIONS_DATA: SkillGroup[] = [
  {
    category: 'Simulasi Energi & Rekayasa',
    items: ['HOMER Pro', 'PVsyst', 'ETAP 2022', 'SAM (System Advisor Model)', 'MATLAB / Simulink'],
  },
  {
    category: 'Pemrograman, Data & IoT',
    items: ['Python', 'C / C++', 'ESP32 & IoT', 'SQL', 'Machine Learning', 'Git & GitHub'],
  },
  {
    category: 'Kompetensi Interpersonal',
    items: ['Leadership', 'Team Management', 'Teamwork', 'Public Speaking'],
  },
  {
    category: 'Pelatihan & Sertifikasi',
    items: ['LKMM Pra-TD', 'LKMM TD', 'BEES English Certificate by LDC'],
  },
]
