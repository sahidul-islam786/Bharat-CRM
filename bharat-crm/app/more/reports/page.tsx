"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from "recharts"
import { TrendingUp, Users, Trophy, AlertCircle } from "lucide-react"
import AppLayout from "@/components/AppLayout"
import PageHeader from "@/components/PageHeader"
import { revenueByMonth, leadsBySource, pipelineData, teamMembers } from "@/lib/data"
import { formatIndianPrice } from "@/lib/utils"

const periods = ["Today", "This Week", "This Month", "This Quarter"]

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: { value: number }[]; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-border rounded-lg shadow-lg p-3">
        <p className="text-xs text-text-secondary mb-1">{label}</p>
        <p className="font-bold text-text-primary">{formatIndianPrice(payload[0].value)}</p>
      </div>
    )
  }
  return null
}

export default function ReportsPage() {
  const [activePeriod, setActivePeriod] = useState("This Month")

  const metrics = [
    { label: "Total Revenue", value: formatIndianPrice(947180), icon: TrendingUp, color: "#00B69B", bg: "#D4F5F0" },
    { label: "Total Leads", value: "12", icon: Users, color: "#0085A1", bg: "#E0F4FF" },
    { label: "Deals Won", value: "1", icon: Trophy, color: "#FF6B3D", bg: "#FFF0EC" },
    { label: "Overdue Amount", value: formatIndianPrice(467280), icon: AlertCircle, color: "#F04E55", bg: "#FFE0E1" },
  ]

  const maxPoints = Math.max(...teamMembers.map(m => m.pointsThisWeek))

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto">
        <PageHeader
          title="Reports & Analytics"
          subtitle="Apna business samjhein"
        />

        {/* Period Tabs */}
        <div className="flex gap-1 bg-white border border-border rounded-xl p-1 mb-6 w-fit">
          {periods.map(p => (
            <button
              key={p}
              onClick={() => setActivePeriod(p)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                activePeriod === p
                  ? "bg-brand-orange text-white"
                  : "text-text-secondary hover:text-text-primary"
              }`}
            >
              {p}
            </button>
          ))}
        </div>

        {/* Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-white rounded-xl border border-border p-4"
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: m.bg }}>
                  <m.icon className="w-4 h-4" style={{ color: m.color }} />
                </div>
                <span className="text-xs text-text-secondary">{m.label}</span>
              </div>
              <p className="text-2xl font-bold font-lexend" style={{ color: m.color }}>{m.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
          {/* Revenue Chart */}
          <div className="bg-white rounded-xl border border-border p-5">
            <h3 className="font-lexend font-semibold text-text-primary mb-4">Revenue Last 5 Months</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={revenueByMonth} barSize={32}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#99ACC2" }} />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: "#99ACC2" }}
                  tickFormatter={v => `₹${(v / 100000).toFixed(0)}L`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="revenue" fill="#FF6B3D" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Source Donut */}
          <div className="bg-white rounded-xl border border-border p-5">
            <h3 className="font-lexend font-semibold text-text-primary mb-4">Leads by Source</h3>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={leadsBySource}
                  cx="45%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={3}
                  dataKey="count"
                >
                  {leadsBySource.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Legend
                  formatter={(value) => <span className="text-xs text-text-secondary">{value}</span>}
                />
                <Tooltip formatter={(v) => [`${v} leads`, ""]} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pipeline Funnel */}
        <div className="bg-white rounded-xl border border-border p-5 mb-6">
          <h3 className="font-lexend font-semibold text-text-primary mb-4">Lead Stage Funnel</h3>
          <div className="space-y-2">
            {pipelineData.map(stage => {
              const maxCount = Math.max(...pipelineData.map(s => s.count))
              const width = (stage.count / maxCount) * 100
              return (
                <div key={stage.stage} className="flex items-center gap-3">
                  <span className="w-16 text-xs font-medium text-text-secondary">{stage.stage}</span>
                  <div className="flex-1 bg-page-bg rounded-full h-8 relative overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${width}%` }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      className="absolute inset-y-0 left-0 rounded-full flex items-center px-3"
                      style={{ backgroundColor: stage.color + "30", border: `1px solid ${stage.color}40` }}
                    >
                      <span className="text-xs font-semibold" style={{ color: stage.color }}>
                        {stage.count} leads
                      </span>
                    </motion.div>
                  </div>
                  <span className="text-xs text-text-secondary w-20 text-right">
                    {formatIndianPrice(stage.value)}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Team Performance Table */}
        <div className="bg-white rounded-xl border border-border p-5 mb-6">
          <h3 className="font-lexend font-semibold text-text-primary mb-4">Team Performance</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left border-b border-border">
                  <th className="pb-3 text-text-secondary font-medium text-xs uppercase">Agent</th>
                  <th className="pb-3 text-text-secondary font-medium text-xs uppercase text-center">Leads</th>
                  <th className="pb-3 text-text-secondary font-medium text-xs uppercase text-center">Calls Today</th>
                  <th className="pb-3 text-text-secondary font-medium text-xs uppercase text-center">Won</th>
                  <th className="pb-3 text-text-secondary font-medium text-xs uppercase">Points</th>
                </tr>
              </thead>
              <tbody>
                {teamMembers.filter(m => m.status === "active").sort((a, b) => b.pointsThisWeek - a.pointsThisWeek).map((member, i) => (
                  <tr key={member.id} className="border-b border-border/50 last:border-0">
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-brand-orange flex items-center justify-center text-white text-xs font-bold">
                          {member.avatar}
                        </div>
                        <div>
                          <p className="font-medium text-text-primary">{member.name}</p>
                          <p className="text-text-secondary text-xs capitalize">{member.role}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 text-center font-semibold text-text-primary">{member.leadsAssigned}</td>
                    <td className="py-3 text-center font-semibold text-text-primary">{member.callsToday}</td>
                    <td className="py-3 text-center font-semibold text-success">{member.dealsWon}</td>
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-page-bg rounded-full h-2">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${(member.pointsThisWeek / maxPoints) * 100}%` }}
                            transition={{ duration: 0.6, delay: i * 0.1 }}
                            className="h-2 rounded-full bg-brand-orange"
                          />
                        </div>
                        <span className="text-xs font-semibold text-brand-orange w-12">{member.pointsThisWeek} pts</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Source Insight */}
        <div className="bg-gradient-to-r from-blue-accent/10 to-brand-orange/10 border border-blue-accent/20 rounded-xl p-4">
          <p className="text-sm font-semibold text-text-primary">
            📊 IndiaMart best ROI de raha hai — 4 leads, 1 won, {formatIndianPrice(165000)} revenue
          </p>
          <p className="text-xs text-text-secondary mt-1">
            IndiaMart se sabse zyada conversions ho rahe hain. IndiaMart budget badhane ka sochen.
          </p>
        </div>
      </div>
    </AppLayout>
  )
}
