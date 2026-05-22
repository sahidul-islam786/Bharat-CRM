import { Button } from "./ui/button"
import { type LucideIcon } from "lucide-react"

interface EmptyStateProps {
  icon: LucideIcon
  titleHindi: string
  titleEnglish: string
  description?: string
  actionLabel?: string
  onAction?: () => void
}

export default function EmptyState({
  icon: Icon,
  titleHindi,
  titleEnglish,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-20 h-20 rounded-2xl bg-page-bg flex items-center justify-center mb-4">
        <Icon className="w-10 h-10 text-text-placeholder" />
      </div>
      <p className="text-lg font-semibold text-text-primary font-hind mb-1">{titleHindi}</p>
      <p className="text-sm text-text-secondary mb-2">{titleEnglish}</p>
      {description && <p className="text-xs text-text-placeholder max-w-xs mb-6">{description}</p>}
      {actionLabel && onAction && (
        <Button onClick={onAction} className="mt-2">
          {actionLabel}
        </Button>
      )}
    </div>
  )
}
