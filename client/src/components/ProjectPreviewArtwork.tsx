interface ProjectPreviewArtworkProps {
  category: string
  title: string
}

export function ProjectPreviewArtwork({
  category,
  title,
}: ProjectPreviewArtworkProps) {
  const normalized = category.toLowerCase()

  return (
    <div className="relative h-40 w-full overflow-hidden rounded-xl border border-[#1F2937] bg-[#050505]">
      {/* Subtle Grid & Ambient Gradient */}
      <div
        className="wolf-cyber-grid absolute inset-0 opacity-60 transition-transform duration-500 ease-out group-hover:scale-105"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-12 right-0 h-36 w-48 rounded-full bg-[#6366F1]/20 blur-2xl transition-opacity duration-300 group-hover:opacity-90"
        aria-hidden="true"
      />

      {/* Category-Specific Vector Architectural Preview */}
      <div className="relative flex h-full w-full items-center justify-center p-4 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
        {normalized.includes('ai') || normalized.includes('ml') ? (
          <svg
            viewBox="0 0 320 120"
            className="h-full w-full max-w-[290px]"
            fill="none"
            aria-hidden="true"
          >
            <rect x="14" y="18" width="76" height="84" rx="8" fill="#111827" stroke="#1F2937" />
            <rect x="24" y="30" width="44" height="6" rx="3" fill="#6366F1" fillOpacity="0.8" />
            <rect x="24" y="44" width="56" height="4" rx="2" fill="#312E81" />
            <rect x="24" y="54" width="48" height="4" rx="2" fill="#1F2937" />
            <rect x="24" y="64" width="52" height="4" rx="2" fill="#1F2937" />
            <rect x="24" y="78" width="38" height="12" rx="4" fill="#312E81" stroke="#6366F1" strokeWidth="0.8" />

            <path d="M92 60H126" stroke="#6366F1" strokeWidth="1.5" strokeDasharray="3 3" />
            <circle cx="160" cy="60" r="24" fill="#111827" stroke="#6366F1" strokeWidth="1.5" />
            <circle cx="160" cy="60" r="11" fill="#312E81" stroke="#818CF8" />
            <path d="M186 60H220" stroke="#818CF8" strokeWidth="1.5" strokeDasharray="3 3" />

            <rect x="222" y="24" width="84" height="72" rx="8" fill="#111827" stroke="#1F2937" />
            <rect x="234" y="38" width="60" height="8" rx="4" fill="#312E81" />
            <rect x="234" y="38" width="46" height="8" rx="4" fill="#6366F1" />
            <rect x="234" y="56" width="60" height="8" rx="4" fill="#1F2937" />
            <rect x="234" y="56" width="38" height="8" rx="4" fill="#818CF8" />
            <rect x="234" y="74" width="60" height="8" rx="4" fill="#1F2937" />
            <rect x="234" y="74" width="52" height="8" rx="4" fill="#6366F1" fillOpacity="0.7" />
          </svg>
        ) : normalized.includes('micro') ? (
          <svg
            viewBox="0 0 320 120"
            className="h-full w-full max-w-[290px]"
            fill="none"
            aria-hidden="true"
          >
            <rect x="122" y="12" width="76" height="28" rx="6" fill="#111827" stroke="#6366F1" />
            <circle cx="136" cy="26" r="4" fill="#818CF8" />
            <rect x="146" y="23" width="38" height="6" rx="3" fill="#E5E7EB" fillOpacity="0.85" />

            <path d="M160 40V56M160 56H62V74M160 56V74M160 56H258V74" stroke="#6366F1" strokeOpacity="0.7" strokeWidth="1.5" />

            <rect x="22" y="74" width="80" height="32" rx="7" fill="#111827" stroke="#1F2937" />
            <rect x="34" y="84" width="40" height="5" rx="2.5" fill="#818CF8" />
            <rect x="34" y="94" width="56" height="4" rx="2" fill="#312E81" />

            <rect x="120" y="74" width="80" height="32" rx="7" fill="#111827" stroke="#6366F1" strokeOpacity="0.6" />
            <rect x="132" y="84" width="46" height="5" rx="2.5" fill="#6366F1" />
            <rect x="132" y="94" width="56" height="4" rx="2" fill="#312E81" />

            <rect x="218" y="74" width="80" height="32" rx="7" fill="#111827" stroke="#1F2937" />
            <rect x="230" y="84" width="42" height="5" rx="2.5" fill="#818CF8" />
            <rect x="230" y="94" width="56" height="4" rx="2" fill="#312E81" />
          </svg>
        ) : normalized.includes('enterprise') ? (
          <svg
            viewBox="0 0 320 120"
            className="h-full w-full max-w-[290px]"
            fill="none"
            aria-hidden="true"
          >
            <rect x="18" y="14" width="284" height="92" rx="9" fill="#111827" stroke="#1F2937" />
            <rect x="18" y="14" width="64" height="92" rx="9" fill="#050505" stroke="#1F2937" />
            <rect x="30" y="28" width="38" height="6" rx="3" fill="#6366F1" />
            <rect x="30" y="44" width="34" height="4" rx="2" fill="#312E81" />
            <rect x="30" y="56" width="40" height="4" rx="2" fill="#1F2937" />
            <rect x="30" y="68" width="32" height="4" rx="2" fill="#1F2937" />

            <rect x="96" y="26" width="60" height="28" rx="6" fill="#050505" stroke="#1F2937" />
            <rect x="104" y="34" width="28" height="5" rx="2.5" fill="#818CF8" />
            <rect x="104" y="43" width="40" height="4" rx="2" fill="#312E81" />

            <rect x="164" y="26" width="60" height="28" rx="6" fill="#050505" stroke="#6366F1" strokeOpacity="0.5" />
            <rect x="172" y="34" width="32" height="5" rx="2.5" fill="#6366F1" />
            <rect x="172" y="43" width="42" height="4" rx="2" fill="#312E81" />

            <rect x="232" y="26" width="56" height="28" rx="6" fill="#050505" stroke="#1F2937" />
            <rect x="240" y="34" width="26" height="5" rx="2.5" fill="#818CF8" />
            <rect x="240" y="43" width="36" height="4" rx="2" fill="#312E81" />

            <rect x="96" y="64" width="192" height="30" rx="6" fill="#050505" stroke="#1F2937" />
            <rect x="108" y="75" width="110" height="5" rx="2.5" fill="#312E81" />
            <rect x="234" y="73" width="42" height="10" rx="4" fill="#6366F1" fillOpacity="0.8" />
          </svg>
        ) : (
          <svg
            viewBox="0 0 320 120"
            className="h-full w-full max-w-[290px]"
            fill="none"
            aria-hidden="true"
          >
            <rect x="20" y="14" width="280" height="92" rx="10" fill="#111827" stroke="#1F2937" />
            <circle cx="36" cy="27" r="3" fill="#6366F1" />
            <circle cx="48" cy="27" r="3" fill="#818CF8" fillOpacity="0.6" />
            <circle cx="60" cy="27" r="3" fill="#312E81" />
            <line x1="20" y1="38" x2="300" y2="38" stroke="#1F2937" />
            <rect x="36" y="50" width="118" height="9" rx="4.5" fill="#FFFFFF" fillOpacity="0.88" />
            <rect x="36" y="66" width="160" height="5" rx="2.5" fill="#9CA3AF" fillOpacity="0.45" />
            <rect x="36" y="78" width="64" height="16" rx="5" fill="#6366F1" />
            <rect x="108" y="78" width="64" height="16" rx="5" fill="#050505" stroke="#1F2937" />
            <rect x="214" y="48" width="70" height="46" rx="8" fill="#050505" stroke="#6366F1" strokeOpacity="0.55" />
            <path d="M228 76L242 62L254 71L270 57" stroke="#818CF8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>

      {/* Subtle Label Overlay */}
      <div className="pointer-events-none absolute right-3 bottom-2.5 rounded-md border border-[#1F2937] bg-[#050505]/90 px-2 py-0.5 font-mono text-[10px] text-[#9CA3AF]">
        {title}
      </div>
    </div>
  )
}
