import { useLanguage } from '../i18n/LanguageContext';
import { useEffect, useState } from 'react';
import { scrollBehavior } from '../utils/text';

const ORBS = [
  { size: 400, x: 15, y: 20, color: '164, 180, 148', delay: 0, duration: 20 },
  { size: 300, x: 70, y: 60, color: '190, 197, 173', delay: 5, duration: 25 },
  { size: 250, x: 50, y: 80, color: '125, 144, 112', delay: 10, duration: 22 },
  { size: 200, x: 80, y: 15, color: '164, 180, 148', delay: 3, duration: 18 },
];

export default function Hero() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="hero">
      {/* Floating orbs */}
      <div className="hero__orbs" aria-hidden="true">
        {ORBS.map((orb, i) => (
          <div
            key={i}
            className="hero__orb"
            style={{
              width: orb.size,
              height: orb.size,
              left: `${orb.x}%`,
              top: `${orb.y}%`,
              background: `radial-gradient(circle, rgba(${orb.color}, 0.15) 0%, transparent 70%)`,
              animationDelay: `${orb.delay}s`,
              animationDuration: `${orb.duration}s`,
            }}
          />
        ))}
      </div>

      {/* Grid pattern overlay */}
      <div className="hero__grid" aria-hidden="true" />

      <div className={`hero__content ${visible ? 'hero__content--visible' : ''}`}>
        <p className="hero__label">{t.hero.label}</p>
        <h1 className="hero__name">
          <span className="hero__name-line">{t.hero.name}</span>
        </h1>
        <p className="hero__title">{t.hero.title}</p>
        <p className="hero__subtitle">{t.hero.subtitle}</p>
        <div className="hero__actions">
          <div className="hero__buttons">
            <a href="#projects" className="hero__cta" onClick={(e) => {
              e.preventDefault();
              document.getElementById('projects')?.scrollIntoView({ behavior: scrollBehavior() });
            }}>
              <span>{t.hero.cta}</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19" /><polyline points="19 12 12 19 5 12" />
              </svg>
            </a>
            {/* CV Download Button entfernt, Studierende können später selbst eine Datei verlinken */}
          </div>
          <div className="hero__scroll-hint">
            <div className="hero__scroll-mouse">
              <div className="hero__scroll-wheel" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
