import '../../styles/TechStackSection.css'
import { ICONS, TAG_COLORS } from '../../data/techStack'

const DEFAULT_TAG = { tone: 'border-neutral-300/10', hoverTone: 'hover:border-neutral-300/20 hover:bg-neutral-400/10' }
const tagStyle = (name) => TAG_COLORS[name] ?? DEFAULT_TAG

const categories = [
    {
        label: 'Languages',
        techs: ['Java', 'JavaScript', 'TypeScript', 'PHP', 'Kotlin', 'Swift', 'HTML', 'CSS'],
    },
    {
        label: 'Frameworks & Libraries',
        techs: ['Spring Boot', 'React', 'Node.js', 'Laravel', 'CodeIgniter', 'Twig', 'Tailwind CSS', 'Discord.js'],
    },
    {
        label: 'Mobile',
        techs: ['Android SDK', 'Jetpack Compose', 'Android Studio', 'iOS', 'SwiftUI', 'Xcode'],
    },
    {
        label: 'Databases',
        techs: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQL Server', 'SQL'],
    },
    {
        label: 'Tools & DevOps',
        techs: ['Docker', 'Git', 'GitHub Actions', 'Maven', 'Gradle', 'Composer', 'Vite', 'CI/CD', 'Swagger', 'GitHub API', 'Webhooks', 'AWS', 'Linux', 'IntelliJ IDEA', 'VS Code'],
    },
    {
        label: 'Concepts & Practices',
        techs: ['OOP', 'Design Patterns', 'REST API', 'Algorithms', 'Agile', 'Networks', 'Systems'],
    },
]

function TechStackSection() {
    return (
        <section id="techstack" aria-label="Tech Stack of Rafael Januário" className="min-h-screen flex flex-col items-center pt-28 pb-20 md:pt-32 md:pb-24">
            <div className="section-bg-blob techstack-blob-violet" />
            <div className="section-bg-blob techstack-blob-cyan" />
            <div className="max-w-4xl w-full mx-auto px-6 md:px-10 relative" style={{ zIndex: 3 }}>
                <h2 className="section-label mb-8 text-center">Tech Stack</h2>
                <div className="techstack-categories">
                    {categories.map((cat) => (
                        <div key={cat.label}>
                            <p className="techstack-cat-label">{cat.label}</p>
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
                                            <span className="techstack-card-name">{name}</span>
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
