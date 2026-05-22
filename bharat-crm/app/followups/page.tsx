"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import AppLayout from "@/components/AppLayout"
import PageHeader from "@/components/PageHeader"
import FollowupCard from "@/components/FollowupCard"
import { CheckCircle } from "lucide-react"
import { followups } from "@/lib/data"

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const DATES = [19, 20, 21, 22, 23, 24, 25]
const TODAY_IDX = 1

type Tab = "due" | "upcoming" | "completed"

export default function FollowupsPage() {
  const [selectedDay, setSelectedDay] = useState(TODAY_IDX)
  const [activeTab, setActiveTab] = useState<Tab>("due")
  const [completed, setCompleted] = useState<Set<string>>(new Set())

  const dueFollowups = followups.filter(f => f.status === "due" && !completed.has(f.id))
  const upcomingFollowups = followups.filter(f => f.status === "upcoming")
  const completedFollowups = followups.filter(f => completed.has(f.id))

  const dayFollowupCounts: Record<number, number> = {
    1: dueFollowups.length,
    2: upcomingFollowups.filter(f => f.dueDate === "2026-05-21").length,
    3: upcomingFollowups.filter(f => f.dueDate === "2026-05-22").length,
  }

  const displayList = activeTab === "due"
    ? dueFollowups
    : activeTab === "upcoming"
    ? upcomingFollowups
    : completedFollowups

  const handleComplete = (id: string) => {
    setCompleted(prev => { const next = new Set(prev); next.add(id); return next })
  }

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto">
        <PageHeader
          title="Follow-ups"
          subtitle={`${dueFollowups.length} due today`}
        />

        {/* Week Calendar */}
        <div className="bg-white rounded-xl border border-border p-4 mb-5">
          <div className="flex gap-1 overflow-x-auto pb-1">
            {DAYS.map((day, i) => {
              const count = dayFollowupCounts[i] || 0
              const isToday = i === TODAY_IDX
              const isSelected = i === selectedDay
              return (
                <button
                  key={day}
                  onClick={() => setSelectedDay(i)}
                  className={`flex-1 min-w-[44px] flex flex-col items-center gap-1 py-2.5 px-1 rounded-xl transition-all duration-150 ${
                    isSelected
                      ? "bg-brand-orange text-white"
                      : isToday
                      ? "bg-brand-orange/10 text-brand-orange"
                      : "text-text-secondary hover:bg-page-bg"
                  }`}
                >
                  <span className="text-[10px] font-medium uppercase">{day}</span>
                  <span className={`text-base font-bold ${isSelected ? "text-white" : ""}`}>
                    {DATES[i]}
                  </span>
                  {count > 0 && (
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                      isSelected
                        ? "bg-white/20 text-white"
                        : "bg-brand-orange/15 text-brand-orange"
                    }`}>
                      {count}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-white rounded-xl border border-border p-1 mb-5">
          {([
            { id: "due", label: "Due Today", count: dueFollowups.length },
            { id: "upcoming", label: "Upcoming", count: upcomingFollowups.length },
            { id: "completed", label: "Completed", count: completedFollowups.length },
          ] as { id: Tab; label: string; count: number }[]).map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-brand-orange text-white"
                  : "text-text-secondary hover:text-text-primary"
              }`}
            >
              {tab.label}
              <span className={`text-[11px] px-1.5 py-0.5 rounded-full font-bold ${
                activeTab === tab.id ? "bg-white/20 text-white" : "bg-page-bg"
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Follow-up Cards */}
        <AnimatePresence mode="wait">
          {displayList.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="w-20 h-20 rounded-2xl bg-success/10 flex items-center justify-center mb-4">
                  <CheckCircle className="w-10 h-10 text-success" />
                </div>
                <p className="text-lg font-semibold text-text-primary font-hind mb-1">🎉 Sab kuch done hai!</p>
                <p className="text-sm text-text-secondary">
                  {activeTab === "completed" ? "No completed follow-ups yet" : "All follow-ups done for today!"}
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-3"
            >
              {displayList.map((followup, i) => (
                <motion.div
                  key={followup.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <FollowupCard
                    followup={followup}
                    isCompleted={completed.has(followup.id)}
                    onComplete={() => handleComplete(followup.id)}
                  />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AppLayout>
  )
}
