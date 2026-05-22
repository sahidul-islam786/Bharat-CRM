"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Plus, Search, List, Columns, Filter, ChevronDown, X } from "lucide-react"
import AppLayout from "@/components/AppLayout"
import PageHeader from "@/components/PageHeader"
import LeadCard from "@/components/LeadCard"
import StageTag from "@/components/StageTag"
import EmptyState from "@/components/EmptyState"
import { Button } from "@/components/ui/button"
import { leads, leadSources, industries, indianStates, currentUser } from "@/lib/data"
import { Users } from "lucide-react"
import { formatIndianPrice } from "@/lib/utils"

const stages = ["ALL", "NEW", "CALLED", "WARM", "HOT", "WON", "LOST"]

export default function LeadsPage() {
  const [view, setView] = useState<"list" | "kanban">("list")
  const [search, setSearch] = useState("")
  const [activeStage, setActiveStage] = useState("ALL")
  const [filterSource, setFilterSource] = useState("")
  const [filterState, setFilterState] = useState("")
  const [filterIndustry, setFilterIndustry] = useState("")
  const [showFilters, setShowFilters] = useState(false)
  const [salesOnly, setSalesOnly] = useState(false)

  const filtered = leads.filter(lead => {
    const matchSearch = !search || lead.name.toLowerCase().includes(search.toLowerCase()) ||
      lead.company.toLowerCase().includes(search.toLowerCase()) ||
      lead.phone.includes(search)
    const matchStage = activeStage === "ALL" || lead.stage === activeStage
    const matchSource = !filterSource || lead.source === filterSource
    const matchState = !filterState || lead.state === filterState
    const matchIndustry = !filterIndustry || lead.industry === filterIndustry
    const matchSalesOwner = !salesOnly || lead.assignedTo === "u2"
    return matchSearch && matchStage && matchSource && matchState && matchIndustry && matchSalesOwner
  })

  const stageCounts: Record<string, number> = {}
  leads.forEach(l => {
    stageCounts[l.stage] = (stageCounts[l.stage] || 0) + 1
  })

  const hasFilters = filterSource || filterState || filterIndustry

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        <PageHeader
          title="Leads"
          subtitle={`${leads.length} total leads`}
          actions={
            <Link href="/leads/new">
              <Button>
                <Plus className="w-4 h-4" />
                Add Lead
              </Button>
            </Link>
          }
        />

        {/* View Toggle + Search — responsive two-line on mobile */}
        <div className="flex flex-col gap-2 mb-4">
          {/* Search row — full width */}
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-placeholder" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Lead dhundho..."
              className="w-full bg-white border border-border rounded-lg pl-9 pr-9 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange"
            />
            {search && (
              <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2">
                <X className="w-3.5 h-3.5 text-text-placeholder" />
              </button>
            )}
          </div>

          {/* Controls row */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 bg-white border border-border rounded-lg p-1">
              <button
                onClick={() => setView("list")}
                className={`p-1.5 rounded ${view === "list" ? "bg-dark-navy text-white" : "text-text-secondary hover:text-text-primary"}`}
              >
                <List className="w-4 h-4" />
              </button>
              <button
                onClick={() => setView("kanban")}
                className={`p-1.5 rounded ${view === "kanban" ? "bg-dark-navy text-white" : "text-text-secondary hover:text-text-primary"}`}
              >
                <Columns className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg border text-sm font-medium transition-colors ${
                hasFilters ? "bg-brand-orange/10 border-brand-orange/30 text-brand-orange" : "bg-white border-border text-text-secondary hover:text-text-primary"
              }`}
            >
              <Filter className="w-4 h-4" />
              <span>Filter</span>
              {hasFilters && <span className="w-2 h-2 bg-brand-orange rounded-full" />}
            </button>

            <button
              onClick={() => setSalesOnly(!salesOnly)}
              className={`px-3 py-2 rounded-lg border text-sm font-medium transition-colors ${
                salesOnly ? "bg-blue-accent/10 border-blue-accent/30 text-blue-accent" : "bg-white border-border text-text-secondary hover:text-text-primary"
              }`}
              title="Sales users only see their own assigned leads"
            >
              My Assigned Leads
            </button>

            <div className="flex-1 text-right">
              <span className="text-xs text-text-placeholder">{filtered.length} leads</span>
            </div>
          </div>
        </div>

        {/* Filters */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="flex flex-col sm:flex-row flex-wrap gap-3 mb-4 p-4 bg-white rounded-xl border border-border"
          >
            <div className="flex flex-col gap-1 flex-1 min-w-0">
              <label className="text-xs font-medium text-text-secondary">Source</label>
              <select
                value={filterSource}
                onChange={e => setFilterSource(e.target.value)}
                className="w-full border border-border rounded-lg px-3 py-2.5 text-sm text-text-primary focus:outline-none focus:ring-1 focus:ring-brand-orange/20 bg-white"
              >
                <option value="">All Sources</option>
                {leadSources.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="flex flex-col gap-1 flex-1 min-w-0">
              <label className="text-xs font-medium text-text-secondary">State</label>
              <select
                value={filterState}
                onChange={e => setFilterState(e.target.value)}
                className="w-full border border-border rounded-lg px-3 py-2.5 text-sm text-text-primary focus:outline-none focus:ring-1 focus:ring-brand-orange/20 bg-white"
              >
                <option value="">All States</option>
                {indianStates.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="flex flex-col gap-1 flex-1 min-w-0">
              <label className="text-xs font-medium text-text-secondary">Industry</label>
              <select
                value={filterIndustry}
                onChange={e => setFilterIndustry(e.target.value)}
                className="w-full border border-border rounded-lg px-3 py-2.5 text-sm text-text-primary focus:outline-none focus:ring-1 focus:ring-brand-orange/20 bg-white"
              >
                <option value="">All Industries</option>
                {industries.map(i => <option key={i} value={i}>{i}</option>)}
              </select>
            </div>
            {hasFilters && (
              <div className="flex flex-col justify-end">
                <button
                  onClick={() => { setFilterSource(""); setFilterState(""); setFilterIndustry("") }}
                  className="flex items-center gap-1 text-xs text-danger hover:text-red-700 py-1.5 px-2 rounded-lg hover:bg-danger/10 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                  Clear All
                </button>
              </div>
            )}
          </motion.div>
        )}

        {/* Stage Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-5 scrollbar-hide">
          {stages.map(stage => {
            const count = stage === "ALL" ? leads.length : (stageCounts[stage] || 0)
            return (
              <button
                key={stage}
                onClick={() => setActiveStage(stage)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                  activeStage === stage
                    ? "bg-dark-navy text-white"
                    : "bg-white border border-border text-text-secondary hover:text-text-primary hover:bg-page-bg"
                }`}
              >
                {stage}
                <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                  activeStage === stage ? "bg-white/20 text-white" : "bg-page-bg text-text-placeholder"
                }`}>
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        {/* List View */}
        {view === "list" && (
          <>
            {filtered.length === 0 ? (
              <EmptyState
                icon={Users}
                titleHindi="Koi lead nahi mila"
                titleEnglish="No leads found"
                description="Search ya filter change karke try karein"
              />
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
              >
                {filtered.map((lead, i) => (
                  <motion.div
                    key={lead.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <LeadCard lead={lead} />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </>
        )}

        {/* Kanban View */}
        {view === "kanban" && (
          <div className="flex gap-4 overflow-x-auto pb-4">
            {["NEW", "CALLED", "WARM", "HOT", "WON", "LOST"].map(stage => {
              const stageLeads = leads.filter(l => l.stage === stage)
              const stageValue = stageLeads.reduce((s, l) => s + l.value, 0)
              return (
                <div key={stage} className="flex-shrink-0 w-72">
                  <div className="flex items-center justify-between mb-3">
                    <StageTag stage={stage} />
                    <div className="text-right">
                      <span className="text-xs font-bold text-text-primary">{stageLeads.length}</span>
                      <p className="text-[10px] text-text-secondary">{formatIndianPrice(stageValue)}</p>
                    </div>
                  </div>
                  <div className="space-y-3 min-h-20">
                    {stageLeads.map(lead => (
                      <LeadCard key={lead.id} lead={lead} />
                    ))}
                    {stageLeads.length === 0 && (
                      <div className="bg-white rounded-xl border border-dashed border-border py-8 text-center">
                        <p className="text-xs text-text-placeholder">Koi lead nahi</p>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Mobile FAB */}
      <Link
        href="/leads/new"
        className="lg:hidden fixed bottom-20 right-4 w-14 h-14 bg-brand-orange rounded-full flex items-center justify-center shadow-lg z-10"
      >
        <Plus className="w-6 h-6 text-white" />
      </Link>
    </AppLayout>
  )
}
