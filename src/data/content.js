export const profile = {
  name: 'Daniel Yankiver',
  title: 'Senior iOS Engineer | Product Builder | Filmmaker',
  email: 'dyankiver@gmail.com',
  github: 'https://github.com/dyankiver',
  linkedin: 'https://linkedin.com/in/dyankiver',
  // TODO: add Twitter/X handle if desired
  twitter: '',
  summary:
    'Native iOS Engineer with 4+ years of experience building products used at scale. Shipped a native iOS app used daily by 4,000+ field technicians, driving $15M+ in quarterly business impact. Background spans filmmaking (NYU Tisch BFA) and engineering (Flatiron School), with hands-on experience across React Native, TypeScript, Firebase, ARKit, MapKit, and HealthKit.',
};

// TODO: replace placeholder demo links as projects go live
export const projects = [
  {
    id: 'crossfit-rest-advisor',
    name: 'CrossFitRestAdvisor',
    description:
      'iOS app that pulls sleep and heart-rate data from HealthKit and uses the Claude API to recommend optimal rest days for athletes.',
    tech: ['Swift', 'SwiftUI', 'Claude API', 'HealthKit'],
    demoUrl: '', // TODO: add live App Store / TestFlight link
    repoUrl: '', // TODO: add GitHub repo link
    status: 'In Development',
  },
  {
    id: 'gym-math-omega',
    name: 'GymMathOmega',
    description:
      'WatchOS app with an iOS companion for real-time workout tracking and math-driven training plans, built as a private repo with a focus on watch/phone sync architecture.',
    tech: ['Swift', 'SwiftUI', 'WatchOS', 'Core Data'],
    demoUrl: '',
    repoUrl: '', // Private repo — architecture overview shown instead of source
    status: 'Private Repo',
  },
  {
    id: 'the-big-beat-fm',
    name: 'TheBigBeat.FM',
    description:
      'Cross-platform live internet radio app streaming 24/7, built with React Native and Firebase for real-time playback state.',
    tech: ['React Native', 'Firebase', 'TypeScript'],
    demoUrl: '', // TODO: add live app link
    repoUrl: '',
    status: 'In Development',
  },
  {
    id: 'att-arkit-damage-documentation',
    name: 'AT&T ARKit Damage Documentation',
    description:
      'Featured work at AT&T: a native iOS tool using ARKit and MapKit for field technicians to capture and geolocate property damage documentation, used daily by 4,000+ technicians and driving $15M+ in quarterly business impact. Anonymized case study.',
    tech: ['Swift', 'ARKit', 'MapKit', 'SwiftUI'],
    demoUrl: '',
    repoUrl: '', // Proprietary — internal AT&T project
    status: 'Production · 4,000+ daily users',
  },
  {
    id: 'project-five',
    name: '[Project Name TBD]',
    description:
      'Placeholder slot for the next project. Swap this entry out in src/data/content.js once the real project is ready to showcase.',
    tech: ['TypeScript', 'Node.js'],
    demoUrl: '', // TODO: replace with real project demo link
    repoUrl: '', // TODO: replace with real project repo link
    status: 'Coming Soon',
  },
];

export const expertise = [
  {
    title: 'Native iOS',
    items: ['Swift', 'SwiftUI', 'Xcode', 'ARKit', 'MapKit', 'Core Data', 'WatchOS'],
  },
  {
    title: 'Product at Scale',
    items: [
      'Built for 4,000+ daily active users',
      '$15M+ quarterly business impact',
      'Field-tested production iOS systems',
    ],
  },
  {
    title: 'AI Integration',
    items: ['Claude API', 'LLM-driven features', 'Real-time inference'],
  },
  {
    title: 'Cross-Platform',
    items: ['React Native', 'TypeScript', 'React', 'Firebase'],
  },
];

export const experience = [
  {
    role: 'Senior Software Engineer',
    company: 'AT&T',
    location: 'Woodstock, GA',
    period: 'Nov 2023 — Present',
    description:
      'Lead native iOS development on a field-technician app driving $15M+ in quarterly business impact. Mentor incoming engineering interns.',
  },
  {
    role: 'Software Engineer',
    company: 'Aquent / John Deere',
    location: '',
    period: 'Jan 2023 — Nov 2023',
    description: 'Built features with React, TypeScript, and Redux.',
  },
  {
    role: 'Software Engineer',
    company: 'Cox Media Group',
    location: '',
    period: 'Mar 2022 — Dec 2022',
    description: 'Developed with React and TypeScript.',
  },
  {
    role: 'Frontend Engineer',
    company: 'Vale Inc',
    location: '',
    period: 'Jul 2021 — Mar 2022',
    description: 'Built with React, Next.js, and Solana blockchain integrations.',
  },
  {
    role: 'Lead Digital Content Producer',
    company: 'Sinclair Broadcast Group',
    location: '',
    period: 'Jun 2017 — Mar 2020',
    description: 'Managed a team of developers; drove 300% revenue growth.',
  },
  {
    role: 'Independent Filmmaker',
    company: 'Director, Producer',
    location: '',
    period: 'Jun 2006 — Jul 2017',
    description: 'NYU Tisch BFA. Directed and produced independent film projects.',
  },
];
