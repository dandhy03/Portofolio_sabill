import { FormEvent, useEffect, useState } from 'react'

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:5000";
const API_ROOT = `${API_BASE_URL.replace(/\/+$/, '').replace(/\/api$/, '')}/api`

type Highlight = {
  value: string
  label: string
}

type Education = {
  university: string
  major: string
  period: string
  gpa: string
  high_school: string
  high_school_major: string
  high_school_period: string
}

type Profile = {
  name: string
  headline: string
  summary: string
  education: Education
  email: string
  phone: string
  linkedin: string
  highlights: Highlight[]
}

type ResearchProjectAchievement = {
  id: number
  entry_type: 'project' | 'research' | 'achievement' | string
  status?: string | null
  title: string
  organizer?: string | null
  period?: string | null
  description?: string | null
  tags: string[]
}

type ExperienceCategory = 'all' | 'work' | 'organization' | 'committee'

type Experience = {
  id: number
  category: 'work' | 'organization' | 'committee' | string
  role: string
  organization: string
  period: string
  description?: string | null
}

type SkillGroup = {
  category: string
  items: string[]
}

type PortfolioPayload = {
  profile: Profile
  research_projects_achievements: ResearchProjectAchievement[]
  experiences: Experience[]
  skills_certifications: SkillGroup[]
}

const FALLBACK_PORTFOLIO: PortfolioPayload = {
  profile: {
    name: 'Achmad Sabill Aldandhy Nadjar',
    headline: 'PORTOFOLIO TEKNIK',
    summary:
      'Mahasiswa S1 Teknik Sistem Energi yang memiliki kombinasi pengalaman di bidang akademis, teknis, serta pemrograman menggunakan Python dan C/C++, dengan ketertarikan mendalam pada Internet of Things (IoT), Machine Learning, Microgrid, otomatisasi, dan manajemen energi.',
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
    highlights: [
      { value: '3.84 / 4.00', label: 'IPK Kumulatif — S1 Teknik Sistem Energi ITPLN' },
      { value: 'Silver Medalist', label: 'Vietech International Paper & Expo 2026' },
      { value: 'Vice President', label: 'Society of Renewable Energy (SRE) IT-PLN' },
    ],
  },
  research_projects_achievements: [
    {
      id: 1,
      entry_type: 'project',
      status: 'ON PROGRESS',
      title: 'AgriSense — Smart Garden & Automated Irrigation System',
      organizer: 'Proyek Mandiri IoT, Machine Learning & SQL Database',
      period: '2026 – Sekarang',
      description:
        'Sistem penyiraman tanaman cerdas berbasis ESP32 dengan mode operasi ganda (Manual dan Otomatis berbasis Machine Learning), terintegrasi dengan database SQL untuk pencatatan historis data cuaca, suhu, kelembapan udara, dan kelembapan tanah.',
      tags: ['ESP32', 'Python', 'Machine Learning', 'SQL', 'IoT', 'C/C++'],
    },
    {
      id: 2,
      entry_type: 'achievement',
      status: 'SILVER MEDALIST & TOP 5 BEST PAPER',
      title: 'International Paper and Expo Competition Vietech 2026',
      organizer: 'Universitas Diponegoro',
      period: '2026',
      description:
        'Karya tulis ilmiah berjudul "BUMIKAS: Energy-Self-Sufficient Village Transition Solution Via Geothermal-Assisted Coffee Waste Gasification for Sustainable Syngas Production".',
      tags: ['Geothermal', 'Gasification', 'Bioenergy', 'Best Paper'],
    },
    {
      id: 3,
      entry_type: 'research',
      status: 'PERAIH HIBAH PENELITIAN',
      title: 'Student Research Challenge — Institut Teknologi PLN',
      organizer: 'Institut Teknologi PLN',
      period: '2026 – 2027',
      description:
        'Penelitian berjudul "Pengaruh Konsentrasi Dosis Fe3O4 Nanoparticle Sebagai Pengurai Warna Limbah Tekstil Berbasis Koagulasi-Flokulasi".',
      tags: ['Fe3O4 Nanoparticle', 'Koagulasi-Flokulasi', 'Riset Material'],
    },
    {
      id: 4,
      entry_type: 'achievement',
      status: 'TOP 5 PEREMPAT FINALIS',
      title: 'Lomba Debat Legislatif',
      organizer: 'Universitas Negeri Semarang (UNNES)',
      period: '',
      description:
        'Meraih peringkat Top 5 Perempat Finalis dalam kompetisi Lomba Debat Legislatif tingkat nasional di Universitas Negeri Semarang.',
      tags: ['Debat Legislatif', 'Public Speaking', 'Analisis Kebijakan'],
    },
    {
      id: 5,
      entry_type: 'achievement',
      status: 'ANGGOTA PASKIBRAKA',
      title: 'Paskibraka Kota Ambon',
      organizer: 'Pemerintah Kota Ambon',
      period: '2023',
      description:
        'Terpilih dan bertugas sebagai Anggota Pasukan Pengibar Bendera Pusaka (Paskibraka) tingkat Kota Ambon tahun 2023.',
      tags: ['Kepemimpinan', 'Kedisiplinan', 'Kerja Tim'],
    },
    {
      id: 6,
      entry_type: 'achievement',
      status: 'SILVER MEDALIST & FINALIS',
      title: 'Olimpiade Sains Kota (OSK) Matematika Kota Ambon',
      organizer: 'Olimpiade Sains Nasional — Tingkat Kota Ambon',
      period: '2022 – 2023',
      description:
        'Meraih Silver Medal OSK Matematika Kota Ambon tahun 2023 serta menjadi Finalis OSK Matematika Kota Ambon tahun 2022.',
      tags: ['Matematika', 'Olimpiade Sains', 'Problem Solving'],
    },
  ],
  experiences: [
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
  ],
  skills_certifications: [
    {
      category: 'Simulasi Energi & Rekayasa',
      items: ['HOMER Pro', 'PVsyst', 'ETAP 2022', 'SAM (System Advisor Model)'],
    },
    {
      category: 'Pemrograman, Data & IoT',
      items: ['Python', 'C/C++', 'SQL', 'Machine Learning', 'IoT', 'Microsoft Office'],
    },
    {
      category: 'Kompetensi Interpersonal',
      items: ['Leadership', 'Team Management', 'Teamwork'],
    },
    {
      category: 'Pelatihan & Sertifikasi',
      items: ['LKMM Pra-TD', 'LKMM TD', 'BEES English Certificate by LDC'],
    },
  ],
}

const nav = [
  ['riset', 'Riset & Proyek'],
  ['pengalaman', 'Pengalaman'],
  ['keahlian', 'Keahlian'],
  ['kontak', 'Kontak'],
] as const

const experienceFilters: { key: ExperienceCategory; label: string }[] = [
  { key: 'all', label: 'Semua' },
  { key: 'work', label: 'Pengalaman Kerja' },
  { key: 'organization', label: 'Organisasi' },
  { key: 'committee', label: 'Kepanitiaan' },
]

const categoryLabelMap: Record<string, string> = {
  work: 'Pengalaman Kerja',
  organization: 'Organisasi',
  committee: 'Kepanitiaan',
}

const wrap = 'mx-auto w-full max-w-[1248px] px-5 sm:px-8'
const primary =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-forest px-4 text-sm font-bold text-white transition-colors hover:bg-[#385847] disabled:cursor-not-allowed disabled:opacity-60'
const mono = 'font-mono text-sm font-medium text-forest'

function Icon({ kind }: { kind: 'download' | 'arrow' | 'mail' | 'send' }) {
  const paths: Record<string, string> = {
    download: 'M12 3v12m-4-4 4 4 4-4M5 16v4h14v-4',
    arrow: 'M4 12h15m-6-6 6 6-6 6',
    mail: 'M3 5h18v14H3z M3 6l9 7 9-7',
    send: 'M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z',
  }
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[kind]} />
    </svg>
  )
}

function Heading({ index, label, title }: { index: string; label: string; title: string }) {
  return (
    <div className="mb-6">
      <div className={`${mono} mb-2 flex items-center gap-3 uppercase tracking-widest`}>
        <span>{index}</span>
        <span className="h-px w-6 bg-[#4f6f52]" />
        {label}
      </div>
      <h2 className="text-2xl font-extrabold tracking-tight sm:text-[32px]">{title}</h2>
    </div>
  )
}

function Tags({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span
          key={item}
          className="rounded-sm bg-moss px-2.5 py-1.5 font-mono text-sm text-forest"
        >
          {item}
        </span>
      ))}
    </div>
  )
}

export default function App() {
  const [portfolio, setPortfolio] = useState<PortfolioPayload>(FALLBACK_PORTFOLIO)
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [activeFilter, setActiveFilter] = useState<ExperienceCategory>('all')
  const [filteredExperiences, setFilteredExperiences] = useState<Experience[] | null>(null)

  const [contactName, setContactName] = useState('')
  const [contactEmail, setContactEmail] = useState('')
  const [contactSubject, setContactSubject] = useState('')
  const [contactMessage, setContactMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [contactFeedback, setContactFeedback] = useState<{
    type: 'success' | 'error'
    text: string
  } | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadPortfolio() {
      try {
        const res = await fetch(`${API_ROOT}/portfolio`, {
          signal: controller.signal,
        })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const data = (await res.json()) as Partial<PortfolioPayload>
        if (data.profile && data.research_projects_achievements && data.experiences && data.skills_certifications) {
          setPortfolio({
            profile: data.profile,
            research_projects_achievements: data.research_projects_achievements,
            experiences: data.experiences,
            skills_certifications: data.skills_certifications,
          })
        }
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          // Graceful fallback state already populated
          console.warn('Menggunakan data fallback portofolio:', err)
        }
      } finally {
        setIsLoading(false)
      }
    }

    loadPortfolio()
    return () => controller.abort()
  }, [])

  async function handleFilterChange(category: ExperienceCategory) {
    setActiveFilter(category)
    try {
      const res = await fetch(`${API_ROOT}/experiences?category=${encodeURIComponent(category)}`)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = (await res.json()) as { experiences?: Experience[] }
      if (Array.isArray(data.experiences)) {
        setFilteredExperiences(data.experiences)
        return
      }
    } catch {
      setFilteredExperiences(null)
    }
  }

  async function handleContactSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setContactFeedback(null)

    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) {
      setContactFeedback({
        type: 'error',
        text: 'Mohon lengkapi nama, email, dan pesan Anda.',
      })
      return
    }

    setIsSubmitting(true)
    try {
      const res = await fetch(`${API_ROOT}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: contactName.trim(),
          email: contactEmail.trim(),
          subject: contactSubject.trim(),
          message: contactMessage.trim(),
        }),
      })
      const result = (await res.json()) as { message?: string; error?: string }
      if (!res.ok) {
        throw new Error(result.error || 'Gagal mengirim pesan.')
      }

      setContactFeedback({
        type: 'success',
        text: result.message || 'Terima kasih! Pesan Anda berhasil tersimpan.',
      })
      setContactName('')
      setContactEmail('')
      setContactSubject('')
      setContactMessage('')
    } catch (err) {
      setContactFeedback({
        type: 'error',
        text: (err as Error).message || 'Terjadi kesalahan saat menghubungi server.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const { profile, research_projects_achievements, experiences, skills_certifications } = portfolio

  const displayedExperiences =
    filteredExperiences !== null
      ? filteredExperiences
      : activeFilter === 'all'
        ? experiences
        : experiences.filter((exp) => exp.category === activeFilter)

  const categoryCounts: Record<ExperienceCategory, number> = {
    all: experiences.length,
    work: experiences.filter((e) => e.category === 'work').length,
    organization: experiences.filter((e) => e.category === 'organization').length,
    committee: experiences.filter((e) => e.category === 'committee').length,
  }

  return (
    <div lang="id" className="min-h-screen bg-canvas font-sans text-ink">
      <header className="sticky top-0 z-10 border-b border-line bg-canvas/95 backdrop-blur-sm">
        <div
          className={`${wrap} flex min-h-[72px] flex-wrap items-center justify-between gap-x-4 py-2`}
        >
          <a
            href="#"
            className="inline-flex min-h-11 items-center gap-2 font-mono text-lg font-semibold"
          >
            <span className="text-forest" aria-hidden="true">
              ⌘
            </span>{' '}
            sabill.dev
          </a>
          <nav
            aria-label="Navigasi utama"
            className="order-last flex w-full flex-wrap justify-between gap-x-2 md:order-none md:w-auto md:gap-7"
          >
            {nav.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className="inline-flex min-h-11 items-center text-sm font-semibold text-muted hover:text-forest"
              >
                {label}
              </a>
            ))}
          </nav>
          <a
            className={primary}
            href="/cv_achmad_sabill.pdf"
            download="cv_achmad_sabill.pdf"
          >
            <Icon kind="download" />
            Unduh CV
          </a>
        </div>
      </header>

      <main className={wrap}>
        <section className="grid items-center gap-8 border-b border-line py-10 sm:py-16 lg:grid-cols-[1.85fr_1fr] lg:gap-14 lg:py-[68px]">
          <div>
            <div className={`${mono} mb-5 flex items-center gap-3 tracking-[.13em]`}>
              <span className="h-px w-7 bg-[#4f6f52]" /> {profile.headline}
              {isLoading && (
                <span className="rounded-sm bg-moss px-2 py-0.5 text-xs text-muted">
                  Memuat data...
                </span>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              <div className="inline-flex items-start gap-2 rounded-sm bg-moss px-3 py-2 text-sm font-semibold text-forest">
                <span aria-hidden="true" className="mt-1.5 size-2 shrink-0 rounded-full bg-[#4f6f52]" />
                {profile.education.major} — {profile.education.university} (
                {profile.education.period}) · IPK {profile.education.gpa}
              </div>
              <div className="inline-flex items-center rounded-sm border border-line bg-white px-3 py-2 text-sm font-medium text-muted">
                {profile.education.high_school} ({profile.education.high_school_period})
              </div>
            </div>
            <h1 className="mt-4 text-[40px] font-extrabold leading-[1.08] tracking-[-.062em] sm:text-[62px] lg:text-[68px]">
              Achmad Sabill
              <br className="hidden sm:block" /> Aldandhy Nadjar
            </h1>
            <p className="mt-5 max-w-[600px] text-base leading-relaxed text-muted sm:text-lg">
              {profile.summary}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#riset" className={primary}>
                Lihat Riset &amp; Proyek <Icon kind="arrow" />
              </a>
              <a
                href="#kontak"
                className="inline-flex min-h-11 items-center gap-2 rounded-md border border-forest px-4 text-sm font-bold text-forest transition-colors hover:bg-moss"
              >
                <Icon kind="mail" />
                Hubungi Saya
              </a>
            </div>
          </div>

          <aside aria-label="Sorotan profil" className="border border-line bg-white">
            <div
              className={`${mono} flex items-center justify-between border-b border-line bg-moss px-5 py-3.5 tracking-widest`}
            >
              SOROTAN PROFIL <span aria-hidden="true">↗</span>
            </div>
            {profile.highlights.map((item, i) => (
              <div
                key={item.value}
                className="flex gap-4 border-b border-line px-5 py-4 last:border-b-0"
              >
                <span aria-hidden="true" className={`${mono} mt-1`}>
                  0{i + 1}
                </span>
                <div>
                  <div className="font-mono text-xl font-semibold tracking-tight text-forest sm:text-2xl">
                    {item.value}
                  </div>
                  <p className="mt-1 text-sm text-muted">{item.label}</p>
                </div>
              </div>
            ))}
          </aside>
        </section>

        <section id="riset" className="scroll-mt-28 border-b border-line py-10 sm:py-12">
          <Heading
            index="01"
            label="Penelitian, Proyek & Prestasi"
            title="Penelitian, Proyek & Prestasi"
          />
          <div className="grid gap-4 md:grid-cols-2">
            {research_projects_achievements.map((item, idx) => {
              const isOngoing = item.status?.toUpperCase() === 'ON PROGRESS'
              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between border border-line border-l-2 border-l-forest bg-white p-5 sm:p-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className={mono}>{String(idx + 1).padStart(2, '0')}</span>
                      {item.status && (
                        <span
                          className={
                            isOngoing
                              ? 'inline-block rounded-full border border-[#b86b4b] bg-[#f9ece6] px-2.5 py-1 font-mono text-xs font-semibold tracking-wider text-[#813d27]'
                              : 'inline-block rounded-sm bg-moss px-2.5 py-1 font-mono text-xs font-semibold tracking-wider text-forest'
                          }
                        >
                          {item.status}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-3 text-lg font-extrabold leading-snug tracking-tight">
                      {item.title}
                    </h3>
                    {(item.organizer || item.period) && (
                      <p className="mt-1 font-mono text-xs font-medium text-muted">
                        {[item.organizer, item.period].filter(Boolean).join(' · ')}
                      </p>
                    )}
                    {item.description && (
                      <p className="mt-3 text-sm leading-relaxed text-muted">
                        {item.description}
                      </p>
                    )}
                  </div>
                  {item.tags && item.tags.length > 0 && (
                    <div className="mt-4 pt-2">
                      <Tags items={item.tags} />
                    </div>
                  )}
                </article>
              )
            })}
          </div>
        </section>

        <section id="pengalaman" className="scroll-mt-28 border-b border-line py-10 sm:py-12">
          <Heading
            index="02"
            label="Pengalaman"
            title="Pengalaman Kerja, Organisasi & Kepanitiaan"
          />
          <div
            role="group"
            aria-label="Filter pengalaman"
            className="mb-5 flex flex-wrap gap-2"
          >
            {experienceFilters.map(({ key, label }) => {
              const active = activeFilter === key
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleFilterChange(key)}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-md border px-4 text-sm font-bold transition-colors ${
                    active
                      ? 'border-forest bg-forest text-white'
                      : 'border-line bg-white text-forest hover:bg-moss'
                  }`}
                >
                  <span>{label}</span>
                  <span
                    className={`rounded-sm px-1.5 py-0.5 font-mono text-xs ${
                      active ? 'bg-white/15 text-white' : 'bg-moss text-forest'
                    }`}
                  >
                    {categoryCounts[key]}
                  </span>
                </button>
              )
            })}
          </div>

          <ul aria-label="Daftar pengalaman" className="border border-line bg-white">
            {displayedExperiences.map((exp) => (
              <li
                key={exp.id}
                className="grid gap-2 border-b border-line p-4 last:border-0 sm:grid-cols-[260px_1fr] sm:gap-6 sm:p-5"
              >
                <div className="flex flex-col items-start gap-1.5">
                  <span className={mono}>{exp.period}</span>
                  <span className="rounded-sm bg-moss px-2 py-0.5 font-mono text-xs font-medium text-forest">
                    {categoryLabelMap[exp.category] ?? exp.category}
                  </span>
                </div>
                <div>
                  <h3 className="font-bold text-ink">
                    {exp.role} — <span className="text-forest">{exp.organization}</span>
                  </h3>
                  {exp.description && (
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{exp.description}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="keahlian" className="scroll-mt-28 border-b border-line py-10 sm:py-12">
          <Heading index="03" label="Keahlian" title="Keahlian, Pelatihan & Sertifikasi" />
          <div className="grid gap-px border border-line bg-line sm:grid-cols-2">
            {skills_certifications.map((group) => (
              <article key={group.category} className="bg-white p-5 sm:p-6">
                <h3 className="mb-3 font-extrabold">{group.category}</h3>
                <Tags items={group.items} />
              </article>
            ))}
          </div>
        </section>

        <section id="kontak" className="scroll-mt-28 py-10 sm:py-12">
          <Heading index="04" label="Kontak" title="Kirim Pesan & Kolaborasi" />
          <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
            <div className="border border-line bg-white p-5 sm:p-6">
              <p className="text-sm leading-relaxed text-muted sm:text-base">
                Terbuka untuk diskusi riset energi terbarukan, proyek IoT &amp; Machine Learning,
                kolaborasi organisasi, maupun peluang karir dan magang.
              </p>
              <dl className="mt-6 space-y-4 border-t border-line pt-5 text-sm">
                <div>
                  <dt className="font-mono text-xs uppercase tracking-wider text-muted">Email</dt>
                  <dd className="mt-1 font-semibold text-forest">
                    <a className="hover:underline" href={`mailto:${profile.email}`}>
                      {profile.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-xs uppercase tracking-wider text-muted">
                    Telepon / WhatsApp
                  </dt>
                  <dd className="mt-1 font-semibold text-forest">
                    <a
                      className="hover:underline"
                      href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`}
                    >
                      {profile.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-xs uppercase tracking-wider text-muted">LinkedIn</dt>
                  <dd className="mt-1 font-semibold text-forest">
                    <a
                      className="hover:underline"
                      href={profile.linkedin}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {profile.name}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <form
              onSubmit={handleContactSubmit}
              className="space-y-4 border border-line bg-white p-5 sm:p-6"
              noValidate
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-semibold text-ink">
                  Nama Lengkap
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Nama Anda"
                    className="mt-1.5 block min-h-11 w-full rounded-md border border-line bg-canvas px-3 text-sm font-normal text-ink placeholder:text-muted/70 focus:border-forest focus:outline-none"
                  />
                </label>
                <label className="block text-sm font-semibold text-ink">
                  Alamat Email
                  <input
                    type="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="nama@contoh.com"
                    className="mt-1.5 block min-h-11 w-full rounded-md border border-line bg-canvas px-3 text-sm font-normal text-ink placeholder:text-muted/70 focus:border-forest focus:outline-none"
                  />
                </label>
              </div>
              <label className="block text-sm font-semibold text-ink">
                Subjek <span className="font-normal text-muted">(opsional)</span>
                <input
                  type="text"
                  value={contactSubject}
                  onChange={(e) => setContactSubject(e.target.value)}
                  placeholder="Topik diskusi atau kolaborasi"
                  className="mt-1.5 block min-h-11 w-full rounded-md border border-line bg-canvas px-3 text-sm font-normal text-ink placeholder:text-muted/70 focus:border-forest focus:outline-none"
                />
              </label>
              <label className="block text-sm font-semibold text-ink">
                Pesan
                <textarea
                  required
                  rows={4}
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  placeholder="Tuliskan pesan Anda di sini..."
                  className="mt-1.5 block w-full rounded-md border border-line bg-canvas p-3 text-sm font-normal text-ink placeholder:text-muted/70 focus:border-forest focus:outline-none"
                />
              </label>

              {contactFeedback && (
                <div
                  role="status"
                  className={`rounded-md border px-3.5 py-2.5 text-sm font-medium ${
                    contactFeedback.type === 'success'
                      ? 'border-forest/30 bg-moss text-forest'
                      : 'border-[#b86b4b] bg-[#f9ece6] text-[#813d27]'
                  }`}
                >
                  {contactFeedback.text}
                </div>
              )}

              <div className="flex items-center justify-end">
                <button type="submit" disabled={isSubmitting} className={primary}>
                  <Icon kind="send" />
                  {isSubmitting ? 'Mengirim...' : 'Kirim Pesan'}
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-moss">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-x-6 py-5`}>
          <span className="font-mono font-semibold">sabill.dev</span>
          <div className="flex flex-wrap gap-x-5 text-sm text-forest">
            <a
              className="inline-flex min-h-11 items-center hover:underline"
              href={`mailto:${profile.email}`}
            >
              {profile.email}
            </a>
            <a
              className="inline-flex min-h-11 items-center hover:underline"
              href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`}
            >
              {profile.phone}
            </a>
            <a
              className="inline-flex min-h-11 items-center hover:underline"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn: {profile.name}
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
