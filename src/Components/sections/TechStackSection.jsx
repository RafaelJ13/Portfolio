import '../../styles/TechStackSection.css'
import { ICONS, TAG_COLORS } from '../../data/techStack'
import { usePreferences } from '../../preferences.jsx'

const DEFAULT_TAG = { tone: 'border-neutral-300/10', hoverTone: 'hover:border-neutral-300/20 hover:bg-neutral-400/10' }
const tagStyle = (name) => TAG_COLORS[name] ?? DEFAULT_TAG

const categories = [
    {
        key: 'languages',
        techs: ['Java', 'JavaScript', 'TypeScript', 'PHP', 'Kotlin', 'Swift', 'HTML', 'CSS'],
    },
    {
        key: 'frameworks',
        techs: ['Spring Boot', 'React', 'Node.js', 'Laravel', 'CodeIgniter', 'Twig', 'Tailwind CSS', 'Discord.js'],
    },
    {
        key: 'mobile',
        techs: ['Android SDK', 'Android Studio', 'iOS', 'SwiftUI', 'Xcode'],
    },
    {
        key: 'databases',
        techs: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQL Server', 'SQL'],
    },
    {
        key: 'tools',
        techs: ['Docker', 'Git', 'GitHub Actions', 'Maven', 'Gradle', 'Composer', 'Vite', 'CI/CD', 'Swagger', 'GitHub API', 'Webhooks', 'AWS', 'Linux', 'IntelliJ IDEA', 'VS Code'],
    },
    {
        key: 'concepts',
        techs: ['OOP', 'Design Patterns', 'REST API', 'Algorithms', 'Agile', 'Networks', 'Systems'],
    },
]

function TechStackSection() {
    const { t } = usePreferences()
    return (
        <section id="techstack" aria-label={t.aria.stack} className="min-h-screen flex flex-col items-center justify-center py-20 md:py-24">
            <div className="section-bg-blob techstack-blob-violet" />
            <div className="section-bg-blob techstack-blob-cyan" />
            <div className="max-w-4xl w-full mx-auto px-6 md:px-10 relative" style={{ zIndex: 3 }}>
                <h2 className="section-label mb-8">{t.stackLabel}</h2>
                <div className="techstack-categories">
                    {categories.map((cat) => (
                        <div key={cat.key}>
                            <p className="techstack-cat-label">{t.categories[cat.key]}</p>
                            <div className="techstack-grid">
                                {cat.techs.map((name) => {
                                    const entry = ICONS[name]
                                    const style = tagStyle(name)
                                    return (
                                        <span
                                            key={name}
                                            style={entry ? { '--ic': entry.color } : undefined}
                                            className={`group techstack-card inline-flex items-center gap-2.5 border transition-all duration-200 ${style.tone} ${style.hoverTone}`}
                                        >
                                            {entry && (
                                                <entry.Icon
                                                    size={18}
                                                    className="text-neutral-500 group-hover:[color:var(--ic)] transition-colors duration-200 flex-shrink-0"
                                                />
                                            )}
                                            <span className="techstack-card-name">{t.tagNames?.[name] ?? name}</span>
                                        </span>
                                    )
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default TechStackSection
