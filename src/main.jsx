import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './styles/index.css'
import './styles/light.css'
import './styles/a11y.css'
import App from './App.jsx'
import { PreferencesProvider } from './preferences.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <PreferencesProvider initialLang={window.location.pathname.startsWith('/pt') ? 'pt' : 'en'}>
        <App />
      </PreferencesProvider>
    </BrowserRouter>
  </StrictMode>,
)
