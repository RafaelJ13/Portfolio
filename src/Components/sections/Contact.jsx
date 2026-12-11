import { useState } from 'react'
import '../../styles/Contact.css'
import SiteFooter from '../ui/SiteFooter'
import { usePreferences } from '../../preferences.jsx'

function Contact() {
    const { t } = usePreferences()
    const [state, setState] = useState('idle')
    const submit = async (e) => {
        e.preventDefault()
        setState('sending')
        const data = Object.fromEntries(new FormData(e.target).entries())
        try {
            const res = await fetch('https://formsubmit.co/ajax/rafaeljanuario032@gmail.com', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify({ ...data, _subject: 'Mensagem do rafaelj13.pt' }),
            })
            if (!res.ok) throw new Error('send failed')
            setState('sent')
            e.target.reset()
        } catch {
            setState('error')
        }
    }
    const links = [
        {
            label: "rafaeljanuario032@gmail.com",
            href: "mailto:rafaeljanuario032@gmail.com",
            iconColor: '#38bdf8',
            tone: 'border-sky-300/10',
            hoverTone: 'hover:border-sky-300/25 hover:bg-sky-400/[0.07]',
            icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2"/>
                    <path d="M2 7l10 7 10-7"/>
                </svg>
            )
        },
        {
            label: "RafaelJ13",
            href: "https://github.com/RafaelJ13",
            iconColor: '#e2e8f0',
            tone: 'border-neutral-300/10',
            hoverTone: 'hover:border-neutral-300/25 hover:bg-neutral-400/[0.07]',
            icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                </svg>
            )
        },
        {
            label: "Rafael Januário",
            href: "https://www.linkedin.com/in/rafael-januário-a145bb347",
            iconColor: '#60a5fa',
            tone: 'border-blue-400/10',
            hoverTone: 'hover:border-blue-400/25 hover:bg-blue-400/[0.07]',
            icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                    <rect x="2" y="9" width="4" height="12"/>
                    <circle cx="4" cy="4" r="2"/>
                </svg>
            )
        },
    ];

    return (
        <section id="contact" aria-label={t.aria.contact} className="min-h-screen flex flex-col justify-center relative overflow-hidden">
            <div className="section-bg-blob contact-blob-emerald" />
            <div className="section-bg-blob contact-blob-indigo" />
            <div className="max-w-4xl w-full mx-auto px-10 flex-1 flex flex-col justify-center relative" style={{ zIndex: 3 }}>
                <div className="contact-grid">
                    <div>
                        <p className="section-label">{t.contactLabel}</p>
                        <h2 className="contact-title">{t.contactTitle}</h2>
                        <p className="contact-sub">{t.contactText}</p>
                    </div>

                    <form className="contact-form" onSubmit={submit}>
                        <label className="contact-field">
                            <span>{t.formName}</span>
                            <input name="name" type="text" required autoComplete="name" />
                        </label>
                        <label className="contact-field">
                            <span>{t.formEmail}</span>
                            <input name="email" type="email" required autoComplete="email" />
                        </label>
                        <label className="contact-field">
                            <span>{t.formMessage}</span>
                            <textarea name="message" rows="4" required />
                        </label>
                        <input type="text" name="_honey" className="contact-honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                        <button type="submit" className="contact-send" disabled={state === 'sending'}>
                            {state === 'sending' ? t.formSending : t.formSend}
                        </button>
                        {state === 'sent' && <p className="contact-status ok" role="status">{t.formSent}</p>}
                        {state === 'error' && <p className="contact-status err" role="alert">{t.formError}</p>}
                        <p className="contact-or">{t.formOr}</p>
                    </form>

                    <div className="contact-links">
                        {links.map((l) => (
                            <a
                                key={l.label}
                                href={l.href}
                                className={`group contact-btn border ${l.tone} ${l.hoverTone}`}
                                style={{ '--ic': l.iconColor }}
                                target="_blank"
                                rel="noreferrer"
                            >
                                <span className="contact-icon text-neutral-500 group-hover:[color:var(--ic)] transition-colors duration-200">
                                    {l.icon}
                                </span>
                                {l.label}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
            <div className="relative" style={{ zIndex: 3 }}><SiteFooter /></div>
        </section>
    );
}

export default Contact;