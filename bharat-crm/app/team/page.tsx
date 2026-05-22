"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, Trophy, Medal, X } from "lucide-react"
import { toast } from "sonner"
import AppLayout from "@/components/AppLayout"
import PageHeader from "@/components/PageHeader"
import TeamMemberCard from "@/components/TeamMemberCard"
import { Button } from "@/components/ui/button"
import { teamMembers, currentUser } from "@/lib/data"

const roles = ["salesperson", "manager", "accountant", "admin"]

export default function TeamPage() {
  const [showInviteDialog, setShowInviteDialog] = useState(false)
  const [inviteName, setInviteName] = useState("")
  const [inviteEmail, setInviteEmail] = useState("")
  const [inviteRole, setInviteRole] = useState("salesperson")

  const sortedByPoints = [...teamMembers]
    .filter(m => m.status === "active")
    .sort((a, b) => b.pointsThisWeek - a.pointsThisWeek)

  const handleInvite = () => {
    if (!inviteName || !inviteEmail) {
      toast.error("Naam aur email daalein!")
      return
    }
    toast.success(`Invite bheji gayi ${inviteName} ko! 📧`)
    setShowInviteDialog(false)
    setInviteName("")
    setInviteEmail("")
  }

  const medalColors = ["#FFD700", "#C0C0C0", "#CD7F32"]
  const medalIcons = ["🥇", "🥈", "🥉"]

  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto">
        <PageHeader
          title="Team & Performance"
          subtitle={`${teamMembers.length} team members`}
          actions={
            <Button onClick={() => setShowInviteDialog(true)}>
              <Plus className="w-4 h-4" />
              Invite Member
            </Button>
          }
        />

        {/* Weekly Leaderboard */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-[#1E2E3D] to-[#2A4060] rounded-xl p-5 mb-6 text-white"
        >
          <div className="flex items-center gap-2 mb-5">
            <Trophy className="w-5 h-5 text-[#FFD700]" />
            <h2 className="font-lexend font-bold text-lg">This Week&apos;s Champions</h2>
            <span className="text-white/40 text-sm ml-auto">Points earned this week</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {sortedByPoints.slice(0, 3).map((member, i) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className={`rounded-xl p-4 ${i === 0 ? "bg-white/15 ring-2 ring-[#FFD700]/40" : "bg-white/8"}`}
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">{medalIcons[i]}</span>
                  <div className="w-10 h-10 rounded-full bg-brand-orange flex items-center justify-center text-white font-bold text-sm">
                    {member.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-sm leading-tight">{member.name.split(" ")[0]}</p>
                    <p className="text-white/50 text-xs capitalize">{member.role}</p>
                  </div>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-bold" style={{ color: medalColors[i] }}>
                    {member.pointsThisWeek}
                  </span>
                  <span className="text-white/40 text-xs">pts</span>
                </div>
                <div className="mt-2 grid grid-cols-3 gap-2 text-center">
                  <div>
                    <p className="text-white/40 text-[10px]">Leads</p>
                    <p className="text-white font-semibold text-xs">{member.leadsAssigned}</p>
                  </div>
                  <div>
                    <p className="text-white/40 text-[10px]">Calls</p>
                    <p className="text-white font-semibold text-xs">{member.callsToday}</p>
                  </div>
                  <div>
                    <p className="text-white/40 text-[10px]">Won</p>
                    <p className="text-white font-semibold text-xs">{member.dealsWon}</p>
                  </div>
                </div>
                {i === 0 && (
                  <div className="mt-2 text-center">
                    <span className="text-[10px] bg-[#FFD700]/20 text-[#FFD700] px-2 py-0.5 rounded-full font-medium">
                      ⭐ Star Performer!
                    </span>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Team Cards */}
        <div className="space-y-3">
          <h2 className="font-lexend font-semibold text-text-primary text-base">All Team Members</h2>
          {teamMembers.map((member, i) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <TeamMemberCard member={member} />
            </motion.div>
          ))}
        </div>

        {/* Invite Dialog */}
        <AnimatePresence>
          {showInviteDialog && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
              onClick={() => setShowInviteDialog(false)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl"
                onClick={e => e.stopPropagation()}
              >
                <div className="flex items-center justify-between mb-5">
                  <h3 className="font-lexend font-bold text-lg text-text-primary">Team Member Invite Karein</h3>
                  <button onClick={() => setShowInviteDialog(false)}>
                    <X className="w-5 h-5 text-text-secondary" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-1.5">Naam *</label>
                    <input
                      type="text"
                      value={inviteName}
                      onChange={e => setInviteName(e.target.value)}
                      placeholder="Ravi Kumar"
                      className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-1.5">Email *</label>
                    <input
                      type="email"
                      value={inviteEmail}
                      onChange={e => setInviteEmail(e.target.value)}
                      placeholder="ravi@company.com"
                      className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-1.5">Role *</label>
                    <select
                      value={inviteRole}
                      onChange={e => setInviteRole(e.target.value)}
                      className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange"
                    >
                      {roles.map(r => (
                        <option key={r} value={r} className="capitalize">{r.charAt(0).toUpperCase() + r.slice(1)}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => setShowInviteDialog(false)}
                  >
                    Cancel
                  </Button>
                  <Button className="flex-1" onClick={handleInvite}>
                    Invite Bhejo
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AppLayout>
  )
}
