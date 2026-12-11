import '../../styles/Projects.css'
import { TAG_COLORS, ICONS } from '../../data/techStack'

const DEFAULT_TAG = { tone: 'border-neutral-300/10', cardHoverTone: 'group-hover/card:border-neutral-300/20 group-hover/card:bg-neutral-400/10' }
const tagStyle = (name) => TAG_COLORS[name] ?? DEFAULT_TAG

const projects = [
    {
        name: "Shortify",
        description: "Spring Boot REST API that creates and resolves short links over a relational database. Built to practise layered architecture, validation and error handling in Java.",
        tags: ["Java", "Spring Boot", "REST API", "Maven"],
        url: "https://github.com/RafaelJ13/Shortify",
        thumb: "thumb-shortify",
        gridClass: "grid-shortify",
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
            </svg>
        ),
    },
    {
        name: "GitHub Migrator",
        description: "Java CLI that migrates repositories between GitHub accounts through the GitHub API: clone, recreate and push, for public and private repos. Written when I needed to move my own projects without doing it by hand.",
        tags: ["Java", "Maven", "GitHub API"],
        url: "https://github.com/RafaelJ13/github-migrator",
        thumb: "thumb-migrator",
        gridClass: "grid-migrator",
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <line x1="2" y1="12" x2="22" y2="12"/>
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
            </svg>
        ),
    },
    {
        name: "Pro Galaxy Bot",
        description: "Discord support-ticket bot used by a community of about 500 members in 2020-2021, my first product with real users. Private text/voice ticket channels, admin close-and-cleanup flow, state in MongoDB.",
        tags: ["Node.js", "Discord.js", "MongoDB"],
        url: "https://github.com/RafaelJ13/pro-galaxy-bot",
        thumb: "thumb-galaxy",
        gridClass: "grid-galaxy",
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
        ),
    },
]

function Projects() {
    return (
        <section id="projects" aria-label="Projects by Rafael Januário" className="min-h-screen flex flex-col justify-center pt-16">
            <div className="section-bg-blob projects-blob-orange" />
            <div className="section-bg-blob projects-blob-blue" />
            <div className="section-bg-blob projects-blob-purple" />
            <div className="max-w-4xl w-full mx-auto px-10 -py-3 relative" style={{ zIndex: 3 }}>
                <h2 className="section-label mb-2 mt-4">Projects</h2>
                <div className="projects-grid">
                    {projects.map((p, i) => (
                        <a
                            key={i}
                            className="project-card group/card"
                            href={p.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${p.name} — ${p.description}`}
                        >
                            <div className={`project-thumb ${p.thumb}`}>
                                <div className={`thumb-grid ${p.gridClass}`} />
                                <div className="thumb-fade" />
                                <span className="project-thumb-icon">{p.icon}</span>
                            </div>
                            <div className="project-body">
                                <h3 className="project-name">{p.name}</h3>
                                <p className="project-desc">{p.description}</p>
                                <div className="project-tags">
                                    {p.tags.map((t) => {
                                        const entry = ICONS[t]
                                        return (
                                            <span key={t} style={entry ? { '--ic': entry.color } : undefined} className={`project-tag inline-flex items-center gap-1.5 border transition-colors duration-200 ${tagStyle(t).tone} ${tagStyle(t).cardHoverTone}`}>
                                                {entry && <entry.Icon size={12} className="text-neutral-400 group-hover/card:[color:var(--ic)] transition-colors duration-200" />}
                                                {t}
                                            </span>
                                        )
                                    })}
                                </div>
                            </div>
                        </a>
                    ))}

                    <a
                        className="project-card group/card"
                        href="https://github.com/RafaelJ13/Nivora"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Nivora — Personal finance web app built with PHP and CodeIgniter 4. Money stored as integer cents, ownership-scoped data access, and an open security and correctness audit being worked through."
                    >
                        <div className="project-thumb thumb-nivora">
                            <div className="thumb-grid grid-nivora" />
                            <div className="thumb-fade" />
                            <span className="project-thumb-icon">
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/>
                                    <path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/>
                                    <path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/>
                                </svg>
                            </span>
                        </div>
                        <div className="project-body">
                            <h3 className="project-name">Nivora</h3>
                            <p className="project-desc">Personal finance app where money is stored as integer cents (never floats) and every query is scoped to the owner. A full audit found balance-calculation and mass-assignment issues; I am fixing them one by one as a study project.</p>
                            <div className="project-tags">
                                {["PHP", "CodeIgniter", "MySQL"].map((t) => {
                                    const entry = ICONS[t]
                                    return (
                                        <span key={t} style={entry ? { '--ic': entry.color } : undefined} className={`project-tag inline-flex items-center gap-1.5 border transition-colors duration-200 ${tagStyle(t).tone} ${tagStyle(t).cardHoverTone}`}>
                                            {entry && <entry.Icon size={12} className="text-neutral-400 group-hover/card:[color:var(--ic)] transition-colors duration-200" />}
                                            {t}
                                        </span>
                                    )
                                })}
                            </div>
                        </div>
                    </a>
                </div>

                <div className="mt-6 flex justify-center">
                    <a
                        href="https://github.com/RafaelJ13"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors duration-200"
                    >
                        See all projects on GitHub
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="5" y1="12" x2="19" y2="12"/>
                            <polyline points="12 5 19 12 12 19"/>
                        </svg>
                    </a>
                </div>
            </div>
        </section>
    )
}

export default Projects
