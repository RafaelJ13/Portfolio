import '../../styles/About.css'

function About() {
    const stats = [
        { num: "2020", label: "Coding since" },
        { num: "~500", label: "Users on first product" },
        { num: "2", label: "Mobile platforms shipped" },
        { num: "PT",                            label: "Based in Portugal" },
    ];


    return (
        <section id="about" aria-label="About Rafael Januário" className="min-h-screen flex flex-col justify-center pt-20 pb-10 md:py-0">
            <div className="section-bg-blob about-blob-teal" />
            <div className="section-bg-blob about-blob-indigo" />
            <div className="max-w-4xl w-full mx-auto px-6 md:px-10 relative" style={{ zIndex: 3 }}>
                <h2 className="section-label mb-2">About</h2>
                <div className="about-grid">
                    <div className="about-text">
                        <h3 className="about-title">Junior Software Developer</h3>
                        <p>I started programming in 2020, when a Discord support bot I built ended up serving a community of about 500 people. Since then I finished a CTeSP in information systems at IPCB, interned at Rcoders building Paga.pt (frontend features, PHP services and GitHub Actions pipelines), and now work as a junior developer at Shopkit, a Portuguese SaaS e-commerce platform used by thousands of online stores: PHP backends, webhook integrations, product feeds and the merchant mobile apps. I am finishing a BSc in Computer Engineering at ESTCB in parallel.</p>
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