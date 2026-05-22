import { getSourceEmoji } from "@/lib/utils"

interface SourceBadgeProps {
  source: string
}

export default function SourceBadge({ source }: SourceBadgeProps) {
  return (
    <span className="source-tag inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium">
      <span>{getSourceEmoji(source)}</span>
      <span>{source}</span>
    </span>
  )
}
