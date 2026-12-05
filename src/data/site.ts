export interface SiteMetric {
  label: string;
  value: string;
}

export interface SiteProject {
  id: string;
  title: string;
  summary: string;
  stack: string[];
  metrics: SiteMetric[];
  highlight?: string;
  links: {
    codeUrl?: string;
  };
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
    title: 'Full-Stack Engineer',
    headline: 'Full-stack engineer building fast web interfaces and Python backends.',
    profileLine: 'BTech CSE · 2nd Year · Bhopal, India',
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
      href: '#wins',
    },
  },

  nav: [
    { id: 'work', label: 'Work' },
    { id: 'wins', label: 'Wins' },
    { id: 'contact', label: 'Contact' },
  ] as NavItem[],

  projects: [
    {
      id: 'innersight',
      title: 'InnerSight',
      highlight: '1st Place',
      summary: 'Multi-floor hospital wayfinding using weighted A* routing across 42 indoor waypoints.',
      stack: ['TypeScript', 'React', 'Three.js', 'A*'],
      metrics: [
        { label: 'path', value: '< 1ms' },
        { label: 'nodes', value: '42' },
      ],
      links: {},
    },
    {
      id: 'karigarkart',
      title: 'KarigarKart',
      summary: 'Artisan marketplace on an 8-table PostgreSQL schema, FastAPI, and Flutter.',
      stack: ['FastAPI', 'Python', 'PostgreSQL', 'Flutter'],
      metrics: [
        { label: 'p95 API', value: '< 120ms' },
        { label: 'tables', value: '8' },
      ],
      links: {
        codeUrl: 'https://github.com/touzeeh/KarigarKartBackend',
      },
    },
    {
      id: 'routeguard',
      title: 'RouteGuard',
      summary: 'Zero-dependency token-bucket rate limiter middleware for Express.',
      stack: ['Node.js', 'Express', 'JavaScript'],
      metrics: [
        { label: 'overhead', value: '< 2ms' },
        { label: 'deps', value: '0' },
      ],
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
      title: 'Frontend',
      items: ['React', 'Next.js', 'Tailwind CSS', 'Flutter'],
    },
    {
      title: 'Backend',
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
      summary: 'Multi-floor hospital wayfinding computing shortest A* paths across 3 floors.',
      evidenceUrl: 'https://github.com/touzeeh',
      evidenceImage: '/wins/innersight-win.svg',
      tags: ['1st Place', 'A*', 'TypeScript'],
    },
    {
      id: 'central-india-summit-2025',
      eventName: 'Central India Developer Summit 2025',
      year: 'Aug 2025',
      placement: 'Best Full-Stack',
      projectTitle: 'KarigarKart',
      summary: 'Normalized PostgreSQL and FastAPI inventory backend paired with a Flutter client.',
      evidenceUrl: 'https://github.com/touzeeh/KarigarKartBackend',
      evidenceImage: '/wins/karigarkart-win.svg',
      tags: ['Best Full-Stack', 'FastAPI', 'PostgreSQL'],
    },
  ] as HackathonAward[],
};
