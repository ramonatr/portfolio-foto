import { Link, useParams } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { smallProjects } from '../data/projects';
import Footer from '../components/Footer';
import MasonryGallery from '../components/MasonryGallery';
import { useEffect } from 'react';
import { useInView } from '../hooks/useInView';
import { usePageMeta } from '../hooks/usePageMeta';
import { ikTransform, ikSrcSet } from '../utils/text';

export default function SmallProjectPage() {
  const { id } = useParams<{ id: string }>();
  const { language, t } = useLanguage();
  const [ref, isVisible] = useInView<HTMLElement>(0);
  const project = smallProjects[language].find((item) => item.id === id);
  const nextProject = project?.nextProject
    ? smallProjects[language].find((item) => item.id === project.nextProject)
    : null;
  usePageMeta(project?.title, project?.overview);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="project-detail" style={{ textAlign: 'center', padding: '10rem 2rem' }}>
        <h2>{t.projects.notFound}</h2>
        <Link to="/" style={{ color: 'var(--color-accent)', marginTop: '1rem', display: 'inline-block' }}>
          {t.smallProjects.backToProjects}
        </Link>
      </div>
    );
  }

  return (
    <div className="project-detail" ref={ref}>
      <div className={`project-detail__header fade-in${isVisible ? ' fade-in--visible' : ''}`}>
        <Link to="/" className="project-detail__back">
          {t.smallProjects.backToProjects}
        </Link>
        <p className="project-detail__category">{project.category}</p>
        <h1 className="project-detail__title">{project.title}</h1>
        <p className="project-detail__overview">{project.overview}</p>
      </div>

      <div className="project-detail__body">
        <div className={`project-detail__hero-img fade-in${isVisible ? ' fade-in--visible' : ''}`} style={{ transitionDelay: '0.1s' }}>
          {project.thumbnail ? (
            <img
              src={ikTransform(project.thumbnail, 'w-1400,q-80')}
              srcSet={ikSrcSet(project.thumbnail, [800, 1400, 2000])}
              sizes="(max-width: 1240px) 100vw, 1200px"
              alt={project.title}
              fetchPriority="high"
              style={project.heroPosition ? { objectPosition: project.heroPosition } : undefined}
            />
          ) : (
            <span>{project.title.split('—')[0].trim()}</span>
          )}
        </div>

        <div className={`project-detail__meta fade-in${isVisible ? ' fade-in--visible' : ''}`} style={{ transitionDelay: '0.2s' }}>
          <div className="project-detail__meta-item">
            <h4>{t.smallProjects.tags}</h4>
            <p>{project.tags?.join(', ') || '—'}</p>
          </div>
          {project.link && (
            <div className="project-detail__meta-item">
              <h4>{t.smallProjects.link}</h4>
              <p>
                <a href={project.link.url} target="_blank" rel="noreferrer" style={{ color: 'inherit', textDecoration: 'underline' }}>
                  {project.link.label || project.link.url}
                </a>
              </p>
            </div>
          )}
        </div>

        {project.description && (
          <div className={`project-detail__section project-detail__rail fade-in${isVisible ? ' fade-in--visible' : ''}`} style={{ transitionDelay: '0.25s' }}>
            <h3>{t.smallProjects.overview}</h3>
            <div className="project-detail__rail-body">
              <p className="project-detail__lead">{project.description}</p>
            </div>
          </div>
        )}

        {project.gallery && project.gallery.length > 0 && (
          <div className={`project-detail__section fade-in${isVisible ? ' fade-in--visible' : ''}`} style={{ transitionDelay: '0.3s' }}>
            <h3 className="project-detail__gallery-head">{t.projects.gallery}</h3>
            <MasonryGallery images={project.gallery.map((img) => ({ ...img, category: 'Gallery' }))} categories={['Gallery']} />
          </div>
        )}
      </div>

      {nextProject && (
        <div className={`project-detail__next fade-in${isVisible ? ' fade-in--visible' : ''}`} style={{ transitionDelay: '0.4s' }}>
          <Link to={`/small-project/${nextProject.id}`} className="project-detail__next-card">
            <div className="project-detail__next-img">
              <img src={ikTransform(nextProject.thumbnail, 'w-600,q-80')} alt="" loading="lazy" decoding="async" />
            </div>
            <div className="project-detail__next-info">
              <p className="project-detail__next-label">{t.projects.nextProject}</p>
              <p className="project-detail__next-category">{nextProject.category}</p>
              <h3 className="project-detail__next-title">{nextProject.title}</h3>
              <span className="project-detail__next-link">{t.smallProjects.viewProject} <span aria-hidden="true">→</span></span>
            </div>
          </Link>
        </div>
      )}

      <Footer />
    </div>
  );
}
