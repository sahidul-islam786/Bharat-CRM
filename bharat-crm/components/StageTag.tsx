import { getStageBg, getStageColor } from "@/lib/utils"

interface StageTagProps {
  stage: string
  size?: "sm" | "md"
}

const stageLabels: Record<string, string> = {
  NEW: "New",
  CALLED: "Called",
  WARM: "Warm",
  HOT: "Hot 🔥",
  WON: "Won ✅",
  LOST: "Lost",
}

export default function StageTag({ stage, size = "md" }: StageTagProps) {
  return (
    <span
      className={`inline-flex items-center font-medium rounded-full ${size === "sm" ? "px-2 py-0.5 text-xs" : "px-2.5 py-1 text-xs"}`}
      style={{
        background: getStageBg(stage),
        color: getStageColor(stage),
      }}
    >
      {stageLabels[stage] || stage}
    </span>
  )
}
