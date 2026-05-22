"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  Phone, MessageCircle, Mail, FileText, ArrowLeft,
  MapPin, Building2, Calendar, User, Tag, Zap,
  Edit2, XCircle, Check, ChevronRight, Clock, Package
} from "lucide-react"
import { toast } from "sonner"
import AppLayout from "@/components/AppLayout"
import StageTag from "@/components/StageTag"
import SourceBadge from "@/components/SourceBadge"
import AIScoreBadge from "@/components/AIScoreBadge"
import ActivityItem from "@/components/ActivityItem"
import { Button } from "@/components/ui/button"
import { leads, activities, products, lossReasons } from "@/lib/data"
import { formatIndianPriceFull, formatDate, getAIScoreColor } from "@/lib/utils"

const stageOrder = ["NEW", "CALLED", "WARM", "HOT", "WON"]

export default function LeadDetailPage() {
  const params = useParams()
  const router = useRouter()
  const lead = leads.find(l => l.id === params.id)
  const [currentStage, setCurrentStage] = useState(lead?.stage || "NEW")
  const [showLostDialog, setShowLostDialog] = useState(false)
  const [lossReason, setLossReason] = useState("")
  const [note, setNote] = useState("")

  if (!lead) {
    return (
      <AppLayout>
        <div className="text-center py-20">
          <p className="text-text-secondary">Lead not found</p>
          <Link href="/leads"><Button variant="outline" className="mt-4">Back to Leads</Button></Link>
        </div>
      </AppLayout>
    )
  }

  const leadActivities = activities.filter(a => a.leadId === lead.id)
  const recommendedProducts = products.slice(0, 4)
  const aiColor = getAIScoreColor(lead.aiScore)

  const handleStageChange = (stage: string) => {
    if (stage === "LOST") {
      setShowLostDialog(true)
    } else {
      setCurrentStage(stage)
      toast.success(`Stage update ho gaya: ${stage} 📊`)
    }
  }

  const handleMarkLost = () => {
    if (!lossReason) { toast.error("Loss reason select karein"); return }
    setCurrentStage("LOST")
    setShowLostDialog(false)
    toast.error(`Lead lost mark ho gaya. Koi baat nahi, agli baar! 💪`)
  }

  const handleAddNote = () => {
    if (!note) return
    toast.success("Note add ho gaya! 📝")
    setNote("")
  }

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Back */}
        <Link href="/leads" className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary mb-4 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Leads
        </Link>

        {/* Hero Section */}
        <div className="bg-white rounded-xl border border-border p-4 lg:p-5 mb-4">
          {/* Top row: avatar + info + value */}
          <div className="flex items-start gap-3 mb-4">
            <div className="w-11 h-11 lg:w-14 lg:h-14 rounded-xl bg-dark-navy flex items-center justify-center text-white font-bold text-sm lg:text-lg flex-shrink-0">
              {lead.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <h1 className="text-base lg:text-xl font-bold text-text-primary font-lexend leading-tight">{lead.name}</h1>
                {/* Value — mobile: inline right of name */}
                <p className="lg:hidden text-base font-bold text-brand-orange font-lexend flex-shrink-0">
                  {formatIndianPriceFull(lead.value)}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 mt-0.5">
                <div className="flex items-center gap-1 text-xs text-text-secondary">
                  <Building2 className="w-3 h-3" /><span className="truncate max-w-[120px]">{lead.company}</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-text-secondary">
                  <MapPin className="w-3 h-3" /><span>{lead.city}</span>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 mt-2">
                <StageTag stage={currentStage} />
                <SourceBadge source={lead.source} />
                <AIScoreBadge score={lead.aiScore} />
              </div>
            </div>
            {/* Value + CTA — desktop only */}
            <div className="hidden lg:block text-right flex-shrink-0">
              <p className="text-2xl font-bold text-text-primary font-lexend">
                {formatIndianPriceFull(lead.value)}
              </p>
              <p className="text-xs text-text-secondary mt-0.5">{lead.industry}</p>
              <Link href={`/invoices/new?leadId=${lead.id}`}>
                <Button variant="outline" size="sm" className="mt-2">
                  <FileText className="w-3.5 h-3.5" /> Create Invoice
                </Button>
              </Link>
            </div>
          </div>

          {/* Quick Action Bar — desktop: inside card | mobile: sticky at bottom */}
          <div className="hidden lg:flex items-center gap-2 pt-3 border-t border-border">
            <button onClick={() => toast.success(`Calling ${lead.name}... 📞`)}
              className="flex-1 flex items-center justify-center gap-2 py-2 bg-success text-white rounded-lg text-sm font-medium hover:bg-green-600 transition-colors">
              <Phone className="w-4 h-4" /> Call
            </button>
            <button onClick={() => toast.success("WhatsApp chat khul raha hai! 💬")}
              className="flex-1 flex items-center justify-center gap-2 py-2 bg-[#25D366] text-white rounded-lg text-sm font-medium hover:bg-green-500 transition-colors">
              <MessageCircle className="w-4 h-4" /> WhatsApp
            </button>
            <button onClick={() => toast.success("Email compose ho raha hai! 📧")}
              className="flex-1 flex items-center justify-center gap-2 py-2 bg-page-bg text-text-primary rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors border border-border">
              <Mail className="w-4 h-4" /> Email
            </button>
            <Link href={`/invoices/new?leadId=${lead.id}`} className="flex-1">
              <button className="w-full flex items-center justify-center gap-2 py-2 bg-page-bg text-text-primary rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors border border-border">
                <FileText className="w-4 h-4" /> Quote
              </button>
            </Link>
          </div>
        </div>

        {/* ── Mobile sticky action bar (bottom) ─────────── */}
        <div className="lg:hidden fixed bottom-16 left-0 right-0 bg-white border-t border-border px-4 py-2 flex gap-2 z-20">
          <button onClick={() => toast.success(`Calling ${lead.name}... 📞`)}
            className="flex-1 flex items-center justify-center gap-1 py-2.5 bg-success text-white rounded-lg text-xs font-semibold active:opacity-90">
            <Phone className="w-4 h-4" /> Call
          </button>
          <button onClick={() => toast.success("WhatsApp chat khul raha hai! 💬")}
            className="flex-1 flex items-center justify-center gap-1 py-2.5 bg-[#25D366] text-white rounded-lg text-xs font-semibold active:opacity-90">
            <MessageCircle className="w-4 h-4" /> WhatsApp
          </button>
          <button onClick={() => toast.success("Email compose ho raha hai! 📧")}
            className="flex-1 flex items-center justify-center gap-1 py-2.5 bg-blue-accent text-white rounded-lg text-xs font-semibold active:opacity-90">
            <Mail className="w-4 h-4" /> Email
          </button>
          <Link href={`/invoices/new?leadId=${lead.id}`} className="flex-1">
            <button className="w-full flex items-center justify-center gap-1 py-2.5 bg-brand-orange text-white rounded-lg text-xs font-semibold active:opacity-90">
              <FileText className="w-4 h-4" /> Quote
            </button>
          </Link>
        </div>

        {/* Stage Progress */}
        <div className="bg-white rounded-xl border border-border p-4 lg:p-5 mb-4">
          <h3 className="font-semibold text-text-primary mb-3 font-lexend text-sm lg:text-base">Lead Stage</h3>
          <div className="flex items-center gap-0 overflow-x-auto scroll-x-hide pb-1">
            {stageOrder.map((stage, i) => {
              const stageIndex = stageOrder.indexOf(currentStage)
              const isActive = stage === currentStage
              const isPast = stageOrder.indexOf(stage) < stageIndex
              const isClickable = stage !== "LOST"
              return (
                <div key={stage} className="flex items-center">
                  <button
                    onClick={() => isClickable && handleStageChange(stage)}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                      isActive ? "bg-brand-orange text-white" :
                      isPast ? "bg-success/10 text-success" :
                      "bg-page-bg text-text-placeholder hover:bg-gray-100"
                    }`}
                  >
                    {isPast && <Check className="w-3 h-3" />}
                    {stage}
                  </button>
                  {i < stageOrder.length - 1 && (
                    <ChevronRight className="w-3 h-3 text-text-placeholder mx-0.5 flex-shrink-0" />
                  )}
                </div>
              )
            })}
            <ChevronRight className="w-3 h-3 text-text-placeholder mx-0.5 flex-shrink-0" />
            <button
              onClick={() => handleStageChange("LOST")}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                currentStage === "LOST" ? "bg-danger text-white" : "bg-page-bg text-danger hover:bg-danger/10"
              }`}
            >
              <XCircle className="w-3 h-3" />
              LOST
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Left Column — shows second on mobile (details + activity) */}
          <div className="lg:col-span-2 space-y-4 order-2 lg:order-1">
            {/* Lead Details */}
            <div className="bg-white rounded-xl border border-border p-4 lg:p-5">
              <h3 className="font-semibold text-text-primary mb-3 font-lexend">Lead Details</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Phone, label: "Phone", value: lead.phone },
                  { icon: Mail, label: "Email", value: lead.email },
                  { icon: Building2, label: "Company", value: lead.company },
                  { icon: MapPin, label: "Location", value: `${lead.city}, ${lead.state}` },
                  { icon: Tag, label: "Industry", value: lead.industry },
                  { icon: User, label: "Assigned To", value: lead.assignedName },
                  { icon: Calendar, label: "Created", value: formatDate(lead.createdAt) },
                  { icon: Clock, label: "Last Contact", value: lead.lastContacted ? formatDate(lead.lastContacted) : "Not contacted" },
                ].map(item => (
                  <div key={item.label} className="flex items-start gap-2">
                    <item.icon className="w-3.5 h-3.5 text-text-placeholder flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[11px] text-text-placeholder">{item.label}</p>
                      <p className="text-sm text-text-primary font-medium">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t border-border">
                <p className="text-xs text-text-placeholder mb-1">Requirement</p>
                <p className="text-sm text-text-primary">{lead.requirement}</p>
              </div>

              {lead.notes && (
                <div className="mt-3 p-3 bg-warning/10 rounded-lg border border-warning/20">
                  <p className="text-xs text-text-secondary">{lead.notes}</p>
                </div>
              )}

              {lead.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {lead.tags.map(tag => (
                    <span key={tag} className="text-xs bg-ai-purple/10 text-ai-purple px-2 py-0.5 rounded-full font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Activity Timeline */}
            <div className="bg-white rounded-xl border border-border p-5">
              <h3 className="font-semibold text-text-primary mb-4 font-lexend">Activity Timeline</h3>
              {leadActivities.length === 0 ? (
                <p className="text-sm text-text-placeholder text-center py-4">Abhi koi activity nahi</p>
              ) : (
                <div>
                  {leadActivities.map((activity, i) => (
                    <ActivityItem
                      key={activity.id}
                      activity={activity}
                      isLast={i === leadActivities.length - 1}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column — shows first on mobile (AI + products) */}
          <div className="space-y-4 order-1 lg:order-2">
            {/* AI Suggestion */}
            <div className="bg-ai-purple/5 border border-ai-purple/20 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-4 h-4 text-ai-purple" fill="#7B61FF" />
                <span className="text-sm font-semibold text-ai-purple">AI Suggestion</span>
              </div>
              <div className="flex items-center gap-2 mb-3">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg"
                  style={{ background: `linear-gradient(135deg, ${aiColor}60, ${aiColor})` }}
                >
                  {lead.aiScore}
                </div>
                <div>
                  <p className="text-xs text-text-secondary">AI Score</p>
                  <p className="text-sm font-semibold" style={{ color: aiColor }}>
                    {lead.aiScore >= 80 ? "High Potential! 🔥" : lead.aiScore >= 60 ? "Moderate Interest" : "Low Interest"}
                  </p>
                </div>
              </div>
              <p className="text-xs text-text-secondary leading-relaxed">
                {lead.aiScore >= 80
                  ? "Yeh lead bahut promising hai! Aaj hi follow-up karein aur deal close karne ki koshish karein."
                  : lead.aiScore >= 60
                  ? "Thoda push karne ki zaroorat hai. Competitive pricing offer karein."
                  : "Lead abhi mature nahi hai. Gentle follow-up karein aur value proposition strong karein."
                }
              </p>
            </div>

            {/* Recommended Products */}
            <div className="bg-white rounded-xl border border-border p-4">
              <h3 className="font-semibold text-text-primary mb-3 font-lexend text-sm">Recommended Products</h3>
              <div className="space-y-2">
                {recommendedProducts.map(product => (
                  <div key={product.id} className="flex items-center justify-between p-2 bg-page-bg rounded-lg">
                    <div className="flex items-center gap-2">
                      <Package className="w-3.5 h-3.5 text-text-placeholder" />
                      <div>
                        <p className="text-xs font-medium text-text-primary">{product.name}</p>
                        <p className="text-[10px] text-text-secondary">{product.category}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-brand-orange">₹{product.price}</p>
                      <p className="text-[10px] text-text-placeholder">/{product.unit}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Next Followup */}
            {lead.nextFollowup && (
              <div className="bg-warning/10 border border-warning/20 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-1">
                  <Calendar className="w-4 h-4 text-warning" />
                  <span className="text-sm font-semibold text-text-primary">Next Follow-up</span>
                </div>
                <p className="text-sm font-bold text-warning">{formatDate(lead.nextFollowup)}</p>
              </div>
            )}
          </div>
        </div>

        {/* Add Note Sticky Bottom */}
        <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-border p-4 mt-6 -mx-6 px-6">
          <div className="max-w-4xl mx-auto flex items-center gap-3">
            <input
              type="text"
              value={note}
              onChange={e => setNote(e.target.value)}
              placeholder="Note likho ya follow-up add karo..."
              className="flex-1 border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange"
              onKeyDown={e => e.key === "Enter" && handleAddNote()}
            />
            <Button onClick={handleAddNote} disabled={!note}>
              Add Note
            </Button>
          </div>
        </div>

        {/* Mark Lost Dialog */}
        <AnimatePresence>
          {showLostDialog && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-white rounded-2xl p-6 w-full max-w-sm"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-danger/10 flex items-center justify-center">
                    <XCircle className="w-5 h-5 text-danger" />
                  </div>
                  <div>
                    <h3 className="font-bold text-text-primary">Mark as Lost</h3>
                    <p className="text-xs text-text-secondary">Loss reason batao</p>
                  </div>
                </div>
                <div className="space-y-2 mb-4">
                  {lossReasons.map(reason => (
                    <button
                      key={reason}
                      onClick={() => setLossReason(reason)}
                      className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-colors ${
                        lossReason === reason ? "bg-danger/10 text-danger border border-danger/30" : "bg-page-bg text-text-primary hover:bg-gray-100"
                      }`}
                    >
                      {lossReason === reason ? "✓ " : ""}{reason}
                    </button>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1" onClick={() => setShowLostDialog(false)}>Cancel</Button>
                  <Button variant="destructive" className="flex-1" onClick={handleMarkLost}>Mark Lost</Button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </AppLayout>
  )
}
