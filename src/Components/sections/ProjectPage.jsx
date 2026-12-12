import { useEffect } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import { usePreferences } from '../../preferences.jsx'
import { PROJECTS, projectBySlug } from '../../data/projects.js'
import { TAG_COLORS, ICONS } from '../../data/techStack'
import SiteFooter from '../ui/SiteFooter'
import '../../styles/ProjectPage.css'

function ProjectPage() {
    const { slug } = useParams()
    const { lang, t } = usePreferences()
    const project = projectBySlug(slug)

    useEffect(() => { window.scrollTo(0, 0) }, [slug])
    useEffect(() => {
        if (project) document.title = `${project.name} — Rafael Januário`
    }, [project, lang])

    if (!project) return <Navigate to={lang === 'pt' ? '/pt/' : '/'} replace />

    const base = lang === 'pt' ? '/pt' : ''
    const idx = PROJECTS.indexOf(project)
    const next = PROJECTS[(idx + 1) % PROJECTS.length]
    const sections = project.sections[lang]

    return (
        <div className="project-page">
            <div className="max-w-4xl w-full mx-auto px-6 sm:px-10 relative" style={{ zIndex: 3 }}>
                <Link className="project-back" to={`${base}/#projects`}>← {t.backToProjects}</Link>
                <p className="section-label" style={{ marginTop: '1.5rem' }}>{t.caseStudy}</p>
                <h1 className="project-page-title">{project.name}</h1>
                <p className="project-page-lead">{t.projectDesc[project.descKey]}</p>

                <div className="project-page-shot">
                    <picture className="project-shot shot-dark"><source type="image/webp" srcSet={project.shot.replace('.png', '.webp')} /><img src={project.shot} alt={project.shotAlt} width="840" height="340" /></picture>
                    <picture className="project-shot shot-light"><source type="image/webp" srcSet={project.shotLight.replace('.png', '.webp')} /><img src={project.shotLight} alt={project.shotAlt} width="840" height="340" /></picture>
                </div>

                <div className="project-page-tags">
                    {project.tags.map((tag) => {
                        const entry = ICONS[tag]
                        return (
                            <span key={tag} style={entry ? { '--ic': entry.color } : undefined} className={`project-tag inline-flex items-center gap-1.5 border ${(TAG_COLORS[tag] ?? { tone: 'border-neutral-300/10' }).tone}`}>
                                {entry && <entry.Icon size={12} className="text-neutral-400" />}
                                {t.tagNames?.[tag] ?? tag}
                            </span>
                        )
                    })}
                </div>

                {sections.map(([heading, body]) => (
                    <section key={heading} className="project-page-section">
                        <h2>{heading}</h2>
                        <p>{body}</p>
                    </section>
                ))}

                <div className="project-page-actions">
                    <a className="project-github-btn" href={project.url} target="_blank" rel="noopener noreferrer">{t.viewOnGitHub} ↗</a>
                    <Link className="project-next" to={`${base}/projects/${next.slug}`}>{t.nextProject}: {next.name} →</Link>
                </div>
            </div>
            <div className="relative" style={{ zIndex: 3 }}><SiteFooter /></div>
        </div>
    )
}

export default ProjectPage
