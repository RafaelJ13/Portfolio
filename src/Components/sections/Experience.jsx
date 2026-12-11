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
        description: "Building and maintaining a production e-commerce platform. Backend development in PHP, system integrations through webhooks, product-feed operations, and native mobile contributions for Android (Kotlin) and iOS (Swift), including pre-production testing across web and mobile.",
        tags: ["PHP", "JavaScript", "Kotlin", "Swift", "MySQL", "Git", "CI/CD"],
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
        description: "Developed and maintained Paga.pt, a digital payments platform. Built responsive frontend features, implemented backend functionality in PHP including transactional email services, and designed CI/CD pipelines with GitHub Actions to automate deployment workflows.",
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
                                <span className="exp-company">{e.logo && <img src={e.logo} alt="" className={`exp-logo${e.logoSmall ? " exp-logo--small" : ""}`} />}{e.company}</span>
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
