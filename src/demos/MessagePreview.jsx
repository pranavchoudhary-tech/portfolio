import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import Button from '../components/Button.jsx'

// The demo businesses are made up, so instead of opening WhatsApp this shows the message
// that would be sent. Native <dialog> handles focus and Escape.
export default function MessagePreview({ open, onClose, title, business, message }) {
  const dialogRef = useRef(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  async function copy() {
    try {
      await navigator.clipboard.writeText(message)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      // clicking the backdrop closes it
      onClick={(e) => e.target === dialogRef.current && onClose()}
      aria-labelledby="preview-title"
      className="m-auto w-[min(92vw,30rem)] max-h-[90vh] rounded-3xl border-2 border-ink bg-paper p-0 text-ink"
    >
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-brand-dark">Demo · WhatsApp preview</p>
            <h2 id="preview-title" className="mt-1 text-2xl font-bold">
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid size-11 shrink-0 place-items-center rounded-full border-2 border-ink hover:bg-blush"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="mt-5 overflow-hidden rounded-2xl border-2 border-ink">
          <p className="bg-[#075e54] px-4 py-2.5 font-semibold text-white">{business}</p>
          <div className="bg-[#efe7de] p-4">
            <p className="ml-auto w-fit max-w-[90%] rounded-2xl rounded-tr-sm bg-[#d9fdd3] px-4 py-3 text-[15px] whitespace-pre-wrap shadow-sm">
              {message}
            </p>
          </div>
        </div>

        <p className="mt-4 text-muted">
          On a real website, this button opens WhatsApp with this message ready to send to the business. {business} is
          fictional, so nothing is sent.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <Button onClick={copy}>{copied ? 'Copied' : 'Copy message'}</Button>
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </dialog>
  )
}
