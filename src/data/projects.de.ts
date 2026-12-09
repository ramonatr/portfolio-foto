// German texts for the projects.
// Images, links and order always come from the English data in projects.ts,
// so only the texts need to be maintained here.
// Lists like `process` and `keyFeatures` are matched by position (1st entry → 1st entry).
import type { Project, SmallProject } from './projects';

type ProjectText = Partial<Omit<Project, 'process' | 'keyFeatures'>> & {
  process?: { title: string; description: string }[];
  keyFeatures?: { title: string; description: string }[];
};

export const projectsDe: Record<string, ProjectText> = {
  'podcast-app': {
    title: 'Podcast-App — Persönliches Hören',
    category: 'UI Design · Praktikumsprojekt',
    overview: 'Mein erstes Projekt im Praktikum bei COBE: eine fiktive mobile Podcast-App mit personalisiertem Entdeckungserlebnis. Ziel war es, den Designprozess einmal vollständig zu durchlaufen, von Research und Wireframes über Design Vision und Production bis zur Präsentation, während das Team meine Arbeitsweise kennenlernen konnte. Ich habe das Projekt eigenständig umgesetzt, mit regelmäßigem Feedback meiner Mentorin.',
    role: 'UX/UI Designerin',
    duration: '1 Monat',
    team: '1 UX/UI Designerin',
    client: 'Praktikumsprojekt, COBE GmbH',
    challenge: 'Eine mobile Podcast-App mit personalisiertem Entdeckungserlebnis für 22- bis 35-Jährige gestalten, die gerne neue Podcasts entdecken, sich von der großen Auswahl aber überfordert fühlen.',
    challengeDetails: [
      'Vorgegebene Kernwerte: Personalisierung, Barrierefreiheit und Community',
      'Ein Onboarding, das die Vorlieben der Nutzer:innen erfasst',
      'Ein übersichtlicher Startbildschirm mit personalisierten Empfehlungen',
      'Arbeiten in einer vorgegebenen Figma-Struktur: Research, Wireframes, Design Vision, Production und Presentation',
    ],
    researchInsights: [
      'Apple Podcasts bietet Transkripte und visuelle Kategorie-Kacheln, aber keine Kommentare und eine überladene Bibliothek',
      'Spotify hat Video-Vorschauen und Kommentare in Folgen, aber einen vollen Player, keinen Lautstärkeregler und keine Transkripte',
      'Pocket Casts hat eine aufgeräumte Bibliothek und ein Onboarding mit Interessenauswahl, aber keine Kapitel, Transkripte oder Kommentare',
      'Keine der Apps kombiniert Transkripte mit Kommentaren, eine Lücke, die Barrierefreiheit und Community gleichzeitig stärkt',
    ],
    process: [
      { title: 'Wettbewerbsanalyse', description: 'Apple Podcasts, Spotify und Pocket Casts nach Funktion und Design analysieren.' },
      { title: 'Personas, Vision & Mission', description: 'Drei Personas mit unterschiedlichen Hörsituationen und drei Leitgedanken: gemeinsam, einfach und persönlich hören.' },
      { title: 'Informationsarchitektur & Wireframes', description: 'Alle Screens, Funktionen und die Navigation abbilden und die wichtigsten Flows als Wireframes ausarbeiten.' },
      { title: 'Design Vision', description: 'Ein von der Natur inspiriertes Moodboard, erste Screens und ein Styleguide mit Styles, Variablen und Komponenten.' },
      { title: 'Production', description: 'Das Design auf alle Screens übertragen und einen interaktiven Prototyp mit Animationen bauen.' },
      { title: 'Präsentation', description: 'Prozess und Prototyp mit Figma Slides vor dem UX- und UI-Designteam vorstellen.' },
    ],
    solution: 'Eine Podcast-App rund um drei Leitgedanken: gemeinsam, einfach und persönlich hören. Der Player schließt die Lücke aus der Wettbewerbsanalyse, indem er Transkripte mit einer Kommentarsektion verbindet und so Barrierefreiheit und Community zusammenbringt.',
    solutionDetails: [
      'Typografie: Montserrat für Überschriften und Hind für Fließtext, eine Kombination aus Charakter und Lesbarkeit',
      'Farben aus dem Moodboard: Navy als Primärfarbe, Korallrot als Akzent für interaktive Elemente und Kobaltblau für Podcast-Namen',
      'Ein vollständiger Styleguide in Figma mit Styles, Variablen und Komponenten als Grundlage für alle finalen Screens',
    ],
    keyFeatures: [
      { title: 'Personalisierter Startbildschirm', description: 'Zuletzt gehörte Folgen, Neuheiten passend zu den eigenen Interessen und Video-Vorschauen mit Card-Slide-Animation.' },
      { title: 'Navigationsleiste mit zwei Modi', description: 'Wechselt zwischen Navigation und Mini-Player, so bleiben Wiedergabe und Navigation immer erreichbar.' },
      { title: 'Player mit Transkript & Kapiteln', description: 'Lautstärke, Geschwindigkeit und Sleep-Timer, dazu Overlays für Transkript, Kapitel und Kommentare.' },
      { title: 'Filterbare Bibliothek', description: 'Eine aufgeräumte Listenansicht mit Suche und Filter-Chips für Not started, In progress und Finished.' },
    ],
    results: [
      'Positives Feedback vom UX- und UI-Designteam nach der internen Präsentation',
      'Alle Vorgaben umgesetzt: die Kernwerte, der personalisierte Startbildschirm und die Kombination aus Transkript und Kommentaren',
      'Die drei Leitgedanken finden sich im finalen Design wieder',
    ],
    learnings: [
      'Sicheres Arbeiten mit Variablen, Komponenten, Styles und Auto-Layout in Figma',
      'Informationsarchitektur und User Flows früh festzulegen gab dem Projekt ein tragfähiges Konzept, später musste ich kaum umplanen',
      'Personas und Designentscheidungen beruhten auf Annahmen. In einem echten Projekt würde ich sie mit Usability-Tests überprüfen',
      'In einer weiteren Iteration würde ich das Onboarding mit Interessenauswahl als eigenen Flow ausarbeiten',
    ],
  },
  SafetyFirst: {
    title: 'App — Safety First Shuttle',
    category: 'App- und Screendesign · Uni-Projekt',
    overview: 'Ein Projekt, in dem wir eine App und ein Konzept für einen Shuttle-Service gestaltet haben, bei dem Sicherheit an erster Stelle steht, besonders für Frauen. Wir haben das ganze Semester als Gruppe daran gearbeitet, von der Recherche über die Ideenfindung und das Prototyping bis zu Nutzertests, um eine durchdachte Lösung für die Bedürfnisse der Zielgruppe zu entwickeln.',
    role: 'UX/UI Designerin',
    duration: '1 Semester',
    team: '4 UX/UI Designer:innen',
    contribution: [
      'Konzept und Design des Informationsbildschirms im Shuttle',
      'Teile der Nutzerrecherche',
      'Durchführung der Nutzerinterviews',
    ],
    client: 'Uni-Projekt, THI',
    challenge: 'Eine App und ein Konzept für einen Shuttle-Service entwickeln, der eine sichere und zuverlässige Transportmöglichkeit bietet, besonders für Frauen.',
    challengeDetails: [
      'Zielgruppe: Menschen, vor allem Frauen, die tagsüber und nachts sicher nach Hause kommen möchten und dafür lieber einen Shuttle-Service als öffentliche Verkehrsmittel nutzen',
      'Konzept für das Shuttle selbst und seine Innenaufteilung',
      'Eine App, mit der man ein Shuttle buchen, seinen Standort verfolgen und Sicherheitsfunktionen nutzen kann',
      'Recherche, um die Bedürfnisse und Pain Points der Zielgruppe zu verstehen und daraus das Design von App und Shuttle-Service abzuleiten',
    ],
    process: [
      { title: 'Brainstorming & Recherche', description: 'Ideen rund um Shuttle-Services sowie mögliche Funktionen und Anwendungsfälle sammeln.' },
      { title: 'Interviews', description: 'Interviews mit potenziellen Nutzer:innen führen, um Erkenntnisse und Feedback zu sammeln.' },
      { title: 'Prototyping', description: 'Low-Fidelity-Prototypen erstellen, um Ideen sichtbar zu machen und zu testen.' },
      { title: 'Nutzertests', description: 'Prototypen mit echten Nutzer:innen testen, um Pain Points und Verbesserungspotenzial zu finden.' },
      { title: 'Design', description: 'Das Design auf Basis von Nutzerfeedback und Testergebnissen finalisieren.' },
    ],
    solution: 'Eine App, mit der man ein Shuttle buchen, einen Sitzplatz reservieren und einen SOS-Button nutzen kann, und ein Shuttle-Service, der eine sichere und zuverlässige Transportmöglichkeit bietet.',
    solutionDetails: [
      'Einfache Buchung und Sitzplatzreservierung in der App, damit Nutzer:innen schnell und bequem eine Fahrt buchen können',
      'Ein Informationsbildschirm im Shuttle, der die Route und weitere wichtige Infos für die Fahrgäste zeigt',
      'Ein Bildschirm am Sitzplatz, über den Fahrgäste während der Fahrt Shuttle-Infos und Notfalloptionen aufrufen können',
    ],
    keyFeatures: [
      { title: 'Informationsbildschirm', description: 'Route, Wetter, Uhrzeit und nächster Halt auf einen Blick.' },
      { title: 'Bildschirm am Sitzplatz', description: 'Log-in am Sitzplatz, SOS-Button, nächster Halt und weitere wichtige Infos.' },
      { title: 'App', description: 'Buchung und Sitzplatzreservierung.' },
    ],
  },

  photoportfolio: {
    title: 'Portfolio Digitale Fotografie',
    category: 'Fotografie · Portfolio',
    overview: 'Ein Fotografie-Portfolio mit Arbeiten aus dem Kurs Digitale Fotografie an der Technischen Hochschule Ingolstadt. Das Projekt beschäftigt sich mit Bildaufbau, Licht und visuellem Storytelling in verschiedenen fotografischen Genres.',
    role: 'Fotografin',
    duration: '1 Semester',
    team: '1 Fotografin · Betreuung durch Dozierende',
    client: 'Uni-Projekt, THI',
    tools: ['Kamera', 'Adobe Lightroom', 'Adobe Photoshop'],
    challenge: 'Ein stimmiges Fotografie-Portfolio erstellen, das technisches Können und eine eigene künstlerische Handschrift über verschiedene fotografische Disziplinen hinweg zeigt und dabei visuell einheitlich bleibt.',
    challengeDetails: [
      'Bildaufbau in verschiedenen Genres beherrschen (Natur-, Tier- und Streetfotografie)',
      'Ein Verständnis für Licht, Belichtung und Farbenlehre entwickeln',
      'Mit Fotoserien eine Geschichte erzählen',
      'Einen einheitlichen Bearbeitungsstil und einen stimmigen Look beibehalten',
      'Die Arbeiten überzeugend digital präsentieren',
    ],
    researchInsights: [
      'Werke großer Fotograf:innen aus jedem Genre studiert, um einen eigenen Stil zu entwickeln',
      'Techniken des Bildaufbaus ausprobiert: Drittelregel, führende Linien, Schärfentiefe',
      'Farbpaletten und Bearbeitungsstile in der zeitgenössischen Fotografie analysiert',
      'Recherchiert, wie man ein Portfolio für unterschiedliche Zielgruppen wirkungsvoll präsentiert',
      'Ein Gespür dafür entwickelt, wie der Kontext die Wirkung eines Bildes beeinflusst',
    ],
    process: [
      { title: 'Planung & Location-Scouting', description: 'Orte recherchieren und Shootings planen, um vielfältige Motive und Lichtsituationen einzufangen.' },
      { title: 'Shooting', description: 'Fotografieren mit Fokus auf Bildaufbau, Belichtung und visuelles Storytelling.' },
      { title: 'Bildbearbeitung', description: 'Bilder in Lightroom und Photoshop bearbeiten, um Stimmung, Farben und Wirkung zu verstärken, ohne die Authentizität zu verlieren.' },
      { title: 'Auswahl', description: 'Die besten Bilder auswählen und zu thematischen Serien ordnen, die eine stimmige Geschichte erzählen.' },
    ],
    solution: 'Ich habe meine eigene fotografische Handschrift entwickelt, indem ich mich intensiv mit drei unterschiedlichen Genres beschäftigt habe. Jede Kategorie zeigt sowohl technisches Können als auch künstlerisches Gespür, mit viel Aufmerksamkeit für Bildaufbau, Licht und emotionale Wirkung.',
    solutionDetails: [
      'Serie zur Verschlusszeit: Mit langen und kurzen Belichtungszeiten Licht und Bewegung einfangen, Momente einfrieren und Dynamik zeigen',
      'Porträtfotografie: Menschen mit Blick für Licht, Bildaufbau und emotionale Nähe fotografieren',
      'Streetfotografie: Kultur und Leben in der Stadt dokumentieren',
      'Einheitliche Bearbeitung: Color Grading mit Fokus auf die natürlichen Farben der Motive und die Gesamtstimmung',
      'Durchdachte Ordnung: Bilder nach Themen gruppiert und mit kurzen Beschreibungen versehen',
    ],
    keyFeatures: [
      { title: 'Verschlusszeit-Serie', description: 'Licht und Bewegung mit langen und kurzen Belichtungszeiten einfangen, um Momente einzufrieren und Dynamik zu zeigen.' },
      { title: 'Streetfotografie', description: 'Momentaufnahmen aus dem Alltag, die Kultur und Leben in der Stadt dokumentieren.' },
      { title: 'Abschlussprojekt: Malen mit der Kamera', description: 'Ein umfassendes Projekt, das verschiedene fotografische Techniken zu einer eigenen visuellen Erzählung verbindet.' },
    ],
  },

  AutomotiveUX: {
    title: 'Automotive UX — Car Interface Design',
    category: 'UI Design · Automotive',
    overview: 'Ein Konzept für ein Fahrzeug-Interface mit dem Ziel, Fahrer:innen ein intuitives und optisch ansprechendes Nutzererlebnis zu bieten. Im Mittelpunkt stehen Sicherheit, einfache Bedienung und die nahtlose Einbindung wichtiger Infos und Bedienelemente bei möglichst wenig Ablenkung.',
    role: 'UI Designerin',
    duration: '1 Monat',
    team: '1 UI Designerin',
    challenge: 'Ein intuitives und ansprechendes Fahrzeug-Interface gestalten, das die Sicherheit und das Nutzererlebnis verbessert und möglichst wenig ablenkt. Das Design sollte Funktion und Ästhetik verbinden und schnellen Zugriff auf wichtige Infos und Bedienelemente bieten, ohne Fahrer:innen zu überfordern.',
    challengeDetails: [
      'Ein Interface, das Fahrer:innen weder verwirrt noch ablenkt',
      'Intuitive Navigation und Informationshierarchie für schnellen Zugriff auf wichtige Funktionen',
      'Ein ansprechendes visuelles Design, das zum Automotive-Kontext passt',
    ],
    researchInsights: [
      'Große Buttons und klare Typografie sind entscheidend, damit man während der Fahrt alles lesen kann',
      'Wichtige Buttons sollten erreichbar sein, ohne den Blick von der Straße zu nehmen',
      'Klarheit und Struktur sind im Auto wichtiger als auffälliges Design',
      'Eine reduzierte Farbpalette',
      'Schnelle Bedienung mit wenigen Interaktionen ist entscheidend für die Sicherheit',
    ],
    process: [
      { title: 'Interviews & Recherche', description: 'Freunde und Familie zu ihren Vorlieben befragen und zusätzlich online recherchieren.' },
      { title: 'User Journey & Persona', description: 'Personas erstellen und die User Journey abbilden.' },
      { title: 'Wireframing', description: 'Low-Fidelity-Wireframes entwickeln, um Layout und Struktur sichtbar zu machen.' },
      { title: 'Design', description: 'High-Fidelity-Designs mit Liebe zum Detail und Blick auf das Nutzererlebnis gestalten.' },
    ],
    solution: 'Ein intuitives und ansprechendes Fahrzeug-Interface, bei dem Sicherheit und einfache Bedienung an erster Stelle stehen. Eine klare Informationshierarchie, große Buttons und eine reduzierte Farbpalette sorgen für schnellen Zugriff auf wichtige Funktionen, ohne Fahrer:innen zu überfordern.',
    solutionDetails: [
      'Große Menü-Buttons auf der Fahrerseite, gut erreichbar und gut lesbar',
      'Klare Typografie und Icons, die man sofort erkennt',
      'Minimalistisches Design mit Fokus auf die wichtigsten Infos und Bedienelemente',
    ],
    keyFeatures: [
      { title: 'Seitenleiste', description: 'Während der Fahrt leicht zu bedienen, zeigt, wo man gerade ist und was man tun kann.' },
      { title: 'Navigations-Widgets', description: 'Anpassbar und mit einem Tippen ausblendbar, wenn man sich auf die Straße konzentrieren muss.' },
      { title: 'Fahrzeugdaten', description: 'Leistung und Zustand des Fahrzeugs auf einen Blick.' },
      { title: 'Musik', description: 'Scrollbare Playlists, zuletzt Gehörtes und Empfehlungen.' },
    ],
    results: [
      'Ein anpassbarer Startbildschirm, der Leistung und Zustand des Fahrzeugs auf einen Blick zeigt',
      'Navigations-, Musik- und Telefonbildschirme, die alle derselben einfachen, schnell erfassbaren Struktur folgen',
      'Ein dunkler, minimalistischer Look, der den Fokus auf der Straße hält',
    ],
  },

  mindnest: {
    title: 'MindNest — SelfCare App',
    category: 'UI Design · Uni-Projekt',
    overview: 'Die Aufgabe in diesem Projekt war, eine App zu entwickeln, die junge Menschen bei ihrer mentalen Gesundheit unterstützt. Das Design schafft einen sicheren, beruhigenden digitalen Ort, der zu Selbstfürsorge ermutigt und das mentale Wohlbefinden fördert. Die App setzt auf eine beruhigende Farbpalette, intuitive Navigation und interaktive Elemente, die Entspannung und Achtsamkeit fördern.',
    role: 'UX/UI Designerin',
    duration: '1 Semester',
    team: '3 UX/UI Designer:innen',
    contribution: [
      'Konzept und Design der Funktion „Pflanzen gießen“',
      'Konzept und Design der Tagebuch-Funktion',
      'Alles andere haben wir gemeinsam im Team entwickelt',
    ],
    client: 'Uni-Projekt, THI',
    challenge: 'Einen beruhigenden, sicheren Ort für Menschen schaffen, die mit Angst und Panikattacken zu kämpfen haben. Die App soll zu Selbstfürsorge ermutigen und eine kleine Auszeit von der überwältigenden Realität bieten.',
    challengeDetails: [
      'Einfach und intuitiv zu bedienen, damit die App selbst niemanden überfordert',
      'Ein beruhigendes Farbschema und Design, das einen sicheren Ort schafft',
      'Kleine Aufgaben, die von Angst und Panikattacken ablenken und beim Entspannen helfen',
      'Selbstfürsorge und mentales Wohlbefinden durch interaktive Elemente fördern',
    ],
    researchInsights: [
      'Die größten Stressfaktoren im Alltag sind Uni, Arbeit, Zukunftsängste und zu wenig Zeit für sich selbst',
      'Angst- und Panikattacken sind im Umfeld der Befragten sehr verbreitet oder sie haben sie selbst schon erlebt',
      'Viele zeigen körperliche Anzeichen von Angst und Panik, zum Beispiel Zappeln, Schwitzen oder Nägelkauen',
      'Über Gefühle zu sprechen fällt vielen schwer, gleichzeitig wünschen sie sich, sich anderen mitteilen zu können',
    ],
    process: [
      { title: 'Recherche', description: 'Eine Umfrage für die Zielgruppe erstellen, um Bedürfnisse und Pain Points zu erkennen.' },
      { title: 'Paper Prototyping', description: 'Low-Fidelity-Prototypen entwickeln, um Layout und Struktur sichtbar zu machen.' },
      { title: 'Nutzertests', description: 'Tests mit echten Nutzer:innen durchführen, um Feedback zu sammeln und Probleme zu finden.' },
      { title: 'Wireframing', description: 'Low-Fidelity-Wireframes erstellen, um Layout und Struktur sichtbar zu machen.' },
      { title: 'Design', description: 'High-Fidelity-Designs mit Fokus auf Details und Nutzererlebnis entwickeln.' },
    ],
    solution: 'Eine App, die wie ein Wohlfühlraum und sicherer Ort für Menschen mit Angst- und Panikattacken funktioniert. Sie ermutigt zu Selbstfürsorge und fördert das mentale Wohlbefinden durch interaktive Elemente wie eine Atemübung, ein Tagebuch und eine Pflanze, die wächst, wenn man Wasser trinkt.',
    keyFeatures: [
      { title: 'Interaktiver Hauptraum', description: 'Ein zentraler Ort, von dem aus man alle Selbstfürsorge-Funktionen erreicht.' },
      { title: 'Pflanzen gießen', description: 'Ermutigt dazu, sich als Form der Selbstfürsorge um virtuelle Pflanzen zu kümmern.' },
      { title: 'Tagebuch', description: 'Ein geschützter Ort, um Gedanken und Gefühle aufzuschreiben.' },
      { title: 'Atemübung', description: 'Leitet durch Atemübungen, die helfen, mit Angst umzugehen.' },
    ],
  },

  colombia: {
    title: 'Website — Über Kolumbien',
    category: 'Webseite · Uni-Projekt',
    role: 'UI Designerin',
    teaser: 'Ein digitaler Reiseführer für Kolumbien, der ein Semester Recherche zu Orten, Kultur und Traditionen in eine Website übersetzt.',
    overview: 'Das ganze Semester drehte sich um Kolumbien. Die Aufgabe war, eine Website über alles zu gestalten, was wir in der Recherche herausgefunden hatten. Die Website ist ein ansprechender digitaler Reiseführer, der die besonderen Sehenswürdigkeiten, das kulturelle Erbe und Reisetipps für Besucher:innen zeigt.',
    duration: '1 Monat',
    team: '1 UI Designerin',
    client: 'Uni-Projekt, THI',
    challenge: 'Eine ansprechende und informative Website über Kolumbien gestalten, die die besonderen Sehenswürdigkeiten, das kulturelle Erbe und Reisetipps überzeugend präsentiert. Das Design sollte optisch ansprechend sein und gleichzeitig ein reibungsloses Nutzererlebnis bieten, das zum Entdecken einlädt.',
    challengeDetails: [
      'Zielgruppe: Reisende, die Kolumbien besuchen möchten; Studierende und Interessierte, die mehr über die kolumbianische Kultur und Geschichte erfahren wollen; Menschen aus Kolumbien, die ihr kulturelles Erbe schätzen und teilen möchten',
      'Die Website soll einen einladenden und klaren Überblick in der Desktop-Ansicht bieten',
      'Visuelle Elemente wie Fotos, Illustrationen und Icons sollen eingebunden werden',
      'Alle Themen aus den vorherigen Aufgaben sollen aufgegriffen und sinnvoll präsentiert werden',
    ],
    process: [
      { title: 'Recherche', description: 'Ausführliche Recherche zu Kolumbien, Bogotá und der Kultur und Geschichte des Landes.' },
      { title: 'Inspiration', description: 'Inspiration aus verschiedenen Quellen sammeln, um die gestalterische Richtung festzulegen.' },
      { title: 'Design', description: 'Wireframes und Prototypen erstellen, um Interface und Nutzererlebnis sichtbar zu machen.' },
    ],
    solution: 'Eine One-Page-Website, die einen ansprechenden und informativen Überblick über Kolumbien, Bogotá und die verschiedenen kulturellen Aspekte des Landes gibt.',
    solutionDetails: [
      'Bilder, die die Inhalte im Text unterstreichen und die Website lebendiger machen',
      'Eine klare Struktur, durch die man leicht durch die einzelnen Bereiche navigiert',
      'Ein Farbschema, das die Schönheit Kolumbiens und seiner Natur widerspiegelt',
      'Ein Design, das dazu einlädt, mehr über Kolumbien zu entdecken',
    ],
    keyFeatures: [
      { title: 'Karte von Kolumbien', description: 'Die wichtigsten Orte des Landes auf einen Blick.' },
      { title: 'Flugzeug als Begleiter', description: 'Ein Flugzeug, das durch die Website führt.' },
      { title: 'Hover-Effekte', description: 'Interaktive Elemente, die auf Mausbewegungen reagieren.' },
    ],
    results: [
      'Eine One-Page-Website mit sieben Themenbereichen: Bogotá, Kunst & Handwerk, Natur & Landschaften, historische Orte, Traditionen & Feste, Musik & Tanz sowie Essen',
      'Jeder Bereich kombiniert kurze Texte mit Bildern, sodass man die kolumbianische Kultur im eigenen Tempo entdecken kann',
    ],
  },
};

export const smallProjectsDe: Record<string, Partial<SmallProject>> = {
  'cobe-christmas-card': {
    title: 'COBE Weihnachtskarte',
    category: 'Printdesign · COBE',
    overview: 'Eine Weihnachtskarte für die Mitarbeitenden und Freund:innen von COBE, dem Unternehmen, bei dem ich mein Praktikum gemacht habe.',
    description: 'Die Karte sollte die Brand Identity von COBE in ein festliches Design übertragen. Deshalb habe ich mit den Brand Fonts von COBE und viel mit der Markenfarbe Orange gearbeitet, kombiniert mit einer verspielten Nussknacker-Illustration und weihnachtlichen Details.',
    tags: ['Figma', 'Print', 'Branding'],
  },
  'cobe-coffee-label': {
    title: 'COBE Christmas Blend – Kaffeelabel',
    category: 'Verpackungsdesign · COBE',
    overview: 'Ein Kaffeelabel für das Weihnachtsgeschenk von COBE an Kund:innen, zusammen mit einer Kaffeetasse.',
    description: 'Wie die Weihnachtskarte sollte auch das Label die Brand Identity von COBE widerspiegeln. Ich habe mit den Brand Fonts von COBE gearbeitet, und die Markenfarbe Orange gibt den Ton an. Kleine Kaffee- und Weihnachtsillustrationen machen die Verpackung warm und festlich.',
    tags: ['Figma', 'Verpackung', 'Branding'],
  },
  'fizzle-soda': {
    title: 'Fizzle Soda – Mini-Branding-Website',
    category: 'Website · Privat',
    overview: 'Ein kleines Branding-Konzept für eine fiktive Limonadenmarke, mit Experimenten zu Farbe, Typografie und UI-Animationen.',
    description: 'Beim Prototyp geht es weniger um eine fertige Website als um schnelle Ideen, Stimmung und visuelles Ausprobieren. Ziel war, meine Komfortzone zu verlassen und zu entdecken, was Figma alles kann.',
    tags: ['Prototyp', 'Website', 'Privat'],
  },
  'ui-challenges': {
    title: 'UI Design Challenges',
    category: 'Visual Design · Privat',
    overview: 'Eine Sammlung kleiner UI-Design-Challenges mit Fokus auf visuelles Design, Typografie und Layout. Ziel ist, meine Skills zu verbessern und in kurzer Zeit neue Ideen auszuprobieren.',
    description: 'Mit diesen Challenges übe ich verschiedene Designtechniken, Stile und Konzepte und probiere sie aus. Jede Challenge ist ein kleines Projekt, das sich in ein paar Stunden oder Tagen umsetzen lässt, so kann ich schnell iterieren und dazulernen.',
    tags: ['Design', 'Social', 'Konzepte'],
  },
  'landing-page': {
    title: 'Landingpage-Design',
    category: 'Webdesign · Privat',
    overview: 'Als Teil der UI-Challenges soll diese Landingpage ein fiktives Buch verkaufen. Dafür habe ich eine schlichte Landingpage mit klarem Call-to-Action und einem einfachen Layout gestaltet, das das Buch in den Mittelpunkt stellt.',
    description: 'Für die Landingpage habe ich auch ein einfaches Buchcover gestaltet und mir Titel und Beschreibung des Buchs von einer KI vorschlagen lassen. Ziel war eine schlichte, wirkungsvolle Landingpage, die das Buch verkauft und zum Handeln motiviert.',
    tags: ['Design', 'Social', 'Konzepte'],
  },
};

const linkLabelsDe: Record<string, string> = {
  'View Prototype': 'Prototyp ansehen',
  'View in Figma': 'In Figma ansehen',
};

function localizeLink<T extends { link?: { url: string; label?: string } }>(item: T): T['link'] {
  if (!item.link?.label) return item.link;
  return { ...item.link, label: linkLabelsDe[item.link.label] ?? item.link.label };
}

function mergeByIndex<T extends object>(base: T[] | undefined, texts: Partial<T>[] | undefined): T[] | undefined {
  if (!base || !texts) return base;
  return base.map((item, i) => ({ ...item, ...(texts[i] ?? {}) }));
}

export function localizeProject(project: Project): Project {
  const texts = projectsDe[project.id];
  if (!texts) return project;
  const { process, keyFeatures, ...rest } = texts;
  return {
    ...project,
    ...rest,
    process: mergeByIndex(project.process, process),
    keyFeatures: mergeByIndex(project.keyFeatures, keyFeatures),
    link: localizeLink(project),
  };
}

export function localizeSmallProject(project: SmallProject): SmallProject {
  return { ...project, ...(smallProjectsDe[project.id] ?? {}), link: localizeLink(project) };
}
