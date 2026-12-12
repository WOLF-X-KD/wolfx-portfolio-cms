import type { PortfolioAggregate } from '../types/portfolio'

const PORTFOLIO_CACHE_KEY = 'wolfx_portfolio_cache_v1'

export function extractGitHubHandle(gitHubUrl?: string | null): string {
  if (!gitHubUrl) return 'WOLF-X-KD'
  const cleaned = gitHubUrl.replace(/\/+$/, '').split('/').pop()
  return cleaned || 'WOLF-X-KD'
}

export function resolveResumeUrl(resumeUrl?: string | null): string {
  const trimmed = resumeUrl?.trim()
  if (!trimmed) return '/resume.pdf'
  if (/^(https?:\/\/|\/)/i.test(trimmed)) {
    return trimmed
  }
  return '/resume.pdf'
}

export const FALLBACK_PORTFOLIO: PortfolioAggregate = {
  profile: {
    id: 'fallback-profile',
    brandName: 'WOLF X',
    fullName: 'K. Dinupa Dulnith',
    heroTagline: 'ENGINEERING IDEAS INTO REALITY',
    footerMotto: 'THINK DIFFERENT. BUILD BETTER. KEEP EVOLVING.',
    typingRoles: [
      'Software Engineer | Full-Stack Developer',
      'AI Enthusiast | Problem Solver',
      'Building Scalable & Intelligent Solutions',
    ],
    bio: "I'm K. Dinupa Dulnith, a passionate Software Engineer and Full-Stack Developer focused on creating modern, scalable, and intelligent software solutions. Currently working with D.J. Group of Companies, contributing to real-world business applications, enterprise web solutions, and digital transformation initiatives.",
    highlights: [
      'Working with D.J. Group of Companies',
      '4th Year Undergraduate at SLIIT',
      'Passionate about Full-Stack Development & Software Architecture',
      'Exploring Artificial Intelligence, NLP & Machine Learning',
      'Building scalable applications and enterprise systems',
      'Interested in Application Security & DevOps',
      'Creating under the personal brand WOLF X',
    ],
    resumeUrl: null,
    socialLinks: {
      gitHub: 'https://github.com/WOLF-X-KD',
      linkedIn: 'https://linkedin.com/in/dinupa-dulnith',
      twitter: 'https://twitter.com/TechWolf-d',
      facebook: 'https://fb.com/dinupa-dulnith',
      youTube: 'https://www.youtube.com/c/wolf_x',
      email: 'dinupadulnith2002@gmail.com',
      buyMeACoffee: 'https://www.buymeacoffee.com/TechWolf',
    },
  },
  experiences: [
    {
      id: 'fallback-exp-1',
      company: 'D.J. Group of Companies',
      role: 'Software Development & Engineering',
      period: 'Current',
      summary:
        'Contributing to business-oriented software solutions and modern digital platforms, with a focus on developing reliable, maintainable, and scalable applications.',
      areasOfInvolvement: [
        'Full-Stack Web Application Development',
        'Enterprise Website Development',
        'REST API Development & Integration',
        'Backend Engineering',
        'Database Design & Management',
        'Application Deployment & Maintenance',
        'System Improvements & Performance Optimization',
      ],
      relatedProjects: [
        'D.J. Trust Official Website',
        'Web Admin Portal',
        'Business Management & Internal Applications',
      ],
      displayOrder: 1,
    },
  ],
  featuredProjects: [
    {
      id: 'fallback-proj-1',
      title: 'D.J. Trust Website',
      category: 'Full-Stack',
      description:
        'A modern corporate web application designed to strengthen digital presence, showcase business services, and improve customer interactions.',
      techStack: ['React', 'TypeScript', '.NET', 'REST API', 'SQL Server'],
      featured: true,
      gitHubUrl: null,
      liveUrl: null,
      displayOrder: 1,
      createdAt: '2026-01-01T00:00:00Z',
      images: [],
    },
    {
      id: 'fallback-proj-2',
      title: 'Web Admin Portal',
      category: 'Enterprise',
      description:
        'An administrative web application focused on business operations, internal workflows, data management, and enterprise functionality.',
      techStack: ['React', 'TypeScript', 'Backend APIs'],
      featured: true,
      gitHubUrl: null,
      liveUrl: null,
      displayOrder: 2,
      createdAt: '2026-01-01T00:00:00Z',
      images: [],
    },
    {
      id: 'fallback-proj-3',
      title: 'Hotelina Microservices System',
      category: 'Microservices',
      description:
        'A hotel management solution based on microservices architecture, focusing on independent services and scalable backend development.',
      techStack: ['Node.js', 'Microservices', 'REST APIs'],
      featured: true,
      gitHubUrl: null,
      liveUrl: null,
      displayOrder: 3,
      createdAt: '2026-01-01T00:00:00Z',
      images: [],
    },
    {
      id: 'fallback-proj-4',
      title: 'AI-Powered HR Candidate Screening',
      category: 'AI & ML',
      description:
        'An intelligent resume screening and role classification research system using document understanding, NLP, and semantic similarity.',
      techStack: ['Python', 'LayoutLMv3', 'SBERT', 'NLP', 'PostgreSQL'],
      featured: true,
      gitHubUrl: null,
      liveUrl: null,
      displayOrder: 4,
      createdAt: '2026-01-01T00:00:00Z',
      images: [],
    },
  ],
  skillCategories: [
    {
      category: 'Frontend Development',
      skills: [
        'React',
        'Next.js',
        'Vue',
        'JavaScript',
        'TypeScript',
        'HTML5',
        'CSS3',
        'Tailwind CSS',
        'Gatsby',
      ].map((name, i) => ({
        id: `fallback-fe-${i}`,
        name,
        category: 'Frontend Development',
        displayOrder: i + 1,
      })),
    },
    {
      category: 'Backend Development',
      skills: ['Node.js', 'Express', '.NET', 'C#', 'Python', 'Java', 'Spring'].map(
        (name, i) => ({
          id: `fallback-be-${i}`,
          name,
          category: 'Backend Development',
          displayOrder: i + 1,
        })
      ),
    },
    {
      category: 'Database Technologies',
      skills: ['MongoDB', 'PostgreSQL', 'MySQL', 'Firebase'].map((name, i) => ({
        id: `fallback-db-${i}`,
        name,
        category: 'Database Technologies',
        displayOrder: i + 1,
      })),
    },
    {
      category: 'Artificial Intelligence & ML',
      skills: ['Python', 'TensorFlow', 'PyTorch', 'NLP', 'SBERT', 'LayoutLMv3', 'LLMs'].map(
        (name, i) => ({
          id: `fallback-ai-${i}`,
          name,
          category: 'Artificial Intelligence & ML',
          displayOrder: i + 1,
        })
      ),
    },
    {
      category: 'Cloud, DevOps & Tools',
      skills: ['AWS', 'Docker', 'Linux', 'Git', 'GitHub', 'Postman', 'Grafana', 'Appwrite'].map(
        (name, i) => ({
          id: `fallback-devops-${i}`,
          name,
          category: 'Cloud, DevOps & Tools',
          displayOrder: i + 1,
        })
      ),
    },
    {
      category: 'Testing & QA',
      skills: ['Jest', 'Cypress', 'Selenium'].map((name, i) => ({
        id: `fallback-qa-${i}`,
        name,
        category: 'Testing & QA',
        displayOrder: i + 1,
      })),
    },
    {
      category: 'Design & Creative',
      skills: [
        'Figma',
        'Adobe Photoshop',
        'Adobe Illustrator',
        'Blender',
        'Unity',
        'Unreal Engine',
      ].map((name, i) => ({
        id: `fallback-design-${i}`,
        name,
        category: 'Design & Creative',
        displayOrder: i + 1,
      })),
    },
  ],
  learningJourney: [
    {
      id: 'fallback-learn-1',
      topic: 'AI & NLP',
      focus: 'Semantic Search, SBERT, LayoutLMv3',
      displayOrder: 1,
    },
    {
      id: 'fallback-learn-2',
      topic: 'Architecture',
      focus: 'Microservices & System Design',
      displayOrder: 2,
    },
    {
      id: 'fallback-learn-3',
      topic: 'Cloud',
      focus: 'AWS & Cloud Infrastructure',
      displayOrder: 3,
    },
    {
      id: 'fallback-learn-4',
      topic: 'DevOps',
      focus: 'CI/CD & Deployment Automation',
      displayOrder: 4,
    },
    {
      id: 'fallback-learn-5',
      topic: 'Security',
      focus: 'Secure API & Application Development',
      displayOrder: 5,
    },
    {
      id: 'fallback-learn-6',
      topic: 'Engineering',
      focus: 'Scalable Enterprise Applications',
      displayOrder: 6,
    },
  ],
}

export function loadCachedPortfolio(): PortfolioAggregate {
  if (typeof window === 'undefined') return FALLBACK_PORTFOLIO
  try {
    const raw = window.localStorage.getItem(PORTFOLIO_CACHE_KEY)
    if (!raw) return FALLBACK_PORTFOLIO
    const parsed = JSON.parse(raw) as Partial<PortfolioAggregate>
    if (
      parsed &&
      parsed.profile &&
      typeof parsed.profile.fullName === 'string' &&
      Array.isArray(parsed.experiences) &&
      Array.isArray(parsed.featuredProjects) &&
      Array.isArray(parsed.skillCategories) &&
      Array.isArray(parsed.learningJourney)
    ) {
      return parsed as PortfolioAggregate
    }
  } catch {
    // Ignore unavailable or malformed localStorage cache
  }
  return FALLBACK_PORTFOLIO
}

export function saveCachedPortfolio(data: PortfolioAggregate): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(PORTFOLIO_CACHE_KEY, JSON.stringify(data))
  } catch {
    // Ignore storage quota / private-mode errors
  }
}
