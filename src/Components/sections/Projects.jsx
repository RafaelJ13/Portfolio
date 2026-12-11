import { usePreferences } from '../../preferences.jsx'
import '../../styles/Projects.css'
import { TAG_COLORS, ICONS } from '../../data/techStack'

const DEFAULT_TAG = { tone: 'border-neutral-300/10', cardHoverTone: 'group-hover/card:border-neutral-300/20 group-hover/card:bg-neutral-400/10' }
const tagStyle = (name) => TAG_COLORS[name] ?? DEFAULT_TAG

const projects = [
    {
        name: "Shortify",
        descKey: "shortify",
        tags: ["Java", "Spring Boot", "REST API", "Maven"],
        url: "https://github.com/RafaelJ13/Shortify",
        thumb: "thumb-shortify",
        shot: "/shots/shortify-dark.png",
        shotLight: "/shots/shortify-light.png",
        shotAlt: "Shortify API — Swagger UI a encurtar um URL",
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
        descKey: "migrator",
        tags: ["Java", "Maven", "GitHub API"],
        url: "https://github.com/RafaelJ13/github-migrator",
        thumb: "thumb-migrator",
        shot: "/shots/migrator-dark.png",
        shotLight: "/shots/migrator-light.png",
        shotAlt: "GitHub Migrator — terminal a migrar repositórios entre contas",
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
        descKey: "galaxy",
        tags: ["Node.js", "Discord.js", "MongoDB"],
        url: "https://github.com/RafaelJ13/pro-galaxy-bot",
        thumb: "thumb-galaxy",
        shot: "/shots/galaxy-dark.png",
        shotLight: "/shots/galaxy-light.png",
        shotAlt: "Pro Galaxy Bot — ticket de suporte privado no Discord",
        gridClass: "grid-galaxy",
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
        ),
    },
]

function Projects() {
    const { t } = usePreferences()
    return (
        <section id="projects" aria-label={t.aria.projects} className="min-h-screen flex flex-col justify-center pt-16">
            <div className="section-bg-blob projects-blob-orange" />
            <div className="section-bg-blob projects-blob-blue" />
            <div className="section-bg-blob projects-blob-purple" />
            <div className="max-w-4xl w-full mx-auto px-10 -py-3 relative" style={{ zIndex: 3 }}>
                <h2 className="section-label mb-2 mt-4">{t.projectsLabel}</h2>
                <div className="projects-grid">
                    {projects.map((p, i) => (
                        <a
                            key={i}
                            className="project-card group/card"
                            href={p.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={p.name}
                        >
                            {p.shot ? (
                                <div className={`project-thumb project-thumb--shot ${p.thumb}`}>
                                    <picture className="project-shot shot-dark"><source type="image/webp" srcSet={p.shot.replace('.png', '.webp')} /><img src={p.shot} alt={p.shotAlt} width="840" height="340" loading="lazy" /></picture>
                                    <picture className="project-shot shot-light"><source type="image/webp" srcSet={(p.shotLight || p.shot).replace('.png', '.webp')} /><img src={p.shotLight || p.shot} alt={p.shotAlt} width="840" height="340" loading="lazy" /></picture>
                                </div>
                            ) : (
                            <div className={`project-thumb ${p.thumb}`}>
                                <div className={`thumb-grid ${p.gridClass}`} />
                                <div className="thumb-fade" />
                                <span className="project-thumb-icon">{p.icon}</span>
                            </div>
                            )}
                            <div className="project-body">
                                <h3 className="project-name">{p.name}</h3>
                                <p className="project-desc">{t.projectDesc[p.descKey]}</p>
                                <div className="project-tags">
                                    {p.tags.map((tag) => {
                                        const entry = ICONS[tag]
                                        return (
                                            <span key={tag} style={entry ? { '--ic': entry.color } : undefined} className={`project-tag inline-flex items-center gap-1.5 border transition-colors duration-200 ${tagStyle(tag).tone} ${tagStyle(tag).cardHoverTone}`}>
                                                {entry && <entry.Icon size={12} className="text-neutral-400 group-hover/card:[color:var(--ic)] transition-colors duration-200" />}
                                                {t.tagNames?.[tag] ?? tag}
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
                        aria-label="Nivora"
                    >
                        <div className="project-thumb project-thumb--shot thumb-nivora">
                            <picture className="project-shot shot-dark"><source type="image/webp" srcSet="/shots/nivora-dark.webp" /><img src="/shots/nivora-dark.png" alt="Nivora — dashboard financeiro com saldo e fluxo de caixa" width="840" height="340" loading="lazy" /></picture>
                            <picture className="project-shot shot-light"><source type="image/webp" srcSet="/shots/nivora-light.webp" /><img src="/shots/nivora-light.png" alt="Nivora — dashboard financeiro com saldo e fluxo de caixa" width="840" height="340" loading="lazy" /></picture>
                        </div>
                        <div className="project-body">
                            <h3 className="project-name">Nivora</h3>
                            <p className="project-desc">{t.projectDesc.nivora}</p>
                            <div className="project-tags">
                                {["PHP", "CodeIgniter", "MySQL"].map((tag) => {
                                    const entry = ICONS[tag]
                                    return (
                                        <span key={tag} style={entry ? { '--ic': entry.color } : undefined} className={`project-tag inline-flex items-center gap-1.5 border transition-colors duration-200 ${tagStyle(tag).tone} ${tagStyle(tag).cardHoverTone}`}>
                                            {entry && <entry.Icon size={12} className="text-neutral-400 group-hover/card:[color:var(--ic)] transition-colors duration-200" />}
                                            {t.tagNames?.[tag] ?? tag}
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
                        className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors duration-200 px-4 py-3"
                    >
                        {t.seeAllProjects}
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
