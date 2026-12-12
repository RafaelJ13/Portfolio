import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App.jsx'
import { PreferencesProvider } from './preferences.jsx'

export function render(lang = 'en', path) {
  return renderToString(
    <StaticRouter location={path || (lang === 'pt' ? '/pt/' : '/')}>
      <PreferencesProvider initialLang={lang}>
        <App />
      </PreferencesProvider>
    </StaticRouter>,
  )
}
