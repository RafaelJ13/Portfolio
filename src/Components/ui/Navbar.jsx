import { useState, useEffect } from 'react'
import '../../styles/Navbar.css'
import { usePreferences } from '../../preferences.jsx'
import { useNavigate, useLocation } from 'react-router-dom'

const navLinks = [
    {
        key: 'home', href: '#hero', color: '#e2e8f0',
        icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
    },
    {
        key: 'about', href: '#about', color: '#2dd4bf',
        icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>,
    },
    {
        key: 'stack', href: '#techstack', color: '#a78bfa',
        icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>,
    },
    {
        key: 'projects', href: '#projects', color: '#fb923c',
        icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>,
    },
    {
        key: 'experience', href: '#experience', color: '#60a5fa',
        icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>,
    },
    {
        key: 'contact', href: '#contact', color: '#34d399',
        icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 7l10 7 10-7"/></svg>,
    },
]

const SNAP_EASING = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2

function Navbar() {
    const { lang, setLang, theme, setTheme, t } = usePreferences()
    const navigate = useNavigate()
    const location = useLocation()
    const onProjectPage = location.pathname.includes('/projects/')
    const [visible, setVisible] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)
    const [activeSection, setActiveSection] = useState('')

    const sections = navLinks.map(l => l.href.slice(1)).filter(id => id !== 'hero')

    useEffect(() => {
        const checkScroll = () => {
            const about = document.getElementById('about')
            if (!about) return
            setVisible(window.scrollY >= about.offsetTop - 10)

            const mid = window.scrollY + window.innerHeight / 2
            let current = ''
            for (const id of sections) {
                const el = document.getElementById(id)
                if (el && el.offsetTop <= mid) current = id
            }
            setActiveSection(current)
        }

        window.addEventListener('scroll', checkScroll, { passive: true })
        checkScroll()
        return () => window.removeEventListener('scroll', checkScroll)
    }, [])

    const scrollTo = (id) => {
        if (onProjectPage) {
            navigate((lang === 'pt' ? '/pt/' : '/') + (id === 'hero' ? '' : `#${id}`))
            setMenuOpen(false)
            setTimeout(() => {
                const el = document.getElementById(id)
                if (el) window.scrollTo({ top: el.offsetTop, behavior: 'smooth' })
            }, 120)
            return
        }
        const el = document.getElementById(id)
        if (!el) return
        if (window.__lenis) {
            window.__lenis.scrollTo(el.offsetTop, { duration: 1.4, easing: SNAP_EASING })
        } else {
            window.scrollTo({ top: el.offsetTop, behavior: 'smooth' })
        }
        setMenuOpen(false)
        window.history.pushState(null, '', id === 'hero' ? window.location.pathname : `#${id}`)
    }

    return (
        <nav className={`navbar ${visible || onProjectPage ? 'navbar-visible' : ''}`}>
            <button className="navbar-logo" onClick={() => scrollTo('hero')} aria-label={t.aria.hero}>Rafael J.</button>

            <div className="navbar-links">
                {navLinks.map(l => (
                    <button
                        key={l.key}
                        className={`navbar-link ${activeSection === l.href.slice(1) ? 'active' : ''}`}
                        style={{ '--ic': l.color }}
                        onClick={() => scrollTo(l.href.slice(1))}
                    >
                        <span className="navbar-link-icon">{l.icon}</span>
                        {t.nav[l.key]}
                    </button>
                ))}
            </div>

            <div className="navbar-controls">
                <button className="navbar-toggle" onClick={() => setLang(lang === 'en' ? 'pt' : 'en')} aria-label={t.aria.toggleLang}>
                    {lang === 'en' ? 'PT' : 'EN'}
                </button>
                <button className="navbar-toggle" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={t.aria.toggleTheme} aria-pressed={theme === 'light'}>
                    {theme === 'dark' ? (
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
                    ) : (
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
                    )}
                </button>
            </div>

            <button className="navbar-hamburger" onClick={() => setMenuOpen(o => !o)} aria-label={menuOpen ? t.aria.closeMenu : t.aria.menu} aria-expanded={menuOpen}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                    {menuOpen
                        ? <><path d="M6 6l12 12"/><path d="M18 6L6 18"/></>
                        : <><path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/></>
                    }
                </svg>
            </button>

            <div className={`navbar-mobile ${menuOpen ? 'open' : ''}`}>
                {navLinks.map(l => (
                    <button
                        key={l.key}
                        className={`navbar-link ${activeSection === l.href.slice(1) ? 'active' : ''}`}
                        style={{ '--ic': l.color }}
                        onClick={() => scrollTo(l.href.slice(1))}
                    >
                        <span className="navbar-link-icon">{l.icon}</span>
                        {t.nav[l.key]}
                    </button>
                ))}
            </div>
        </nav>
    )
}

export default Navbar