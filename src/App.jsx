import BackgroundGrid from './Components/background/BackgroundGrid'
import HeroSection from './Components/sections/HeroSection';
import CustomCursor from './Components/ui/CustomCursor';
import useCustomCursor from './hooks/useCustomCursor';
import About from './Components/sections/About'
import TechStackSection from './Components/sections/TechStackSection'
import Projects from './Components/sections/Projects'
import Experience from './Components/sections/Experience'
import Contact from './Components/sections/Contact';
import useScrollSnap from './hooks/useScrollSnap'
import Navbar from './Components/ui/Navbar';
import BackToTop from './Components/ui/BackToTop';
import { useAnalytics } from './hooks/useAnalytics';
import ConsentBanner from './Components/ui/ConsentBanner';
import { usePreferences } from './preferences.jsx';
import { Routes, Route } from 'react-router-dom';
import ProjectPage from './Components/sections/ProjectPage';

const SECTIONS = ['hero', 'about', 'techstack', 'projects', 'experience', 'contact']

function App() {

    const { cursorEnabled, cursorPoint, isCursorHovering } = useCustomCursor();
    useScrollSnap(SECTIONS)
    const { consent, decide } = useAnalytics()
    const { t } = usePreferences()

    return (
        <>
            <a className="skip-link" href="#main-content">{t.skipToContent}</a>
            <Navbar/>
            <main id="main-content" tabIndex={-1}>
            <Routes>
            <Route path="/projects/:slug" element={<ProjectPage />} />
            <Route path="/pt/projects/:slug" element={<ProjectPage />} />
            <Route path="*" element={<>
            <div className="min-h-screen bg-black text-white relative overflow-hidden hero-outer">
                { <CustomCursor
                    cursorEnabled={cursorEnabled}
                    cursorPoint={cursorPoint}
                    isCursorHovering={isCursorHovering}
                /> }
                <div className="section-bg-blob hero-blob-blue" />
                <div className="section-bg-blob hero-blob-purple" />
                    <div className="absolute inset-0 overflow-hidden">
                        <BackgroundGrid />
                    </div>
                <HeroSection />
            </div>
            <div>
                <About />
                <TechStackSection />
                <Projects />
                <Experience />
                <Contact />
            </div>
            </>} />
            </Routes>
            </main>
            <ConsentBanner consent={consent} decide={decide} />
            <BackToTop />
        </>
    );
}

export default App;