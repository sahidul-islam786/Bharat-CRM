import { Phone, MessageCircle, FileText, StickyNote, Mail } from "lucide-react"
import { getRelativeTime } from "@/lib/utils"

interface Activity {
  id: string
  leadId: string
  type: string
  description: string
  timestamp: string
  userId: string
  userName: string
  duration?: string
}

interface ActivityItemProps {
  activity: Activity
  isLast?: boolean
}

const typeConfig: Record<string, { icon: typeof Phone; color: string; bg: string; label: string }> = {
  call: { icon: Phone, color: "#00B69B", bg: "#D4F5F0", label: "Call" },
  whatsapp: { icon: MessageCircle, color: "#25D366", bg: "#DCF8C6", label: "WhatsApp" },
  invoice: { icon: FileText, color: "#0085A1", bg: "#E0F4FF", label: "Invoice" },
  note: { icon: StickyNote, color: "#F5BE5E", bg: "#FFF5D6", label: "Note" },
  email: { icon: Mail, color: "#7B61FF", bg: "#EDE8FF", label: "Email" },
}

export default function ActivityItem({ activity, isLast = false }: ActivityItemProps) {
  const config = typeConfig[activity.type] || typeConfig.note
  const Icon = config.icon

  return (
    <div className="flex gap-3">
      <div className="flex flex-col items-center">
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
          style={{ background: config.bg }}
        >
          <Icon className="w-4 h-4" style={{ color: config.color }} />
        </div>
        {!isLast && <div className="w-0.5 bg-border flex-1 mt-1" style={{ minHeight: "20px" }} />}
      </div>
      <div className="pb-4 flex-1 min-w-0">
        <p className="text-sm text-text-primary leading-snug">{activity.description}</p>
        {activity.duration && (
          <span className="inline-block text-xs text-text-secondary bg-page-bg px-2 py-0.5 rounded mt-1">
            Duration: {activity.duration}
          </span>
        )}
        <div className="flex items-center gap-2 mt-1">
          <span className="text-xs text-text-placeholder">{activity.userName}</span>
          <span className="text-xs text-text-placeholder">·</span>
          <span className="text-xs text-text-placeholder">{getRelativeTime(activity.timestamp)}</span>
        </div>
      </div>
    </div>
  )
}
