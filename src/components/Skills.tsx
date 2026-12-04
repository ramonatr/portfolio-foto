import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { useInView } from '../hooks/useInView';
import { projects } from '../data/projects';

// One project image per skill (same order as t.skills.items).
// `focus` sets which part of the image stays visible in the portrait crop.
const SKILL_SHOWCASE = [
  { projectId: 'podcast-app', image: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Podcast%20App/Mockup.jpg', focus: 'center' },
  { projectId: 'mindnest', image: 'https://ik.imagekit.io/pspu4pme7/Portfolio/MindNest/paper%20prototyping%20.jpg', focus: 'center' },
  { projectId: 'AutomotiveUX', image: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Automotive/Persona.png', focus: 'left center' },
];

const ik = (src: string, tr: string) => `${src}${src.includes('?') ? '&' : '?'}tr=${tr}`;

export default function Skills() {
  const { t, language } = useLanguage();
  const [ref, isVisible] = useInView<HTMLElement>();
  const [active, setActive] = useState(0);

  const items = t.skills.items.map((skill, i) => {
    const show = SKILL_SHOWCASE[i];
    const project = projects[language].find((p) => p.id === show?.projectId);
    return {
      ...skill,
      num: String(i + 1).padStart(2, '0'),
      image: show?.image,
      focus: show?.focus,
      projectId: show?.projectId,
      projectName: project?.title.split('—')[0].trim(),
    };
  });

  const fromLabel = language === 'de' ? 'Aus dem Projekt' : 'From the project';
  const focusLabel = language === 'de' ? 'Schwerpunkte' : 'Focus';

  const renderPanel = (i: number, extraClass = '') => {
    const item = items[i];
    return (
      <div className={`skills-tabs__panel${extraClass}`} role="tabpanel" key={`${extraClass}-${i}`}>
        <Link to={`/project/${item.projectId}`} className="skills-tabs__media" aria-label={`${fromLabel}: ${item.projectName}`}>
          <img
            src={ik(item.image!, 'w-600,q-80')}
            alt=""
            decoding="async"
            style={{ objectPosition: item.focus }}
          />
        </Link>
        <div className="skills-tabs__text">
          <p className="skills-tabs__desc">{item.description}</p>
          <p className="skills-tabs__tags">
            <span className="skills-tabs__tags-label">{focusLabel}</span>
            {item.tags.join(', ')}
          </p>
          <Link to={`/project/${item.projectId}`} className="skills-tabs__from">
            {fromLabel}: {item.projectName} →
          </Link>
        </div>
      </div>
    );
  };

  return (
    <section id="skills" className="section" ref={ref}>
      <div className={`fade-in${isVisible ? ' fade-in--visible' : ''}`}>
        <h2 className="section__title">{t.skills.sectionTitle}</h2>
        <div className="skills-tabs">
          <div className="skills-tabs__nav" role="tablist">
            {items.map((skill, i) => (
              <div key={skill.title} className="skills-tabs__item">
                <button
                  role="tab"
                  aria-selected={i === active}
                  aria-expanded={i === active}
                  className={`skills-tabs__tab${i === active ? ' skills-tabs__tab--active' : ''}`}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => {
                    if (window.matchMedia('(hover: hover) and (min-width: 901px)').matches) setActive(i);
                  }}
                >
                  <span className="skills-tabs__num">{skill.num}</span>
                  <span className="skills-tabs__title">{skill.title}</span>
                </button>
                {/* Mobile / tablet: content opens right below its tab */}
                {i === active && renderPanel(i, ' skills-tabs__panel--inline')}
              </div>
            ))}
          </div>
          {/* Desktop: content sits next to the tab list */}
          {renderPanel(active, ' skills-tabs__panel--side')}
        </div>
      </div>
    </section>
  );
}
