import { localizeProject, localizeSmallProject } from './projects.de';



export interface ProcessStep {
  title: string;
  description: string;
  icon?: string;
}

export interface ProjectLink {
  url: string;
  label?: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  thumbnail: string;
  color: string;
  year: string;
  overview: string;
  /** Short one-sentence teaser for the home page card (falls back to the first sentence of overview) */
  teaser?: string;
  role?: string;
  duration: string;
  team: string;
  contribution?: string[];
  client?: string;
  tools: string[];
  challenge?: string;
  challengeDetails?: string[];
  researchInsights?: string[];
  process?: ProcessStep[];
  solution?: string;
  solutionDetails?: string[];
  keyFeatures?: { title: string; description: string; image?: string }[];
  results?: string[];
  learnings?: string[];
  gallery?: { src: string; caption: string }[];
  galleryWithCategories?: {
    categories: string[];
    images: { src: string; caption: string; category: string }[];
  };
  nextProject?: string;
  link?: ProjectLink;
}

export interface SmallProject {
  id: string;
  title: string;
  category: string;
  thumbnail: string;
  // Which part of the hero image stays visible when it is cropped
  heroPosition?: string;
  color: string;
  year: string;
  overview: string;
  description?: string;
  gallery?: { src: string; caption: string }[];
  tags?: string[];
  link?: ProjectLink;
  nextProject?: string;
}

const projectsEn: Project[] = [
    {
      id: 'podcast-app',
      title: 'Podcast App — Personalized Listening',
      category: 'UI Design · Internship Project',
      thumbnail: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Podcast%20App/Mockup.jpg?tr=w-2000,q-85',
      color: '#F26972',
      year: '2026',
      overview: 'My first project during my internship at COBE: designing a fictional mobile podcast app with a personalized discovery experience. The goal was to go through the entire design process once, from research and wireframes to the design vision, production and a final presentation, while the team got to know how I work. I worked on it independently, with regular feedback sessions with my mentor.',
      role: 'UX/UI Designer',
      duration: '1 month',
      team: '1 UX/UI Designer',
      client: 'Internship project, COBE GmbH',
      tools: ['Figma', 'Figma Slides'],
      link: { url: 'https://www.figma.com/proto/aXvMve1uOLr8OzWySNXp8Q/Ramona---Internship?node-id=4376-5190&viewport=-519%2C258%2C0.17&t=7I9zIXxJy2lGyLuG-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=4376%3A5190&page-id=28%3A9979', label: 'View Prototype' },
      challenge: 'Design a mobile podcast app with a personalized discovery experience for 22 to 35 year olds who love finding new podcasts but feel overwhelmed by the sheer amount of choice.',
      challengeDetails: [
        'Core values set by the brief: personalization, accessibility and community',
        'An onboarding that captures user preferences',
        'A clear home screen with personalized recommendations',
        'Work through a given Figma structure: Research, Wireframes, Design Vision, Production and Presentation',
      ],
      researchInsights: [
        'Apple Podcasts offers transcripts and visual category tiles, but has no comments and a cluttered library',
        'Spotify has video previews and comments within episodes, but a crowded player, no volume slider and no transcripts',
        'Pocket Casts has a clean library and an onboarding with interest selection, but no chapters, transcripts or comments',
        'None of the apps combines transcripts with comments, a gap that supports both accessibility and community',
      ],
      process: [
        { title: 'Competitor Analysis', description: 'Analyzing Apple Podcasts, Spotify and Pocket Casts in terms of features and design.', icon: '🔍' },
        { title: 'Personas, Vision & Mission', description: 'Three personas with different listening situations, and three guiding ideas: listening together, simply and personally.', icon: '👥' },
        { title: 'Information Architecture & Wireframes', description: 'Mapping all screens, features and navigation, then turning the key flows into wireframes.', icon: '🖇️' },
        { title: 'Design Vision', description: 'Moodboard inspired by nature, first screens and a style guide with styles, variables and components.', icon: '🎨' },
        { title: 'Production', description: 'Applying the design to all screens and building an interactive prototype with animations.', icon: '🖥️' },
        { title: 'Presentation', description: 'Presenting the process and prototype to the UX and UI design team with Figma Slides.', icon: '📣' },
      ],
      solution: 'A podcast app built around three guiding ideas: listening together, listening simply and listening personally. Its player closes the gap I found in the competitor analysis by combining transcripts with a comment section, connecting accessibility with community.',
      solutionDetails: [
        'Typography: Montserrat for headings and Hind for body text, combining character and readability',
        'Colors derived from the moodboard: navy as primary color, coral as accent for interactive elements and cobalt blue for podcast names',
        'A complete style guide in Figma with styles, variables and components as the base for all final screens',
      ],
      keyFeatures: [
        { title: 'Personalized Home Screen', description: 'Recently played episodes, new releases based on your interests and video previews with a card-slide animation.', image: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Podcast%20App/Home.png' },
        { title: 'Two-Mode Navigation Bar', description: 'Switches between navigation and a mini player, so playback and navigation are always within reach.', image: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Podcast%20App/Search.png' },
        { title: 'Player with Transcript & Chapters', description: 'Volume, speed and sleep timer, plus overlays for transcript, chapters and a comment section.', image: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Podcast%20App/Player.png' },
        { title: 'Filterable Library', description: 'A clean list view with search and filter chips for Not started, In progress and Finished.', image: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Podcast%20App/Library.png' },
      ],
      results: [
        'Positive feedback from the UX and UI design team after the internal presentation',
        'All requirements met: the core values, the personalized home screen and the combination of transcript and comments',
        'The three guiding ideas are reflected in the final design',
      ],
      learnings: [
        'Working confidently with variables, components, styles and auto layout in Figma',
        'Mapping the information architecture and user flows early gave the project a solid concept, so I hardly had to replan later',
        'Personas and design decisions were based on assumptions. In a real project, I would run usability tests to validate them',
        'In a next iteration, I would design the onboarding with interest selection as its own flow',
      ],
      gallery: [
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Podcast%20App/Home.png', caption: 'Home — Personalized Recommendations' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Podcast%20App/Library.png', caption: 'Library — List View with Filters' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Podcast%20App/Search.png', caption: 'Search — Category Tiles' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Podcast%20App/Podcast%20-%20Screen.png', caption: 'Podcast Detail View' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Podcast%20App/Player.png', caption: 'Player' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Podcast%20App/Player%20-%20Chapter.png', caption: 'Player — Transcript & Chapters' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Podcast%20App/Player%20-%20Comment.png', caption: 'Player — Comments' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Podcast%20App/Profile.png', caption: 'Profile' },
      ],
      nextProject: 'SafetyFirst',
    },
    {
      id: 'SafetyFirst',
      title: 'App — Safety First Shuttle',
      category: 'App and Screen Design · University Project',
      thumbnail: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Safety%20First/Free%20Rock%20iPhone%2015%20Pro%20Mockup%20(Mockuuups%20Studio)%20Large.jpeg',
      color: '#FFB347',
      year: '2026',
      overview: 'A project focused on designing an app and concept for a shuttle service that prioritizes safety, particularly for women. The project was done as a group throughout the whole semester and included research, ideation, prototyping, and user testing to create a comprehensive solution that addresses the needs of the target audience.',
      role: 'UX/UI Designer',
      duration: '1 semester',
      team: '4 UX/UI Designers',
      contribution: [
        'Concept and design of the shuttle information screen',
        'Parts of the user research',
        'Conducting the user interviews',
      ],
      client: 'University project, THI',
      tools: ['Figma', 'Miro'],
      link: { url: 'https://www.figma.com/design/PRgaymShMYIp7lhqu9x9XX/Safety-First-Shuttle?node-id=0-1&t=IdCA2BpR58tev7w5-1', label: 'View Prototype' },
      challenge: 'Create an app and concept for a shuttle service that provides a safe and reliable transportation option, especially for women.',
      challengeDetails: [
        'Target group: People, especially women, that want to get home safely day and night and want to use a shuttle service for that instead of public transport',
        'Concept of the shuttle itself and its layout',
        'App that allows users to book a shuttle, track its location, and access safety features',
        'Conduct research to understand the needs and pain points of the target audience, and use that information to inform the design of the app and shuttle service',
      
      ],
      researchInsights: [
        '-',
        '-',
        '-',
        '-',
        '-',
      ],
      process: [
        { title: 'Brainstorming & Research', description: 'Exploring ideas about shuttle services and potential features and use cases.', icon: '🔍' },
        { title: 'Interviews', description: 'Conducting interviews with potential users to gather insights and feedback.', icon: '✏️' },
        { title: 'Prototyping', description: 'Creating low-fidelity prototypes to visualize and test ideas.', icon: '🖇️' },
        { title: 'User Testing', description: 'Testing prototypes with real users to identify pain points and areas for improvement.', icon: '👥' },
        { title: 'Design', description: 'Finalizing the design based on user feedback and testing results.', icon: '🖥️' },
        
      ],
      solution: 'An app that allows users to book a shuttle, reserve a seat, use an SOS button and a shuttle service that provides a safe and reliable transportation option.',
      solutionDetails: [
        'Easy in-app booking and seat reservation process for users to quickly and conveniently book a shuttle ride',
        'Information Screen inside the shuttle that provides the route and other relevant information to passengers',
        'An on-seat screen that allows passengers to access shuttle information and emergency options during their ride',
        
      ],
      keyFeatures: [
        { title: 'Shuttle Information Screen', description: 'Route, weather, time and next stop all in one place.', image: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Safety%20First/Big%20Screen%202.jpg' },
        { title: 'On-Seat Screen', description: 'Seat log-in, SOS button, next stop and other relevant information.', image: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Safety%20First/Small%20Screen%203.jpg' },
        { title: 'App', description: 'Booking and seat reservation functionality.', image: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Safety%20First/iPhone%2016%20-%201.jpg' },
        
      ],
      /*results: [
        '-',
        '-',
        '-',
        
      ],*/
      /*learnings: [
        '-',
        '-',
        '-',
      ],*/
      gallery: [
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Safety%20First/iPhone%2016%20-%201.jpg', caption: 'App - Booking' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Safety%20First/Anmeldung%202.jpg?updatedAt=1782644379808', caption: 'App - Seat Log-In' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Safety%20First/Big%20Screen%202.jpg', caption: 'Shuttle Information Screen' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Safety%20First/Small%20Screen%203.jpg', caption: 'On-Seat Screen - Overview' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Safety%20First/Small%20Screen%202.jpg', caption: 'On-Seat Screen - Seat Log-In' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Safety%20First/image-3.png', caption: 'Sketches Shuttle Concept' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Safety%20First/image.png', caption: 'Persona Safety Shuttle' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Safety%20First/image-2.png', caption: 'Persona App' },

        
      ],
      nextProject: 'photoportfolio',
    },
    {
      id: 'photoportfolio',
      title: 'Digital Photography Course Portfolio',
      category: 'Photography · Portfolio',
      thumbnail: 'https://ik.imagekit.io/pspu4pme7/Portfolio/IMG_5206.jpg',
      color: '#FF6B35',
      year: '2026',
      overview: 'A photography portfolio showcasing coursework from the Digital Photography program at Technische Hochschule Ingolstadt. This project explores composition, lighting, and visual storytelling across multiple photographic genres.',
      role: 'Photographer',
      duration: '1 semester',
      team: '1 Photographer · Instructor guidance',
      client: 'University project, THI',
      tools: ['Camera', 'Adobe Lightroom', 'Adobe Photoshop'],
      challenge: 'Create a cohesive photography portfolio that demonstrates technical proficiency and artistic vision across diverse photographic disciplines while maintaining a consistent visual aesthetic.',
      challengeDetails: [
        'Master composition techniques across different genres (nature, animal, street photography)',
        'Develop understanding of lighting, exposure, and color theory',
        'Create a narrative through photographic series',
        'Maintain consistent editing style and visual coherence',
        'Effectively present work in a digital format',
      ],
      researchInsights: [
        'Studied masters of photography in each genre to develop personal style',
        'Explored composition techniques: rule of thirds, leading lines, depth of field',
        'Analyzed color palettes and editing approaches in contemporary photography',
        'Researched effective portfolio presentation methods for different audiences',
        'Developed understanding of how context influences image interpretation',
      ],
      process: [
        { title: 'Planning & Location Scouting', description: 'Research locations and plan shoots to capture diverse subjects and lighting conditions.', icon: '🗺️' },
        { title: 'Shooting', description: 'Execute photography sessions with attention to composition, exposure, and visual storytelling.', icon: '📸' },
        { title: 'Post-Processing', description: 'Edit images in Lightroom and Photoshop to enhance mood, color, and visual impact while maintaining authenticity.', icon: '🎨' },
        { title: 'Curation', description: 'Select best images and organize them into thematic series that tell a cohesive story.', icon: '✨' },
        //{ title: 'Presentation', description: 'Design portfolio layout and create engaging descriptions for each series.', icon: '🖼️' },
      ],
      solution: 'I developed my own photographic voice by exploring three distinct genres in depth. Each category demonstrates both technical mastery and artistic sensitivity, with careful attention to composition, lighting, and emotional impact.',
      solutionDetails: [
        'Shutterspeed Photography Series: Using long and short exposures to capture light and movement, freezing moments in time and conveying motion',
        'Portrait Photography: Capturing human subjects with attention to lighting, composition, and emotional connection',
        'Street Photography: Documenting culture and life in urban environments',
        'Consistent editing approach: Color grading with emphasis on the subjects\' natural tones and overall mood',
        'Thoughtful organization: Images grouped by theme with contextual descriptions',
      ],
      keyFeatures: [
        { title: 'Shutterspeed Collection', description: 'Capturing light and movement with the help of long and short exposures to freeze moments in time and convey motion.', image: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Photos/New%20Shutter/IMG_5078.jpg' },
        { title: 'Street Photography', description: 'Snapshots of everyday life that document culture and life in urban settings.', image: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Photos/Street/Ramona_Treittinger_P3_IMG_A04.jpg' },
        { title: 'Final Project: Paint with the Camera', description: 'A comprehensive project that combines various photographic techniques to create a unique visual narrative.', image: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Photos/Final/ShutterDrag_RamonaTreittinger_05.jpg' },
        
      ],
      /*results: [
        'Completed 30+ exhibition-quality photographs across three genres',
        'Developed personal photographic style and visual voice',
        'Mastered technical skills: exposure, composition, color grading',
        'Created shareable portfolio suitable for exhibitions or freelance opportunities',
        'Received positive feedback from instructors and peers',
      ],*/
      /*      learnings: [
        'Vision and consistency matter more than equipment — develop your unique perspective',
        'Post-processing is not cheating; it\'s part of the artistic expression and storytelling',
        'Understanding light is fundamental to all photography — practice observation daily',
      ],*/
      gallery: [],
      galleryWithCategories: {
        categories: ['Street Photography','Shutterspeed Photography', 'Final Assignment - Paint with the Camera'],
        images: [
          /*// Shutter PHOTOGRAPHY
          
          */// Street PHOTOGRAPHY
          { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Photos/Street/Ramona_Treittinger_P3_IMG_A01.jpg', caption: 'People - Nr. 1', category: 'Street Photography' },
          { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Photos/Street/Ramona_Treittinger_P3_IMG_A02.jpg', caption: 'People - Nr. 2', category: 'Street Photography' },
          { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Photos/Street/Ramona_Treittinger_P3_IMG_A03.jpg', caption: 'People - Nr. 3', category: 'Street Photography' },
          { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Photos/Street/Ramona_Treittinger_P3_IMG_A04.jpg', caption: 'People - Nr. 4', category: 'Street Photography' },
          { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Photos/Street/Ramona_Treittinger_P3_IMG_B01.jpg', caption: 'Compositon & Light - Nr. 1', category: 'Street Photography' },
          { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Photos/Street/Ramona_Treittinger_P3_IMG_B02.jpg', caption: 'Compositon & Light - Nr. 2', category: 'Street Photography' },
          { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Photos/Street/Ramona_Treittinger_P3_IMG_B03.jpg', caption: 'Compositon & Light - Nr. 3', category: 'Street Photography' },
          { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Photos/Street/Ramona_Treittinger_P3_IMG_C01.jpg', caption: 'Street - Nr. 1', category: 'Street Photography' },
          { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Photos/Street/Ramona_Treittinger_P3_IMG_C02.jpg', caption: 'Street - Nr. 2', category: 'Street Photography' },
          { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Photos/Street/Ramona_Treittinger_P3_IMG_C03.jpg?updatedAt=1778233033106', caption: 'Street - Nr. 3', category: 'Street Photography' },
          
          // Shutter
          //{ src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Photos/IMG_5181.jpg', caption: 'Long exposure with car driving by - Nr. 1', category: 'Shutterspeed Photography' },
          // src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Photos/IMG_5182.jpg', caption: 'Long exposure with car driving by - Nr. 2', category: 'Shutterspeed Photography' },
          //{ src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Photos/IMG_5197.jpg', caption: 'Long exposure with car driving by - Nr. 3', category: 'Shutterspeed Photography' },
          //{ src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Photos/IMG_5200.jpg', caption: 'Long exposure with car driving by - Nr. 4', category: 'Shutterspeed Photography' },
          { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Photos/New%20Shutter/IMG_5149.jpg', caption: 'Short exposure of motorcycle - Nr. 1', category: 'Shutterspeed Photography' },
          { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Photos/New%20Shutter/IMG_5135.jpg', caption: 'Short exposure of motorcycle - Nr. 2', category: 'Shutterspeed Photography' },
          { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Photos/New%20Shutter/IMG_5136.jpg', caption: 'Short exposure of motorcycle - Nr. 3', category: 'Shutterspeed Photography' },
          //{ src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Photos/IMG_5149.jpg', caption: 'Short exposure of motorcycle - Nr. 4', category: 'Shutterspeed Photography' },
          { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Photos/New%20Shutter/IMG_5078.jpg', caption: 'Long exposure with camera movement - Nr. 1', category: 'Shutterspeed Photography' },
          { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Photos/New%20Shutter/IMG_5089.jpg', caption: 'Long exposure with camera movement - Nr. 2', category: 'Shutterspeed Photography' },
          { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Photos/New%20Shutter/IMG_5092-2.jpg', caption: 'Long exposure with camera movement - Nr. 3', category: 'Shutterspeed Photography' },
          //{ src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Photos/IMG_5076.jpg', caption: 'Long exposure with camera movement - Nr. 4', category: 'Shutterspeed Photography' },
          
          // Final Asignment - Paint with the Camera
          { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Photos/Final/ShutterDrag_RamonaTreittinger_06.jpg', caption: 'Final Assignment - Paint with the Camera - Nr. 1', category: 'Final Assignment - Paint with the Camera' },
          { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Photos/Final/ShutterDrag_RamonaTreittinger_07.jpg', caption: 'Final Assignment - Paint with the Camera - Nr. 2', category: 'Final Assignment - Paint with the Camera' },
          { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Photos/Final/ShutterDrag_RamonaTreittinger_10.jpg', caption: 'Final Assignment - Paint with the Camera - Nr. 3', category: 'Final Assignment - Paint with the Camera' },
          { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Photos/Final/ShutterDrag_RamonaTreittinger_02.jpg', caption: 'Final Assignment - Paint with the Camera - Nr. 4', category: 'Final Assignment - Paint with the Camera' },
          { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Photos/Final/ShutterDrag_RamonaTreittinger_03.jpg', caption: 'Final Assignment - Paint with the Camera - Nr. 5', category: 'Final Assignment - Paint with the Camera' },
          { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Photos/Final/ShutterDrag_RamonaTreittinger_05.jpg', caption: 'Final Assignment - Paint with the Camera - Nr. 6', category: 'Final Assignment - Paint with the Camera' },
        ],
      },
      nextProject: 'AutomotiveUX',
    },
    {
      id: 'AutomotiveUX',
      title: 'Automotive UX — Car Interface Design',
      category: 'UI Design · Automotive',
      thumbnail: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Automotive/HomeScreen%203.jpg',
      color: '#6C63FF',
      year: '2026',
      overview: 'A conceptual car interface design project focused on creating an intuitive and visually appealing user experience for drivers. The design emphasizes safety, ease of use, and seamless integration of critical information and controls while minimizing distraction.',
      role: 'UI Designer',
      duration: '1 month',
      team: '1 UI Designer',
      /*client: '',*/
      tools: ['Figma'],
      link: { url: 'https://www.figma.com/proto/fB1p8iERls5tHZxVkBJjx3/Automotive-UX?node-id=233-981&p=f&viewport=44%2C-3950%2C0.65&t=0RHk37WwByKnD1kL-1&scaling=scale-down-width&content-scaling=fixed&starting-point-node-id=233%3A981&page-id=0%3A1', label: 'View Prototype' },
      challenge: 'Create an intuitive and visually appealing car interface that enhances driver safety and user experience while minimizing distraction. The design needed to balance functionality with aesthetics, providing quick access to critical information and controls without overwhelming the driver.',
      challengeDetails: [
        'Create an interface that doesn\'t confuse or distract the driver',
        'Intuitive navigation and information hierarchy for quick access to critical functions',
        'Appealing visual design that fits the automotive context',
      ],
      researchInsights: [
        'Big buttons and clear typography are essential for readability while driving',
        'Important buttons should be easily reachable without looking away from the road',
        'Clarity and structure are more important than flashy design in a car interface',
        'Minimal color palette',
        'Quick operations and minimal interactions are key for safety',
      ],
      process: [
        { title: 'Interviews & Research', description: 'Interviewing friends and family about their preferences, plus additional online research.', icon: '🔍' },
        { title: 'User Journey & Persona', description: 'Creating user personas and mapping out the user journey.', icon: '✏️' },
        { title: 'Wireframing', description: 'Developing low-fidelity wireframes to visualize the layout and structure.', icon: '🖇️' },
        { title: 'Design', description: 'Creating high-fidelity designs with attention to detail and user experience.', icon: '🖥️' },
      ],
      solution: 'An intuitive and visually appealing car interface design that prioritizes safety and ease of use. The design features a clear information hierarchy, large buttons, and a minimal color palette to ensure quick access to critical functions without overwhelming the driver.',
      solutionDetails: [
        'Big menu buttons on the driver\'s side for easy reach and readability',
        'Clear typography and iconography for quick recognition',
        'Minimalist design with a focus on essential information and controls',
        
      ],
      keyFeatures: [
        { title: 'Side Bar', description: 'Easy to use while driving, highlights where you are and what you can do.', image: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Automotive/Telefon%205.jpg' },
        { title: 'Navigation Widgets', description: 'Adjustable and easy to hide on a tap when you need to focus on the road.', image: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Automotive/Navigation%204.jpg' },
        { title: 'Car Stats', description: 'Learn about your vehicle\'s performance and status at a glance.', image: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Automotive/HomeScreen%203.jpg' },
        { title: 'Music', description: 'Scrollable playlists, recents and recommendations.', image: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Automotive/Musik%203.jpg' },
      ],
      results: [
        'A customizable home screen that shows the car\'s performance and status at a glance',
        'Navigation, music and phone screens that all follow the same simple, glanceable structure',
        'A dark, minimalist look that keeps the driver\'s focus on the road',
      ],
      
      /*learnings: [
        '-',
        '-',
        '-',
      ],*/
      gallery: [
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Automotive/Persona.png', caption: 'Persona - Based on research findings' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Automotive/User%20Journey.png?updatedAt=1776700462553', caption: 'User Journey' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Automotive/HomeScreen%203.jpg', caption: 'Home Screen — Customizable with Car Stats' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Automotive/Navigation%202.1.jpg', caption: 'Navigation — Widgets invisible' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Automotive/Navigation%204.jpg', caption: 'Navigation — Widgets visible' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Automotive/Musik%203.jpg', caption: 'Music — Scrollable playlists, recents and recommendations' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Automotive/Telefon%205.jpg', caption: 'Phone — Scrollable contacts' },
      ],
      nextProject: 'mindnest',
    },
    {
      id: 'mindnest',
      title: 'MindNest — SelfCare App',
      category: 'UI Design · University Project',
      thumbnail: 'https://ik.imagekit.io/pspu4pme7/Portfolio/MindNest/Free%20Isometric%20iPhone%20Air%20Mockup%20(Mockuuups%20Studio).jpg',
      color: '#FF6B6B',
      year: '2025',
      overview: 'In this project the assignment was to create an app that supports younger people in their mental health wellbeing. The design focuses on creating a safe and calming digital space that encourages self-care practices and promotes mental wellness. The app features a soothing color palette, intuitive navigation, and interactive elements that foster relaxation and mindfulness.',
      role: 'UX/UI Designer',
      duration: '1 semester',
      team: '3 UX/UI Designers',
      contribution: [
        'Concept and design of the Watering Plants feature',
        'Concept and design of the Journal feature',
        'Everything else was developed together as a team',
      ],
      client: 'University project, THI',
      tools: ['Figma', 'Miro', 'Photoshop'],
      link: { url: 'https://www.figma.com/proto/UI5s9QJCdH48uLWzN0gABO/MindNest-Screens-Version-Final?node-id=1-69&p=f&viewport=378%2C-511%2C0.26&t=gzKDQ3Bw0xAaSPLp-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=1%3A69&show-proto-sidebar=1&page-id=0%3A1', label: 'View Prototype' },
      challenge: 'Create a calming safe space for people who struggle with anxiety and panic attacks. The app should encourage self-care practices and act like an escape from the overwhelming reality. ',
      challengeDetails: [
        'Easy and intuitive to use and navigate, so the user doesn\'t get overwhelmed by the app itself',
        'Calming color theme and design that creates a safe space for the users',
        'Small tasks that distract users from their anxiety and panic attacks and help them relax',
        'Encourage self-care practices and promote mental wellness through interactive elements',
        
      ],
      researchInsights: [
        'The most stressful things in day-to-day life include uni, work and fears about life and future and also a lack of time for yourself',
        'Anxiety/panic attacks are very common in the users environment or they have experienced them themselves',
        'A lot of users show physical signs of anxiety and panic attacks, such as fidgeting, sweating and nail biting',
        'Communicating about feelings is difficult for a lot of users, but they also want to talk about it and share their feelings with others',
        
      ],
      process: [
        { title: 'Research', description: 'Creating a survey for people in the target group to detect their needs and pain points.', icon: '🔍' },
        { title: 'Paper Prototyping', description: 'Developing low-fidelity prototypes to visualize the layout and structure.', icon: '✏️' },
        { title: 'User Testing', description: 'Conducting tests with real users to gather feedback and identify issues.', icon: '👥' },
        { title: 'Wireframing', description: 'Creating low-fidelity wireframes to visualize the layout and structure.', icon: '🖇️' },
        { title: 'Design', description: 'Developing high-fidelity designs with a focus on detail and user experience.', icon: '🖥️' },
        
      ],
      solution: 'An app that acts like a comfort room and a safe space for people that struggle with anxiety and panic attacks. The app encourages self-care practices and promotes mental wellness through interactive elements such as a breathing screen, a journal and a plant that grows when you drink water.',
      keyFeatures: [
        { title: 'Interactive Main Room', description: 'A central space where users can access all self-care features.', image: 'https://ik.imagekit.io/pspu4pme7/Portfolio/MindNest/Home.jpg' },
        { title: 'Watering Plants', description: 'Encourages users to take care of their virtual plants as a form of self-care.', image: 'https://ik.imagekit.io/pspu4pme7/Portfolio/MindNest/Plant%202.jpg' },
        { title: 'Journaling', description: 'Allows users to express their thoughts and feelings in a safe space.', image: 'https://ik.imagekit.io/pspu4pme7/Portfolio/MindNest/Journal%20Opened%2022.jpg' },
        { title: 'Breathing Screen', description: 'Guides users through breathing exercises to help manage anxiety.', image: 'https://ik.imagekit.io/pspu4pme7/Portfolio/MindNest/Breathing%201.png' },
      ],
      /*results: [
        '-',
        '-',
        '-',
        '-',
        '-',
        '-',
      ],*/
      /*learnings: [
        '-',
        '-',
        '-',
      ],*/
      gallery: [
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/MindNest/paper%20prototyping%20.jpg', caption: 'Paper Prototype' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/MindNest/Screenshot%202026-03-19%20at%2010.01.42.png', caption: 'Paper Prototype' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/MindNest/PHOTO-2025-11-06-10-50-21.jpg', caption: 'Paper Prototype' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/MindNest/Frame%201.jpg', caption: 'Persona 1' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/MindNest/Frame%203.jpg', caption: 'Persona 2' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/MindNest/Screenshot%202026-03-19%20at%2009.37.33.png', caption: 'User Journey' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/MindNest/Home.jpg', caption: 'Home Screen — Interactive Safe-Space' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/MindNest/Plant%202.jpg', caption: 'Growing Plants — Fill Up the Watering Can by Drinking Water' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/MindNest/Watering%202.jpg', caption: 'Growing Plants — Glasses' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/MindNest/Journal%20Opened%2022.jpg', caption: 'Journal — Answer Prompts and Write About your Day' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/MindNest/Journal%20Opened%205.jpg', caption: 'Journal — Keyboard' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/MindNest/Breathing%201.png', caption: 'Breathing Screen — Follow the Breathing Circle to Relax' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/MindNest/Fidget%20gadget%20connecting.jpg', caption: 'Fidget Gadget' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/MindNest/Fidget%20gadget%20heart%20rate-1.jpg', caption: 'Fidget Gadget — Heart Rate' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/MindNest/Plant%2021.jpg', caption: 'Articles' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/MindNest/Plant%2022.jpg', caption: 'Articles - Keyboard' },
      ],
      nextProject: 'colombia',
    },
    {
      id: 'colombia',
      title: 'Website — About Colombia',
      category: 'WebPage · University Project',
      thumbnail: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Colombia/Free%20MacBook%20Air%2015_%20mockup%20on%20dark%20textured%20rocks%20(Mockuuups%20Studio).jpg',
      color: '#FFB347',
      year: '2024',
      teaser: 'A digital travel guide to Colombia that turns a semester of research into a website about its places, culture and traditions.',
      overview: 'The whole theme of the semester was all about Colombia. The task here was to create a website about all the things we found in research. The website serves as an engaging digital guide that highlights the country\'s unique attractions, cultural heritage, and travel tips for visitors.',
      role: 'UI Designer',
      duration: '1 month',
      team: '1 UI Designer',
      client: 'University project, THI',
      tools: ['Figma'],
      link: { url: 'https://www.figma.com/proto/teCtHk2Wxe3tBtaJtFk3JR/Kolumbien?node-id=1-2&viewport=586%2C114%2C0.1&t=rYegFmjYGhmzMsZK-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1%3A2&page-id=0%3A1', label: 'View Prototype' },
      challenge: 'Create an engaging and informative website about Colombia that effectively showcases the country\'s unique attractions, cultural heritage, and travel tips for visitors. The design needed to be visually appealing while providing a seamless user experience that encourages exploration and discovery.',
      challengeDetails: [
        'Target group: Travelers and tourists, that want to visit Colombia; Students and people interested in education, that want to learn more about Colombian culture and history; Local Colombians who value and want to share their cultural heritage',
        'The website should provide an inviting and clear overview of the desktop application',
        'Visual elements such as photos, illustrations, and icons should be integrated',
        'All thematic areas that were also covered in the previous assignments should be addressed and presented in a meaningful way',
      
      ],
      researchInsights: [
        '-',
        '-',
        '-',
        '-',
        '-',
      ],
      process: [
        { title: 'Research', description: 'Extensive research on Colombia, Bogotá and all about the culture and heritage.', icon: '🔍' },
        { title: 'Inspiration', description: 'Gathering inspiration from various sources to inform the design direction.', icon: '👥' },
        { title: 'Design', description: 'Creating wireframes and prototypes to visualize the user interface and experience.', icon: '🖥️' },
        
      ],
      solution: 'A one-page website that provides an engaging and informative overview of Colombia, Bogotá and all the different cultural aspects that are shown on the website.',
      solutionDetails: [
        'Images that underline the aspects mentioned in the text and make the website more engaging',
        'A clear structure that allows users to easily navigate through the different sections of the website',
        'Color theme that represents the beauty of Colombia and its nature',
        'A design that invites users to explore and discover more about Colombia',
      ],
      keyFeatures: [
        { title: 'Map of Colombia', description: 'Showcase of the most important places in the country.', image: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Colombia/Startseite%20bogota%20copy.jpg' },
        { title: 'Plane throughout', description: 'A plane leading the user through the website.', image: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Colombia/Startseite%20bogota.jpg' },
        { title: 'Hovering Effects', description: 'Interactive elements that respond to user hover actions.', image: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Colombia/Screenshot%202026-04-21%20at%2014.40.47.png' },
        
      ],
      results: [
        'A one-page website with seven themed sections: Bogotá, arts & handcrafts, nature & landscapes, historical places, traditions & festivals, music & dance, and food',
        'Each section pairs short texts with images, so visitors can explore Colombian culture at their own pace',
      ],
      /*learnings: [
        '-',
        '-',
        '-',
      ],*/
      gallery: [
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Colombia/Startseite%20bogota%20copy.jpg', caption: 'Header Page' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Colombia/Startseite%20bogota.jpg', caption: 'Bogotá' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Colombia/Screenshot%202026-04-21%20at%2014.40.47.png', caption: 'Arts & Handcrafts' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Colombia/Screenshot%202026-04-21%20at%2014.41.28.png', caption: 'Nature & Landscape' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Colombia/Screenshot%202026-04-21%20at%2014.41.48.png', caption: 'Historical Places' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Colombia/Screenshot%202026-04-21%20at%2014.42.16.png', caption: 'Traditions & Festivals' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Colombia/Screenshot%202026-04-21%20at%2014.42.36.png', caption: 'Music & Dance' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Colombia/Screenshot%202026-04-21%20at%2014.43.15.png', caption: 'Culinary' },
      ],
      nextProject: 'podcast-app',
    },
];

export const projects: Record<'en' | 'de', Project[]> = {
  en: projectsEn,
  // German version: same images and links, texts from projects.de.ts
  de: projectsEn.map(localizeProject),
};

const smallProjectsEn: SmallProject[] = [
    {
      id: 'landing-page',
      title: 'Landing Page Design',
      category: 'Web Design · Personal',
      thumbnail: 'https://ik.imagekit.io/pspu4pme7/Portfolio/UI%20Challenges/Free%20MacBook%20Pro%20mockup%20on%20a%20table%20with%20a%20plant%20in%20the%20background%20(Mockuuups%20Studio).jpg',
      color: '#10B981',
      year: '2026',
      overview: 'As a part of the UI Challenges, this landing page is supposed to sell a fictional book. In order to do so, I designed a simple landing page with a clear call to action and a simple layout that focuses on the book.',
      description: 'In order to create this landing page, I also designed a simple book cover and let AI give me the title and description of the book. The goal was to create a simple and effective landing page that sells the book and encourages users to take action.',
      tags: ['Design', 'Social', 'Concepts'],
      link: { url: 'https://www.figma.com/proto/F6PAWUiqlYoRzasNbv1l8g/Challenges?page-id=0%3A1&node-id=58-32&viewport=-1146%2C-1095%2C1.61&t=KgTp8ngFeTskWHTj-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=58%3A32&show-proto-sidebar=1', label: 'View in Figma' },
      gallery: [
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/UI%20Challenges/Landing%20Page.jpg', caption: 'Home Page' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/UI%20Challenges/Landing%20Page%202.jpg', caption: 'Author Page' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/UI%20Challenges/Landing%20Page%203.jpg', caption: 'Preview Page' },
      ],
      nextProject: 'cobe-christmas-card',
    },
    /* Hidden for now: Fizzle Soda
    {
      id: 'fizzle-soda',
      title: 'Fizzle Soda - Mini Branding Website',
      category: 'Website · Personal',
      thumbnail: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Fizzle/Mockup.jpg',
      color: '#4F46E5',
      year: '2026',
      overview: 'Small branding concept for a fictional soda brand, experimenting with color, typography, and ui animations.',
      description: 'The prototype is less about a finished website and more about quick ideas, mood, and visual exploration. The goal was to get out of my comfort zone and explore what Figma has to offer.',
      tags: ['Prototype', 'Website', 'Personal'],
      link: { url: 'https://www.figma.com/proto/2ENEhm8cKYyYEt6OJTiBHN/Fizzle?node-id=1-2&p=f&viewport=-57%2C-4%2C0.39&t=6dF3q0PYa8uh4XNy-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1%3A2&page-id=0%3A1', label: 'View in Figma' },
      gallery: [
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Fizzle/Frame%201.jpg', caption: 'Landing Page' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Fizzle/Frame%202.jpg', caption: 'Soda Cans - Animated with fruits on hover' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Fizzle/Desktop%20-%202.jpg', caption: 'Typography and Color Scheme - Animated text carousel and colorcode on hover' },
      ],
      nextProject: 'cobe-christmas-card',
    }, */
    {
      id: 'cobe-christmas-card',
      title: 'COBE Christmas Card',
      category: 'Print Design · COBE',
      thumbnail: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Other/Envelope%20Mail%20Mockup.jpg',
      color: '#E8622C',
      year: '2026',
      overview: 'A Christmas card for the employees and friends of COBE, the company where I did my internship.',
      description: 'The card had to carry COBE\'s brand identity into a festive design. That is why I worked with COBE\'s brand fonts and a lot of the brand colour orange, combined with a playful nutcracker illustration and seasonal details.',
      tags: ['Figma', 'Print', 'Branding'],
      nextProject: 'cobe-coffee-label',
    },
    {
      id: 'cobe-coffee-label',
      title: 'COBE Christmas Blend – Coffee Label',
      category: 'Packaging Design · COBE',
      thumbnail: 'https://ik.imagekit.io/pspu4pme7/Portfolio/Other/Gemini_Generated_Image_ed7eoeed7eoeed7e.jpeg',
      heroPosition: '50% 58%',
      color: '#E8622C',
      year: '2026',
      overview: 'A coffee label for COBE\'s Christmas gift to clients, given together with a coffee mug.',
      description: 'Like the Christmas card, the label had to reflect COBE\'s brand identity. I used COBE\'s brand fonts, and the brand colour orange sets the tone. Small coffee and Christmas illustrations make the pack feel warm and festive.',
      tags: ['Figma', 'Packaging', 'Branding'],
      nextProject: 'landing-page',
    },
    /* Hidden for now: UI Design Challenges
      id: 'ui-challenges',
      title: 'UI Design Challenges',
      category: 'Visual Design · Personal',
      thumbnail: 'https://ik.imagekit.io/pspu4pme7/Portfolio/UI%20Challenges/Mockup%20Signup.jpg',
      color: '#EC4899',
      year: '2026',
      overview: 'A collection of small UI design challenges that focus on visual design, typography, and layout. The goal is to improve my skills and explore new ideas in a short amount of time.',
      description: 'These challenges are a way to practice and experiment with different design techniques, styles, and concepts. Each challenge is a small project that can be completed in a few hours or days, allowing for quick iteration and learning.',
      tags: ['Design', 'Social', 'Concepts'],
      link: { url: 'https://www.figma.com/proto/F6PAWUiqlYoRzasNbv1l8g/Challenges?page-id=0%3A1&node-id=58-32&viewport=-1146%2C-1095%2C1.61&t=KgTp8ngFeTskWHTj-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=58%3A32&show-proto-sidebar=1', label: 'View in Figma' },
      gallery: [
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/UI%20Challenges/Signup.jpg', caption: 'Sign Up Page' },
        { src: 'https://ik.imagekit.io/pspu4pme7/Portfolio/UI%20Challenges/Checkout%20Variante%202.jpg', caption: 'Checkout Page' },
      ],
      nextProject: 'landing-page',
    }, */
];

export const smallProjects: Record<'en' | 'de', SmallProject[]> = {
  en: smallProjectsEn,
  de: smallProjectsEn.map(localizeSmallProject),
};
