"use client"

import { useState } from "react"
import Link from "next/link"
import { Plus, AlertCircle, CheckCircle, Clock, FileText } from "lucide-react"
import AppLayout from "@/components/AppLayout"
import PageHeader from "@/components/PageHeader"
import InvoiceCard from "@/components/InvoiceCard"
import { Button } from "@/components/ui/button"
import { invoices } from "@/lib/data"
import { formatIndianPriceFull } from "@/lib/utils"

const tabs = ["All", "Invoice", "Quotation", "Paid", "Overdue", "Pending", "Draft"]

export default function InvoicesPage() {
  const [activeTab, setActiveTab] = useState("All")

  const filtered = invoices.filter(inv => {
    if (activeTab === "All") return true
    if (activeTab === "Invoice") return inv.type === "invoice"
    if (activeTab === "Quotation") return inv.type === "quotation"
    return inv.status === activeTab
  })

  const totalPaid = invoices.filter(i => i.status === "Paid").reduce((s, i) => s + i.total, 0)
  const totalOverdue = invoices.filter(i => i.status === "Overdue").reduce((s, i) => s + i.total, 0)
  const totalPending = invoices.filter(i => i.status === "Pending").reduce((s, i) => s + i.total, 0)
  const totalDraft = invoices.filter(i => i.status === "Draft").length

  const summaryCards = [
    { icon: CheckCircle, label: "Paid", value: formatIndianPriceFull(totalPaid), color: "#00B69B", bg: "#D4F5F0", count: invoices.filter(i => i.status === "Paid").length },
    { icon: AlertCircle, label: "Overdue", value: formatIndianPriceFull(totalOverdue), color: "#F04E55", bg: "#FFE0E1", count: invoices.filter(i => i.status === "Overdue").length },
    { icon: Clock, label: "Pending", value: formatIndianPriceFull(totalPending), color: "#F5BE5E", bg: "#FFF5D6", count: invoices.filter(i => i.status === "Pending").length },
    { icon: FileText, label: "Draft", value: `${totalDraft} quotes`, color: "#516F90", bg: "#EEF0F3", count: totalDraft },
  ]

  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto">
        <PageHeader
          title="Invoices & Quotations"
          subtitle={`${invoices.length} documents`}
          actions={
            <Link href="/invoices/new">
              <Button>
                <Plus className="w-4 h-4" />
                New Invoice
              </Button>
            </Link>
          }
        />

        {/* Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          {summaryCards.map(card => (
            <div key={card.label} className="bg-white rounded-xl border border-border p-3 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: card.bg }}>
                <card.icon className="w-5 h-5" style={{ color: card.color }} />
              </div>
              <div>
                <p className="text-sm font-bold font-lexend" style={{ color: card.color }}>{card.value}</p>
                <p className="text-xs text-text-secondary">{card.label} ({card.count})</p>
              </div>
            </div>
          ))}
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-5">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                activeTab === tab
                  ? "bg-dark-navy text-white"
                  : "bg-white border border-border text-text-secondary hover:text-text-primary hover:bg-page-bg"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Invoice Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map(invoice => (
            <InvoiceCard key={invoice.id} invoice={invoice} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <FileText className="w-12 h-12 text-text-placeholder mx-auto mb-3" />
            <p className="text-text-secondary">Koi document nahi mila</p>
          </div>
        )}
      </div>
    </AppLayout>
  )
}
