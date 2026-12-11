import { usePreferences } from '../../preferences.jsx'

function ConsentBanner({ consent, decide }) {
  const { t } = usePreferences()
  if (consent) return null
  return (
    <div className="consent-banner" role="region" aria-label="Cookies">
      <p>{t.consentText}</p>
      <div className="consent-actions">
        <button className="consent-btn consent-accept" onClick={() => decide(true)}>{t.consentAccept}</button>
        <button className="consent-btn" onClick={() => decide(false)}>{t.consentDecline}</button>
      </div>
    </div>
  )
}

export default ConsentBanner
