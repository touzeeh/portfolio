export interface SiteMetric {
  label: string;
  value: string;
}

export interface SiteProject {
  id: 'innersight' | 'karigarkart' | 'routeguard';
  title: string;
  tagline: string;
  summary: string;
  stack: string[];
  metrics: SiteMetric[];
  modelHint: string;
  links: {
    codeUrl?: string;
    liveUrl?: string;
  };
  installCmd?: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface HackathonAward {
  id: string;
  eventName: string;
  year: string;
  placement: string;
  projectTitle: string;
  summary: string;
  evidenceUrl: string;
  evidenceImage: string;
  tags: string[];
}

export interface NavItem {
  id: string;
  label: string;
}

export const SITE_DATA = {
  personal: {
    fullName: 'Touzeeh',
    legalName: 'Mohammed Touzeeh Ahmed',
    shortName: 'Touzeeh',
    title: 'Full-Stack & Three.js Engineer',
    headline: 'Full-stack & Three.js engineer. Spatial WebGL interfaces and Python backends.',
    email: 'touzeeh@engineer.com',
    github: 'https://github.com/touzeeh',
    githubHandle: 'touzeeh',
    linkedin: 'https://www.linkedin.com/in/touzeeh/',
    linkedinHandle: 'touzeeh',
    resumeUrl: '/Touzeeh_Ahmed_Resume.pdf',
    location: 'Bhopal, India',
    highlightAward: {
      placement: '1st Place Winner',
      eventName: 'Smart Health Hackathon 2025',
      href: '#proof',
    },
  },

  nav: [
    { id: 'work', label: 'Work' },
    { id: 'proof', label: 'Credentials' },
    { id: 'contact', label: 'Contact' },
  ] as NavItem[],

  projects: [
    {
      id: 'innersight',
      title: 'InnerSight',
      tagline: '3D multi-floor hospital wayfinding in Three.js',
      summary: 'Interactive 3-floor WebGL hospital navigation using weighted A* routing across 42 indoor waypoints and elevator shafts.',
      stack: ['Three.js', 'TypeScript', 'React', 'A*'],
      metrics: [
        { label: 'Path Compute', value: '< 1ms' },
        { label: 'Render Rate', value: '60 FPS' },
        { label: 'Graph Nodes', value: '42' },
      ],
      modelHint: '3-floor architectural mesh with live A* spline',
      links: {},
    },
    {
      id: 'karigarkart',
      title: 'KarigarKart',
      tagline: 'Artisan marketplace and inventory API',
      summary: 'Normalized 8-table PostgreSQL schema and FastAPI REST service paired with a cross-platform Flutter client.',
      stack: ['FastAPI', 'Python', 'PostgreSQL', 'Flutter'],
      metrics: [
        { label: 'p95 Latency', value: '< 120ms' },
        { label: 'DB Schema', value: '8 tables' },
      ],
      modelHint: '8-node relational PostgreSQL cluster',
      links: {
        codeUrl: 'https://github.com/touzeeh/KarigarKartBackend',
      },
    },
    {
      id: 'routeguard',
      title: 'RouteGuard',
      tagline: 'Zero-dependency token-bucket rate limiter',
      summary: 'In-memory rate limiting and route authorization middleware for Express with automated fallback control.',
      stack: ['Node.js', 'Express', 'JavaScript'],
      metrics: [
        { label: 'Overhead', value: '< 2ms' },
        { label: 'Dependencies', value: '0' },
      ],
      modelHint: 'Concentric token-bucket shield rings',
      installCmd: 'git clone https://github.com/touzeeh/RouteGaurd.git',
      links: {
        codeUrl: 'https://github.com/touzeeh/RouteGaurd',
      },
    },
  ] as SiteProject[],

  stack: [
    {
      title: 'Languages',
      items: ['Python', 'TypeScript', 'JavaScript', 'Dart', 'SQL'],
    },
    {
      title: '3D & Frontend',
      items: ['Three.js', 'React Three Fiber', 'React', 'Next.js', 'Flutter', 'Tailwind CSS'],
    },
    {
      title: 'Backend & Data',
      items: ['FastAPI', 'PostgreSQL', 'Express', 'REST APIs', 'Git', 'Vercel'],
    },
  ] as SkillGroup[],

  hackathons: [
    {
      id: 'smart-health-2025',
      eventName: 'Smart Health Hackathon 2025',
      year: 'Oct 2025',
      placement: '1st Place Winner',
      projectTitle: 'InnerSight',
      summary: '3D hospital wayfinding engine computing multi-floor A* paths across 3 building tiers.',
      evidenceUrl: 'https://github.com/touzeeh',
      evidenceImage: '/wins/innersight-win.svg',
      tags: ['1st Place', 'Three.js', 'A*'],
    },
    {
      id: 'central-india-summit-2025',
      eventName: 'Central India Developer Summit 2025',
      year: 'Aug 2025',
      placement: 'Best Full-Stack',
      projectTitle: 'KarigarKart',
      summary: 'Normalized PostgreSQL and FastAPI inventory backend with cross-platform Flutter client.',
      evidenceUrl: 'https://github.com/touzeeh/KarigarKartBackend',
      evidenceImage: '/wins/karigarkart-win.svg',
      tags: ['Best Full-Stack', 'FastAPI', 'PostgreSQL'],
    },
  ] as HackathonAward[],

  facts: [
    { label: 'Degree', value: 'BTech CSE · 2nd Year' },
    { label: 'Focus', value: '3D WebGL & Python APIs' },
    { label: 'Location', value: 'Bhopal, India' },
    { label: 'Target', value: 'Summer 2027' },
  ],
};
