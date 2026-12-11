import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App.jsx'
import { PreferencesProvider } from './preferences.jsx'

export function render() {
  return renderToString(
    <StaticRouter>
      <PreferencesProvider>
        <App />
      </PreferencesProvider>
    </StaticRouter>,
  )
}
