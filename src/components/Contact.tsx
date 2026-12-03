import { useLanguage } from '../i18n/LanguageContext';
// import SnakeGame from './SnakeGame';

export default function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="contact">
      <h2 className="section__title">{t.contact.sectionTitle}</h2>
      <p className="contact__desc">{t.contact.description}</p>
      <div className="contact__buttons">
        <a
          href="mailto:ramona.treittinger@web.de"
          className="contact__btn contact__btn--primary"
        >
          <svg className="contact__btn-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
            <path d="M3.5 6.5l8.5 6.5 8.5-6.5" />
          </svg>
          {t.contact.email}
        </a>
      </div>
      {/* <SnakeGame /> */}
    </section>
  );
}
