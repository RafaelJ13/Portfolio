import { useEffect, useState } from 'react';
import { usePreferences } from '../../preferences.jsx';
import TechStack from '../ui/TechStack';
import ScrollArrow from '../ui/ScrollArrow';

function HeroSection() {
  const { t } = usePreferences();
  const roles = t.roles;
  const [index, setIndex] = useState(0);
  const [isSliding, setIsSliding] = useState(false);
  const [isResetting, setIsResetting] = useState(false);

  useEffect(() => {
    let slideTimeout;
    let resetTimeout;

    const intervalId = setInterval(() => {
      setIsSliding(true);

      slideTimeout = setTimeout(() => {
        setIsResetting(true);
        setIsSliding(false);
        setIndex((prev) => (prev + 1) % roles.length);

        resetTimeout = setTimeout(() => {
          setIsResetting(false);
        }, 20);
      }, 750);
    }, 3000);

    return () => {
      clearInterval(intervalId);
      clearTimeout(slideTimeout);
      clearTimeout(resetTimeout);
    };
  }, []);

  const nextIndex = (index + 1) % roles.length;

  return (
    <main id="hero" aria-label="Rafael Januário — Junior Software Developer" className='min-h-screen relative z-10 flex items-center justify-center px-6 md:px-10 overflow-hidden'>
      <section className='mx-auto flex w-full max-w-5x1 flex-col items-center text-center'>
        <div className='inline-flex flex-col items-center'>
          <div className='hero-role-pill mb-6 overflow-hidden whitespace-nowrap rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-center text-[10px] sm:text-xs font-medium uppercase tracking-[0.14em] sm:tracking-[0.24em] text-neutral-400 backdrop-blur'>
            <div className='relative h-4 overflow-hidden w-[16.5rem] max-w-[80vw]'>
              <div
                className={[
                  'flex flex-col',
                  isResetting ? '' : 'transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
                  isSliding ? '-translate-y-4' : 'translate-y-0',
                ].join(' ')}
              >
                <span className='flex h-4 items-center justify-center'>
                  {roles[index]}
                </span>
                <span className='flex h-4 items-center justify-center'>
                  {roles[nextIndex]}
                </span>
              </div>
            </div>
          </div>

          <h1 className='w-max text-5xl font-semibold tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl'>
            Rafael J.
          </h1>

          <p className='mt-4 max-w-xl text-sm leading-6 text-neutral-300 sm:text-base md:text-lg'>
            {t.heroSubtitle.a}<span className='font-semibold text-white'>PHP</span>{t.heroSubtitle.b}<span className='font-semibold text-white'>Java/Spring Boot</span>{t.heroSubtitle.c}<span className='font-semibold text-white'>TypeScript</span>{t.heroSubtitle.d}<span className='font-semibold text-white'>Kotlin</span>{t.heroSubtitle.e}<span className='font-semibold text-white'>Swift</span>{t.heroSubtitle.f}
          </p>

          <TechStack />
        </div>
      </section>
        <div style={{
          position: "absolute",
          bottom: "2rem",
          left: "50%",
          transform: "translateX(-50%)"
        }}>
            <ScrollArrow />
        </div>
    </main>
  );
}

export default HeroSection;
