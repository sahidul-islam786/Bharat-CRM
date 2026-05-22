"use client"

import { Phone, MessageCircle, Clock, Zap, CheckCircle, BellOff } from "lucide-react"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

interface Followup {
  id: string; leadId: string; leadName: string; company: string
  type: string; message: string; dueDate: string; dueTime: string
  status: string; priority: string; assignedTo: string; aiTip: string
}

const priorityColors: Record<string, string> = {
  high: "#F04E55", medium: "#F5BE5E", low: "#00B69B",
}

export default function FollowupCard({
  followup,
  onComplete,
}: {
  followup: Followup
  isCompleted?: boolean
  onComplete?: () => void
}) {
  const isCall = followup.type === "Call"

  return (
    <div className={cn(
      "bg-white rounded-xl border p-3 lg:p-4",
      followup.priority === "high" ? "border-l-4 border-l-danger border-border" : "border-border"
    )}>
      {/* Header */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full inline-block flex-shrink-0"
              style={{ background: priorityColors[followup.priority] }} />
            <h3 className="font-semibold text-sm text-text-primary truncate">{followup.leadName}</h3>
          </div>
          <p className="text-xs text-text-secondary ml-4 truncate">{followup.company}</p>
        </div>
        <div className="flex flex-col items-end gap-1 flex-shrink-0">
          <span className={cn(
            "text-[11px] font-medium px-2 py-0.5 rounded-full whitespace-nowrap",
            isCall ? "bg-success/10 text-success" : "bg-[#25D366]/10 text-[#25D366]"
          )}>
            {isCall ? "📞 Call" : "💬 WhatsApp"}
          </span>
          <div className="flex items-center gap-1 text-[11px] text-text-placeholder">
            <Clock className="w-3 h-3" />
            <span>{followup.dueTime}</span>
          </div>
        </div>
      </div>

      {/* Message */}
      <p className="text-xs text-text-secondary bg-page-bg rounded-md px-2.5 py-2 mb-2.5 line-clamp-2">
        {followup.message}
      </p>

      {/* AI Tip */}
      <div className="flex items-start gap-2 bg-ai-purple/5 rounded-md px-2.5 py-2 mb-3">
        <Zap className="w-3 h-3 text-ai-purple flex-shrink-0 mt-0.5" fill="#7B61FF" />
        <p className="text-[11px] text-ai-purple leading-relaxed">{followup.aiTip}</p>
      </div>

      {/* Actions — full width buttons on mobile */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => toast.success(isCall ? `Calling ${followup.leadName}... 📞` : `WhatsApp khul raha hai! 💬`)}
          className="flex-1 flex items-center justify-center gap-1.5 text-xs font-semibold py-2 lg:py-1.5 rounded-lg bg-brand-orange text-white active:opacity-90 transition-colors"
        >
          {isCall ? <Phone className="w-3.5 h-3.5" /> : <MessageCircle className="w-3.5 h-3.5" />}
          {isCall ? "Call Now" : "Send WA"}
        </button>
        <button
          onClick={() => toast.success("Kal ke liye snoozed! ⏰")}
          className="flex items-center gap-1 text-xs text-text-secondary py-2 lg:py-1.5 px-2.5 rounded-lg bg-page-bg border border-border active:bg-gray-100"
        >
          <BellOff className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Snooze</span>
        </button>
        <button
          onClick={() => { onComplete?.(); toast.success("Follow-up complete! Bahut badhiya! ✅") }}
          className="flex items-center gap-1 text-xs text-success py-2 lg:py-1.5 px-2.5 rounded-lg bg-success/5 border border-border active:bg-success/10"
        >
          <CheckCircle className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Done</span>
        </button>
      </div>
    </div>
  )
}
