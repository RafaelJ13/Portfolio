import '../../styles/Experience.css'
import { TAG_COLORS, ICONS } from '../../data/techStack'

const DEFAULT_TAG = { tone: 'border-neutral-300/10', hoverTone: 'hover:border-neutral-300/20 hover:bg-neutral-400/10' }
const tagStyle = (name) => TAG_COLORS[name] ?? DEFAULT_TAG

const entries = [
    {
        period: "Aug 2026 — Present",
        role: "Junior Software Developer",
        company: "Shopkit",
        logo: "https://cdn-shopkit.com/assets/logo/shopkit-abbr-white-64x64.png",
        description: "Shopkit is a Portuguese SaaS platform that lets small and medium businesses create and run online stores, with local payments, shipping and invoicing built in. My work so far: a middleware connecting the platform to external invoicing software so merchants can issue invoices from their store, fixes and improvements to the Twig storefront templates, new features for the native merchant apps (Kotlin on Android, Swift on iOS), and testing across mobile, web, frontend and backend.",
        tags: ["PHP", "Twig", "JavaScript", "Kotlin", "Swift", "APIs", "Testing", "Git"],
    },
    {
        period: "Sep 2026 — Present",
        role: "BSc — Computer Engineering",
        company: "Polytechnic Institute of Castelo Branco — ESTCB",
        logo: "https://www.ipcb.pt/apple-touch-icon.png",
        description: "EQF Level 6 degree covering software engineering, algorithms, computer architecture, networks, and systems development.",
        tags: ["Algorithms", "OOP", "Networks", "Systems"],
    },
    {
        period: "Feb 2026 — Jun 2026",
        role: "Intern — Software Developer",
        company: "Rcoders — Paga.pt",
        logoSmall: true,
        logo: "data:image/png;base64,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",
        description: "Internship on Paga.pt, a digital payments platform: responsive frontend features, PHP backend work including transactional email, and GitHub Actions pipelines that automated deployments.",
        tags: ["PHP", "JavaScript", "HTML", "CSS", "MySQL", "Git", "GitHub Actions", "CI/CD"],
    },
    {
        period: "2022 — 2023",
        role: "CTeSP — Information Systems Technologies and Programming",
        company: "Polytechnic Institute of Castelo Branco — ESTCB",
        logo: "https://www.ipcb.pt/apple-touch-icon.png",
        description: "EQF Level 5 qualification covering software engineering, OOP, relational databases, web development, and systems design.",
        tags: ["PHP", "JavaScript", "SQL", "HTML", "CSS", "OOP", "Java", "Agile", "Android SDK"],
    },
]

function Experience() {
    return (
        <section id="experience" aria-label="Experience and Education of Rafael Januário" className="min-h-screen flex flex-col justify-center pt-20 pb-12 md:pt-28 md:pb-16">
            <div className="section-bg-blob exp-blob-blue" />
            <div className="section-bg-blob exp-blob-amber" />
            <div className="max-w-4xl w-full mx-auto px-6 md:px-10 relative" style={{ zIndex: 3 }}>
                <h2 className="section-label mb-2">Experience</h2>
            </div>
            <div className="exp-list-outer relative" style={{ zIndex: 3 }}>
                <div className="exp-list">
                    {entries.map((e, i) => (
                        <div key={i} className="exp-entry">
                            <span className="exp-period">{e.period}</span>
                            <div className="exp-timeline">
                                <div className={`exp-dot${e.period.includes('Present') ? ' exp-dot--current' : ''}`} />
                            </div>
                            <div className="exp-content">
                                <span className="exp-period-mobile">{e.period}</span>
                                <h3 className="exp-role">{e.role}</h3>
                                <span className="exp-company">{e.logo && <img src={e.logo} alt="" width="20" height="20" loading="lazy" className={`exp-logo${e.logoSmall ? " exp-logo--small" : ""}`} />}{e.company}</span>
                                <p className="exp-desc">{e.description}</p>
                                {e.tags && (
                                    <div className="exp-tags">
                                        {e.tags.map((t) => {
                                            const entry = ICONS[t]
                                            return (
                                                <span key={t} style={entry ? { '--ic': entry.color } : undefined} className={`group exp-tag inline-flex items-center gap-1.5 border transition-colors duration-200 ${tagStyle(t).tone} ${tagStyle(t).hoverTone}`}>
                                                    {entry && <entry.Icon size={12} className="text-neutral-400 group-hover:[color:var(--ic)] transition-colors duration-200" />}
                                                    {t}
                                                </span>
                                            )
                                        })}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Experience
