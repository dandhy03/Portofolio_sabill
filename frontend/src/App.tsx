import PortfolioChatbot from './components/PortfolioChatbot';
import { FormEvent, useEffect, useState } from 'react'
import {
  AwardIcon,
  CheckIcon,
  ChevronIcon,
  CloseIcon,
  CopyIcon,
  DownloadIcon,
  LinkedInIcon,
  MailIcon,
  MenuIcon,
  PhoneIcon,
  SendIcon,
  ToolIcon,
  ZoomIcon,
} from './components/Icons'
import { Reveal } from './components/Reveal'
import {
  ACHIEVEMENTS_DATA,
  type AchievementItem,
  EXPERIENCES_DATA,
  type ExperienceCategory,
  HERO_SKILL_PILLS,
  MARQUEE_TOOLS,
  PROFILE_DATA,
  PROJECTS_DATA,
  type ProjectItem,
  SKILLS_CERTIFICATIONS_DATA,
} from './data/portfolio'

const WEB3FORMS_ACCESS_KEY = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '').trim()
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
] as const

const EXPERIENCE_FILTERS: { key: ExperienceCategory; label: string }[] = [
  { key: 'all', label: 'Semua' },
  { key: 'work', label: 'Pengalaman Kerja' },
  { key: 'organization', label: 'Organisasi' },
  { key: 'committee', label: 'Kepanitiaan' },
]

const CATEGORY_LABELS: Record<string, string> = {
  work: 'Pengalaman Kerja',
  organization: 'Organisasi',
  committee: 'Kepanitiaan',
}

const ACHIEVEMENT_ACCENTS: Record<
  AchievementItem['accent'],
  { gradient: string; badge: string; ring: string }
> = {
  emerald: {
    gradient: 'from-emerald-900 via-forest to-emerald-700',
    badge: 'bg-emerald-100 text-emerald-900 border-emerald-300',
    ring: 'hover:border-emerald-400 hover:shadow-[0_14px_34px_-12px_rgba(16,185,129,0.35)]',
  },
  teal: {
    gradient: 'from-slate-800 via-teal-900 to-emerald-800',
    badge: 'bg-teal-100 text-teal-900 border-teal-300',
    ring: 'hover:border-teal-400 hover:shadow-[0_14px_34px_-12px_rgba(20,184,166,0.35)]',
  },
  amber: {
    gradient: 'from-slate-900 via-emerald-950 to-amber-900',
    badge: 'bg-amber-100 text-amber-900 border-amber-300',
    ring: 'hover:border-amber-400 hover:shadow-[0_14px_34px_-12px_rgba(245,158,11,0.32)]',
  },
  sky: {
    gradient: 'from-slate-900 via-forest to-sky-900',
    badge: 'bg-sky-100 text-sky-900 border-sky-300',
    ring: 'hover:border-sky-400 hover:shadow-[0_14px_34px_-12px_rgba(14,165,233,0.32)]',
  },
}

const WRAP = 'mx-auto w-full max-w-[1248px] px-5 sm:px-8'
const PRIMARY_CTA =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-forest via-emerald-800 to-emerald-700 px-5 text-sm font-bold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_-6px_rgba(16,185,129,0.45)] disabled:cursor-not-allowed disabled:opacity-60'
const SECONDARY_CTA =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-emerald-700/25 bg-white px-5 text-sm font-bold text-forest shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500/50 hover:bg-moss hover:shadow-[0_10px_24px_-8px_rgba(45,71,57,0.2)]'

function SectionHeading({
  index,
  eyebrow,
  title,
  subtitle,
}: {
  index: string
  eyebrow: string
  title: string
  subtitle?: string
}) {
  return (
    <div className="mb-8">
      <div className="mb-2.5 flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
        <span className="rounded-md bg-emerald-100/80 px-2 py-0.5 text-forest">{index}</span>
        <span className="h-px w-8 bg-gradient-to-r from-emerald-500 to-transparent" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-[34px]">
        {title}
      </h2>
      {subtitle && <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">{subtitle}</p>}
    </div>
  )
}

function Tags({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span
          key={item}
          className="rounded-lg border border-emerald-900/10 bg-moss/90 px-2.5 py-1 font-mono text-xs font-medium text-forest transition-colors hover:border-emerald-500/40 hover:bg-emerald-50"
        >
          {item}
        </span>
      ))}
    </div>
  )
}

function AchievementArtwork({ item }: { item: AchievementItem }) {
  const accent = ACHIEVEMENT_ACCENTS[item.accent]
  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br ${accent.gradient} p-5 text-white`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 size-36 rounded-full bg-white/10 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 -left-8 size-32 rounded-full bg-emerald-400/20 blur-xl"
      />
      <div className="relative flex items-center justify-between">
        <span className="inline-flex size-10 items-center justify-center rounded-xl border border-white/20 bg-white/15 backdrop-blur-xs">
          <AwardIcon size={20} />
        </span>
        <span className="rounded-full border border-white/25 bg-white/10 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-white/95">
          {item.period}
        </span>
      </div>
      <div className="relative mt-4">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-200">
          {item.organizer}
        </p>
        <p className="mt-1 line-clamp-2 text-lg font-extrabold leading-snug text-white">
          {item.awardLabel}
        </p>
      </div>
    </div>
  )
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSkillPill, setActiveSkillPill] = useState<string>('ESP32 & IoT')
  const [activeFilter, setActiveFilter] = useState<ExperienceCategory>('all')

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const [selectedAchievementIndex, setSelectedAchievementIndex] = useState<number | null>(null)
  const [portraitFailed, setPortraitFailed] = useState(false)

  const [copiedEmail, setCopiedEmail] = useState(false)
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  const [contactName, setContactName] = useState('')
  const [contactEmail, setContactEmail] = useState('')
  const [contactSubject, setContactSubject] = useState('')
  const [contactMessage, setContactMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [contactFeedback, setContactFeedback] = useState<{
    type: 'success' | 'error'
    text: string
    mailtoHref?: string
  } | null>(null)

  const profile = PROFILE_DATA
  const selectedAchievement =
    selectedAchievementIndex !== null ? ACHIEVEMENTS_DATA[selectedAchievementIndex] : null

  useEffect(() => {
    const isModalOpen = selectedProject !== null || selectedAchievementIndex !== null
    if (!isModalOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setSelectedProject(null)
        setSelectedAchievementIndex(null)
      } else if (selectedAchievementIndex !== null) {
        if (e.key === 'ArrowRight') {
          setSelectedAchievementIndex((prev) =>
            prev === null ? null : (prev + 1) % ACHIEVEMENTS_DATA.length,
          )
        } else if (e.key === 'ArrowLeft') {
          setSelectedAchievementIndex((prev) =>
            prev === null
              ? null
              : (prev - 1 + ACHIEVEMENTS_DATA.length) % ACHIEVEMENTS_DATA.length,
          )
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedProject, selectedAchievementIndex])

  async function handleCopyEmail() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email)
      } else {
        const tempInput = document.createElement('input')
        tempInput.value = profile.email
        document.body.appendChild(tempInput)
        tempInput.select()
        document.execCommand('copy')
        document.body.removeChild(tempInput)
      }
      setCopiedEmail(true)
      setToastMessage(`Copied! ${profile.email}`)
      window.setTimeout(() => setCopiedEmail(false), 2400)
      window.setTimeout(() => setToastMessage(null), 2600)
    } catch {
      setToastMessage(`Email: ${profile.email}`)
      window.setTimeout(() => setToastMessage(null), 2600)
    }
  }

  function openMailtoFallback(name: string, email: string, subject: string, message: string) {
    const mailSubject = subject || `Pesan Portofolio dari ${name}`
    const mailBody = [`Nama: ${name}`, `Email: ${email}`, '', message].join('\n')
    const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`
    window.location.href = mailtoHref
    return mailtoHref
  }

  async function handleContactSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setContactFeedback(null)

    const name = contactName.trim()
    const email = contactEmail.trim()
    const subject = contactSubject.trim()
    const message = contactMessage.trim()

    if (!name || !email || !message) {
      setContactFeedback({
        type: 'error',
        text: 'Mohon lengkapi nama, email, dan pesan Anda.',
      })
      return
    }

    if (!EMAIL_PATTERN.test(email)) {
      setContactFeedback({
        type: 'error',
        text: 'Format alamat email tidak valid.',
      })
      return
    }

    if (WEB3FORMS_ACCESS_KEY) {
      setIsSubmitting(true)
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            name,
            email,
            subject: subject || `Pesan Portofolio dari ${name}`,
            message,
          }),
        })
        const result = (await res.json()) as { success?: boolean; message?: string }
        if (!res.ok || !result.success) {
          throw new Error(result.message || 'Gagal mengirim pesan melalui Web3Forms.')
        }

        setContactFeedback({
          type: 'success',
          text: 'Terima kasih! Pesan Anda berhasil dikirim.',
        })
        setContactName('')
        setContactEmail('')
        setContactSubject('')
        setContactMessage('')
        return
      } catch {
        const mailtoHref = openMailtoFallback(name, email, subject, message)
        setContactFeedback({
          type: 'success',
          text: `Aplikasi email Anda telah dibuka untuk mengirim pesan ke ${profile.email}. Terima kasih!`,
          mailtoHref,
        })
        setContactName('')
        setContactEmail('')
        setContactSubject('')
        setContactMessage('')
        return
      } finally {
        setIsSubmitting(false)
      }
    }

    const mailtoHref = openMailtoFallback(name, email, subject, message)
    setContactFeedback({
      type: 'success',
      text: `Aplikasi email Anda telah dibuka untuk mengirim pesan ke ${profile.email}. Terima kasih!`,
      mailtoHref,
    })
    setContactName('')
    setContactEmail('')
    setContactSubject('')
    setContactMessage('')
  }

  const displayedExperiences =
    activeFilter === 'all'
      ? EXPERIENCES_DATA
      : EXPERIENCES_DATA.filter((exp) => exp.category === activeFilter)

  const categoryCounts: Record<ExperienceCategory, number> = {
    all: EXPERIENCES_DATA.length,
    work: EXPERIENCES_DATA.filter((e) => e.category === 'work').length,
    organization: EXPERIENCES_DATA.filter((e) => e.category === 'organization').length,
    committee: EXPERIENCES_DATA.filter((e) => e.category === 'committee').length,
  }

  const marqueeLoop = [...MARQUEE_TOOLS, ...MARQUEE_TOOLS]

  return (
    <div
      lang="id"
      className="min-h-screen bg-[radial-gradient(circle_at_top_right,_rgba(16,185,129,0.08),_transparent_42%),linear-gradient(to_bottom,_#f9f9f6,_#ffffff_35%,_#f9f9f6)] font-sans text-ink"
    >
      {/* Floating Copy Email Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl border border-emerald-400/50 bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-xl"
        >
          <span className="inline-flex size-5 items-center justify-center rounded-full bg-emerald-500 text-white">
            <CheckIcon size={13} />
          </span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. Sticky Glass Navbar */}
      <header className="sticky top-0 z-30 border-b border-emerald-900/10 bg-white/80 backdrop-blur-md">
        <div className={`${WRAP} flex min-h-[72px] items-center justify-between gap-4`}>
          <a
            href="#home"
            className="inline-flex min-h-11 items-center gap-1.5 text-xl font-extrabold tracking-tight text-slate-900 transition-transform hover:scale-[1.02]"
          >
            <span>Sabill</span>
            <span className="text-emerald-600">.</span>
          </a>

          <nav aria-label="Navigasi utama" className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="relative py-2 text-sm font-semibold text-slate-600 transition-colors hover:text-emerald-700"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a href="#contact" className={`${PRIMARY_CTA} hidden sm:inline-flex`}>
              <MailIcon size={16} />
              Contact Me
            </a>
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex size-11 items-center justify-center rounded-xl border border-line bg-white text-slate-800 transition-colors hover:border-emerald-400 hover:bg-moss md:hidden"
            >
              <MenuIcon open={mobileMenuOpen} />
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-line bg-white/95 px-5 py-4 backdrop-blur-md md:hidden">
            <nav aria-label="Navigasi mobile" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-moss hover:text-emerald-800"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className={`${PRIMARY_CTA} mt-2 w-full`}
              >
                <MailIcon size={16} />
                Contact Me
              </a>
            </nav>
          </div>
        )}
      </header>

      <main>
        {/* 2. Animated Split Hero Section */}
        <section id="home" className="scroll-mt-24 border-b border-line/80 pb-10 pt-10 sm:pt-14 lg:pt-16">
          <div className={WRAP}>
            <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_0.9fr] lg:gap-14">
              {/* Left Column */}
              <div>
                <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-50/90 px-3.5 py-1.5 text-xs font-semibold text-emerald-900 shadow-2xs">
                  <span className="size-2 animate-pulse rounded-full bg-emerald-500" />
                  <span>{profile.education.major}</span>
                  <span className="text-emerald-600">·</span>
                  <span>{profile.education.university}</span>
                  <span className="text-emerald-600">·</span>
                  <span className="font-mono font-bold text-forest">IPK {profile.education.gpa}</span>
                </div>

                <h1 className="mt-5 text-[38px] font-extrabold leading-[1.08] tracking-[-0.04em] text-slate-900 sm:text-[54px] lg:text-[62px]">
                  Achmad Sabill{' '}
                  <span className="bg-gradient-to-r from-forest via-emerald-700 to-teal-600 bg-clip-text text-transparent">
                    Aldandhy Nadjar
                  </span>
                </h1>

                <p className="mt-4 max-w-[610px] text-base leading-relaxed text-slate-600 sm:text-lg">
                  {profile.summary}
                </p>

                {/* Hero Action Buttons */}
                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <a href="#contact" className={PRIMARY_CTA}>
                    <MailIcon size={17} />
                    Contact Me
                  </a>
                  <a
                    href="/cv_achmad_sabill.pdf"
                    download="cv_achmad_sabill.pdf"
                    className={SECONDARY_CTA}
                  >
                    <DownloadIcon size={17} />
                    Unduh CV
                  </a>
                </div>

                {/* Colorful Interactive Skill Pills */}
                <div className="mt-8">
                  <p className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-widest text-slate-500">
                    Core Engineering Stack
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {HERO_SKILL_PILLS.map((pill) => {
                      const isSelected = activeSkillPill === pill.label
                      return (
                        <button
                          key={pill.label}
                          type="button"
                          onClick={() => setActiveSkillPill(pill.label)}
                          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all duration-300 hover:-translate-y-0.5 ${pill.badgeClass} ${
                            isSelected ? 'ring-2 ring-emerald-500/40 ring-offset-1' : ''
                          }`}
                        >
                          <span className={`size-2 rounded-full ${pill.dotClass}`} />
                          <span>{pill.label}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>

              {/* Right Column: Framed Portrait Card + Floating Badge + Caption */}
              <div className="relative mx-auto w-full max-w-[400px] lg:mx-0 lg:ml-auto">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-emerald-400/25 via-teal-300/15 to-amber-200/20 blur-2xl"
                />

                {/* Overlapping Floating Status Badge */}
                <div className="animate-float-gentle absolute -left-3 top-6 z-20 inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-white/95 px-3.5 py-2 text-xs font-bold text-slate-800 shadow-lg backdrop-blur-md sm:-left-6">
                  <span className="relative flex size-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
                  </span>
                  <span>Energy Systems &amp; IoT</span>
                </div>

                {/* Portrait Frame */}
                <div className="group relative overflow-hidden rounded-3xl border border-emerald-900/15 bg-white p-2.5 shadow-[0_22px_50px_-15px_rgba(28,35,31,0.18)] transition-all duration-500 hover:-translate-y-1.5 hover:rotate-[0.6deg] hover:border-emerald-500/40 hover:shadow-[0_28px_60px_-15px_rgba(16,185,129,0.28)]">
                  <div className="relative aspect-[4/4.6] overflow-hidden rounded-2xl bg-slate-100">
                    {!portraitFailed ? (
                      <img
                        src={profile.portraitImage}
                        alt={profile.name}
                        onError={() => setPortraitFailed(true)}
                        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-forest to-emerald-800 p-6 text-center text-white">
                        <span className="text-4xl font-extrabold">AS</span>
                        <span className="mt-2 text-sm text-emerald-100">{profile.shortName}</span>
                      </div>
                    )}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/45 to-transparent"
                    />
                  </div>

                  {/* Clean Caption Card */}
                  <div className="mt-2.5 rounded-2xl border border-emerald-900/10 bg-gradient-to-r from-moss/80 via-white to-emerald-50/70 px-4 py-3">
                    <p className="text-sm font-extrabold tracking-tight text-slate-900">
                      {profile.shortName} · {profile.education.major} · ITPLN
                    </p>
                    <div className="mt-1 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] font-medium text-emerald-800">
                      <span>{profile.highlights[1]?.value} · Vietech 2026</span>
                      <span>VP SRE IT-PLN</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom of Hero: Infinite Smooth-Scrolling Horizontal Marquee Ticker */}
            <div className="mt-12 overflow-hidden rounded-2xl border border-emerald-900/10 bg-white/90 py-3.5 shadow-xs">
              <div className="animate-marquee items-center gap-4 px-2">
                {marqueeLoop.map((tool, idx) => (
                  <div
                    key={`${tool.id}-${idx}`}
                    className={`inline-flex shrink-0 items-center gap-2.5 rounded-xl border px-4 py-2 text-sm font-bold shadow-2xs transition-transform duration-300 hover:scale-105 ${tool.accentClass}`}
                  >
                    <ToolIcon id={tool.id} />
                    <span>{tool.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Interactive Projects Section with Project Photos */}
        <section id="projects" className="scroll-mt-24 border-b border-line/80 py-14 sm:py-16">
          <div className={WRAP}>
            <Reveal>
              <SectionHeading
                index="01"
                eyebrow="Projects & Research"
                title="Proyek Teknik & Riset Unggulan"
                subtitle="Dokumentasi sistem IoT, rekayasa bioenergi, dan riset material energi. Klik kartu mana saja untuk memperbesar pratinjau."
              />
            </Reveal>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {PROJECTS_DATA.map((project, idx) => {
                const isOngoing = project.status.toUpperCase() === 'ON PROGRESS'
                return (
                  <Reveal key={project.id} delayMs={idx * 90}>
                    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-400/70 hover:shadow-[0_18px_40px_-14px_rgba(16,185,129,0.28)]">
                      {/* Project Photo Thumbnail */}
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 text-left focus-visible:outline-emerald-600"
                        aria-label={`Perbesar pratinjau ${project.shortTitle}`}
                      >
                        <img
                          src={project.image}
                          alt={project.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-900/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-90"
                        />
                        <span className="absolute left-3.5 top-3.5 rounded-full border border-white/25 bg-slate-900/75 px-3 py-1 font-mono text-[11px] font-semibold text-white backdrop-blur-sm">
                          {project.category}
                        </span>
                        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-white/90 px-2.5 py-1.5 text-xs font-bold text-slate-900 opacity-90 shadow-sm backdrop-blur-xs transition-all duration-300 group-hover:bg-emerald-600 group-hover:text-white">
                          <ZoomIcon size={14} />
                          Preview
                        </span>
                      </button>

                      {/* Card Body */}
                      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono text-xs font-semibold text-slate-400">
                              {project.period}
                            </span>
                            <span
                              className={
                                isOngoing
                                  ? 'rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 font-mono text-[11px] font-bold text-amber-800'
                                  : 'rounded-full border border-emerald-300 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-800'
                              }
                            >
                              {project.status}
                            </span>
                          </div>

                          <h3 className="mt-3 text-lg font-extrabold leading-snug text-slate-900 transition-colors group-hover:text-forest">
                            <button
                              type="button"
                              onClick={() => setSelectedProject(project)}
                              className="text-left hover:underline"
                            >
                              {project.title}
                            </button>
                          </h3>
                          <p className="mt-1 font-mono text-xs font-medium text-slate-500">
                            {project.organizer}
                          </p>
                          <p className="mt-3 text-sm leading-relaxed text-slate-600">
                            {project.description}
                          </p>
                        </div>

                        <div className="mt-5 pt-2">
                          <Tags items={project.tags} />
                        </div>
                      </div>
                    </article>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </section>

        {/* 4. Experience & Skills Section */}
        <section id="experience" className="scroll-mt-24 border-b border-line/80 py-14 sm:py-16">
          <div className={WRAP}>
            <Reveal>
              <SectionHeading
                index="02"
                eyebrow="Experience & Leadership"
                title="Pengalaman Kerja, Organisasi & Kepanitiaan"
                subtitle="Rekam jejak asisten laboratorium, kepemimpinan organisasi energi terbarukan, dan manajemen acara kampus."
              />
            </Reveal>

            <div
              role="group"
              aria-label="Filter pengalaman"
              className="mb-6 flex flex-wrap gap-2.5"
            >
              {EXPERIENCE_FILTERS.map(({ key, label }) => {
                const active = activeFilter === key
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveFilter(key)}
                    className={`inline-flex min-h-11 items-center gap-2 rounded-xl border px-4 text-sm font-bold transition-all duration-300 ${
                      active
                        ? 'border-forest bg-gradient-to-r from-forest to-emerald-700 text-white shadow-sm'
                        : 'border-line bg-white text-slate-700 hover:-translate-y-0.5 hover:border-emerald-400 hover:bg-moss hover:text-forest'
                    }`}
                  >
                    <span>{label}</span>
                    <span
                      className={`rounded-md px-2 py-0.5 font-mono text-xs ${
                        active ? 'bg-white/20 text-white' : 'bg-moss text-forest'
                      }`}
                    >
                      {categoryCounts[key]}
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-xs">
              <ul aria-label="Daftar pengalaman">
                {displayedExperiences.map((exp) => (
                  <li
                    key={exp.id}
                    className="grid gap-2.5 border-b border-line p-5 transition-colors last:border-b-0 hover:bg-moss/40 sm:grid-cols-[270px_1fr] sm:gap-6 sm:p-6"
                  >
                    <div className="flex flex-col items-start gap-2">
                      <span className="font-mono text-xs font-semibold text-emerald-800">
                        {exp.period}
                      </span>
                      <span className="rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-forest">
                        {CATEGORY_LABELS[exp.category] ?? exp.category}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-base font-extrabold text-slate-900">
                        {exp.role} — <span className="text-forest">{exp.organization}</span>
                      </h3>
                      {exp.description && (
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                          {exp.description}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Skills, Training & Certifications Grid */}
            <Reveal delayMs={100} className="mt-10">
              <h3 className="mb-4 text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
                Keahlian Teknis, Pelatihan &amp; Sertifikasi
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {SKILLS_CERTIFICATIONS_DATA.map((group) => (
                  <article
                    key={group.category}
                    className="rounded-2xl border border-line bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400/60 hover:shadow-[0_12px_30px_-12px_rgba(16,185,129,0.22)] sm:p-6"
                  >
                    <h4 className="mb-3 font-extrabold text-slate-900">{group.category}</h4>
                    <Tags items={group.items} />
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* 5. Championships & Achievements Gallery ("Kejuaraan & Prestasi") */}
        <section id="achievements" className="scroll-mt-24 border-b border-line/80 py-14 sm:py-16">
          <div className={WRAP}>
            <Reveal>
              <SectionHeading
                index="03"
                eyebrow="Championships & Awards"
                title="Kejuaraan & Prestasi"
                subtitle="Pencapaian kompetisi internasional, debat nasional, kepemimpinan daerah, dan olimpiade sains. Klik kartu untuk membuka lightbox dokumentasi."
              />
            </Reveal>

            <div className="grid gap-5 sm:grid-cols-2">
              {ACHIEVEMENTS_DATA.map((item, idx) => {
                const accent = ACHIEVEMENT_ACCENTS[item.accent]
                return (
                  <Reveal key={item.id} delayMs={idx * 80}>
                    <button
                      type="button"
                      onClick={() => setSelectedAchievementIndex(idx)}
                      className={`group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-line bg-white text-left shadow-xs transition-all duration-300 hover:-translate-y-1 ${accent.ring}`}
                    >
                      <div className="relative aspect-[16/9] w-full overflow-hidden">
                        {item.image ? (
                          <>
                            <img
                              src={item.image}
                              alt={item.title}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-900/20 to-transparent"
                            />
                            <span className="absolute bottom-3 left-3.5 rounded-full border border-white/25 bg-slate-900/75 px-3 py-1 font-mono text-[11px] font-bold text-white backdrop-blur-sm">
                              {item.period}
                            </span>
                          </>
                        ) : (
                          <AchievementArtwork item={item} />
                        )}
                        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-lg bg-white/90 px-2.5 py-1 text-xs font-bold text-slate-900 shadow-sm backdrop-blur-xs transition-colors group-hover:bg-emerald-600 group-hover:text-white">
                          <ZoomIcon size={13} />
                          Lihat Detail
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                        <div>
                          <span
                            className={`inline-block rounded-full border px-2.5 py-1 font-mono text-[11px] font-bold ${accent.badge}`}
                          >
                            {item.awardLabel}
                          </span>
                          <h3 className="mt-3 text-lg font-extrabold leading-snug text-slate-900 group-hover:text-forest">
                            {item.title}
                          </h3>
                          <p className="mt-1 font-mono text-xs font-medium text-slate-500">
                            {item.organizer}
                          </p>
                          <p className="mt-3 text-sm leading-relaxed text-slate-600">
                            {item.description}
                          </p>
                        </div>
                        <div className="mt-4 pt-2">
                          <Tags items={item.tags} />
                        </div>
                      </div>
                    </button>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </section>

        {/* 6. Contact Section with Direct Email Copy + LinkedIn + Contact Form */}
        <section id="contact" className="scroll-mt-24 py-14 sm:py-16">
          <div className={WRAP}>
            <Reveal>
              <SectionHeading
                index="04"
                eyebrow="Get in Touch"
                title="Hubungi Saya & Kolaborasi"
                subtitle="Terbuka untuk diskusi riset energi terbarukan, proyek IoT & Machine Learning, kolaborasi organisasi, maupun peluang magang dan karir."
              />
            </Reveal>

            <div className="grid gap-6 lg:grid-cols-[1fr_1.35fr]">
              {/* Direct Email + LinkedIn Card */}
              <Reveal className="flex flex-col justify-between rounded-2xl border border-emerald-900/15 bg-gradient-to-br from-white via-white to-emerald-50/70 p-6 shadow-xs">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-xs font-bold text-emerald-800">
                    <span className="size-2 rounded-full bg-emerald-500" />
                    Direct Contact Channels
                  </span>

                  <h3 className="mt-4 text-xl font-extrabold text-slate-900">
                    Kirim Email atau Terhubung di LinkedIn
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Salin alamat email saya dalam satu klik, kirim email langsung melalui aplikasi
                    email Anda, atau kunjungi profil LinkedIn saya.
                  </p>

                  {/* Direct Email Box */}
                  <div className="mt-6 rounded-2xl border border-emerald-900/15 bg-white p-4 shadow-2xs">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Direct Email
                    </span>
                    <a
                      href={`mailto:${profile.email}`}
                      className="mt-1 block break-all text-base font-extrabold text-forest hover:underline sm:text-lg"
                    >
                      {profile.email}
                    </a>
                    <div className="mt-3.5 flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-emerald-600/30 bg-emerald-50 px-3.5 text-xs font-bold text-emerald-900 transition-all hover:border-emerald-500 hover:bg-emerald-100"
                      >
                        {copiedEmail ? <CheckIcon size={15} /> : <CopyIcon size={15} />}
                        {copiedEmail ? 'Copied!' : 'Copy Email'}
                      </button>
                      <a
                        href={`mailto:${profile.email}`}
                        className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-forest px-3.5 text-xs font-bold text-white transition-all hover:bg-emerald-800"
                      >
                        <MailIcon size={15} />
                        Send Email
                      </a>
                    </div>
                  </div>

                  {/* LinkedIn Prominent Button */}
                  <div className="mt-4">
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-2xl border border-[#0A66C2]/25 bg-[#0A66C2] px-5 text-sm font-bold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#004182] hover:shadow-[0_12px_28px_-8px_rgba(10,102,194,0.45)]"
                    >
                      <LinkedInIcon size={19} />
                      Connect on LinkedIn
                    </a>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 text-sm text-slate-600">
                  <a
                    href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`}
                    className="inline-flex items-center gap-2 font-semibold text-forest hover:underline"
                  >
                    <PhoneIcon size={16} />
                    {profile.phone}
                  </a>
                  <span className="font-mono text-xs text-slate-500">Jakarta · ITPLN</span>
                </div>
              </Reveal>

              {/* Contact Form */}
              <Reveal delayMs={80}>
                <form
                  onSubmit={handleContactSubmit}
                  className="space-y-4 rounded-2xl border border-line bg-white p-6 shadow-xs"
                  noValidate
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block text-sm font-semibold text-slate-800">
                      Nama Lengkap
                      <input
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Nama Anda"
                        className="mt-1.5 block min-h-11 w-full rounded-xl border border-line bg-canvas px-3.5 text-sm font-normal text-slate-900 placeholder:text-slate-400 transition-colors focus:border-emerald-600 focus:bg-white focus:outline-none"
                      />
                    </label>
                    <label className="block text-sm font-semibold text-slate-800">
                      Alamat Email
                      <input
                        type="email"
                        required
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="nama@contoh.com"
                        className="mt-1.5 block min-h-11 w-full rounded-xl border border-line bg-canvas px-3.5 text-sm font-normal text-slate-900 placeholder:text-slate-400 transition-colors focus:border-emerald-600 focus:bg-white focus:outline-none"
                      />
                    </label>
                  </div>
                  <label className="block text-sm font-semibold text-slate-800">
                    Subjek <span className="font-normal text-slate-400">(opsional)</span>
                    <input
                      type="text"
                      value={contactSubject}
                      onChange={(e) => setContactSubject(e.target.value)}
                      placeholder="Topik diskusi atau kolaborasi"
                      className="mt-1.5 block min-h-11 w-full rounded-xl border border-line bg-canvas px-3.5 text-sm font-normal text-slate-900 placeholder:text-slate-400 transition-colors focus:border-emerald-600 focus:bg-white focus:outline-none"
                    />
                  </label>
                  <label className="block text-sm font-semibold text-slate-800">
                    Pesan
                    <textarea
                      required
                      rows={5}
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="Tuliskan pesan Anda di sini..."
                      className="mt-1.5 block w-full rounded-xl border border-line bg-canvas p-3.5 text-sm font-normal text-slate-900 placeholder:text-slate-400 transition-colors focus:border-emerald-600 focus:bg-white focus:outline-none"
                    />
                  </label>

                  {contactFeedback && (
                    <div
                      role="status"
                      className={`rounded-xl border px-4 py-3 text-sm font-medium ${
                        contactFeedback.type === 'success'
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                          : 'border-amber-300 bg-amber-50 text-amber-900'
                      }`}
                    >
                      <p>{contactFeedback.text}</p>
                      {contactFeedback.mailtoHref && (
                        <a
                          href={contactFeedback.mailtoHref}
                          className="mt-1 inline-block font-bold underline hover:opacity-80"
                        >
                          Klik di sini jika aplikasi email belum terbuka otomatis
                        </a>
                      )}
                    </div>
                  )}

                  <div className="flex items-center justify-end">
                    <button type="submit" disabled={isSubmitting} className={PRIMARY_CTA}>
                      <SendIcon size={16} />
                      {isSubmitting ? 'Mengirim...' : 'Kirim Pesan'}
                    </button>
                  </div>
                </form>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-emerald-900/10 bg-gradient-to-b from-moss/80 to-emerald-50/60">
        <div
          className={`${WRAP} flex flex-col gap-5 py-8 sm:flex-row sm:items-center sm:justify-between`}
        >
          <div>
            <a href="#home" className="text-lg font-extrabold tracking-tight text-slate-900">
              Sabill<span className="text-emerald-600">.</span>
            </a>
            <p className="mt-1 text-xs text-slate-600">
              {profile.name} · {profile.education.major} · {profile.education.university}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-emerald-900/15 bg-white px-3.5 text-xs font-bold text-forest transition-colors hover:border-emerald-500 hover:bg-emerald-50"
            >
              <MailIcon size={15} />
              {profile.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-emerald-900/15 bg-white px-3 text-xs font-bold text-slate-700 transition-colors hover:border-emerald-500 hover:text-forest"
            >
              {copiedEmail ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
              {copiedEmail ? 'Copied!' : 'Copy Email'}
            </button>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-[#0A66C2] px-3.5 text-xs font-bold text-white transition-colors hover:bg-[#004182]"
            >
              <LinkedInIcon size={15} />
              Connect on LinkedIn
            </a>
          </div>
        </div>
      </footer>

      {/* Project Preview Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/15 bg-white shadow-2xl"
          >
            <div className="relative aspect-[16/9] w-full bg-slate-900">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="h-full w-full object-contain"
              />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Tutup pratinjau proyek"
                className="absolute right-4 top-4 inline-flex size-10 items-center justify-center rounded-full bg-slate-900/80 text-white backdrop-blur-sm transition-colors hover:bg-emerald-600"
              >
                <CloseIcon size={18} />
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-emerald-100 px-3 py-1 font-mono text-xs font-bold text-emerald-900">
                  {selectedProject.category}
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 font-mono text-xs font-semibold text-slate-700">
                  {selectedProject.status}
                </span>
                <span className="ml-auto font-mono text-xs text-slate-500">
                  {selectedProject.period}
                </span>
              </div>
              <h3 className="mt-3 text-xl font-extrabold text-slate-900 sm:text-2xl">
                {selectedProject.title}
              </h3>
              <p className="mt-1 font-mono text-xs font-medium text-slate-500">
                {selectedProject.organizer}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                {selectedProject.description}
              </p>
              <div className="mt-5">
                <Tags items={selectedProject.tags} />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Achievement Lightbox Modal */}
      {selectedAchievement && selectedAchievementIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedAchievement.title}
          onClick={() => setSelectedAchievementIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/15 bg-white shadow-2xl"
          >
            <div className="relative aspect-[16/9] w-full bg-slate-900">
              {selectedAchievement.image ? (
                <img
                  src={selectedAchievement.image}
                  alt={selectedAchievement.title}
                  className="h-full w-full object-contain"
                />
              ) : (
                <AchievementArtwork item={selectedAchievement} />
              )}

              <button
                type="button"
                onClick={() => setSelectedAchievementIndex(null)}
                aria-label="Tutup lightbox prestasi"
                className="absolute right-4 top-4 inline-flex size-10 items-center justify-center rounded-full bg-slate-900/80 text-white backdrop-blur-sm transition-colors hover:bg-emerald-600"
              >
                <CloseIcon size={18} />
              </button>

              <button
                type="button"
                onClick={() =>
                  setSelectedAchievementIndex(
                    (selectedAchievementIndex - 1 + ACHIEVEMENTS_DATA.length) %
                      ACHIEVEMENTS_DATA.length,
                  )
                }
                aria-label="Prestasi sebelumnya"
                className="absolute left-3 top-1/2 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-slate-900/75 text-white backdrop-blur-sm transition-colors hover:bg-emerald-600"
              >
                <ChevronIcon direction="left" size={18} />
              </button>
              <button
                type="button"
                onClick={() =>
                  setSelectedAchievementIndex(
                    (selectedAchievementIndex + 1) % ACHIEVEMENTS_DATA.length,
                  )
                }
                aria-label="Prestasi berikutnya"
                className="absolute right-3 top-1/2 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-slate-900/75 text-white backdrop-blur-sm transition-colors hover:bg-emerald-600"
              >
                <ChevronIcon direction="right" size={18} />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-emerald-100 px-3 py-1 font-mono text-xs font-bold text-emerald-900">
                  {selectedAchievement.awardLabel}
                </span>
                <span className="ml-auto font-mono text-xs text-slate-500">
                  {selectedAchievementIndex + 1} / {ACHIEVEMENTS_DATA.length} ·{' '}
                  {selectedAchievement.period}
                </span>
              </div>
              <h3 className="mt-3 text-xl font-extrabold text-slate-900 sm:text-2xl">
                {selectedAchievement.title}
              </h3>
              <p className="mt-1 font-mono text-xs font-medium text-slate-500">
                {selectedAchievement.organizer}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                {selectedAchievement.description}
              </p>
              <div className="mt-5">
                <Tags items={selectedAchievement.tags} />
              </div>
            </div>
          </div>
        </div>
      )}
      <PortfolioChatbot />
    </div>
  )
}
