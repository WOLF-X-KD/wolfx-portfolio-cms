import { AlertTriangle, X } from 'lucide-react'
import { useEffect, useId, useRef } from 'react'

interface ConfirmDeleteDialogProps {
  open: boolean
  title: string
  description: string
  isDeleting?: boolean
  onCancel: () => void
  onConfirm: () => void
}

export function ConfirmDeleteDialog({
  open,
  title,
  description,
  isDeleting = false,
  onCancel,
  onConfirm,
}: ConfirmDeleteDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) {
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby={titleId}
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = ''
        onCancel()
      }}
      className="w-[calc(100%-2rem)] max-w-md rounded-2xl border border-[#1F2937] bg-[#111827] p-6 text-[#E5E7EB] shadow-2xl"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-500/15 text-red-400">
            <AlertTriangle className="h-5 w-5" aria-hidden="true" />
          </div>
          <h1 id={titleId} className="text-lg font-bold text-white">
            {title}
          </h1>
        </div>
        <button
          type="button"
          onClick={onCancel}
          aria-label="Close confirmation dialog"
          className="rounded-lg p-1.5 text-[#9CA3AF] hover:bg-white/5 hover:text-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-[#9CA3AF]">{description}</p>

      <div className="mt-6 flex items-center justify-end gap-3">
        <button
          type="button"
          autoFocus
          onClick={onCancel}
          className="rounded-xl border border-[#1F2937] bg-[#050505] px-4 py-2 text-sm font-medium text-[#E5E7EB] hover:border-[#6366F1]/50 hover:text-white"
        >
          Cancel
        </button>
        <button
          type="button"
          disabled={isDeleting}
          onClick={onConfirm}
          className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-500 disabled:opacity-60"
        >
          {isDeleting ? 'Deleting...' : 'Delete'}
        </button>
      </div>
    </dialog>
  )
}
