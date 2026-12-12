import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Download, FileText, Loader2, Mail, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { resolveResumeUrl } from '../config/fallbackPortfolio'
import { portfolioApi } from '../services/portfolioApi'
import type { Profile } from '../types/portfolio'
import { Reveal, SectionHeader } from './MotionPrimitives'
import { WOLF_EASE } from './motionConfig'
import {
  FacebookIcon,
  GitHubIcon,
  LinkedInIcon,
  TwitterIcon,
  YouTubeIcon,
} from './SocialIcons'
import { useToast } from './toastContextDef'

interface ContactSectionProps {
  profile: Profile
}

interface FieldErrors {
  senderName?: string
  senderEmail?: string
  subject?: string
  message?: string
}

export function ContactSection({ profile }: ContactSectionProps) {
  const { showToast } = useToast()

  const [senderName, setSenderName] = useState('')
  const [senderEmail, setSenderEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')

  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [errors, setErrors] = useState<FieldErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const validateField = (name: keyof FieldErrors, value: string): string | undefined => {
    const trimmed = value.trim()
    switch (name) {
      case 'senderName':
        if (trimmed.length < 2) return 'Please enter your name (at least 2 characters).'
        return undefined
      case 'senderEmail':
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
          return 'Enter an email address in the format you@example.com.'
        }
        return undefined
      case 'subject':
        if (trimmed.length < 2) return 'Please enter a subject (at least 2 characters).'
        return undefined
      case 'message':
        if (trimmed.length < 10) {
          return 'Please provide a brief message (at least 10 characters).'
        }
        return undefined
    }
  }

  const handleBlur = (field: keyof FieldErrors, value: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }))
    setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }))
  }

  const handleChange = (
    field: keyof FieldErrors,
    value: string,
    setter: (v: string) => void
  ) => {
    setter(value)
    if (touched[field] && errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }))
    }
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const nextErrors: FieldErrors = {
      senderName: validateField('senderName', senderName),
      senderEmail: validateField('senderEmail', senderEmail),
      subject: validateField('subject', subject),
      message: validateField('message', message),
    }

    setTouched({
      senderName: true,
      senderEmail: true,
      subject: true,
      message: true,
    })
    setErrors(nextErrors)

    const firstInvalidKey = (Object.keys(nextErrors) as (keyof FieldErrors)[]).find(
      (k) => Boolean(nextErrors[k])
    )
    if (firstInvalidKey) {
      document.getElementById(`contact-${firstInvalidKey}`)?.focus()
      return
    }

    setIsSubmitting(true)
    try {
      const response = await portfolioApi.submitContact({
        senderName: senderName.trim(),
        senderEmail: senderEmail.trim(),
        subject: subject.trim(),
        message: message.trim(),
      })
      showToast('Message Delivered', response.message, 'success')
      setSenderName('')
      setSenderEmail('')
      setSubject('')
      setMessage('')
      setTouched({})
      setErrors({})
    } catch (err: unknown) {
      const status = (err as { response?: { status?: number } })?.response?.status
      const description =
        status === 429
          ? 'Too many messages sent recently. Please wait a minute and try again.'
          : 'Unable to send your message right now. Please try again or email directly.'
      showToast('Transmission Failed', description, 'error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const socialItems = [
    { label: 'LinkedIn', href: profile.socialLinks.linkedIn?.trim(), icon: LinkedInIcon },
    { label: 'GitHub', href: profile.socialLinks.gitHub?.trim(), icon: GitHubIcon },
    { label: 'Twitter', href: profile.socialLinks.twitter?.trim(), icon: TwitterIcon },
    { label: 'Facebook', href: profile.socialLinks.facebook?.trim(), icon: FacebookIcon },
    { label: 'YouTube', href: profile.socialLinks.youTube?.trim(), icon: YouTubeIcon },
    {
      label: 'Email',
      href: profile.socialLinks.email?.trim()
        ? `mailto:${profile.socialLinks.email.trim()}`
        : '',
      icon: Mail,
      display: profile.socialLinks.email?.trim(),
    },
  ].filter((item): item is typeof item & { href: string } => Boolean(item.href))

  return (
    <section
      id="contact"
      tabIndex={-1}
      className="relative bg-[#050505] py-20 outline-none sm:py-24"
    >
      <div className="wolf-section-divider absolute inset-x-0 top-0" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="06 // CONTACT & CONNECT"
          title="Let's Engineer Something Impactful"
          subtitle="Open to Associate Software Engineer roles, internships, and full-stack engineering collaborations."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Form */}
          <Reveal className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-labelledby="contact-form-heading"
              className="wolf-surface rounded-2xl p-6 backdrop-blur-md sm:p-8"
            >
              <h3 id="contact-form-heading" className="text-xl font-bold text-white">
                Send a Direct Message
              </h3>
              <p className="mt-1 text-sm text-[#9CA3AF]">
                Have a project, collaboration, or engineering role in mind? Drop a note below.
              </p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-senderName"
                    className="mb-1.5 block text-sm font-medium text-[#E5E7EB]"
                  >
                    Your Name <span aria-hidden="true" className="text-[#818CF8]">*</span>
                  </label>
                  <input
                    id="contact-senderName"
                    name="senderName"
                    type="text"
                    required
                    minLength={2}
                    maxLength={120}
                    autoComplete="name"
                    enterKeyHint="next"
                    value={senderName}
                    onChange={(e) => handleChange('senderName', e.target.value, setSenderName)}
                    onBlur={(e) => handleBlur('senderName', e.target.value)}
                    aria-invalid={touched.senderName && errors.senderName ? 'true' : 'false'}
                    aria-describedby={
                      touched.senderName && errors.senderName ? 'contact-name-error' : undefined
                    }
                    className={`wolf-input w-full rounded-xl border bg-[#050505]/85 px-4 py-3 text-white placeholder-[#9CA3AF] focus:border-[#6366F1] focus:outline-none ${
                      touched.senderName && errors.senderName
                        ? 'user-invalid-fallback border-red-500'
                        : 'border-[#1F2937]'
                    }`}
                    placeholder="Alex Mercer"
                  />
                  <AnimatePresence>
                    {touched.senderName && errors.senderName && (
                      <motion.p
                        id="contact-name-error"
                        role="alert"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.16, ease: WOLF_EASE }}
                        className="mt-1.5 text-xs text-red-400"
                      >
                        {errors.senderName}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <div>
                  <label
                    htmlFor="contact-senderEmail"
                    className="mb-1.5 block text-sm font-medium text-[#E5E7EB]"
                  >
                    Email Address <span aria-hidden="true" className="text-[#818CF8]">*</span>
                  </label>
                  <input
                    id="contact-senderEmail"
                    name="senderEmail"
                    type="email"
                    required
                    maxLength={180}
                    autoComplete="email"
                    spellCheck={false}
                    enterKeyHint="next"
                    value={senderEmail}
                    onChange={(e) => handleChange('senderEmail', e.target.value, setSenderEmail)}
                    onBlur={(e) => handleBlur('senderEmail', e.target.value)}
                    aria-invalid={touched.senderEmail && errors.senderEmail ? 'true' : 'false'}
                    aria-describedby={
                      touched.senderEmail && errors.senderEmail ? 'contact-email-error' : undefined
                    }
                    className={`wolf-input w-full rounded-xl border bg-[#050505]/85 px-4 py-3 text-white placeholder-[#9CA3AF] focus:border-[#6366F1] focus:outline-none ${
                      touched.senderEmail && errors.senderEmail
                        ? 'user-invalid-fallback border-red-500'
                        : 'border-[#1F2937]'
                    }`}
                    placeholder="you@example.com"
                  />
                  <AnimatePresence>
                    {touched.senderEmail && errors.senderEmail && (
                      <motion.p
                        id="contact-email-error"
                        role="alert"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.16, ease: WOLF_EASE }}
                        className="mt-1.5 text-xs text-red-400"
                      >
                        {errors.senderEmail}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-sm font-medium text-[#E5E7EB]"
                >
                  Subject <span aria-hidden="true" className="text-[#818CF8]">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  minLength={2}
                  maxLength={200}
                  enterKeyHint="next"
                  value={subject}
                  onChange={(e) => handleChange('subject', e.target.value, setSubject)}
                  onBlur={(e) => handleBlur('subject', e.target.value)}
                  aria-invalid={touched.subject && errors.subject ? 'true' : 'false'}
                  aria-describedby={
                    touched.subject && errors.subject ? 'contact-subject-error' : undefined
                  }
                  className={`wolf-input w-full rounded-xl border bg-[#050505]/85 px-4 py-3 text-white placeholder-[#9CA3AF] focus:border-[#6366F1] focus:outline-none ${
                    touched.subject && errors.subject
                      ? 'user-invalid-fallback border-red-500'
                      : 'border-[#1F2937]'
                  }`}
                  placeholder="Full-Stack Architecture Collaboration"
                />
                <AnimatePresence>
                  {touched.subject && errors.subject && (
                    <motion.p
                      id="contact-subject-error"
                      role="alert"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.16, ease: WOLF_EASE }}
                      className="mt-1.5 text-xs text-red-400"
                    >
                      {errors.subject}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-sm font-medium text-[#E5E7EB]"
                >
                  Message <span aria-hidden="true" className="text-[#818CF8]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  minLength={10}
                  maxLength={4000}
                  value={message}
                  onChange={(e) => handleChange('message', e.target.value, setMessage)}
                  onBlur={(e) => handleBlur('message', e.target.value)}
                  aria-invalid={touched.message && errors.message ? 'true' : 'false'}
                  aria-describedby={
                    touched.message && errors.message ? 'contact-message-error' : undefined
                  }
                  className={`wolf-input w-full rounded-xl border bg-[#050505]/85 px-4 py-3 text-white placeholder-[#9CA3AF] focus:border-[#6366F1] focus:outline-none ${
                    touched.message && errors.message
                      ? 'user-invalid-fallback border-red-500'
                      : 'border-[#1F2937]'
                  }`}
                  placeholder="Tell me about your project, timeline, or idea..."
                />
                <AnimatePresence>
                  {touched.message && errors.message && (
                    <motion.p
                      id="contact-message-error"
                      role="alert"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.16, ease: WOLF_EASE }}
                      className="mt-1.5 text-xs text-red-400"
                    >
                      {errors.message}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#4F46E5] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(99,102,241,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#6366F1] hover:shadow-[0_0_32px_rgba(129,140,248,0.5)] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {isSubmitting ? (
                  <Loader2 className="h-4 w-4 motion-safe:animate-spin" aria-hidden="true" />
                ) : (
                  <Send
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                )}
                {isSubmitting ? 'Transmitting...' : 'Send Message'}
              </button>
            </form>
          </Reveal>

          {/* Social Links & Support Card */}
          <Reveal delay={0.1} className="space-y-6 lg:col-span-5">
            <div className="wolf-surface rounded-2xl p-6 backdrop-blur-md sm:p-7">
              <h3 className="text-lg font-bold text-white">Direct Channels</h3>
              <p className="mt-1 text-sm text-[#9CA3AF]">
                Connect with me across developer networks and social platforms.
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {socialItems.map((item) => {
                  const Icon = item.icon
                  const isExternal = !item.href.startsWith('mailto:')
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      className="group flex items-center justify-between rounded-xl border border-[#1F2937] bg-[#050505]/70 px-4 py-3 text-sm text-[#E5E7EB] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#6366F1]/60 hover:text-white"
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="h-4 w-4 text-[#818CF8] transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                        <span className="font-medium">{item.label}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 truncate font-mono text-xs text-[#9CA3AF] group-hover:text-[#818CF8]">
                        {item.display || 'Connect'}
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </a>
                  )
                })}
              </div>
            </div>

            {/* Resume / CV Download Card */}
            <div className="wolf-surface-interactive rounded-2xl border border-[#6366F1]/40 bg-gradient-to-br from-[#312E81]/45 via-[#111827]/90 to-[#050505] p-6 backdrop-blur-md sm:p-7">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#6366F1]/25 text-[#818CF8]">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Resume / CV</h3>
                  <p className="text-xs text-[#9CA3AF]">
                    Associate Software Engineer · Sri Lanka / Remote
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#E5E7EB]">
                Hiring for a Software Engineer or Full-Stack role? Download my latest resume for a concise summary of my experience, projects, and education.
              </p>

              <a
                href={resolveResumeUrl(profile.resumeUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#4F46E5] px-5 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(99,102,241,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#6366F1]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download CV (PDF)
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
