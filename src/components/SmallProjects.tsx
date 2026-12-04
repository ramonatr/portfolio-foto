import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { useInView } from '../hooks/useInView';
import { smallProjects } from '../data/projects';
import { ikTransform, ikSrcSet } from '../utils/text';

// Same card styling as the featured projects (project-card classes)
export default function SmallProjects() {
  const { language, t } = useLanguage();
  const [ref, isVisible] = useInView<HTMLElement>();
  const smallProjectList = smallProjects[language];

  if (smallProjectList.length === 0) {
    return null;
  }

  return (
    <section id="small-projects" className="section" ref={ref}>
      <div className={`fade-in${isVisible ? ' fade-in--visible' : ''}`}>
        <h2 className="section__title">{t.smallProjects.sectionTitle}</h2>
        <p className="section__subtitle">{t.smallProjects.sectionSubtitle}</p>

        <div className="projects__grid">
          {smallProjectList.map((project, i) => (
            <Link
              key={project.id}
              to={`/small-project/${project.id}`}
              className={`project-card${isVisible ? ' project-card--visible' : ''}`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="project-card__thumbnail">
                {project.thumbnail ? (
                  <img
                    src={ikTransform(project.thumbnail, 'w-1000,q-80')}
                    srcSet={ikSrcSet(project.thumbnail, [600, 1000, 1400])}
                    sizes="(max-width: 768px) 100vw, 600px"
                    alt={project.title}
                    className="project-card__thumbnail-img"
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <div
                    className="project-card__thumbnail-inner"
                    style={{ color: `${project.color}33`, background: `linear-gradient(135deg, ${project.color}15, ${project.color}30)` }}
                  >
                    {project.title.split('—')[0].trim()}
                  </div>
                )}
              </div>
              <div className="project-card__info">
                <p className="project-card__category">{project.category} · {project.year}</p>
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__overview">{project.overview}</p>
                <span className="project-card__link">
                  {t.smallProjects.viewProject} <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
