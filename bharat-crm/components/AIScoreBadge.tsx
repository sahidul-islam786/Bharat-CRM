import { Zap } from "lucide-react"
import { getAIScoreColor } from "@/lib/utils"

interface AIScoreBadgeProps {
  score: number
}

export default function AIScoreBadge({ score }: AIScoreBadgeProps) {
  const color = getAIScoreColor(score)
  return (
    <span
      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold"
      style={{ background: `${color}20`, color }}
    >
      <Zap className="w-3 h-3" fill={color} />
      {score}
    </span>
  )
}
