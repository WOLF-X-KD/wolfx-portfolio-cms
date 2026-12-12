import axios from 'axios'
import type {
  AdminUser,
  AuthResponse,
  ContactMessage,
  ContactSubmission,
  ContactSubmissionResponse,
  Experience,
  GitHubUserStats,
  LearningItem,
  PortfolioAggregate,
  Profile,
  Project,
  ProjectImage,
  Skill,
  SocialLinks,
} from '../types/portfolio'
import { apiClient, API_BASE_URL } from './apiClient'

export interface ProjectPayload {
  title: string
  category: string
  description: string
  techStack: string[]
  featured: boolean
  gitHubUrl?: string | null
  liveUrl?: string | null
  displayOrder: number
}

export interface ExperiencePayload {
  company: string
  role: string
  period: string
  summary: string
  areasOfInvolvement: string[]
  relatedProjects: string[]
  displayOrder: number
}

export interface SkillPayload {
  name: string
  category: string
  displayOrder: number
}

export interface ProfilePayload {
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

export interface LearningPayload {
  topic: string
  focus: string
  displayOrder: number
}

export const portfolioApi = {
  // Public endpoints
  getPortfolio: async () => {
    const { data } = await apiClient.get<PortfolioAggregate>('/portfolio')
    return data
  },

  getProjects: async (category?: string, tech?: string) => {
    const { data } = await apiClient.get<Project[]>('/projects', {
      params: {
        category: category && category !== 'All' ? category : undefined,
        tech: tech || undefined,
      },
    })
    return data
  },

  getProjectById: async (id: string) => {
    const { data } = await apiClient.get<Project>(`/projects/${id}`)
    return data
  },

  submitContact: async (payload: ContactSubmission) => {
    const { data } = await apiClient.post<ContactSubmissionResponse>('/contact', payload)
    return data
  },

  getGitHubStats: async (username = 'WOLF-X-KD') => {
    const { data } = await axios.get<GitHubUserStats>(
      `https://api.github.com/users/${username}`,
      { timeout: 6000 }
    )
    return data
  },

  // Auth endpoints
  login: async (email: string, password: string) => {
    const { data } = await apiClient.post<AuthResponse>('/auth/login', {
      email,
      password,
    })
    return data
  },

  refresh: async () => {
    const { data } = await axios.post<AuthResponse>(
      `${API_BASE_URL}/auth/refresh`,
      {},
      { withCredentials: true }
    )
    return data
  },

  logout: async () => {
    await apiClient.post('/auth/logout')
  },

  getMe: async () => {
    const { data } = await apiClient.get<AdminUser>('/auth/me')
    return data
  },

  // Admin CRUD endpoints
  adminGetProjects: async () => {
    const { data } = await apiClient.get<Project[]>('/admin/projects')
    return data
  },

  adminCreateProject: async (payload: ProjectPayload) => {
    const { data } = await apiClient.post<Project>('/admin/projects', payload)
    return data
  },

  adminUpdateProject: async (id: string, payload: ProjectPayload) => {
    const { data } = await apiClient.put<Project>(`/admin/projects/${id}`, payload)
    return data
  },

  adminDeleteProject: async (id: string) => {
    await apiClient.delete(`/admin/projects/${id}`)
  },

  adminUploadProjectImages: async (projectId: string, files: File[]) => {
    const formData = new FormData()
    for (const file of files) {
      formData.append('files', file)
    }
    const { data } = await apiClient.post<ProjectImage[]>(
      `/admin/projects/${projectId}/images`,
      formData,
      { timeout: 60000 }
    )
    return data
  },

  adminReorderProjectImages: async (projectId: string, imageIds: string[]) => {
    const { data } = await apiClient.put<ProjectImage[]>(
      `/admin/projects/${projectId}/images/reorder`,
      { imageIds }
    )
    return data
  },

  adminDeleteProjectImage: async (projectId: string, imageId: string) => {
    await apiClient.delete(`/admin/projects/${projectId}/images/${imageId}`)
  },

  adminGetExperiences: async () => {
    const { data } = await apiClient.get<Experience[]>('/admin/experiences')
    return data
  },

  adminCreateExperience: async (payload: ExperiencePayload) => {
    const { data } = await apiClient.post<Experience>('/admin/experiences', payload)
    return data
  },

  adminUpdateExperience: async (id: string, payload: ExperiencePayload) => {
    const { data } = await apiClient.put<Experience>(`/admin/experiences/${id}`, payload)
    return data
  },

  adminDeleteExperience: async (id: string) => {
    await apiClient.delete(`/admin/experiences/${id}`)
  },

  adminGetSkills: async () => {
    const { data } = await apiClient.get<Skill[]>('/admin/skills')
    return data
  },

  adminCreateSkill: async (payload: SkillPayload) => {
    const { data } = await apiClient.post<Skill>('/admin/skills', payload)
    return data
  },

  adminUpdateSkill: async (id: string, payload: SkillPayload) => {
    const { data } = await apiClient.put<Skill>(`/admin/skills/${id}`, payload)
    return data
  },

  adminDeleteSkill: async (id: string) => {
    await apiClient.delete(`/admin/skills/${id}`)
  },

  adminGetMessages: async () => {
    const { data } = await apiClient.get<ContactMessage[]>('/admin/messages')
    return data
  },

  adminSetMessageRead: async (id: string, isRead: boolean) => {
    const { data } = await apiClient.patch<ContactMessage>(
      `/admin/messages/${id}/read`,
      { isRead }
    )
    return data
  },

  adminDeleteMessage: async (id: string) => {
    await apiClient.delete(`/admin/messages/${id}`)
  },

  adminGetProfile: async () => {
    const { data } = await apiClient.get<Profile>('/admin/profile')
    return data
  },

  adminUpdateProfile: async (payload: ProfilePayload) => {
    const { data } = await apiClient.put<Profile>('/admin/profile', payload)
    return data
  },

  adminGetLearning: async () => {
    const { data } = await apiClient.get<LearningItem[]>('/admin/learning')
    return data
  },

  adminCreateLearning: async (payload: LearningPayload) => {
    const { data } = await apiClient.post<LearningItem>('/admin/learning', payload)
    return data
  },

  adminUpdateLearning: async (id: string, payload: LearningPayload) => {
    const { data } = await apiClient.put<LearningItem>(`/admin/learning/${id}`, payload)
    return data
  },

  adminDeleteLearning: async (id: string) => {
    await apiClient.delete(`/admin/learning/${id}`)
  },
}
