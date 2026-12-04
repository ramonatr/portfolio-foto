import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { useInView } from '../hooks/useInView';
import { projects } from '../data/projects';
import { firstSentence, ikTransform, ikSrcSet } from '../utils/text';


export default function Projects() {
  const { language, t } = useLanguage();
  const [ref, isVisible] = useInView<HTMLElement>();
  const projectList = projects[language];

  return (
    <section id="projects" className="section" ref={ref}>
      <div className={`fade-in${isVisible ? ' fade-in--visible' : ''}`}>
        <h2 className="section__title">{t.projects.sectionTitle}</h2>
        <p className="section__subtitle">{t.projects.sectionSubtitle}</p>
        <div className="projects__grid">
          {projectList.map((project, i) => {
            const meta = [project.role, project.duration].filter(Boolean).join(' · ');
            return (
              <Link
                key={project.id}
                to={`/project/${project.id}`}
                className={`project-card${i === 0 ? ' project-card--lead' : ''}${isVisible ? ' project-card--visible' : ''}`}
                style={{ transitionDelay: `${i * 0.15}s` }}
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
                      style={{ color: `${project.color}33`, background: `linear-gradient(135deg, ${project.color}15, ${project.color}30)`, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    >
                      {project.title.split('—')[0].trim()}
                    </div>
                  )}
                </div>
                <div className="project-card__info">
                  <p className="project-card__category">{project.category} · {project.year}</p>
                  <h3 className="project-card__title">{project.title}</h3>
                  <p className="project-card__overview">{project.teaser ?? firstSentence(project.overview)}</p>
                  {meta && <p className="project-card__meta">{meta}</p>}
                  <span className="project-card__link">
                    {t.projects.viewProject} <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
