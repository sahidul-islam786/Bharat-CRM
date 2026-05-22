"use client"

import Link from "next/link"
import { FileText, Calendar, Building2, AlertCircle } from "lucide-react"
import { motion } from "framer-motion"
import { formatIndianPriceFull, formatDate } from "@/lib/utils"
import { cn } from "@/lib/utils"

interface InvoiceItem {
  productId: string
  name: string
  qty: number
  unit: string
  price: number
  gstRate: number
}

interface Invoice {
  id: string
  invoiceNo: string
  type: string
  leadId: string
  customerName: string
  company: string
  city: string
  state: string
  gstin: string
  date: string
  dueDate: string
  status: string
  items: InvoiceItem[]
  subtotal: number
  cgst: number
  sgst: number
  igst: number
  total: number
  paidAmount: number
  paidOn: string | null
  notes: string
}

interface InvoiceCardProps {
  invoice: Invoice
}

const statusConfig: Record<string, { color: string; bg: string }> = {
  Paid: { color: "#006B5A", bg: "#D4F5F0" },
  Overdue: { color: "#B30000", bg: "#FFE0E1" },
  Pending: { color: "#9B6A00", bg: "#FFF5D6" },
  Draft: { color: "#516F90", bg: "#EEF0F3" },
}

export default function InvoiceCard({ invoice }: InvoiceCardProps) {
  const isOverdue = invoice.status === "Overdue"
  const statusStyle = statusConfig[invoice.status] || statusConfig.Draft
  const isQuotation = invoice.type === "quotation"

  return (
    <motion.div
      whileHover={{ y: -2, boxShadow: "0 4px 16px rgba(0,0,0,0.08)" }}
      transition={{ duration: 0.15 }}
      className={cn(
        "bg-white rounded-xl border",
        isOverdue ? "border-l-4 border-l-danger border-border" : "border-border"
      )}
    >
      <Link href={`/invoices/${invoice.id}`} className="block p-4">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className={cn(
              "w-9 h-9 rounded-lg flex items-center justify-center",
              isQuotation ? "bg-ai-purple/10" : "bg-blue-accent/10"
            )}>
              <FileText className="w-4.5 h-4.5" style={{ color: isQuotation ? "#7B61FF" : "#0085A1" }} size={18} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-sm text-text-primary">{invoice.invoiceNo}</span>
                <span className={cn(
                  "text-[10px] font-medium px-1.5 py-0.5 rounded",
                  isQuotation ? "bg-ai-purple/10 text-ai-purple" : "bg-blue-accent/10 text-blue-accent"
                )}>
                  {isQuotation ? "QUOTE" : "INVOICE"}
                </span>
              </div>
              <div className="flex items-center gap-1 text-xs text-text-secondary mt-0.5">
                <Building2 className="w-3 h-3" />
                <span>{invoice.company}</span>
              </div>
            </div>
          </div>
          <span
            className="text-xs font-semibold px-2 py-1 rounded-full"
            style={{ background: statusStyle.bg, color: statusStyle.color }}
          >
            {invoice.status}
          </span>
        </div>

        {/* Customer */}
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-xs text-text-secondary">{invoice.customerName}</p>
            <p className="text-xs text-text-placeholder">{invoice.city}, {invoice.state}</p>
          </div>
          <div className="text-right">
            <p className="text-lg font-bold text-text-primary font-lexend">{formatIndianPriceFull(invoice.total)}</p>
            {invoice.paidAmount > 0 && invoice.paidAmount < invoice.total && (
              <p className="text-xs text-success">Paid: {formatIndianPriceFull(invoice.paidAmount)}</p>
            )}
          </div>
        </div>

        {/* Dates */}
        <div className="flex items-center justify-between text-xs text-text-placeholder">
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            <span>Issued: {formatDate(invoice.date)}</span>
          </div>
          <div className={cn("flex items-center gap-1", isOverdue && "text-danger")}>
            {isOverdue && <AlertCircle className="w-3 h-3" />}
            <span>Due: {formatDate(invoice.dueDate)}</span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
