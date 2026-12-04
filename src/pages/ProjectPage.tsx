import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { projects } from '../data/projects';
import Footer from '../components/Footer';
import MasonryGallery from '../components/MasonryGallery';
import { useEffect, useState } from 'react';
import { firstSentence, ikTransform, baseUrl } from '../utils/text';
import { useInView } from '../hooks/useInView';

export default function ProjectPage() {
  const { id } = useParams<{ id: string }>();
  const { language, t } = useLanguage();
  const [ref, isVisible] = useInView<HTMLElement>(0);
  const project = projects[language].find((p) => p.id === id);
  const nextProject = project?.nextProject
    ? projects[language].find((p) => p.id === project.nextProject)
    : null;

  // Which feature screens are landscape (they get a wider row)
  const [wideFeatures, setWideFeatures] = useState<Record<number, boolean>>({});

  useEffect(() => {
    window.scrollTo(0, 0);
    setWideFeatures({});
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

  // Gallery without the screens already shown next to the key features
  const featureImages = new Set((project.keyFeatures ?? []).filter((f) => f.image).map((f) => baseUrl(f.image!)));
  const galleryRest = (project.gallery ?? []).filter((img) => !featureImages.has(baseUrl(img.src)));

  // Einheitliches Layout für alle Projekte
  return (
    <div className="project-detail" ref={ref}>
      {/* Header */}
      <div className={`project-detail__header fade-in${isVisible ? ' fade-in--visible' : ''}`}>
        <Link to="/" className="project-detail__back">
          {t.projects.backToProjects}
        </Link>
        <p className="project-detail__category">{project.category}</p>
        <h1 className="project-detail__title">{project.title}</h1>
        <p className="project-detail__overview">{project.teaser ?? firstSentence(project.overview)}</p>
      </div>

      {/* Body */}
      <div className="project-detail__body">
        {/* Hero Image */}
        <div className={`project-detail__hero-img fade-in${isVisible ? ' fade-in--visible' : ''}`} style={{ transitionDelay: '0.1s' }}>
          {project.thumbnail ? (
            <img src={project.thumbnail} alt={project.title} />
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
          <div className={`project-detail__section project-detail__rail fade-in${isVisible ? ' fade-in--visible' : ''}`} style={{ transitionDelay: '0.25s' }}>
            <h3>{t.projects.challenge}</h3>
            <div className="project-detail__rail-body">
              <p className="project-detail__lead">{project.challenge}</p>
              {project.challengeDetails && (
                <ul>
                  {project.challengeDetails.map((detail, i) => (
                    <li key={i}>{detail}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}

        {/* My Contribution */}
        {project.contribution && project.contribution.length > 0 && (
          <div className={`project-detail__section project-detail__rail fade-in${isVisible ? ' fade-in--visible' : ''}`} style={{ transitionDelay: '0.27s' }}>
            <h3>{t.projects.contribution}</h3>
            <div className="project-detail__rail-body">
              <ul>
                {project.contribution.map((item, i) => (
                  <li key={i} style={{ marginBottom: '0.5rem' }}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Research Insights Section */}
        {project.researchInsights && project.researchInsights.some((item) => item.trim() !== '-') && (
          <div className={`project-detail__section project-detail__rail fade-in${isVisible ? ' fade-in--visible' : ''}`} style={{ transitionDelay: '0.28s' }}>
            <h3>{t.projects.researchInsights}</h3>
            <div className="project-detail__rail-body">
            <ul>
              {project.researchInsights.filter((item) => item.trim() !== '-').map((item, i) => (
                <li key={i} style={{ marginBottom: '0.5rem' }}>{item}</li>
              ))}
            </ul>
            </div>
          </div>
        )}

        {/* Solution Section */}
        {project.solution && (
          <div className={`project-detail__section project-detail__rail fade-in${isVisible ? ' fade-in--visible' : ''}`} style={{ transitionDelay: '0.3s' }}>
            <h3>{t.projects.solution}</h3>
            <div className="project-detail__rail-body">
              <p className="project-detail__lead">{project.solution}</p>
              {project.solutionDetails && (
                <ul>
                  {project.solutionDetails.map((detail, i) => (
                    <li key={i}>{detail}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}

        {/* Process Section */}
        {project.process && (
          <div className={`project-detail__section fade-in${isVisible ? ' fade-in--visible' : ''}`} style={{ transitionDelay: '0.35s' }}>
            <h3>{t.projects.process}</h3>
            <div className="project-detail__process">
              {project.process.map((step, i) => (
                <div key={i} className="project-detail__process-step" style={{ transitionDelay: `${0.05 + i * 0.05}s` }}>
                  <span className="project-detail__process-num">{String(i + 1).padStart(2, '0')}</span>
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
            {project.keyFeatures.every((f) => f.image) ? (
              <div className="project-detail__showcase">
                {project.keyFeatures.map((feature, i) => (
                  <div key={i} className={`project-detail__showcase-row${wideFeatures[i] ? ' project-detail__showcase-row--wide' : ''}`}>
                    <div className="project-detail__showcase-img">
                      <img
                        src={ikTransform(feature.image!, 'w-1000,q-85')}
                        alt={feature.title}
                        loading="lazy"
                        decoding="async"
                        onLoad={(e) => {
                          const img = e.currentTarget;
                          const wide = img.naturalWidth > img.naturalHeight;
                          setWideFeatures((prev) => (prev[i] === wide ? prev : { ...prev, [i]: wide }));
                        }}
                      />
                    </div>
                    <div className="project-detail__showcase-text">
                      <span className="project-detail__process-num">{String(i + 1).padStart(2, '0')}</span>
                      <h4>{feature.title}</h4>
                      <p>{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="project-detail__features-grid">
                {project.keyFeatures.map((feature, i) => (
                  <div key={i} className="project-detail__feature-card" style={{ transitionDelay: `${0.1 + i * 0.05}s` }}>
                    <h4 style={{ marginBottom: '0.75rem' }}>{feature.title}</h4>
                    <p style={{ color: 'var(--color-text-secondary)' }}>{feature.description}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Results */}
        {project.results && (
          <div className={`project-detail__section project-detail__rail fade-in${isVisible ? ' fade-in--visible' : ''}`} style={{ transitionDelay: '0.45s' }}>
            <h3>{t.projects.results}</h3>
            <div className="project-detail__rail-body">
              <ul>
                {project.results.map((result, i) => (
                  <li key={i}>{result}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Learnings */}
        {project.learnings && (
          <div className={`project-detail__section project-detail__rail fade-in${isVisible ? ' fade-in--visible' : ''}`} style={{ transitionDelay: '0.5s' }}>
            <h3>{t.projects.keyLearnings}</h3>
            <div className="project-detail__rail-body">
              <ul>
                {project.learnings.map((learning, i) => (
                  <li key={i}>{learning}</li>
                ))}
              </ul>
            </div>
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

        {/* Gallery Section (Fotografie: mit Kategorien) */}
        {project.galleryWithCategories && (
          <div className={`project-detail__section fade-in${isVisible ? ' fade-in--visible' : ''}`} style={{ transitionDelay: '0.6s' }}>
            <h3>{t.projects.photoGallery}</h3>
            <MasonryGallery
              images={project.galleryWithCategories.images}
              categories={project.galleryWithCategories.categories}
            />
          </div>
        )}

        {/* Gallery Section */}
        {!project.galleryWithCategories && galleryRest.length > 0 && (
          <div className={`project-detail__section fade-in${isVisible ? ' fade-in--visible' : ''}`} style={{ transitionDelay: '0.6s' }}>
            <h3 className="project-detail__gallery-head">{t.projects.moreHighlights}</h3>
            <MasonryGallery
              images={galleryRest.map(img => ({ ...img, category: 'Gallery' }))}
              categories={['Gallery']}
            />
          </div>
      )}
        
      </div>

      {/* Next Project */}
      {nextProject && (
        <div className={`project-detail__next fade-in${isVisible ? ' fade-in--visible' : ''}`} style={{ transitionDelay: '0.6s' }}>
          <Link to={`/project/${nextProject.id}`} className="project-detail__next-card">
            <div className="project-detail__next-img">
              <img src={nextProject.thumbnail} alt="" loading="lazy" decoding="async" />
            </div>
            <div className="project-detail__next-info">
              <p className="project-detail__next-label">{t.projects.nextProject}</p>
              <p className="project-detail__next-category">{nextProject.category}</p>
              <h3 className="project-detail__next-title">{nextProject.title}</h3>
              <span className="project-detail__next-link">{t.projects.viewProject} <span aria-hidden="true">→</span></span>
            </div>
          </Link>
        </div>
      )}

      <Footer />
    </div>
  );
}
