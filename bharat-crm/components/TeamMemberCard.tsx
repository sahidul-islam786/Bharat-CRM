"use client"

import { Phone, Mail, Trophy, TrendingUp } from "lucide-react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface TeamMember {
  id: string
  name: string
  role: string
  phone: string
  email: string
  avatar: string
  city: string
  status: string
  leadsAssigned: number
  callsToday: number
  dealsWon: number
  pointsThisWeek: number
}

interface TeamMemberCardProps {
  member: TeamMember
  rank?: number
}

const roleLabels: Record<string, string> = {
  salesperson: "Sales Rep",
  manager: "Manager",
  accountant: "Accountant",
  owner: "Owner",
}

const roleColors: Record<string, { color: string; bg: string }> = {
  salesperson: { color: "#0085A1", bg: "#E0F4FF" },
  manager: { color: "#7B61FF", bg: "#EDE8FF" },
  accountant: { color: "#00B69B", bg: "#D4F5F0" },
  owner: { color: "#FF6B3D", bg: "#FFF0EC" },
}

const rankColors = ["#F5BE5E", "#99ACC2", "#CD7F32"]

export default function TeamMemberCard({ member, rank }: TeamMemberCardProps) {
  const roleStyle = roleColors[member.role] || roleColors.salesperson
  const maxLeads = 50

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.15 }}
      className="bg-white rounded-xl border border-border p-4"
    >
      <div className="flex items-start gap-3 mb-4">
        {/* Avatar with rank */}
        <div className="relative">
          <div className="w-12 h-12 rounded-full bg-dark-navy flex items-center justify-center text-white font-bold text-base">
            {member.avatar}
          </div>
          {rank && rank <= 3 && (
            <div
              className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
              style={{ background: rankColors[rank - 1] }}
            >
              {rank}
            </div>
          )}
          <span className={cn(
            "absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white",
            member.status === "active" ? "bg-success" : "bg-text-placeholder"
          )} />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-semibold text-text-primary text-sm">{member.name}</h3>
              <span
                className="inline-block text-xs font-medium px-1.5 py-0.5 rounded mt-0.5"
                style={{ background: roleStyle.bg, color: roleStyle.color }}
              >
                {roleLabels[member.role] || member.role}
              </span>
            </div>
            {rank && (
              <div className="flex items-center gap-1">
                <Trophy className="w-3.5 h-3.5" style={{ color: rankColors[Math.min(rank - 1, 2)] }} />
                <span className="text-xs font-bold text-text-secondary">{member.pointsThisWeek}pts</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Contact */}
      <div className="flex flex-col gap-1 mb-3">
        <div className="flex items-center gap-2 text-xs text-text-secondary">
          <Phone className="w-3 h-3 flex-shrink-0" />
          <span>{member.phone}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-text-secondary">
          <Mail className="w-3 h-3 flex-shrink-0" />
          <span className="truncate">{member.email}</span>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-3 gap-2 mb-3">
        {[
          { label: "Leads", value: member.leadsAssigned, color: "#0085A1" },
          { label: "Calls", value: member.callsToday, color: "#00B69B" },
          { label: "Won", value: member.dealsWon, color: "#FF6B3D" },
        ].map(stat => (
          <div key={stat.label} className="text-center bg-page-bg rounded-lg py-2">
            <p className="text-base font-bold font-lexend" style={{ color: stat.color }}>{stat.value}</p>
            <p className="text-[10px] text-text-placeholder">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Workload bar */}
      {member.leadsAssigned > 0 && (
        <div>
          <div className="flex items-center justify-between text-xs text-text-secondary mb-1">
            <div className="flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              <span>Workload</span>
            </div>
            <span>{Math.round((member.leadsAssigned / maxLeads) * 100)}%</span>
          </div>
          <div className="h-1.5 bg-page-bg rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${Math.min((member.leadsAssigned / maxLeads) * 100, 100)}%`,
                background: member.leadsAssigned > 35 ? "#F04E55" : member.leadsAssigned > 20 ? "#F5BE5E" : "#00B69B"
              }}
            />
          </div>
        </div>
      )}
    </motion.div>
  )
}
