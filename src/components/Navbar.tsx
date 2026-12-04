import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { projects, smallProjects } from '../data/projects';
import { scrollBehavior } from '../utils/text';

export default function Navbar() {
  const { t, language, setLanguage } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';

  // Close menus after picking a project (drop focus so :focus-within releases the dropdown)
  const closeDropdown = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setMenuOpen(false);
    e.currentTarget.blur();
  };

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    if (!isHome) {
      navigate('/');
      // Warte kurz, bis die neue Seite gerendert ist, dann scrolle
      setTimeout(() => {
        const el = document.getElementById(id);
        el?.scrollIntoView({ behavior: scrollBehavior() });
      }, 100);
      return;
    }
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: scrollBehavior() });
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar__logo">
        {t.hero.name}
      </Link>

      <button
        className="navbar__hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <span />
        <span />
        <span />
      </button>

      <ul className={`navbar__links${menuOpen ? ' navbar__links--open' : ''}`}>
        {menuOpen && (
          <li className="navbar__overlay" onClick={() => setMenuOpen(false)} />
        )}
        <li className="navbar__close-item">
          <button
            className="navbar__close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <span />
            <span />
          </button>
        </li>
        <li>
          <a href="#about" onClick={(e) => { e.preventDefault(); scrollTo('about'); }}>
            {t.nav.about}
          </a>
        </li>
        <li>
          <a href="#skills" onClick={(e) => { e.preventDefault(); scrollTo('skills'); }}>
            Skills
          </a>
        </li>
        <li className="navbar__dropdown">
          <a href="#projects" onClick={(e) => { e.preventDefault(); scrollTo('projects'); }} aria-haspopup="true">
            {t.nav.projects}
          </a>
          <div className="navbar__dropdown-menu">
            <div className="navbar__dropdown-inner">
              <p className="navbar__dropdown-label">{t.projects.sectionTitle}</p>
              <ul>
                {projects[language].map((p) => (
                  <li key={p.id}>
                    <Link to={`/project/${p.id}`} onClick={closeDropdown}>
                      <span className="navbar__dropdown-title">{p.title}</span>
                      <span className="navbar__dropdown-meta">{p.category}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="navbar__dropdown-label">{t.smallProjects.sectionTitle}</p>
              <ul>
                {smallProjects[language].map((p) => (
                  <li key={p.id}>
                    <Link to={`/small-project/${p.id}`} onClick={closeDropdown}>
                      <span className="navbar__dropdown-title">{p.title}</span>
                      <span className="navbar__dropdown-meta">{p.category}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </li>
        <li>
          <a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo('contact'); }}>
            {t.nav.contact}
          </a>
        </li>
        <li>
          <div className="lang-switch">
            <button
              className={`lang-switch__btn${language === 'en' ? ' lang-switch__btn--active' : ''}`}
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
            >
              EN
            </button>
            <button
              className={`lang-switch__btn${language === 'de' ? ' lang-switch__btn--active' : ''}`}
              onClick={() => setLanguage('de')}
              aria-pressed={language === 'de'}
            >
              DE
            </button>
          </div>
        </li>
      </ul>
    </nav>
  );
}
