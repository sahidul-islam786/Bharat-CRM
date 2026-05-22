"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from "recharts"
import {
  Users, TrendingUp, Bell, CheckCircle, AlertCircle,
  ArrowRight, Eye, UserCheck, PhoneCall, MessageSquare, ClipboardList, UsersRound, BarChart3, UserPlus
} from "lucide-react"
import AppLayout from "@/components/AppLayout"
import AIBriefingCard from "@/components/AIBriefingCard"
import StatCard from "@/components/StatCard"
import FollowupCard from "@/components/FollowupCard"
import ActivityItem from "@/components/ActivityItem"
import { Button } from "@/components/ui/button"
import {
  dashboardStats, pipelineData, revenueByMonth, leadsBySource,
  followups, activities, currentUser, leads
} from "@/lib/data"
import { formatIndianPrice } from "@/lib/utils"

const roles = [
  { id: "owner", label: "Owner View" },
  { id: "manager", label: "Manager View" },
  { id: "salesperson", label: "Sales View" },
]

export default function DashboardPage() {
  const [activeRole, setActiveRole] = useState("owner")

  const todayFollowups = followups.filter(f => f.status === "due").slice(0, 3)
  const recentActivities = activities.slice(0, 5)

  const ownerCards = [
    { icon: UsersRound, title: "All Team Leads", desc: "See every team lead and performance summary", href: "/team" },
    { icon: UserCheck, title: "Assign Leads", desc: "Distribute leads to sales team members", href: "/leads" },
    { icon: ClipboardList, title: "Track Follow-ups", desc: "Monitor pending and completed follow-ups", href: "/followups" },
    { icon: BarChart3, title: "Team Reports", desc: "View team-wise reports and revenue progress", href: "/more/reports" },
  ]

  const salesDemoLead = { name: "Demo Customer", phone: "+91 90000 11122", company: "Demo Trading Co.", source: "Website Form" }

  const salesAssignedLeads = leads.filter(lead => lead.assignedTo === "u2")

  const stats = [
    {
      icon: Users,
      value: String(dashboardStats.totalLeadsToday),
      label: "New Leads Today",
      trend: "+3 today",
      trendUp: true,
      href: "/leads",
      iconBg: "#E0F4FF",
      iconColor: "#06038D",
      valueColor: "#06038D",
    },
    {
      icon: TrendingUp,
      value: formatIndianPrice(dashboardStats.revenueThisMonth),
      label: "Revenue This Month",
      trend: "+23%",
      trendUp: true,
      href: "/more/reports",
      iconBg: "#D4F5F0",
      iconColor: "#00B69B",
      valueColor: "#00B69B",
    },
    {
      icon: Bell,
      value: String(dashboardStats.followupsDue),
      label: "Follow-ups Due Today",
      href: "/followups",
      iconBg: "#FFF0EC",
      iconColor: "#FF9933",
      valueColor: "#FF9933",
    },
    {
      icon: CheckCircle,
      value: String(dashboardStats.dealsWonThisWeek),
      label: "Deals Won This Week",
      trend: "This week",
      trendUp: true,
      href: "/leads",
      iconBg: "#D4F5F0",
      iconColor: "#00B69B",
      valueColor: "#00B69B",
    },
  ]

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Welcome + Role Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 lg:mb-6">
          <div>
            <h1 className="text-lg lg:text-xl font-bold text-text-primary font-lexend">
              Namaste, {currentUser.name.split(" ")[0]} Ji 🙏
            </h1>
            <p className="text-text-secondary text-xs lg:text-sm">
              20 May 2026, Wednesday — Aaj ek aur din, ek aur mauka!
            </p>
          </div>
          {/* Role Switcher — scrollable on mobile */}
          <div className="flex items-center gap-1 bg-page-bg rounded-lg p-1 border border-border overflow-x-auto scroll-x-hide flex-shrink-0">
            {roles.map(role => (
              <button
                key={role.id}
                onClick={() => setActiveRole(role.id)}
                className={`px-2.5 lg:px-3 py-1.5 rounded-md text-xs font-medium transition-all whitespace-nowrap ${
                  activeRole === role.id
                    ? "bg-dark-navy text-white shadow-sm"
                    : "text-text-secondary hover:text-text-primary"
                }`}
              >
                {role.label}
              </button>
            ))}
          </div>
        </div>

        {/* AI Briefing */}
        <div className="mb-6">
          <AIBriefingCard />
        </div>

        {activeRole === "owner" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {ownerCards.map((card) => (
              <Link key={card.title} href={card.href} className="bg-white border border-border rounded-xl p-4 hover:shadow-md transition-all">
                <div className="w-10 h-10 rounded-lg bg-brand-orange/10 flex items-center justify-center mb-3">
                  <card.icon className="w-5 h-5 text-brand-orange" />
                </div>
                <h3 className="font-lexend font-semibold text-text-primary text-sm">{card.title}</h3>
                <p className="text-xs text-text-secondary mt-1">{card.desc}</p>
              </Link>
            ))}
          </div>
        )}

        {activeRole === "salesperson" && (
          <div className="bg-white rounded-xl border border-border p-5 mb-6">
            <div className="flex items-center justify-between gap-3 mb-4">
              <div>
                <h3 className="font-bold text-text-primary font-lexend">Sales View</h3>
                <p className="text-xs text-text-secondary">Only your own assigned leads are visible for call and WhatsApp actions.</p>
              </div>
              <Link href="/leads/new">
                <Button size="sm"><UserPlus className="w-4 h-4" /> Add New Demo</Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {salesAssignedLeads.slice(0, 4).map(lead => (
                <div key={lead.id} className="border border-border rounded-lg p-3 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-sm text-text-primary">{lead.name}</p>
                    <p className="text-xs text-text-secondary">{lead.company}</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="px-2 py-1 rounded bg-success/10 text-success text-xs font-semibold flex items-center gap-1"><PhoneCall className="w-3 h-3" /> Call</button>
                    <button className="px-2 py-1 rounded bg-blue-accent/10 text-blue-accent text-xs font-semibold flex items-center gap-1"><MessageSquare className="w-3 h-3" /> Message</button>
                  </div>
                </div>
              ))}
              <div className="border border-dashed border-brand-orange/40 bg-brand-orange/5 rounded-lg p-3">
                <p className="font-semibold text-sm text-text-primary">{salesDemoLead.name}</p>
                <p className="text-xs text-text-secondary">{salesDemoLead.company} • {salesDemoLead.phone}</p>
                <p className="text-[11px] text-brand-orange mt-1">Demo lead added for sales training.</p>
              </div>
            </div>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.08 }}
            >
              <StatCard {...stat} />
            </motion.div>
          ))}
        </div>

        {/* Overdue Invoice Alert */}
        {dashboardStats.overdueInvoices > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-6 p-4 bg-danger/5 border border-danger/20 rounded-xl flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-danger/10 flex items-center justify-center flex-shrink-0">
                <AlertCircle className="w-5 h-5 text-danger" />
              </div>
              <div>
                <p className="text-sm font-semibold text-danger">Invoice Overdue!</p>
                <p className="text-xs text-text-secondary">Fatima Khan — INV-2026-42 — ₹4,67,280 overdue</p>
              </div>
            </div>
            <Link href="/invoices/inv2">
              <Button variant="outline" size="sm" className="text-danger border-danger/30 hover:bg-danger/10">
                View
              </Button>
            </Link>
          </motion.div>
        )}

        {/* Pipeline + Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Revenue Chart */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-border p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-text-primary font-lexend">Revenue This Year</h3>
              <Link href="/more/reports" className="text-xs text-blue-accent font-medium flex items-center gap-1 hover:underline">
                Full Report <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={revenueByMonth} barSize={28}>
                <CartesianGrid strokeDasharray="3 3" stroke="#DDE2EC" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: "#516F90", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#516F90", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => formatIndianPrice(v)} />
                <Tooltip
                  formatter={(val: number) => [formatIndianPrice(val), "Revenue"]}
                  contentStyle={{ borderRadius: 8, border: "1px solid #DDE2EC", fontSize: 12 }}
                />
                <Bar dataKey="revenue" fill="#FF9933" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Leads by Source */}
          <div className="bg-white rounded-xl border border-border p-5">
            <h3 className="font-bold text-text-primary font-lexend mb-4">Leads by Source</h3>
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie
                  data={leadsBySource}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={65}
                  dataKey="count"
                  paddingAngle={3}
                >
                  {leadsBySource.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(val: number, name: string) => [val, name]} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-1.5 mt-2">
              {leadsBySource.map((item) => (
                <div key={item.source} className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: item.color }} />
                    <span className="text-xs text-text-secondary">{item.source}</span>
                  </div>
                  <span className="text-xs font-semibold text-text-primary">{item.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Pipeline */}
        <div className="bg-white rounded-xl border border-border p-5 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-text-primary font-lexend">Lead Pipeline</h3>
            <Link href="/leads" className="text-xs text-blue-accent font-medium flex items-center gap-1 hover:underline">
              All Leads <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {pipelineData.map(item => {
              const totalValue = pipelineData.reduce((s, p) => s + p.value, 0)
              const pct = Math.round((item.value / totalValue) * 100)
              return (
                <div key={item.stage}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <div className="flex items-center gap-2">
                      <span
                        className="inline-block font-semibold px-2 py-0.5 rounded"
                        style={{ background: `${item.color}20`, color: item.color }}
                      >
                        {item.stage}
                      </span>
                      <span className="text-text-secondary">{item.count} leads</span>
                    </div>
                    <span className="font-semibold text-text-primary">{formatIndianPrice(item.value)}</span>
                  </div>
                  <div className="h-2 bg-page-bg rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: item.color }}
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Follow-ups + Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Today's Follow-ups */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-text-primary font-lexend">
                Today&apos;s Follow-ups
                <span className="ml-2 text-xs bg-danger text-white px-1.5 py-0.5 rounded-full font-normal">
                  {dashboardStats.followupsDue}
                </span>
              </h3>
              <Link href="/followups" className="text-xs text-blue-accent font-medium flex items-center gap-1 hover:underline">
                View All <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="space-y-3">
              {todayFollowups.map(f => (
                <FollowupCard key={f.id} followup={f} />
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-text-primary font-lexend">Recent Activity</h3>
              <button className="text-xs text-blue-accent font-medium flex items-center gap-1 hover:underline">
                <Eye className="w-3 h-3" /> View All
              </button>
            </div>
            <div className="bg-white rounded-xl border border-border p-4">
              {recentActivities.map((activity, i) => (
                <ActivityItem
                  key={activity.id}
                  activity={activity}
                  isLast={i === recentActivities.length - 1}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Hot Leads Quick View */}
        <div className="bg-white rounded-xl border border-border p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-text-primary font-lexend">Hot Leads 🔥</h3>
            <Link href="/leads?stage=HOT">
              <Button variant="outline" size="sm">View All</Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {leads.filter(l => l.stage === "HOT").map(lead => (
              <Link key={lead.id} href={`/leads/${lead.id}`}>
                <div className="p-3 bg-page-bg rounded-lg hover:bg-orange-50 transition-colors border border-transparent hover:border-brand-orange/20">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-sm text-text-primary">{lead.name}</span>
                    <span className="text-xs font-bold text-success">{lead.aiScore}</span>
                  </div>
                  <p className="text-xs text-text-secondary truncate">{lead.company}</p>
                  <p className="text-sm font-bold text-brand-orange mt-1">{formatIndianPrice(lead.value)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
