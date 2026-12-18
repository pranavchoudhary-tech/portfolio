import { TriangleAlert } from 'lucide-react'

// Dev-only note for missing content. Renders nothing in production.
export default function Placeholder({ children, className = '' }) {
  if (!import.meta.env.DEV) return null
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-lg border-2 border-dashed border-amber-500 bg-amber-50 px-2.5 py-1 text-sm font-medium text-amber-900 ${className}`}
    >
      <TriangleAlert className="size-4 shrink-0" aria-hidden="true" />
      {children}
    </span>
  )
}
