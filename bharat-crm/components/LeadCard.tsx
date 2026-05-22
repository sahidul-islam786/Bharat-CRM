"use client"

import Link from "next/link"
import { Phone, MessageCircle, FileText, MapPin, Building2, Calendar, User } from "lucide-react"
import { motion } from "framer-motion"
import { toast } from "sonner"
import StageTag from "./StageTag"
import SourceBadge from "./SourceBadge"
import AIScoreBadge from "./AIScoreBadge"
import { formatIndianPrice, formatDate } from "@/lib/utils"

interface Lead {
  id: string
  name: string
  phone: string
  email: string
  company: string
  city: string
  state: string
  stage: string
  source: string
  assignedName: string
  industry: string
  requirement: string
  value: number
  tags: string[]
  aiScore: number
  lastContacted: string | null
  nextFollowup: string | null
}

export default function LeadCard({ lead }: { lead: Lead }) {
  return (
    <motion.div
      whileHover={{ y: -2, boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}
      transition={{ duration: 0.15 }}
      className="bg-white rounded-xl border border-border group relative flex flex-col"
    >
      <Link href={`/leads/${lead.id}`} className="block p-4 flex-1">
        {/* Header */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-dark-navy/10 flex items-center justify-center text-dark-navy font-bold text-sm flex-shrink-0">
              {lead.name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2)}
            </div>
            <div>
              <h3 className="font-semibold text-text-primary text-sm leading-tight">{lead.name}</h3>
              <div className="flex items-center gap-1 text-xs text-text-secondary mt-0.5">
                <Building2 className="w-3 h-3" />
                <span className="line-clamp-1">{lead.company}</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1 flex-shrink-0">
            <AIScoreBadge score={lead.aiScore} />
            <StageTag stage={lead.stage} size="sm" />
          </div>
        </div>

        {/* Requirement */}
        <p className="text-xs text-text-secondary line-clamp-2 mb-3 bg-page-bg rounded-md px-2.5 py-1.5">
          {lead.requirement}
        </p>

        {/* Meta chips */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          <SourceBadge source={lead.source} />
          <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-page-bg rounded-full text-xs text-text-secondary">
            <MapPin className="w-3 h-3" />
            {lead.city}
          </span>
          <span className="inline-flex items-center px-2 py-0.5 bg-page-bg rounded-full text-xs text-text-secondary">
            {lead.industry}
          </span>
        </div>

        {/* Value + Assignment */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-base font-bold text-text-primary font-lexend">{formatIndianPrice(lead.value)}</p>
            <div className="flex items-center gap-1 text-[11px] text-text-placeholder mt-0.5">
              <User className="w-3 h-3" />
              <span>{lead.assignedName}</span>
            </div>
          </div>
          <div className="text-right">
            {lead.nextFollowup && (
              <div className="flex items-center gap-1 text-[11px] text-warning">
                <Calendar className="w-3 h-3" />
                <span>{formatDate(lead.nextFollowup)}</span>
              </div>
            )}
            {!lead.lastContacted && (
              <span className="text-[11px] text-danger">Not contacted</span>
            )}
          </div>
        </div>

        {/* Tags */}
        {lead.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2 pt-2 border-t border-border/50">
            {lead.tags.map(tag => (
              <span key={tag} className="text-[10px] bg-ai-purple/10 text-ai-purple px-1.5 py-0.5 rounded font-medium">
                {tag}
              </span>
            ))}
          </div>
        )}
      </Link>

      {/* ── Quick actions ──────────────────────────────────── */}
      {/* Desktop: show on hover | Mobile: always visible */}
      <div className="border-t border-border/50 flex items-center divide-x divide-border/50 lg:hidden">
        <button
          onClick={() => toast.success(`Calling ${lead.name}... 📞`)}
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-semibold text-success active:bg-success/10 transition-colors"
        >
          <Phone className="w-3.5 h-3.5" /> Call
        </button>
        <button
          onClick={() => toast.success("WhatsApp chat khul raha hai! 💬")}
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-semibold text-[#25D366] active:bg-green-50 transition-colors"
        >
          <MessageCircle className="w-3.5 h-3.5" /> WA
        </button>
        <Link href={`/invoices/new?leadId=${lead.id}`} className="flex-1">
          <button className="w-full flex items-center justify-center gap-1.5 py-2.5 text-xs font-semibold text-blue-accent active:bg-blue-50 transition-colors">
            <FileText className="w-3.5 h-3.5" /> Quote
          </button>
        </Link>
      </div>

      {/* Desktop hover actions */}
      <div className="absolute bottom-4 right-4 hidden group-hover:flex lg:flex items-center gap-1.5 bg-white shadow-lg rounded-lg px-2 py-1.5 border border-border z-10 pointer-events-none group-hover:pointer-events-auto">
        <button
          onClick={(e) => { e.preventDefault(); toast.success(`Calling ${lead.name}...`) }}
          className="flex items-center gap-1 text-xs text-success font-medium hover:bg-success/10 px-2 py-1 rounded transition-colors"
        >
          <Phone className="w-3.5 h-3.5" /> Call
        </button>
        <button
          onClick={(e) => { e.preventDefault(); toast.success("WhatsApp chat khul raha hai! 💬") }}
          className="flex items-center gap-1 text-xs text-[#25D366] font-medium hover:bg-green-50 px-2 py-1 rounded transition-colors"
        >
          <MessageCircle className="w-3.5 h-3.5" /> WA
        </button>
        <button
          onClick={(e) => { e.preventDefault(); toast.success("Quote draft ho raha hai! 📄") }}
          className="flex items-center gap-1 text-xs text-blue-accent font-medium hover:bg-blue-50 px-2 py-1 rounded transition-colors"
        >
          <FileText className="w-3.5 h-3.5" /> Quote
        </button>
      </div>
    </motion.div>
  )
}
