export interface SocialLinks {
  gitHub: string
  linkedIn: string
  twitter: string
  facebook: string
  youTube: string
  email: string
  buyMeACoffee: string
}

export interface Profile {
  id: string
  brandName: string
  fullName: string
  heroTagline: string
  footerMotto: string
  typingRoles: string[]
  bio: string
  highlights: string[]
  resumeUrl?: string | null
  socialLinks: SocialLinks
}

export interface Experience {
  id: string
  company: string
  role: string
  period: string
  summary: string
  areasOfInvolvement: string[]
  relatedProjects: string[]
  displayOrder: number
}

export interface ProjectImage {
  id: string
  url: string
  fileName: string
  displayOrder: number
}

export interface Project {
  id: string
  title: string
  category: string
  description: string
  techStack: string[]
  featured: boolean
  gitHubUrl?: string | null
  liveUrl?: string | null
  displayOrder: number
  createdAt: string
  images: ProjectImage[]
}

export interface Skill {
  id: string
  name: string
  category: string
  displayOrder: number
}

export interface SkillCategory {
  category: string
  skills: Skill[]
}

export interface LearningItem {
  id: string
  topic: string
  focus: string
  displayOrder: number
}

export interface PortfolioAggregate {
  profile: Profile
  experiences: Experience[]
  featuredProjects: Project[]
  skillCategories: SkillCategory[]
  learningJourney: LearningItem[]
}

export interface ContactSubmission {
  senderName: string
  senderEmail: string
  subject: string
  message: string
}

export interface ContactSubmissionResponse {
  id: string
  message: string
  createdAt: string
}

export interface ContactMessage {
  id: string
  senderName: string
  senderEmail: string
  subject: string
  message: string
  isRead: boolean
  createdAt: string
}

export interface AdminUser {
  id: string
  email: string
  displayName: string
  role: string
}

export interface AuthResponse {
  accessToken: string
  expiresAt: string
  user: AdminUser
}

export interface GitHubUserStats {
  login: string
  avatar_url: string
  html_url: string
  name: string | null
  bio: string | null
  public_repos: number
  followers: number
  following: number
}
