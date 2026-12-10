import { ArrowUp } from 'lucide-react'
import type { Profile } from '../types/portfolio'
import { WolfLogo } from './WolfLogo'

interface FooterProps {
  profile: Profile
}

const CURRENT_YEAR = new Date().getFullYear()

export function Footer({ profile }: FooterProps) {
  return (
    <footer className="relative border-t border-[#1F2937] bg-[#050505] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
          <div className="flex items-center gap-3">
            <WolfLogo className="h-8 w-8" />
            <div>
              <p className="font-mono text-base font-bold tracking-wider text-white">
                {profile.brandName}
              </p>
              <p className="text-xs text-[#9CA3AF]">{profile.fullName}</p>
            </div>
          </div>

          <p className="font-mono text-xs tracking-[0.18em] text-[#818CF8] uppercase">
            {profile.footerMotto}
          </p>

          <div className="flex items-center gap-4">
            <p className="text-xs text-[#9CA3AF]">
              &copy; {CURRENT_YEAR} {profile.brandName}. Built with .NET 10 &amp; React 19.
            </p>
            <a
              href="#top"
              aria-label="Back to top"
              title="Back to top"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1F2937] bg-[#111827] text-[#9CA3AF] transition-all hover:-translate-y-0.5 hover:border-[#6366F1]/60 hover:text-white"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
