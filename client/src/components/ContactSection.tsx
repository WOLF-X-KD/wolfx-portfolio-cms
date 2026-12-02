import { motion } from 'framer-motion'
import { Coffee, Mail, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { portfolioApi } from '../services/portfolioApi'
import type { Profile } from '../types/portfolio'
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
    { label: 'LinkedIn', href: profile.socialLinks.linkedIn, icon: LinkedInIcon },
    { label: 'GitHub', href: profile.socialLinks.gitHub, icon: GitHubIcon },
    { label: 'Twitter', href: profile.socialLinks.twitter, icon: TwitterIcon },
    { label: 'Facebook', href: profile.socialLinks.facebook, icon: FacebookIcon },
    { label: 'YouTube', href: profile.socialLinks.youTube, icon: YouTubeIcon },
    {
      label: 'Email',
      href: `mailto:${profile.socialLinks.email}`,
      icon: Mail,
      display: profile.socialLinks.email,
    },
  ]

  return (
    <section
      id="contact"
      className="border-t border-[#1F2937]/60 bg-[#050505] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
        >
          <div className="mb-12">
            <span className="font-mono text-xs font-semibold tracking-widest text-[#818CF8] uppercase">
              06 // CONTACT &amp; CONNECT
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Let&apos;s Engineer Something Impactful
            </h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Contact Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-labelledby="contact-form-heading"
                className="rounded-2xl border border-[#1F2937] bg-[#111827]/75 p-6 backdrop-blur-md sm:p-8"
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
                      className={`wolf-input w-full rounded-xl border bg-[#050505]/85 px-4 py-3 text-white placeholder-[#6B7280] focus:border-[#6366F1] focus:outline-none ${
                        touched.senderName && errors.senderName
                          ? 'user-invalid-fallback border-red-500'
                          : 'border-[#1F2937]'
                      }`}
                      placeholder="Alex Mercer"
                    />
                    {touched.senderName && errors.senderName && (
                      <p id="contact-name-error" className="mt-1.5 text-xs text-red-400">
                        {errors.senderName}
                      </p>
                    )}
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
                      className={`wolf-input w-full rounded-xl border bg-[#050505]/85 px-4 py-3 text-white placeholder-[#6B7280] focus:border-[#6366F1] focus:outline-none ${
                        touched.senderEmail && errors.senderEmail
                          ? 'user-invalid-fallback border-red-500'
                          : 'border-[#1F2937]'
                      }`}
                      placeholder="you@example.com"
                    />
                    {touched.senderEmail && errors.senderEmail && (
                      <p id="contact-email-error" className="mt-1.5 text-xs text-red-400">
                        {errors.senderEmail}
                      </p>
                    )}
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
                    className={`wolf-input w-full rounded-xl border bg-[#050505]/85 px-4 py-3 text-white placeholder-[#6B7280] focus:border-[#6366F1] focus:outline-none ${
                      touched.subject && errors.subject
                        ? 'user-invalid-fallback border-red-500'
                        : 'border-[#1F2937]'
                    }`}
                    placeholder="Full-Stack Architecture Collaboration"
                  />
                  {touched.subject && errors.subject && (
                    <p id="contact-subject-error" className="mt-1.5 text-xs text-red-400">
                      {errors.subject}
                    </p>
                  )}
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
                    className={`wolf-input w-full rounded-xl border bg-[#050505]/85 px-4 py-3 text-white placeholder-[#6B7280] focus:border-[#6366F1] focus:outline-none ${
                      touched.message && errors.message
                        ? 'user-invalid-fallback border-red-500'
                        : 'border-[#1F2937]'
                    }`}
                    placeholder="Tell me about your project, timeline, or idea..."
                  />
                  {touched.message && errors.message && (
                    <p id="contact-message-error" className="mt-1.5 text-xs text-red-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#6366F1] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(99,102,241,0.35)] transition-all hover:bg-[#818CF8] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {isSubmitting ? 'Transmitting...' : 'Send Message'}
                </button>
              </form>
            </div>

            {/* Social Links & Support Card */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-[#1F2937] bg-[#111827]/75 p-6 backdrop-blur-md sm:p-7">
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
                        className="flex items-center justify-between rounded-xl border border-[#1F2937] bg-[#050505]/70 px-4 py-3 text-sm text-[#E5E7EB] transition-colors hover:border-[#6366F1]/60 hover:text-white"
                      >
                        <span className="flex items-center gap-3">
                          <Icon className="h-4 w-4 text-[#818CF8]" aria-hidden="true" />
                          <span className="font-medium">{item.label}</span>
                        </span>
                        <span className="truncate font-mono text-xs text-[#9CA3AF]">
                          {item.display || 'Connect'}
                        </span>
                      </a>
                    )
                  })}
                </div>
              </div>

              {/* Buy Me a Coffee Support Card */}
              <div className="rounded-2xl border border-[#6366F1]/40 bg-gradient-to-br from-[#312E81]/45 via-[#111827]/90 to-[#050505] p-6 backdrop-blur-md sm:p-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#6366F1]/25 text-[#818CF8]">
                    <Coffee className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Support WOLF X</h3>
                    <p className="text-xs text-[#9CA3AF]">
                      Fuel open-source builds &amp; AI experiments
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#E5E7EB]">
                  Enjoying my work, open-source tools, or engineering content? You can support future builds with a coffee.
                </p>

                <a
                  href={profile.socialLinks.buyMeACoffee}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#6366F1] px-5 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(99,102,241,0.35)] transition-all hover:bg-[#818CF8]"
                >
                  <Coffee className="h-4 w-4" aria-hidden="true" />
                  Buy Me a Coffee
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
