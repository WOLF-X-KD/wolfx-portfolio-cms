import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  CheckCheck,
  Code2,
  ExternalLink,
  FolderKanban,
  GraduationCap,
  ImagePlus,
  Images,
  Loader2,
  LogOut,
  Mail,
  MailOpen,
  Pencil,
  Plus,
  RefreshCw,
  Save,
  Trash2,
  UserCog,
  X,
} from 'lucide-react'
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type FormEvent,
} from 'react'
import { Link } from 'react-router-dom'
import { WolfLogo } from '../components/WolfLogo'
import { ConfirmDeleteDialog } from '../components/admin/ConfirmDeleteDialog'
import { useToast } from '../components/toastContextDef'
import { useAuth } from '../context/authContextDef'
import { resolveApiAssetUrl } from '../services/apiClient'
import { portfolioApi } from '../services/portfolioApi'
import type {
  ContactMessage,
  Experience,
  LearningItem,
  Profile,
  Project,
  ProjectImage,
  Skill,
} from '../types/portfolio'
import { optimizeProjectImages } from '../utils/imageOptimize'

type AdminTab =
  | 'projects'
  | 'skills'
  | 'experiences'
  | 'learning'
  | 'profile'
  | 'messages'

const SKILL_CATEGORIES = [
  'Frontend Development',
  'Backend Development',
  'Database Technologies',
  'Artificial Intelligence & ML',
  'Cloud, DevOps & Tools',
  'Testing & QA',
  'Design & Creative',
]

const PROJECT_CATEGORIES = ['Full-Stack', 'Enterprise', 'Microservices', 'AI & ML']

export function AdminDashboardPage() {
  const { user, logout } = useAuth()
  const { showToast } = useToast()

  const [activeTab, setActiveTab] = useState<AdminTab>('projects')
  const [loading, setLoading] = useState(true)

  const [projects, setProjects] = useState<Project[]>([])
  const [skills, setSkills] = useState<Skill[]>([])
  const [experiences, setExperiences] = useState<Experience[]>([])
  const [learningItems, setLearningItems] = useState<LearningItem[]>([])
  const [messages, setMessages] = useState<ContactMessage[]>([])

  // Profile Form State
  const [profBrandName, setProfBrandName] = useState('')
  const [profFullName, setProfFullName] = useState('')
  const [profHeroTagline, setProfHeroTagline] = useState('')
  const [profFooterMotto, setProfFooterMotto] = useState('')
  const [profTypingRoles, setProfTypingRoles] = useState('')
  const [profBio, setProfBio] = useState('')
  const [profHighlights, setProfHighlights] = useState('')
  const [profResumeUrl, setProfResumeUrl] = useState('')
  const [profGitHub, setProfGitHub] = useState('')
  const [profLinkedIn, setProfLinkedIn] = useState('')
  const [profTwitter, setProfTwitter] = useState('')
  const [profFacebook, setProfFacebook] = useState('')
  const [profYouTube, setProfYouTube] = useState('')
  const [profEmail, setProfEmail] = useState('')
  const [profCoffee, setProfCoffee] = useState('')

  // Project Form State
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null)
  const [projTitle, setProjTitle] = useState('')
  const [projCategory, setProjCategory] = useState('Full-Stack')
  const [projDescription, setProjDescription] = useState('')
  const [projTechStack, setProjTechStack] = useState('')
  const [projFeatured, setProjFeatured] = useState(true)
  const [projGitHub, setProjGitHub] = useState('')
  const [projLive, setProjLive] = useState('')
  const [projOrder, setProjOrder] = useState(1)
  const [projImages, setProjImages] = useState<ProjectImage[]>([])
  const [stagedFiles, setStagedFiles] = useState<
    { id: string; file: File; previewUrl: string }[]
  >([])
  const [savingProject, setSavingProject] = useState(false)
  const [uploadingImages, setUploadingImages] = useState(false)
  const [isDraggingImages, setIsDraggingImages] = useState(false)
  const imageInputRef = useRef<HTMLInputElement>(null)
  const stagedObjectUrlsRef = useRef<Set<string>>(new Set())

  // Skill Form State
  const [editingSkillId, setEditingSkillId] = useState<string | null>(null)
  const [skillName, setSkillName] = useState('')
  const [skillCategory, setSkillCategory] = useState(SKILL_CATEGORIES[0])
  const [skillOrder, setSkillOrder] = useState(1)

  // Experience Form State
  const [editingExpId, setEditingExpId] = useState<string | null>(null)
  const [expCompany, setExpCompany] = useState('')
  const [expRole, setExpRole] = useState('')
  const [expPeriod, setExpPeriod] = useState('Current')
  const [expSummary, setExpSummary] = useState('')
  const [expAreas, setExpAreas] = useState('')
  const [expProjects, setExpProjects] = useState('')
  const [expOrder, setExpOrder] = useState(1)

  // Learning Form State
  const [editingLearningId, setEditingLearningId] = useState<string | null>(null)
  const [learnTopic, setLearnTopic] = useState('')
  const [learnFocus, setLearnFocus] = useState('')
  const [learnOrder, setLearnOrder] = useState(1)

  // Delete Confirmation State
  const [deleteTarget, setDeleteTarget] = useState<{
    type: Exclude<AdminTab, 'profile'>
    id: string
    label: string
  } | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  const hydrateProfileFields = useCallback((p: Profile) => {
    setProfBrandName(p.brandName)
    setProfFullName(p.fullName)
    setProfHeroTagline(p.heroTagline)
    setProfFooterMotto(p.footerMotto)
    setProfTypingRoles(p.typingRoles.join('\n'))
    setProfBio(p.bio)
    setProfHighlights(p.highlights.join('\n'))
    setProfResumeUrl(p.resumeUrl ?? '')
    setProfGitHub(p.socialLinks.gitHub)
    setProfLinkedIn(p.socialLinks.linkedIn)
    setProfTwitter(p.socialLinks.twitter)
    setProfFacebook(p.socialLinks.facebook)
    setProfYouTube(p.socialLinks.youTube)
    setProfEmail(p.socialLinks.email)
    setProfCoffee(p.socialLinks.buyMeACoffee)
  }, [])

  const loadAllData = useCallback(async () => {
    setLoading(true)
    try {
      const [projData, skillData, expData, learnData, profileData, msgData] =
        await Promise.all([
          portfolioApi.adminGetProjects(),
          portfolioApi.adminGetSkills(),
          portfolioApi.adminGetExperiences(),
          portfolioApi.adminGetLearning(),
          portfolioApi.adminGetProfile(),
          portfolioApi.adminGetMessages(),
        ])
      setProjects(projData)
      setSkills(skillData)
      setExperiences(expData)
      setLearningItems(learnData)
      hydrateProfileFields(profileData)
      setMessages(msgData)
    } catch {
      showToast('Load Failed', 'Could not load CMS records from the API.', 'error')
    } finally {
      setLoading(false)
    }
  }, [hydrateProfileFields, showToast])

  useEffect(() => {
    let active = true
    Promise.all([
      portfolioApi.adminGetProjects(),
      portfolioApi.adminGetSkills(),
      portfolioApi.adminGetExperiences(),
      portfolioApi.adminGetLearning(),
      portfolioApi.adminGetProfile(),
      portfolioApi.adminGetMessages(),
    ])
      .then(([projData, skillData, expData, learnData, profileData, msgData]) => {
        if (!active) return
        setProjects(projData)
        setSkills(skillData)
        setExperiences(expData)
        setLearningItems(learnData)
        hydrateProfileFields(profileData)
        setMessages(msgData)
      })
      .catch(() => {
        if (active) {
          showToast('Load Failed', 'Could not load CMS records from the API.', 'error')
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [hydrateProfileFields, showToast])

  useEffect(() => {
    const urls = stagedObjectUrlsRef.current
    return () => {
      for (const url of urls) {
        URL.revokeObjectURL(url)
      }
      urls.clear()
    }
  }, [])

  const clearStagedFiles = useCallback(() => {
    for (const url of stagedObjectUrlsRef.current) {
      URL.revokeObjectURL(url)
    }
    stagedObjectUrlsRef.current.clear()
    setStagedFiles([])
  }, [])

  const resetProjectForm = () => {
    setEditingProjectId(null)
    setProjTitle('')
    setProjCategory('Full-Stack')
    setProjDescription('')
    setProjTechStack('')
    setProjFeatured(true)
    setProjGitHub('')
    setProjLive('')
    setProjOrder(projects.length + 1)
    setProjImages([])
    clearStagedFiles()
    if (imageInputRef.current) {
      imageInputRef.current.value = ''
    }
  }

  const handleProjectSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (savingProject || uploadingImages) return

    const payload = {
      title: projTitle.trim(),
      category: projCategory.trim(),
      description: projDescription.trim(),
      techStack: projTechStack
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      featured: projFeatured,
      gitHubUrl: projGitHub.trim() || null,
      liveUrl: projLive.trim() || null,
      displayOrder: Number(projOrder) || 1,
    }

    setSavingProject(true)
    try {
      if (editingProjectId) {
        const updated = await portfolioApi.adminUpdateProject(editingProjectId, payload)
        setProjects((prev) => prev.map((p) => (p.id === updated.id ? updated : p)))
        showToast('Project Updated', `"${updated.title}" saved to PostgreSQL.`)
        resetProjectForm()
      } else {
        const created = await portfolioApi.adminCreateProject(payload)
        if (stagedFiles.length > 0) {
          setUploadingImages(true)
          try {
            const uploadedImages = await portfolioApi.adminUploadProjectImages(
              created.id,
              stagedFiles.map((s) => s.file)
            )
            const createdWithImages: Project = { ...created, images: uploadedImages }
            setProjects((prev) => [...prev, createdWithImages])
            showToast(
              'Project Created',
              `"${created.title}" added with ${uploadedImages.length} image(s).`
            )
            resetProjectForm()
          } catch {
            setProjects((prev) => [...prev, created])
            startEditProject(created)
            showToast(
              'Images Failed',
              `"${created.title}" was created, but uploading images failed. Retry below.`,
              'error'
            )
          } finally {
            setUploadingImages(false)
          }
        } else {
          setProjects((prev) => [...prev, created])
          showToast('Project Created', `"${created.title}" added to portfolio.`)
          resetProjectForm()
        }
      }
    } catch {
      showToast('Save Failed', 'Unable to save project changes.', 'error')
    } finally {
      setSavingProject(false)
    }
  }

  const startEditProject = (p: Project) => {
    clearStagedFiles()
    setEditingProjectId(p.id)
    setProjTitle(p.title)
    setProjCategory(p.category)
    setProjDescription(p.description)
    setProjTechStack(p.techStack.join(', '))
    setProjFeatured(p.featured)
    setProjGitHub(p.gitHubUrl || '')
    setProjLive(p.liveUrl || '')
    setProjOrder(p.displayOrder)
    setProjImages(p.images ?? [])
  }

  const handleSelectedImageFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return

    const validFiles = Array.from(fileList).filter((file) =>
      ['image/png', 'image/jpeg', 'image/webp', 'image/gif'].includes(file.type)
    )
    if (validFiles.length === 0) {
      showToast('Unsupported File', 'Please choose PNG, JPG, WebP, or GIF images.', 'error')
      return
    }

    const currentCount = editingProjectId ? projImages.length : stagedFiles.length
    if (currentCount + validFiles.length > 12) {
      showToast('Image Limit Reached', 'A project can have at most 12 images.', 'error')
      return
    }

    setUploadingImages(true)
    try {
      const optimized = await optimizeProjectImages(validFiles)
      const oversized = optimized.find((f) => f.size > 5 * 1024 * 1024)
      if (oversized) {
        showToast(
          'File Too Large',
          `"${oversized.name}" is over 5 MB even after optimization.`,
          'error'
        )
        return
      }

      if (editingProjectId) {
        const updatedImages = await portfolioApi.adminUploadProjectImages(
          editingProjectId,
          optimized
        )
        setProjImages(updatedImages)
        setProjects((prev) =>
          prev.map((p) => (p.id === editingProjectId ? { ...p, images: updatedImages } : p))
        )
        showToast('Images Uploaded', `${optimized.length} image(s) saved to PostgreSQL.`)
      } else {
        const nextStaged = optimized.map((file) => {
          const previewUrl = URL.createObjectURL(file)
          stagedObjectUrlsRef.current.add(previewUrl)
          return {
            id: `${file.name}-${crypto.randomUUID()}`,
            file,
            previewUrl,
          }
        })
        setStagedFiles((prev) => [...prev, ...nextStaged])
      }
    } catch {
      showToast('Upload Failed', 'Unable to upload project images.', 'error')
    } finally {
      setUploadingImages(false)
      if (imageInputRef.current) {
        imageInputRef.current.value = ''
      }
    }
  }

  const handleImageFileInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    void handleSelectedImageFiles(e.target.files)
  }

  const handleImageDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDraggingImages(false)
    void handleSelectedImageFiles(e.dataTransfer.files)
  }

  const handleMoveStagedFile = (index: number, direction: -1 | 1) => {
    const target = index + direction
    if (target < 0 || target >= stagedFiles.length) return
    setStagedFiles((prev) => {
      const next = [...prev]
      const [moved] = next.splice(index, 1)
      next.splice(target, 0, moved)
      return next
    })
  }

  const handleRemoveStagedFile = (id: string) => {
    setStagedFiles((prev) => {
      const removed = prev.find((item) => item.id === id)
      if (removed) {
        URL.revokeObjectURL(removed.previewUrl)
        stagedObjectUrlsRef.current.delete(removed.previewUrl)
      }
      return prev.filter((item) => item.id !== id)
    })
  }

  const handleMoveUploadedImage = async (index: number, direction: -1 | 1) => {
    if (!editingProjectId || uploadingImages) return
    const target = index + direction
    if (target < 0 || target >= projImages.length) return

    const reordered = [...projImages]
    const [moved] = reordered.splice(index, 1)
    reordered.splice(target, 0, moved)

    setProjImages(reordered)
    setUploadingImages(true)
    try {
      const saved = await portfolioApi.adminReorderProjectImages(
        editingProjectId,
        reordered.map((img) => img.id)
      )
      setProjImages(saved)
      setProjects((prev) =>
        prev.map((p) => (p.id === editingProjectId ? { ...p, images: saved } : p))
      )
    } catch {
      showToast('Reorder Failed', 'Could not update image order.', 'error')
    } finally {
      setUploadingImages(false)
    }
  }

  const handleDeleteUploadedImage = async (imageId: string) => {
    if (!editingProjectId || uploadingImages) return
    setUploadingImages(true)
    try {
      await portfolioApi.adminDeleteProjectImage(editingProjectId, imageId)
      const remaining = projImages.filter((img) => img.id !== imageId)
      setProjImages(remaining)
      setProjects((prev) =>
        prev.map((p) => (p.id === editingProjectId ? { ...p, images: remaining } : p))
      )
      showToast('Image Removed', 'Screenshot deleted from PostgreSQL.')
    } catch {
      showToast('Delete Failed', 'Could not delete project image.', 'error')
    } finally {
      setUploadingImages(false)
    }
  }

  const resetSkillForm = () => {
    setEditingSkillId(null)
    setSkillName('')
    setSkillCategory(SKILL_CATEGORIES[0])
    setSkillOrder(1)
  }

  const handleSkillSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const payload = {
      name: skillName.trim(),
      category: skillCategory.trim(),
      displayOrder: Number(skillOrder) || 1,
    }
    try {
      if (editingSkillId) {
        const updated = await portfolioApi.adminUpdateSkill(editingSkillId, payload)
        setSkills((prev) => prev.map((s) => (s.id === updated.id ? updated : s)))
        showToast('Skill Updated', `"${updated.name}" updated.`)
      } else {
        const created = await portfolioApi.adminCreateSkill(payload)
        setSkills((prev) => [...prev, created])
        showToast('Skill Added', `"${created.name}" added to ${created.category}.`)
      }
      resetSkillForm()
    } catch {
      showToast('Save Failed', 'Unable to save skill.', 'error')
    }
  }

  const resetExperienceForm = () => {
    setEditingExpId(null)
    setExpCompany('')
    setExpRole('')
    setExpPeriod('Current')
    setExpSummary('')
    setExpAreas('')
    setExpProjects('')
    setExpOrder(experiences.length + 1)
  }

  const handleExperienceSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const payload = {
      company: expCompany.trim(),
      role: expRole.trim(),
      period: expPeriod.trim() || 'Current',
      summary: expSummary.trim(),
      areasOfInvolvement: expAreas
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      relatedProjects: expProjects
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      displayOrder: Number(expOrder) || 1,
    }
    try {
      if (editingExpId) {
        const updated = await portfolioApi.adminUpdateExperience(editingExpId, payload)
        setExperiences((prev) => prev.map((ex) => (ex.id === updated.id ? updated : ex)))
        showToast('Experience Updated', `"${updated.company}" updated.`)
      } else {
        const created = await portfolioApi.adminCreateExperience(payload)
        setExperiences((prev) => [...prev, created])
        showToast('Experience Added', `"${created.company}" added.`)
      }
      resetExperienceForm()
    } catch {
      showToast('Save Failed', 'Unable to save experience.', 'error')
    }
  }

  const resetLearningForm = () => {
    setEditingLearningId(null)
    setLearnTopic('')
    setLearnFocus('')
    setLearnOrder(learningItems.length + 1)
  }

  const handleLearningSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const payload = {
      topic: learnTopic.trim(),
      focus: learnFocus.trim(),
      displayOrder: Number(learnOrder) || 1,
    }
    try {
      if (editingLearningId) {
        const updated = await portfolioApi.adminUpdateLearning(editingLearningId, payload)
        setLearningItems((prev) => prev.map((l) => (l.id === updated.id ? updated : l)))
        showToast('Learning Item Updated', `"${updated.topic}" updated.`)
      } else {
        const created = await portfolioApi.adminCreateLearning(payload)
        setLearningItems((prev) => [...prev, created])
        showToast('Learning Item Added', `"${created.topic}" saved.`)
      }
      resetLearningForm()
    } catch {
      showToast('Save Failed', 'Unable to save learning item.', 'error')
    }
  }

  const handleProfileSubmit = async (e: FormEvent) => {
    e.preventDefault()
    try {
      const updated = await portfolioApi.adminUpdateProfile({
        brandName: profBrandName.trim(),
        fullName: profFullName.trim(),
        heroTagline: profHeroTagline.trim(),
        footerMotto: profFooterMotto.trim(),
        typingRoles: profTypingRoles
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        bio: profBio.trim(),
        highlights: profHighlights
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        resumeUrl: profResumeUrl.trim() || null,
        socialLinks: {
          gitHub: profGitHub.trim(),
          linkedIn: profLinkedIn.trim(),
          twitter: profTwitter.trim(),
          facebook: profFacebook.trim(),
          youTube: profYouTube.trim(),
          email: profEmail.trim(),
          buyMeACoffee: profCoffee.trim(),
        },
      })
      hydrateProfileFields(updated)
      showToast('Profile Saved', 'Portfolio profile & social links updated in PostgreSQL.')
    } catch {
      showToast('Save Failed', 'Unable to update profile.', 'error')
    }
  }

  const handleToggleMessageRead = async (msg: ContactMessage) => {
    try {
      const updated = await portfolioApi.adminSetMessageRead(msg.id, !msg.isRead)
      setMessages((prev) => prev.map((m) => (m.id === updated.id ? updated : m)))
      showToast(
        updated.isRead ? 'Marked as Read' : 'Marked as Unread',
        `Message from ${updated.senderName}`
      )
    } catch {
      showToast('Update Failed', 'Could not update message status.', 'error')
    }
  }

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return
    setIsDeleting(true)
    try {
      if (deleteTarget.type === 'projects') {
        await portfolioApi.adminDeleteProject(deleteTarget.id)
        setProjects((prev) => prev.filter((p) => p.id !== deleteTarget.id))
        if (editingProjectId === deleteTarget.id) {
          resetProjectForm()
        }
      } else if (deleteTarget.type === 'skills') {
        await portfolioApi.adminDeleteSkill(deleteTarget.id)
        setSkills((prev) => prev.filter((s) => s.id !== deleteTarget.id))
      } else if (deleteTarget.type === 'experiences') {
        await portfolioApi.adminDeleteExperience(deleteTarget.id)
        setExperiences((prev) => prev.filter((ex) => ex.id !== deleteTarget.id))
      } else if (deleteTarget.type === 'learning') {
        await portfolioApi.adminDeleteLearning(deleteTarget.id)
        setLearningItems((prev) => prev.filter((l) => l.id !== deleteTarget.id))
      } else if (deleteTarget.type === 'messages') {
        await portfolioApi.adminDeleteMessage(deleteTarget.id)
        setMessages((prev) => prev.filter((m) => m.id !== deleteTarget.id))
      }
      showToast('Deleted', `"${deleteTarget.label}" removed permanently.`)
      setDeleteTarget(null)
    } catch {
      showToast('Delete Failed', 'Unable to delete item.', 'error')
    } finally {
      setIsDeleting(false)
    }
  }

  const unreadCount = messages.filter((m) => !m.isRead).length

  return (
    <div className="min-h-screen bg-[#050505] text-[#E5E7EB]">
      {/* Admin Header */}
      <header className="sticky top-0 z-30 border-b border-[#1F2937] bg-[#050505]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <WolfLogo className="h-8 w-8" />
            <div>
              <span className="font-mono text-base font-bold text-white">
                WOLF <span className="text-[#6366F1]">X</span> ADMIN CMS
              </span>
              <p className="hidden font-mono text-[11px] text-[#9CA3AF] sm:block">
                Signed in as {user?.email}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void loadAllData()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#1F2937] bg-[#111827] px-3 py-2 text-xs font-medium text-[#E5E7EB] hover:border-[#6366F1]/50 hover:text-white"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#1F2937] bg-[#111827] px-3 py-2 text-xs font-medium text-[#E5E7EB] hover:border-[#6366F1]/50 hover:text-white"
            >
              <ExternalLink className="h-3.5 w-3.5 text-[#818CF8]" aria-hidden="true" />
              Live Site
            </Link>
            <button
              type="button"
              onClick={() => void logout()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs font-semibold text-red-300 hover:bg-red-500/20"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Stats Bar */}
        <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-5">
          <div className="rounded-xl border border-[#1F2937] bg-[#111827]/75 p-4">
            <p className="font-mono text-xs text-[#9CA3AF]">Projects</p>
            <p className="mt-1 font-mono text-2xl font-bold text-white">{projects.length}</p>
          </div>
          <div className="rounded-xl border border-[#1F2937] bg-[#111827]/75 p-4">
            <p className="font-mono text-xs text-[#9CA3AF]">Skills</p>
            <p className="mt-1 font-mono text-2xl font-bold text-white">{skills.length}</p>
          </div>
          <div className="rounded-xl border border-[#1F2937] bg-[#111827]/75 p-4">
            <p className="font-mono text-xs text-[#9CA3AF]">Experiences</p>
            <p className="mt-1 font-mono text-2xl font-bold text-white">{experiences.length}</p>
          </div>
          <div className="rounded-xl border border-[#1F2937] bg-[#111827]/75 p-4">
            <p className="font-mono text-xs text-[#9CA3AF]">Learning Items</p>
            <p className="mt-1 font-mono text-2xl font-bold text-white">{learningItems.length}</p>
          </div>
          <div className="rounded-xl border border-[#1F2937] bg-[#111827]/75 p-4">
            <p className="font-mono text-xs text-[#9CA3AF]">Unread Messages</p>
            <p className="mt-1 font-mono text-2xl font-bold text-[#818CF8]">{unreadCount}</p>
          </div>
        </div>

        {/* CMS Tabs */}
        <div
          role="tablist"
          aria-label="Admin management sections"
          className="mb-8 flex flex-wrap gap-2 border-b border-[#1F2937] pb-4"
        >
          {(
            [
              { id: 'projects', label: 'Projects', icon: FolderKanban },
              { id: 'skills', label: 'Skills', icon: Code2 },
              { id: 'experiences', label: 'Experiences', icon: Briefcase },
              { id: 'learning', label: 'Learning', icon: GraduationCap },
              { id: 'profile', label: 'Profile & Links', icon: UserCog },
              { id: 'messages', label: `Messages (${unreadCount} unread)`, icon: Mail },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all ${
                  active
                    ? 'bg-[#6366F1] text-white shadow-[0_0_20px_rgba(99,102,241,0.35)]'
                    : 'border border-[#1F2937] bg-[#111827]/70 text-[#9CA3AF] hover:border-[#6366F1]/50 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {tab.label}
              </button>
            )
          })}
        </div>

        {loading ? (
          <div className="rounded-2xl border border-[#1F2937] bg-[#111827]/60 p-12 text-center font-mono text-sm text-[#9CA3AF]">
            Loading PostgreSQL records...
          </div>
        ) : (
          <>
            {/* PROJECTS TAB */}
            {activeTab === 'projects' && (
              <div className="grid gap-8 lg:grid-cols-12">
                <form
                  onSubmit={handleProjectSubmit}
                  className="space-y-4 rounded-2xl border border-[#1F2937] bg-[#111827]/75 p-6 lg:col-span-5"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-white">
                      {editingProjectId ? 'Edit Project' : 'Add New Project'}
                    </h2>
                    {editingProjectId && (
                      <button
                        type="button"
                        onClick={resetProjectForm}
                        className="text-xs text-[#818CF8] hover:underline"
                      >
                        Cancel Edit
                      </button>
                    )}
                  </div>

                  <div>
                    <label htmlFor="proj-title" className="mb-1 block text-xs font-medium text-[#9CA3AF]">
                      Title *
                    </label>
                    <input
                      id="proj-title"
                      type="text"
                      required
                      value={projTitle}
                      onChange={(e) => setProjTitle(e.target.value)}
                      className="w-full rounded-xl border border-[#1F2937] bg-[#050505] px-3.5 py-2.5 text-sm text-white focus:border-[#6366F1] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="proj-cat" className="mb-1 block text-xs font-medium text-[#9CA3AF]">
                        Category *
                      </label>
                      <select
                        id="proj-cat"
                        value={projCategory}
                        onChange={(e) => setProjCategory(e.target.value)}
                        className="w-full rounded-xl border border-[#1F2937] bg-[#050505] px-3 py-2.5 text-sm text-white focus:border-[#6366F1] focus:outline-none"
                      >
                        {PROJECT_CATEGORIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="proj-order" className="mb-1 block text-xs font-medium text-[#9CA3AF]">
                        Display Order
                      </label>
                      <input
                        id="proj-order"
                        type="number"
                        min={1}
                        value={projOrder}
                        onChange={(e) => setProjOrder(Number(e.target.value))}
                        className="w-full rounded-xl border border-[#1F2937] bg-[#050505] px-3 py-2.5 text-sm text-white focus:border-[#6366F1] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="proj-desc" className="mb-1 block text-xs font-medium text-[#9CA3AF]">
                      Description *
                    </label>
                    <textarea
                      id="proj-desc"
                      rows={3}
                      required
                      value={projDescription}
                      onChange={(e) => setProjDescription(e.target.value)}
                      className="w-full rounded-xl border border-[#1F2937] bg-[#050505] px-3.5 py-2.5 text-sm text-white focus:border-[#6366F1] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="proj-tech" className="mb-1 block text-xs font-medium text-[#9CA3AF]">
                      Tech Stack (comma-separated)
                    </label>
                    <input
                      id="proj-tech"
                      type="text"
                      placeholder="React, TypeScript, .NET, PostgreSQL"
                      value={projTechStack}
                      onChange={(e) => setProjTechStack(e.target.value)}
                      className="w-full rounded-xl border border-[#1F2937] bg-[#050505] px-3.5 py-2.5 text-sm text-white focus:border-[#6366F1] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="proj-gh" className="mb-1 block text-xs font-medium text-[#9CA3AF]">
                        GitHub URL
                      </label>
                      <input
                        id="proj-gh"
                        type="url"
                        value={projGitHub}
                        onChange={(e) => setProjGitHub(e.target.value)}
                        className="w-full rounded-xl border border-[#1F2937] bg-[#050505] px-3 py-2 text-sm text-white focus:border-[#6366F1] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="proj-live" className="mb-1 block text-xs font-medium text-[#9CA3AF]">
                        Live URL
                      </label>
                      <input
                        id="proj-live"
                        type="url"
                        value={projLive}
                        onChange={(e) => setProjLive(e.target.value)}
                        className="w-full rounded-xl border border-[#1F2937] bg-[#050505] px-3 py-2 text-sm text-white focus:border-[#6366F1] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <input
                      id="proj-featured"
                      type="checkbox"
                      checked={projFeatured}
                      onChange={(e) => setProjFeatured(e.target.checked)}
                      className="h-4 w-4 accent-[#6366F1]"
                    />
                    <label htmlFor="proj-featured" className="text-sm text-[#E5E7EB]">
                      Feature on portfolio homepage
                    </label>
                  </div>

                  {/* Project Screenshots / Gallery Manager */}
                  <div className="space-y-3 rounded-xl border border-[#1F2937] bg-[#050505]/70 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <label htmlFor="proj-images" className="text-xs font-medium text-[#E5E7EB]">
                        Project Screenshots ({editingProjectId ? projImages.length : stagedFiles.length} / 12)
                      </label>
                      {uploadingImages && (
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#818CF8]">
                          <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                          Processing...
                        </span>
                      )}
                    </div>

                    <div
                      onDragOver={(e) => {
                        e.preventDefault()
                        setIsDraggingImages(true)
                      }}
                      onDragLeave={() => setIsDraggingImages(false)}
                      onDrop={handleImageDrop}
                      className={`rounded-xl border border-dashed p-4 text-center transition-colors ${
                        isDraggingImages
                          ? 'border-[#6366F1] bg-[#6366F1]/10'
                          : 'border-[#374151] bg-[#111827]/40'
                      }`}
                    >
                      <input
                        id="proj-images"
                        ref={imageInputRef}
                        type="file"
                        accept="image/png,image/jpeg,image/webp,image/gif"
                        multiple
                        onChange={handleImageFileInputChange}
                        className="sr-only"
                      />
                      <ImagePlus className="mx-auto h-6 w-6 text-[#818CF8]" aria-hidden="true" />
                      <p className="mt-1.5 text-xs text-[#9CA3AF]">
                        Drag &amp; drop screenshots here, or{' '}
                        <button
                          type="button"
                          disabled={uploadingImages}
                          onClick={() => imageInputRef.current?.click()}
                          className="font-semibold text-[#818CF8] hover:underline disabled:opacity-50"
                        >
                          browse files
                        </button>
                      </p>
                      <p className="mt-1 font-mono text-[10px] text-[#6B7280]">
                        PNG, JPG, WebP, GIF &bull; Auto-optimized &amp; stored in PostgreSQL
                      </p>
                    </div>

                    {editingProjectId ? (
                      projImages.length > 0 && (
                        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                          {projImages.map((img, idx) => (
                            <div
                              key={img.id}
                              className="group relative overflow-hidden rounded-lg border border-[#1F2937] bg-[#111827]"
                            >
                              <div className="aspect-video w-full bg-[#050505]">
                                <img
                                  src={resolveApiAssetUrl(img.url)}
                                  alt={img.fileName}
                                  className="h-full w-full object-cover"
                                />
                              </div>
                              <div className="flex items-center justify-between gap-1 border-t border-[#1F2937] px-2 py-1">
                                <span className="font-mono text-[10px] text-[#9CA3AF]">
                                  {idx === 0 ? '#1 Cover' : `#${idx + 1}`}
                                </span>
                                <div className="flex items-center gap-0.5">
                                  <button
                                    type="button"
                                    disabled={idx === 0 || uploadingImages}
                                    onClick={() => void handleMoveUploadedImage(idx, -1)}
                                    aria-label={`Move image ${idx + 1} earlier`}
                                    className="rounded p-1 text-[#9CA3AF] hover:bg-white/5 hover:text-white disabled:opacity-30"
                                  >
                                    <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                                  </button>
                                  <button
                                    type="button"
                                    disabled={idx === projImages.length - 1 || uploadingImages}
                                    onClick={() => void handleMoveUploadedImage(idx, 1)}
                                    aria-label={`Move image ${idx + 1} later`}
                                    className="rounded p-1 text-[#9CA3AF] hover:bg-white/5 hover:text-white disabled:opacity-30"
                                  >
                                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                                  </button>
                                  <button
                                    type="button"
                                    disabled={uploadingImages}
                                    onClick={() => void handleDeleteUploadedImage(img.id)}
                                    aria-label={`Delete image ${idx + 1}`}
                                    className="rounded p-1 text-red-400 hover:bg-red-500/10 disabled:opacity-30"
                                  >
                                    <Trash2 className="h-3 w-3" aria-hidden="true" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )
                    ) : (
                      stagedFiles.length > 0 && (
                        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                          {stagedFiles.map((item, idx) => (
                            <div
                              key={item.id}
                              className="group relative overflow-hidden rounded-lg border border-[#1F2937] bg-[#111827]"
                            >
                              <div className="aspect-video w-full bg-[#050505]">
                                <img
                                  src={item.previewUrl}
                                  alt={item.file.name}
                                  className="h-full w-full object-cover"
                                />
                              </div>
                              <div className="flex items-center justify-between gap-1 border-t border-[#1F2937] px-2 py-1">
                                <span className="font-mono text-[10px] text-[#9CA3AF]">
                                  {idx === 0 ? '#1 Cover' : `#${idx + 1}`}
                                </span>
                                <div className="flex items-center gap-0.5">
                                  <button
                                    type="button"
                                    disabled={idx === 0}
                                    onClick={() => handleMoveStagedFile(idx, -1)}
                                    aria-label={`Move staged image ${idx + 1} earlier`}
                                    className="rounded p-1 text-[#9CA3AF] hover:bg-white/5 hover:text-white disabled:opacity-30"
                                  >
                                    <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                                  </button>
                                  <button
                                    type="button"
                                    disabled={idx === stagedFiles.length - 1}
                                    onClick={() => handleMoveStagedFile(idx, 1)}
                                    aria-label={`Move staged image ${idx + 1} later`}
                                    className="rounded p-1 text-[#9CA3AF] hover:bg-white/5 hover:text-white disabled:opacity-30"
                                  >
                                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleRemoveStagedFile(item.id)}
                                    aria-label={`Remove staged image ${idx + 1}`}
                                    className="rounded p-1 text-red-400 hover:bg-red-500/10"
                                  >
                                    <X className="h-3 w-3" aria-hidden="true" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={savingProject || uploadingImages}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#6366F1] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#818CF8] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {savingProject ? (
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    ) : (
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    )}
                    {savingProject
                      ? 'Saving...'
                      : editingProjectId
                        ? 'Update Project'
                        : 'Create Project'}
                  </button>
                </form>

                <div className="space-y-4 lg:col-span-7">
                  {projects.map((project) => (
                    <div
                      key={project.id}
                      className="flex flex-col justify-between gap-4 rounded-2xl border border-[#1F2937] bg-[#111827]/75 p-5 sm:flex-row sm:items-center"
                    >
                      <div className="flex min-w-0 items-center gap-4">
                        {(project.images?.length ?? 0) > 0 && (
                          <div className="hidden h-14 w-20 shrink-0 overflow-hidden rounded-lg border border-[#1F2937] bg-[#050505] sm:block">
                            <img
                              src={resolveApiAssetUrl(project.images[0].url)}
                              alt=""
                              className="h-full w-full object-cover"
                            />
                          </div>
                        )}
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-md bg-[#312E81]/60 px-2 py-0.5 font-mono text-[11px] text-[#818CF8]">
                              {project.category}
                            </span>
                            {project.featured && (
                              <span className="font-mono text-[11px] text-emerald-400">
                                Featured
                              </span>
                            )}
                            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#9CA3AF]">
                              <Images className="h-3 w-3 text-[#6366F1]" aria-hidden="true" />
                              {project.images?.length ?? 0}{' '}
                              {(project.images?.length ?? 0) === 1 ? 'image' : 'images'}
                            </span>
                          </div>
                          <h3 className="mt-1.5 font-bold text-white">{project.title}</h3>
                          <p className="mt-1 line-clamp-2 text-xs text-[#9CA3AF]">
                            {project.description}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          onClick={() => startEditProject(project)}
                          aria-label={`Edit ${project.title}`}
                          className="rounded-lg border border-[#1F2937] bg-[#050505] p-2 text-[#E5E7EB] hover:border-[#6366F1] hover:text-white"
                        >
                          <Pencil className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setDeleteTarget({
                              type: 'projects',
                              id: project.id,
                              label: project.title,
                            })
                          }
                          aria-label={`Delete ${project.title}`}
                          className="rounded-lg border border-[#1F2937] bg-[#050505] p-2 text-red-400 hover:border-red-500/60 hover:bg-red-500/10"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SKILLS TAB */}
            {activeTab === 'skills' && (
              <div className="grid gap-8 lg:grid-cols-12">
                <form
                  onSubmit={handleSkillSubmit}
                  className="space-y-4 rounded-2xl border border-[#1F2937] bg-[#111827]/75 p-6 lg:col-span-4"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-white">
                      {editingSkillId ? 'Edit Skill' : 'Add Skill'}
                    </h2>
                    {editingSkillId && (
                      <button
                        type="button"
                        onClick={resetSkillForm}
                        className="text-xs text-[#818CF8] hover:underline"
                      >
                        Cancel
                      </button>
                    )}
                  </div>

                  <div>
                    <label htmlFor="skill-name" className="mb-1 block text-xs font-medium text-[#9CA3AF]">
                      Technology Name *
                    </label>
                    <input
                      id="skill-name"
                      type="text"
                      required
                      value={skillName}
                      onChange={(e) => setSkillName(e.target.value)}
                      className="w-full rounded-xl border border-[#1F2937] bg-[#050505] px-3.5 py-2.5 text-sm text-white focus:border-[#6366F1] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="skill-cat" className="mb-1 block text-xs font-medium text-[#9CA3AF]">
                      Category *
                    </label>
                    <select
                      id="skill-cat"
                      value={skillCategory}
                      onChange={(e) => setSkillCategory(e.target.value)}
                      className="w-full rounded-xl border border-[#1F2937] bg-[#050505] px-3.5 py-2.5 text-sm text-white focus:border-[#6366F1] focus:outline-none"
                    >
                      {SKILL_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="skill-order" className="mb-1 block text-xs font-medium text-[#9CA3AF]">
                      Display Order
                    </label>
                    <input
                      id="skill-order"
                      type="number"
                      min={1}
                      value={skillOrder}
                      onChange={(e) => setSkillOrder(Number(e.target.value))}
                      className="w-full rounded-xl border border-[#1F2937] bg-[#050505] px-3.5 py-2.5 text-sm text-white focus:border-[#6366F1] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#6366F1] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#818CF8]"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    {editingSkillId ? 'Update Skill' : 'Add Skill'}
                  </button>
                </form>

                <div className="lg:col-span-8">
                  <div className="grid gap-3 sm:grid-cols-2">
                    {skills.map((skill) => (
                      <div
                        key={skill.id}
                        className="flex items-center justify-between rounded-xl border border-[#1F2937] bg-[#111827]/75 px-4 py-3"
                      >
                        <div className="min-w-0">
                          <p className="font-mono text-sm font-semibold text-white">
                            {skill.name}
                          </p>
                          <p className="truncate text-xs text-[#9CA3AF]">{skill.category}</p>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingSkillId(skill.id)
                              setSkillName(skill.name)
                              setSkillCategory(skill.category)
                              setSkillOrder(skill.displayOrder)
                            }}
                            aria-label={`Edit ${skill.name}`}
                            className="rounded-lg p-1.5 text-[#9CA3AF] hover:bg-white/5 hover:text-white"
                          >
                            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setDeleteTarget({
                                type: 'skills',
                                id: skill.id,
                                label: skill.name,
                              })
                            }
                            aria-label={`Delete ${skill.name}`}
                            className="rounded-lg p-1.5 text-red-400 hover:bg-red-500/10"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* EXPERIENCES TAB */}
            {activeTab === 'experiences' && (
              <div className="grid gap-8 lg:grid-cols-12">
                <form
                  onSubmit={handleExperienceSubmit}
                  className="space-y-4 rounded-2xl border border-[#1F2937] bg-[#111827]/75 p-6 lg:col-span-5"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-white">
                      {editingExpId ? 'Edit Experience' : 'Add Experience'}
                    </h2>
                    {editingExpId && (
                      <button
                        type="button"
                        onClick={resetExperienceForm}
                        className="text-xs text-[#818CF8] hover:underline"
                      >
                        Cancel
                      </button>
                    )}
                  </div>

                  <div>
                    <label htmlFor="exp-company" className="mb-1 block text-xs font-medium text-[#9CA3AF]">
                      Company *
                    </label>
                    <input
                      id="exp-company"
                      type="text"
                      required
                      value={expCompany}
                      onChange={(e) => setExpCompany(e.target.value)}
                      className="w-full rounded-xl border border-[#1F2937] bg-[#050505] px-3.5 py-2.5 text-sm text-white focus:border-[#6366F1] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="exp-role" className="mb-1 block text-xs font-medium text-[#9CA3AF]">
                        Role *
                      </label>
                      <input
                        id="exp-role"
                        type="text"
                        required
                        value={expRole}
                        onChange={(e) => setExpRole(e.target.value)}
                        className="w-full rounded-xl border border-[#1F2937] bg-[#050505] px-3 py-2 text-sm text-white focus:border-[#6366F1] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="exp-period" className="mb-1 block text-xs font-medium text-[#9CA3AF]">
                        Period
                      </label>
                      <input
                        id="exp-period"
                        type="text"
                        value={expPeriod}
                        onChange={(e) => setExpPeriod(e.target.value)}
                        className="w-full rounded-xl border border-[#1F2937] bg-[#050505] px-3 py-2 text-sm text-white focus:border-[#6366F1] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="exp-summary" className="mb-1 block text-xs font-medium text-[#9CA3AF]">
                      Summary *
                    </label>
                    <textarea
                      id="exp-summary"
                      rows={3}
                      required
                      value={expSummary}
                      onChange={(e) => setExpSummary(e.target.value)}
                      className="w-full rounded-xl border border-[#1F2937] bg-[#050505] px-3.5 py-2 text-sm text-white focus:border-[#6366F1] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="exp-areas" className="mb-1 block text-xs font-medium text-[#9CA3AF]">
                      Areas of Involvement (one per line)
                    </label>
                    <textarea
                      id="exp-areas"
                      rows={4}
                      value={expAreas}
                      onChange={(e) => setExpAreas(e.target.value)}
                      className="w-full rounded-xl border border-[#1F2937] bg-[#050505] px-3.5 py-2 text-sm text-white focus:border-[#6366F1] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="exp-projects" className="mb-1 block text-xs font-medium text-[#9CA3AF]">
                      Related Projects (comma-separated)
                    </label>
                    <input
                      id="exp-projects"
                      type="text"
                      value={expProjects}
                      onChange={(e) => setExpProjects(e.target.value)}
                      className="w-full rounded-xl border border-[#1F2937] bg-[#050505] px-3.5 py-2 text-sm text-white focus:border-[#6366F1] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#6366F1] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#818CF8]"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    {editingExpId ? 'Update Experience' : 'Add Experience'}
                  </button>
                </form>

                <div className="space-y-4 lg:col-span-7">
                  {experiences.map((exp) => (
                    <div
                      key={exp.id}
                      className="rounded-2xl border border-[#1F2937] bg-[#111827]/75 p-5"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="font-mono text-xs text-[#818CF8]">{exp.company}</p>
                          <h3 className="mt-1 font-bold text-white">{exp.role}</h3>
                          <p className="mt-2 text-xs text-[#9CA3AF]">{exp.summary}</p>
                        </div>
                        <div className="flex shrink-0 gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingExpId(exp.id)
                              setExpCompany(exp.company)
                              setExpRole(exp.role)
                              setExpPeriod(exp.period)
                              setExpSummary(exp.summary)
                              setExpAreas(exp.areasOfInvolvement.join('\n'))
                              setExpProjects(exp.relatedProjects.join(', '))
                              setExpOrder(exp.displayOrder)
                            }}
                            aria-label={`Edit ${exp.company}`}
                            className="rounded-lg border border-[#1F2937] bg-[#050505] p-2 text-[#E5E7EB] hover:border-[#6366F1]"
                          >
                            <Pencil className="h-4 w-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setDeleteTarget({
                                type: 'experiences',
                                id: exp.id,
                                label: exp.company,
                              })
                            }
                            aria-label={`Delete ${exp.company}`}
                            className="rounded-lg border border-[#1F2937] bg-[#050505] p-2 text-red-400 hover:border-red-500/60"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* LEARNING TAB */}
            {activeTab === 'learning' && (
              <div className="grid gap-8 lg:grid-cols-12">
                <form
                  onSubmit={handleLearningSubmit}
                  className="space-y-4 rounded-2xl border border-[#1F2937] bg-[#111827]/75 p-6 lg:col-span-4"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-white">
                      {editingLearningId ? 'Edit Learning Item' : 'Add Learning Item'}
                    </h2>
                    {editingLearningId && (
                      <button
                        type="button"
                        onClick={resetLearningForm}
                        className="text-xs text-[#818CF8] hover:underline"
                      >
                        Cancel
                      </button>
                    )}
                  </div>

                  <div>
                    <label htmlFor="learn-topic" className="mb-1 block text-xs font-medium text-[#9CA3AF]">
                      Topic *
                    </label>
                    <input
                      id="learn-topic"
                      type="text"
                      required
                      value={learnTopic}
                      onChange={(e) => setLearnTopic(e.target.value)}
                      placeholder="AI & NLP"
                      className="w-full rounded-xl border border-[#1F2937] bg-[#050505] px-3.5 py-2.5 text-sm text-white focus:border-[#6366F1] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="learn-focus" className="mb-1 block text-xs font-medium text-[#9CA3AF]">
                      Focus Area *
                    </label>
                    <input
                      id="learn-focus"
                      type="text"
                      required
                      value={learnFocus}
                      onChange={(e) => setLearnFocus(e.target.value)}
                      placeholder="Semantic Search, SBERT, LayoutLMv3"
                      className="w-full rounded-xl border border-[#1F2937] bg-[#050505] px-3.5 py-2.5 text-sm text-white focus:border-[#6366F1] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="learn-order" className="mb-1 block text-xs font-medium text-[#9CA3AF]">
                      Display Order
                    </label>
                    <input
                      id="learn-order"
                      type="number"
                      min={1}
                      value={learnOrder}
                      onChange={(e) => setLearnOrder(Number(e.target.value))}
                      className="w-full rounded-xl border border-[#1F2937] bg-[#050505] px-3.5 py-2.5 text-sm text-white focus:border-[#6366F1] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#6366F1] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#818CF8]"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    {editingLearningId ? 'Update Item' : 'Add Item'}
                  </button>
                </form>

                <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
                  {learningItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-3 rounded-2xl border border-[#1F2937] bg-[#111827]/75 p-5"
                    >
                      <div>
                        <h3 className="font-bold text-white">{item.topic}</h3>
                        <p className="mt-1 font-mono text-xs text-[#818CF8]">{item.focus}</p>
                      </div>
                      <div className="flex shrink-0 gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingLearningId(item.id)
                            setLearnTopic(item.topic)
                            setLearnFocus(item.focus)
                            setLearnOrder(item.displayOrder)
                          }}
                          aria-label={`Edit ${item.topic}`}
                          className="rounded-lg p-1.5 text-[#9CA3AF] hover:bg-white/5 hover:text-white"
                        >
                          <Pencil className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setDeleteTarget({
                              type: 'learning',
                              id: item.id,
                              label: item.topic,
                            })
                          }
                          aria-label={`Delete ${item.topic}`}
                          className="rounded-lg p-1.5 text-red-400 hover:bg-red-500/10"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* PROFILE TAB */}
            {activeTab === 'profile' && (
              <form
                onSubmit={handleProfileSubmit}
                className="space-y-6 rounded-2xl border border-[#1F2937] bg-[#111827]/75 p-6 sm:p-8"
              >
                <h2 className="text-lg font-bold text-white">
                  Edit PostgreSQL Profile &amp; Social Links
                </h2>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="prof-brand" className="mb-1 block text-xs font-medium text-[#9CA3AF]">
                      Brand Name *
                    </label>
                    <input
                      id="prof-brand"
                      type="text"
                      required
                      value={profBrandName}
                      onChange={(e) => setProfBrandName(e.target.value)}
                      className="w-full rounded-xl border border-[#1F2937] bg-[#050505] px-3.5 py-2.5 text-sm text-white focus:border-[#6366F1] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="prof-name" className="mb-1 block text-xs font-medium text-[#9CA3AF]">
                      Full Name *
                    </label>
                    <input
                      id="prof-name"
                      type="text"
                      required
                      value={profFullName}
                      onChange={(e) => setProfFullName(e.target.value)}
                      className="w-full rounded-xl border border-[#1F2937] bg-[#050505] px-3.5 py-2.5 text-sm text-white focus:border-[#6366F1] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="prof-tagline" className="mb-1 block text-xs font-medium text-[#9CA3AF]">
                      Hero Tagline *
                    </label>
                    <input
                      id="prof-tagline"
                      type="text"
                      required
                      value={profHeroTagline}
                      onChange={(e) => setProfHeroTagline(e.target.value)}
                      className="w-full rounded-xl border border-[#1F2937] bg-[#050505] px-3.5 py-2.5 text-sm text-white focus:border-[#6366F1] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="prof-motto" className="mb-1 block text-xs font-medium text-[#9CA3AF]">
                      Footer Motto *
                    </label>
                    <input
                      id="prof-motto"
                      type="text"
                      required
                      value={profFooterMotto}
                      onChange={(e) => setProfFooterMotto(e.target.value)}
                      className="w-full rounded-xl border border-[#1F2937] bg-[#050505] px-3.5 py-2.5 text-sm text-white focus:border-[#6366F1] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="prof-bio" className="mb-1 block text-xs font-medium text-[#9CA3AF]">
                    Bio *
                  </label>
                  <textarea
                    id="prof-bio"
                    rows={3}
                    required
                    value={profBio}
                    onChange={(e) => setProfBio(e.target.value)}
                    className="w-full rounded-xl border border-[#1F2937] bg-[#050505] px-3.5 py-2.5 text-sm text-white focus:border-[#6366F1] focus:outline-none"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="prof-roles" className="mb-1 block text-xs font-medium text-[#9CA3AF]">
                      Typing Roles (one per line)
                    </label>
                    <textarea
                      id="prof-roles"
                      rows={4}
                      value={profTypingRoles}
                      onChange={(e) => setProfTypingRoles(e.target.value)}
                      className="w-full rounded-xl border border-[#1F2937] bg-[#050505] px-3.5 py-2.5 text-sm text-white focus:border-[#6366F1] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="prof-highlights" className="mb-1 block text-xs font-medium text-[#9CA3AF]">
                      Highlights (one per line)
                    </label>
                    <textarea
                      id="prof-highlights"
                      rows={4}
                      value={profHighlights}
                      onChange={(e) => setProfHighlights(e.target.value)}
                      className="w-full rounded-xl border border-[#1F2937] bg-[#050505] px-3.5 py-2.5 text-sm text-white focus:border-[#6366F1] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <label htmlFor="prof-gh" className="mb-1 block text-xs font-medium text-[#9CA3AF]">
                      GitHub URL
                    </label>
                    <input
                      id="prof-gh"
                      type="url"
                      value={profGitHub}
                      onChange={(e) => setProfGitHub(e.target.value)}
                      className="w-full rounded-xl border border-[#1F2937] bg-[#050505] px-3.5 py-2 text-sm text-white focus:border-[#6366F1] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="prof-li" className="mb-1 block text-xs font-medium text-[#9CA3AF]">
                      LinkedIn URL
                    </label>
                    <input
                      id="prof-li"
                      type="url"
                      value={profLinkedIn}
                      onChange={(e) => setProfLinkedIn(e.target.value)}
                      className="w-full rounded-xl border border-[#1F2937] bg-[#050505] px-3.5 py-2 text-sm text-white focus:border-[#6366F1] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="prof-tw" className="mb-1 block text-xs font-medium text-[#9CA3AF]">
                      Twitter URL
                    </label>
                    <input
                      id="prof-tw"
                      type="url"
                      value={profTwitter}
                      onChange={(e) => setProfTwitter(e.target.value)}
                      className="w-full rounded-xl border border-[#1F2937] bg-[#050505] px-3.5 py-2 text-sm text-white focus:border-[#6366F1] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="prof-fb" className="mb-1 block text-xs font-medium text-[#9CA3AF]">
                      Facebook URL
                    </label>
                    <input
                      id="prof-fb"
                      type="url"
                      value={profFacebook}
                      onChange={(e) => setProfFacebook(e.target.value)}
                      className="w-full rounded-xl border border-[#1F2937] bg-[#050505] px-3.5 py-2 text-sm text-white focus:border-[#6366F1] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="prof-yt" className="mb-1 block text-xs font-medium text-[#9CA3AF]">
                      YouTube URL
                    </label>
                    <input
                      id="prof-yt"
                      type="url"
                      value={profYouTube}
                      onChange={(e) => setProfYouTube(e.target.value)}
                      className="w-full rounded-xl border border-[#1F2937] bg-[#050505] px-3.5 py-2 text-sm text-white focus:border-[#6366F1] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="prof-email" className="mb-1 block text-xs font-medium text-[#9CA3AF]">
                      Contact Email
                    </label>
                    <input
                      id="prof-email"
                      type="email"
                      value={profEmail}
                      onChange={(e) => setProfEmail(e.target.value)}
                      className="w-full rounded-xl border border-[#1F2937] bg-[#050505] px-3.5 py-2 text-sm text-white focus:border-[#6366F1] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="prof-coffee" className="mb-1 block text-xs font-medium text-[#9CA3AF]">
                      Buy Me a Coffee URL
                    </label>
                    <input
                      id="prof-coffee"
                      type="url"
                      value={profCoffee}
                      onChange={(e) => setProfCoffee(e.target.value)}
                      className="w-full rounded-xl border border-[#1F2937] bg-[#050505] px-3.5 py-2 text-sm text-white focus:border-[#6366F1] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2 lg:col-span-2">
                    <label htmlFor="prof-resume" className="mb-1 block text-xs font-medium text-[#9CA3AF]">
                      Resume URL (optional — falls back to /resume.pdf)
                    </label>
                    <input
                      id="prof-resume"
                      type="text"
                      maxLength={500}
                      placeholder="https://drive.google.com/... or /resume.pdf"
                      value={profResumeUrl}
                      onChange={(e) => setProfResumeUrl(e.target.value)}
                      className="w-full rounded-xl border border-[#1F2937] bg-[#050505] px-3.5 py-2 text-sm text-white placeholder-[#9CA3AF] focus:border-[#6366F1] focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#6366F1] px-6 py-3 text-sm font-semibold text-white hover:bg-[#818CF8]"
                >
                  <Save className="h-4 w-4" aria-hidden="true" />
                  Save Profile Changes
                </button>
              </form>
            )}

            {/* MESSAGES TAB */}
            {activeTab === 'messages' && (
              <div className="space-y-4">
                {messages.length === 0 ? (
                  <div className="rounded-2xl border border-[#1F2937] bg-[#111827]/75 p-12 text-center font-mono text-sm text-[#9CA3AF]">
                    Inbox is empty — visitor inquiries submitted via the Contact Form will appear here.
                  </div>
                ) : (
                  messages.map((msg) => (
                    <article
                      key={msg.id}
                      className={`rounded-2xl border p-6 transition-colors ${
                        msg.isRead
                          ? 'border-[#1F2937] bg-[#111827]/55'
                          : 'border-[#6366F1]/55 bg-[#111827]/90 shadow-[0_0_25px_rgba(99,102,241,0.12)]'
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                                msg.isRead
                                  ? 'bg-[#1F2937] text-[#9CA3AF]'
                                  : 'bg-[#6366F1]/25 text-[#818CF8]'
                              }`}
                            >
                              {msg.isRead ? 'Read' : 'Unread'}
                            </span>
                            <h3 className="text-base font-bold text-white">{msg.subject}</h3>
                          </div>
                          <p className="mt-1 font-mono text-xs text-[#9CA3AF]">
                            From <span className="text-[#E5E7EB]">{msg.senderName}</span> (
                            <a
                              href={`mailto:${msg.senderEmail}`}
                              className="text-[#818CF8] hover:underline"
                            >
                              {msg.senderEmail}
                            </a>
                            ) &bull; {new Date(msg.createdAt).toLocaleString()}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => void handleToggleMessageRead(msg)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[#1F2937] bg-[#050505] px-3 py-1.5 text-xs font-medium text-[#E5E7EB] hover:border-[#6366F1]/60 hover:text-white"
                          >
                            {msg.isRead ? (
                              <>
                                <MailOpen className="h-3.5 w-3.5 text-[#9CA3AF]" aria-hidden="true" />
                                Mark Unread
                              </>
                            ) : (
                              <>
                                <CheckCheck className="h-3.5 w-3.5 text-[#818CF8]" aria-hidden="true" />
                                Mark Read
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              setDeleteTarget({
                                type: 'messages',
                                id: msg.id,
                                label: msg.subject,
                              })
                            }
                            aria-label={`Delete message ${msg.subject}`}
                            className="rounded-lg border border-[#1F2937] bg-[#050505] p-2 text-red-400 hover:border-red-500/60"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      <p className="mt-4 whitespace-pre-wrap rounded-xl border border-[#1F2937]/80 bg-[#050505]/70 p-4 text-sm leading-relaxed text-[#E5E7EB]">
                        {msg.message}
                      </p>
                    </article>
                  ))
                )}
              </div>
            )}
          </>
        )}
      </main>

      <ConfirmDeleteDialog
        open={deleteTarget !== null}
        title="Confirm Deletion"
        description={`Are you sure you want to permanently delete "${deleteTarget?.label ?? ''}" from PostgreSQL? This action cannot be undone.`}
        isDeleting={isDeleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => void handleConfirmDelete()}
      />
    </div>
  )
}
