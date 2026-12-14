export type Language = 'en' | 'de';

export interface Translations {
  nav: {
    home: string;
    projects: string;
    about: string;
    contact: string;
  };
  hero: {
    greeting: string;
    name: string;
    title: string;
    label: string;
    subtitle: string;
    cta: string;
  };
  about: {
    sectionTitle: string;
    description: string[];
  };
  skills: {
    sectionTitle: string;
    items: { title: string; description: string; icon: string; tags: string[] }[];
  };
  projects: {
    sectionTitle: string;
    sectionSubtitle: string;
    viewProject: string;
    backToProjects: string;
    overview: string;
    role: string;
    duration: string;
    client: string;
    team: string;
    contribution: string;
    researchInsights: string;
    link: string;
    tools: string;
    challenge: string;
    solution: string;
    results: string;
    process: string;
    keyFeatures: string;
    keyLearnings: string;
    gallery: string;
    gallerySubtitle: string;
    photoGallery: string;
    moreHighlights: string;
    nextProject: string;
    notFound: string;
  };
  smallProjects: {
    sectionTitle: string;
    sectionSubtitle: string;
    viewProject: string;
    backToProjects: string;
    overview: string;
    tags: string;
    link: string;
  };
  contact: {
    sectionTitle: string;
    description: string;
    email: string;
    linkedin: string;
  };
  footer: {
    copyright: string;
    madeWith: string;
  };
}

const en: Translations = {
  nav: {
    home: 'Home',
    projects: 'Projects',
    about: 'About',
    contact: 'Contact',
  },
  hero: {
    greeting: 'Hello, I\'m',
    name: 'Ramona',
    title: 'UX/UI Designer',
    label: 'Ingolstadt · Open to working student roles',
    subtitle: 'I design clear digital experiences that link user needs with business goals. Through a human-centered process, I turn complex challenges into elegant, accessible products.',
    cta: 'View My Work',
  },
  about: {
    sectionTitle: 'About Me',
    description: [
      'Hi, I\'m Ramona! I\'m 24 and study User Experience Design at Technische Hochschule Ingolstadt, currently in my 6th semester.',
      'I believe great design starts with understanding people. I love asking questions, exploring user needs and turning insights into digital experiences that are both functional and enjoyable to use.',
      'Outside of uni, you\'ll find me at the gym, out running, or following motorsport, a love for cars I got from my dad.',
    ],
  },
  skills: {
    sectionTitle: 'What I Do',
    items: [
      {
        title: 'UI Design',
        description: 'Clean layouts, clear visual hierarchy and solid typography. I build interfaces and design systems that stay consistent across a whole product.',
        icon: '🎨',
        tags: ['Figma', 'Design Systems', 'Visual Hierarchy', 'Typography'],
      },
      {
        title: 'Prototyping & Interaction Design',
        description: 'I love the small moments, the animations and interactions that make an interface feel good to use. In Figma, I take ideas from rough wireframes to clickable prototypes.',
        icon: '✨',
        tags: ['Wireframes', 'User Flows', 'Micro-interactions', 'Clickable Prototypes'],
      },
      {
        title: 'UX Research',
        description: 'I start by listening. Interviews, surveys and usability tests help me understand what people actually need, and personas and journey maps turn those insights into a clear direction.',
        icon: '🔍',
        tags: ['Interviews', 'Surveys', 'Usability Testing', 'Personas', 'Journey Maps'],
      },
      /*{
        title: 'Prototyping',
        description: 'From low-fidelity wireframes to high-fidelity interactive prototypes using Figma, Sketch, and Adobe XD.',
        icon: '📐',
      },
      {
        title: 'Design Systems',
        description: 'Building scalable, consistent component libraries and design tokens that accelerate team productivity.',
        icon: '🧩',
      },
      {
        title: 'Strategy & Workshop',
        description: 'Facilitating design thinking workshops, stakeholder alignment sessions, and product strategy development.',
        icon: '💡',
      },*/
    ],
  },
  projects: {
    sectionTitle: 'Featured Projects',
    sectionSubtitle: 'A selection of recent work that showcases my design process and problem-solving approach.',
    viewProject: 'View Case Study',
    backToProjects: '← Back to Projects',
    overview: 'Overview',
    role: 'Role',
    duration: 'Duration',
    client: 'Context',
    team: 'Team',
    contribution: 'My Contribution',
    researchInsights: 'Research Insights',
    link: 'Link',
    tools: 'Tools',
    challenge: 'Challenge',
    solution: 'Solution',
    results: 'Results',
    process: 'Process',
    keyFeatures: 'Key Features',
    keyLearnings: 'Key Learnings',
    gallery: 'Gallery',
    gallerySubtitle: 'Visual highlights from the project',
    photoGallery: 'Photography Gallery',
    moreHighlights: 'More Highlights',
    nextProject: 'Next Project',
    notFound: 'Project not found',
  },
  smallProjects: {
    sectionTitle: 'Small Projects',
    sectionSubtitle: 'Side projects and quick experiments: posters, visual studies and moodboards.',
    viewProject: 'Open Project',
    backToProjects: '← Back to Overview',
    overview: 'Overview',
    tags: 'Tags',
    link: 'Link',
  },
  contact: {
    sectionTitle: 'Let\'s Connect',
    description: 'I\'m currently looking for a working student position in UX/UI design. If you think I\'d be a good fit for your team, I\'d love to hear from you.',
    email: 'Send an Email',
    linkedin: 'Connect on LinkedIn',
  },
  footer: {
    copyright: '© 2026 Ramona. All rights reserved.',
    madeWith: 'Designed with love',
  },
};

const de: Translations = {
  nav: {
    home: 'Start',
    projects: 'Projekte',
    about: 'Über mich',
    contact: 'Kontakt',
  },
  hero: {
    greeting: 'Hallo, ich bin',
    name: 'Ramona',
    title: 'UX/UI Designerin',
    label: 'Ingolstadt · Offen für Werkstudentenstellen',
    subtitle: 'Ich gestalte klare digitale Erlebnisse, die Nutzerbedürfnisse und Geschäftsziele miteinander verbinden. Mit einem menschenzentrierten Ansatz mache ich komplexe Herausforderungen elegant und zugänglich.',
    cta: 'Meine Arbeiten ansehen',
  },
  about: {
    sectionTitle: 'Über mich',
    description: [
      'Hi, ich bin Ramona! Ich bin 24 und studiere User Experience Design an der Technischen Hochschule Ingolstadt, aktuell im 6. Semester.',
      'Für mich beginnt gutes Design damit, Menschen zu verstehen. Ich stelle gerne Fragen, erkunde die Bedürfnisse von Nutzer:innen und mache aus Erkenntnissen digitale Erlebnisse, die funktionieren und Freude machen.',
      'Außerhalb der Uni findet man mich im Fitnessstudio, beim Laufen oder beim Motorsport, die Liebe zu Autos habe ich von meinem Papa.',
    ],
  },
  skills: {
    sectionTitle: 'Was ich mache',
    items: [
      {
        title: 'UI Design',
        description: 'Klare Layouts, eine saubere visuelle Hierarchie und gute Typografie. Ich gestalte Interfaces und Designsysteme, die über ein ganzes Produkt hinweg stimmig bleiben.',
        icon: '🎨',
        tags: ['Figma', 'Designsysteme', 'Visuelle Hierarchie', 'Typografie'],
      },
      {
        title: 'Prototyping & Interaction Design',
        description: 'Ich liebe die kleinen Momente: Animationen und Interaktionen, durch die sich ein Interface gut anfühlt. In Figma bringe ich Ideen vom groben Wireframe bis zum klickbaren Prototyp.',
        icon: '✨',
        tags: ['Wireframes', 'User Flows', 'Mikrointeraktionen', 'Klickbare Prototypen'],
      },
      {
        title: 'UX Research',
        description: 'Am Anfang steht das Zuhören. Interviews, Umfragen und Usability-Tests zeigen mir, was Menschen wirklich brauchen, und Personas und Journey Maps machen daraus eine klare Richtung.',
        icon: '🔍',
        tags: ['Interviews', 'Umfragen', 'Usability-Tests', 'Personas', 'Journey Maps'],
      },
      /*{
        title: 'Prototyping',
        description: 'From low-fidelity wireframes to high-fidelity interactive prototypes using Figma, Sketch, and Adobe XD.',
        icon: '📐',
      },
      {
        title: 'Design Systems',
        description: 'Building scalable, consistent component libraries and design tokens that accelerate team productivity.',
        icon: '🧩',
      },
      {
        title: 'Strategy & Workshop',
        description: 'Facilitating design thinking workshops, stakeholder alignment sessions, and product strategy development.',
        icon: '💡',
      },*/
    ],
  },
  projects: {
    sectionTitle: 'Ausgewählte Projekte',
    sectionSubtitle: 'Eine Auswahl aktueller Arbeiten, die meinen Designprozess und meine Herangehensweise an Probleme zeigen.',
    viewProject: 'Case Study ansehen',
    backToProjects: '← Zurück zu Projekten',
    overview: 'Überblick',
    role: 'Rolle',
    duration: 'Dauer',
    client: 'Kontext',
    team: 'Team',
    contribution: 'Mein Beitrag',
    researchInsights: 'Research-Erkenntnisse',
    link: 'Link',
    tools: 'Tools',
    challenge: 'Herausforderung',
    solution: 'Lösung',
    results: 'Ergebnisse',
    process: 'Prozess',
    keyFeatures: 'Key Features',
    keyLearnings: 'Key Learnings',
    gallery: 'Galerie',
    gallerySubtitle: 'Visuelle Highlights aus dem Projekt',
    photoGallery: 'Fotogalerie',
    moreHighlights: 'Weitere Highlights',
    nextProject: 'Nächstes Projekt',
    notFound: 'Projekt nicht gefunden',
  },
  smallProjects: {
    sectionTitle: 'Kleine Projekte',
    sectionSubtitle: 'Nebenprojekte und schnelle Experimente: Poster, visuelle Studien und Moodboards.',
    viewProject: 'Projekt öffnen',
    backToProjects: '← Zurück zur Übersicht',
    overview: 'Überblick',
    tags: 'Tags',
    link: 'Link',
  },
  contact: {
    sectionTitle: 'Kontakt aufnehmen',
    description: 'Ich suche aktuell eine Werkstudentenstelle im Bereich UX/UI Design. Wenn Sie denken, dass ich gut in Ihr Team passe, freue ich mich auf Ihre Nachricht.',
    email: 'E-Mail senden',
    linkedin: 'Auf LinkedIn vernetzen',
  },
  footer: {
    copyright: '© 2026 Ramona. Alle Rechte vorbehalten.',
    madeWith: 'Mit Liebe gestaltet',
  },
};

export const translations: Record<Language, Translations> = { en, de };
