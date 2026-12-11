import '../../styles/About.css'
import { usePreferences } from '../../preferences.jsx'

function About() {
    const { t } = usePreferences()
    const stats = [
        { num: "2020", label: t.stats[0] },
        { num: "~500", label: t.stats[1] },
        { num: "2", label: t.stats[2] },
        { num: "PT", label: t.stats[3] },
    ];


    return (
        <section id="about" aria-label="About Rafael Januário" className="min-h-screen flex flex-col justify-center pt-20 pb-10 md:py-0">
            <div className="section-bg-blob about-blob-teal" />
            <div className="section-bg-blob about-blob-indigo" />
            <div className="max-w-4xl w-full mx-auto px-6 md:px-10 relative" style={{ zIndex: 3 }}>
                <h2 className="section-label mb-2">{t.aboutLabel}</h2>
                <div className="about-grid">
                    <div className="about-text">
                        <h3 className="about-title">{t.aboutTitle}</h3>
                        <p>{t.aboutText}</p>
                    </div>

                    <div className="about-stats">
                        {stats.map((s) => (
                            <div key={s.label} className="stat">
                                <div className="stat-num">{s.num}</div>
                                <div className="stat-label">{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;