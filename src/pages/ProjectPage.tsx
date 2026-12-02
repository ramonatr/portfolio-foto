import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { projects } from '../data/projects';
import Footer from '../components/Footer';
import MasonryGallery from '../components/MasonryGallery';
import { useEffect } from 'react';
import { useInView } from '../hooks/useInView';

export default function ProjectPage() {
  const { id } = useParams<{ id: string }>();
  const { language, t } = useLanguage();
  const [ref, isVisible] = useInView<HTMLElement>(0);
  const project = projects[language].find((p) => p.id === id);
  const nextProject = project?.nextProject
    ? projects[language].find((p) => p.id === project.nextProject)
    : null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="project-detail" style={{ textAlign: 'center', padding: '10rem 2rem' }}>
        <h2>{t.projects.notFound}</h2>
        <Link to="/" style={{ color: 'var(--color-accent)', marginTop: '1rem', display: 'inline-block' }}>
          {t.projects.backToProjects}
        </Link>
      </div>
    );
  }

  // Spezialfall: Fotoportfolio-Projekt mit Masonry-Gallery und Tabs
  if (project.id === 'photoportfolio' && project.galleryWithCategories) {
    const { categories, images } = project.galleryWithCategories;
    return (
      <div className="project-detail" ref={ref}>
        {/* Header */}
        <div className={`project-detail__header fade-in${isVisible ? ' fade-in--visible' : ''}`}>
          <Link to="/" className="project-detail__back">
            {t.projects.backToProjects}
          </Link>
          <p className="project-detail__category">{project.category}</p>
          <h1 className="project-detail__title">{project.title}</h1>
          <p className="project-detail__overview">{project.overview}</p>
        </div>

        {/* Body */}
        <div className="project-detail__body">
          {/* Hero Image */}
          <div className="project-detail__hero-img">
            {project.thumbnail ? (
              <img src={project.thumbnail} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <span>{project.title.split('—')[0].trim()}</span>
            )}
          </div>

          {/* Metadata */}
          <div className="project-detail__meta">
            <div className="project-detail__meta-item">
              <h4>{t.projects.role}</h4>
              <p>{project.role}</p>
            </div>
            <div className="project-detail__meta-item">
              <h4>{t.projects.duration}</h4>
              <p>{project.duration}</p>
            </div>
            {project.contribution && project.team && (
              <div className="project-detail__meta-item">
                <h4>{t.projects.team}</h4>
                <p>{project.team}</p>
              </div>
            )}
            <div className="project-detail__meta-item">
              <h4>{t.projects.client}</h4>
              <p>{project.client}</p>
            </div>
            {project.link && (
              <div className="project-detail__meta-item">
                <h4>{t.projects.link}</h4>
                <p>
                  <a href={project.link.url} target="_blank" rel="noreferrer" style={{ color: 'inherit', textDecoration: 'underline' }}>
                    {project.link.label || project.link.url}
                  </a>
                </p>
              </div>
            )}
            <div className="project-detail__meta-item">
              <h4>{t.projects.tools}</h4>
              <p>{project.tools.join(', ')}</p>
            </div>
          </div>

          {/* Challenge Section */}
          {project.challenge && (
            <div className={`project-detail__section fade-in${isVisible ? ' fade-in--visible' : ''}`} style={{ transitionDelay: '0.25s' }}>
              <h3>{t.projects.challenge}</h3>
              <p>{project.challenge}</p>
              {project.challengeDetails && (
                <ul style={{ marginTop: '1rem' }}>
                  {project.challengeDetails.map((detail, i) => (
                    <li key={i} style={{ marginBottom: '0.5rem' }}>{detail}</li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* My Contribution Section */}
          {project.contribution && project.contribution.length > 0 && (
            <div className={`project-detail__section fade-in${isVisible ? ' fade-in--visible' : ''}`} style={{ transitionDelay: '0.27s' }}>
              <h3>{t.projects.contribution}</h3>
              <ul>
                {project.contribution.map((item, i) => (
                  <li key={i} style={{ marginBottom: '0.5rem' }}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Research Insights Section */}
          {project.researchInsights && project.researchInsights.some((item) => item.trim() !== '-') && (
            <div className={`project-detail__section fade-in${isVisible ? ' fade-in--visible' : ''}`} style={{ transitionDelay: '0.28s' }}>
              <h3>{t.projects.researchInsights}</h3>
              <ul>
                {project.researchInsights.filter((item) => item.trim() !== '-').map((item, i) => (
                  <li key={i} style={{ marginBottom: '0.5rem' }}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Solution Section */}
          {project.solution && (
            <div className={`project-detail__section fade-in${isVisible ? ' fade-in--visible' : ''}`} style={{ transitionDelay: '0.3s' }}>
              <h3>{t.projects.solution}</h3>
              <p>{project.solution}</p>
              {project.solutionDetails && (
                <ul style={{ marginTop: '1rem' }}>
                  {project.solutionDetails.map((detail, i) => (
                    <li key={i} style={{ marginBottom: '0.5rem' }}>{detail}</li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* Process Section */}
          {project.process && (
            <div className={`project-detail__section fade-in${isVisible ? ' fade-in--visible' : ''}`} style={{ transitionDelay: '0.35s' }}>
              <h3>{t.projects.process}</h3>
              <div className="project-detail__process">
                {project.process.map((step, i) => (
                  <div key={i} className="project-detail__process-step" style={{ transitionDelay: `${0.05 + i * 0.05}s` }}>
                    <div className="project-detail__process-icon">{step.icon}</div>
                    <h4>{step.title}</h4>
                    <p>{step.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Key Features Section */}
          {project.keyFeatures && (
            <div className={`project-detail__section fade-in${isVisible ? ' fade-in--visible' : ''}`} style={{ transitionDelay: '0.4s' }}>
              <h3>{t.projects.keyFeatures}</h3>
              <div className="project-detail__features-grid">
                {project.keyFeatures.map((feature, i) => (
                  <div key={i} className="project-detail__feature-card" style={{ transitionDelay: `${0.1 + i * 0.05}s` }}>
                    <h4 style={{ marginBottom: '0.75rem' }}>{feature.title}</h4>
                    <p style={{ color: 'var(--color-text-secondary)' }}>{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Results Section */}
          {project.results && (
            <div className={`project-detail__section fade-in${isVisible ? ' fade-in--visible' : ''}`} style={{ transitionDelay: '0.45s' }}>
              <h3>{t.projects.results}</h3>
              <ul style={{ marginTop: '1rem' }}>
                {project.results.map((result, i) => (
                  <li key={i} style={{ marginBottom: '0.75rem' }}>{result}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Testimonial Section */}
          {project.testimonial && (
            <div className={`project-detail__section fade-in${isVisible ? ' fade-in--visible' : ''}`} style={{ transitionDelay: '0.5s' }}>
              <div className="project-detail__testimonial" style={{ backgroundColor: 'var(--color-bg-card)', padding: '2rem', borderRadius: '12px' }}>
                <blockquote style={{ fontStyle: 'italic', marginBottom: '1rem', fontSize: '1.1rem' }}>&quot;{project.testimonial.quote}&quot;</blockquote>
                <div>
                  <strong>{project.testimonial.author}</strong>
                  <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>{project.testimonial.role}</p>
                </div>
              </div>
            </div>
          )}

          {/* Learnings Section */}
          {project.learnings && (
            <div className={`project-detail__section fade-in${isVisible ? ' fade-in--visible' : ''}`} style={{ transitionDelay: '0.55s' }}>
              <h3>{t.projects.keyLearnings}</h3>
              <ul style={{ marginTop: '1rem' }}>
                {project.learnings.map((learning, i) => (
                  <li key={i} style={{ marginBottom: '0.75rem' }}>{learning}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Gallery Section */}
          <div className={`project-detail__section fade-in${isVisible ? ' fade-in--visible' : ''}`} style={{ transitionDelay: '0.6s' }}>
            <h3>{t.projects.photoGallery}</h3>
            <MasonryGallery images={images} categories={categories} />
          </div>
        </div>

        {/* Next Project */}
        {nextProject && (
          <div className={`project-detail__next fade-in${isVisible ? ' fade-in--visible' : ''}`} style={{ padding: '3rem 2rem', textAlign: 'center', borderTop: '1px solid var(--color-border)', transitionDelay: '0.6s' }}>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>{t.projects.nextProject}</p>
            <Link to={`/project/${nextProject.id}`} style={{ display: 'inline-block', color: 'var(--color-accent)', fontSize: '1.25rem', fontWeight: '600' }}>
              {nextProject.title} →
            </Link>
          </div>
        )}

        <Footer />
      </div>
    );
  }

  // Standard-Layout für alle anderen Projekte
  return (
    <div className="project-detail" ref={ref}>
      {/* Header */}
      <div className={`project-detail__header fade-in${isVisible ? ' fade-in--visible' : ''}`}>
        <Link to="/" className="project-detail__back">
          {t.projects.backToProjects}
        </Link>
        <p className="project-detail__category">{project.category}</p>
        <h1 className="project-detail__title">{project.title}</h1>
        <p className="project-detail__overview">{project.overview}</p>
      </div>

      {/* Body */}
      <div className="project-detail__body">
        {/* Hero Image */}
        <div className={`project-detail__hero-img fade-in${isVisible ? ' fade-in--visible' : ''}`} style={{ transitionDelay: '0.1s' }}>
          {project.thumbnail ? (
            <img src={project.thumbnail} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <span>{project.title.split('—')[0].trim()}</span>
          )}
        </div>

        {/* Metadata */}
        <div className={`project-detail__meta fade-in${isVisible ? ' fade-in--visible' : ''}`} style={{ transitionDelay: '0.2s' }}>
          {project.role && (
          <div className="project-detail__meta-item">
            <h4>{t.projects.role}</h4>
            <p>{project.role}</p>
          </div>
          )}
          <div className="project-detail__meta-item">
            <h4>{t.projects.duration}</h4>
            <p>{project.duration}</p>
          </div>
          {project.contribution && project.team && (
            <div className="project-detail__meta-item">
              <h4>{t.projects.team}</h4>
              <p>{project.team}</p>
            </div>
          )}
          {project.client && (
          <div className="project-detail__meta-item">
            <h4>{t.projects.client}</h4>
            <p>{project.client}</p>
          </div>
          )}
          {project.link && (
            <div className="project-detail__meta-item">
              <h4>{t.projects.link}</h4>
              <p>
                <a href={project.link.url} target="_blank" rel="noreferrer" style={{ color: 'inherit', textDecoration: 'underline' }}>
                  {project.link.label || project.link.url}
                </a>
              </p>
            </div>
          )}
          <div className="project-detail__meta-item">
            <h4>{t.projects.tools}</h4>
            <p>{project.tools.join(', ')}</p>
          </div>
        </div>

        {/* Challenge Section */}
        {project.challenge && (
          <div className={`project-detail__section fade-in${isVisible ? ' fade-in--visible' : ''}`} style={{ transitionDelay: '0.25s' }}>
            <h3>{t.projects.challenge}</h3>
            <p>{project.challenge}</p>
            {project.challengeDetails && (
              <ul style={{ marginTop: '1rem' }}>
                {project.challengeDetails.map((detail, i) => (
                  <li key={i} style={{ marginBottom: '0.5rem' }}>{detail}</li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* My Contribution Section */}
        {project.contribution && project.contribution.length > 0 && (
          <div className={`project-detail__section fade-in${isVisible ? ' fade-in--visible' : ''}`} style={{ transitionDelay: '0.27s' }}>
            <h3>{t.projects.contribution}</h3>
            <ul>
              {project.contribution.map((item, i) => (
                <li key={i} style={{ marginBottom: '0.5rem' }}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Research Insights Section */}
        {project.researchInsights && project.researchInsights.some((item) => item.trim() !== '-') && (
          <div className={`project-detail__section fade-in${isVisible ? ' fade-in--visible' : ''}`} style={{ transitionDelay: '0.28s' }}>
            <h3>{t.projects.researchInsights}</h3>
            <ul>
              {project.researchInsights.filter((item) => item.trim() !== '-').map((item, i) => (
                <li key={i} style={{ marginBottom: '0.5rem' }}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Solution Section */}
        {project.solution && (
          <div className={`project-detail__section fade-in${isVisible ? ' fade-in--visible' : ''}`} style={{ transitionDelay: '0.3s' }}>
            <h3>{t.projects.solution}</h3>
            <p>{project.solution}</p>
            {project.solutionDetails && (
              <ul style={{ marginTop: '1rem' }}>
                {project.solutionDetails.map((detail, i) => (
                  <li key={i} style={{ marginBottom: '0.5rem' }}>{detail}</li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* Process Section */}
        {project.process && (
          <div className={`project-detail__section fade-in${isVisible ? ' fade-in--visible' : ''}`} style={{ transitionDelay: '0.35s' }}>
            <h3>{t.projects.process}</h3>
            <div className="project-detail__process">
              {project.process.map((step, i) => (
                <div key={i} className="project-detail__process-step" style={{ transitionDelay: `${0.05 + i * 0.05}s` }}>
                  <div className="project-detail__process-icon">{step.icon}</div>
                  <h4>{step.title}</h4>
                  <p>{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Key Features Section */}
        {project.keyFeatures && (
          <div className={`project-detail__section fade-in${isVisible ? ' fade-in--visible' : ''}`} style={{ transitionDelay: '0.4s' }}>
            <h3>{t.projects.keyFeatures}</h3>
            <div className="project-detail__features-grid">
              {project.keyFeatures.map((feature, i) => (
                <div key={i} className="project-detail__feature-card" style={{ transitionDelay: `${0.1 + i * 0.05}s` }}>
                  <h4 style={{ marginBottom: '0.75rem' }}>{feature.title}</h4>
                  <p style={{ color: 'var(--color-text-secondary)' }}>{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Results Section */}
        {project.results && (
          <div className={`project-detail__section fade-in${isVisible ? ' fade-in--visible' : ''}`} style={{ transitionDelay: '0.45s' }}>
            <h3>{t.projects.results}</h3>
            <ul style={{ marginTop: '1rem' }}>
              {project.results.map((result, i) => (
                <li key={i} style={{ marginBottom: '0.75rem' }}>{result}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Testimonial Section */}
        {project.testimonial && (
          <div className={`project-detail__section fade-in${isVisible ? ' fade-in--visible' : ''}`} style={{ transitionDelay: '0.5s' }}>
            <div className="project-detail__testimonial" style={{ padding: '2rem', borderRadius: '12px' }}>
              <blockquote style={{ fontStyle: 'italic', marginBottom: '1rem', fontSize: '1.1rem' }}>&quot;{project.testimonial.quote}&quot;</blockquote>
              <div>
                <strong>{project.testimonial.author}</strong>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>{project.testimonial.role}</p>
              </div>
            </div>
          </div>
        )}

        {/* Learnings Section */}
        {project.learnings && (
          <div className={`project-detail__section fade-in${isVisible ? ' fade-in--visible' : ''}`} style={{ transitionDelay: '0.55s' }}>
            <h3>{t.projects.keyLearnings}</h3>
            <ul style={{ marginTop: '1rem' }}>
              {project.learnings.map((learning, i) => (
                <li key={i} style={{ marginBottom: '0.75rem' }}>{learning}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Gallery Section */}
        {project.gallery && project.gallery.length > 0 && (
          <div className={`project-detail__section fade-in${isVisible ? ' fade-in--visible' : ''}`} style={{ transitionDelay: '0.6s' }}>
            <h3>{t.projects.gallery}</h3>
            <p style={{ marginBottom: '1.5rem', color: 'var(--color-text-secondary)' }}>{t.projects.gallerySubtitle}</p>
            <MasonryGallery
              images={project.gallery.map(img => ({ ...img, category: 'Gallery' }))}
              categories={['Gallery']}
            />
          </div>
      )}
        
      </div>

      {/* Next Project */}
      {nextProject && (
        <div className={`project-detail__next fade-in${isVisible ? ' fade-in--visible' : ''}`} style={{ padding: '3rem 2rem', textAlign: 'center', borderTop: '1px solid var(--color-border)', transitionDelay: '0.6s' }}>
          <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>{t.projects.nextProject}</p>
          <Link to={`/project/${nextProject.id}`} style={{ display: 'inline-block', color: 'var(--color-accent)', fontSize: '1.25rem', fontWeight: '600' }}>
            {nextProject.title} →
          </Link>
        </div>
      )}

      <Footer />
    </div>
  );
}
