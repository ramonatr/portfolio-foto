import { useLanguage } from '../i18n/LanguageContext';

const SOFTWARE = [
  'Photoshop',
  'Illustrator',
  'InDesign',
  'AfterEffects',
  'Figma',
  'LightroomClassic',
  'Miro',
  'Notion',
  'Framer',
  'Houdini FX',
  'Microsoft Office',
];

const LANGUAGES = [
  'Java',
  'HTML',
  'CSS',
  'JavaScript',
  'PHP',
  'Arduino',
];

// Calm scroll speed; the durations keep both rows at roughly the same pace
const duration = (seconds: number) => ({ animationDuration: `${seconds}s` });

export default function TrustBanner() {
  const { language } = useLanguage();
  const softwareLabel = language === 'de' ? 'Software, mit der ich arbeite' : 'Overview of software I know';
  const languageLabel = language === 'de' ? 'Programmiersprachen, die ich gelernt habe' : 'Overview of programming languages I learned';

  const softwareItems = [...SOFTWARE, ...SOFTWARE, ...SOFTWARE];
  const languageItems = [...LANGUAGES, ...LANGUAGES, ...LANGUAGES];

  return (
    <section className="trust-banner">
      <p className="trust-banner__label">{softwareLabel}</p>
      <div className="trust-banner__track">
        <div className="trust-banner__marquee" style={duration(62)}>
          {softwareItems.map((item, i) => (
            <span key={`software-${i}`} className="trust-banner__item">
              {item}
            </span>
          ))}
        </div>
      </div>
      <p className="trust-banner__label trust-banner__label--second">{languageLabel}</p>
      <div className="trust-banner__track">
        <div className="trust-banner__marquee" style={duration(26)}>
          {languageItems.map((item, i) => (
            <span key={`language-${i}`} className="trust-banner__item">
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
