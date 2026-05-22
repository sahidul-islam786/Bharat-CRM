"use client"

import { useParams } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Printer, Send, Download, CheckCircle, AlertCircle } from "lucide-react"
import { toast } from "sonner"
import AppLayout from "@/components/AppLayout"
import { Button } from "@/components/ui/button"
import { invoices, currentUser } from "@/lib/data"
import { formatIndianPriceFull, formatDate, amountInWords } from "@/lib/utils"
import { cn } from "@/lib/utils"

const statusConfig: Record<string, { color: string; bg: string }> = {
  Paid:    { color: "#006B5A", bg: "#D4F5F0" },
  Overdue: { color: "#B30000", bg: "#FFE0E1" },
  Pending: { color: "#9B6A00", bg: "#FFF5D6" },
  Draft:   { color: "#516F90", bg: "#EEF0F3" },
}

export default function InvoiceDetailPage() {
  const params   = useParams()
  const invoice  = invoices.find(i => i.id === params.id)

  if (!invoice) {
    return (
      <AppLayout>
        <div className="text-center py-20">
          <p className="text-text-secondary">Invoice not found</p>
          <Link href="/invoices"><Button variant="outline" className="mt-4">Back</Button></Link>
        </div>
      </AppLayout>
    )
  }

  const statusStyle  = statusConfig[invoice.status] || statusConfig.Draft
  const isQuote      = invoice.type === "quotation"
  const hasCGSTSGST  = invoice.cgst > 0
  const words        = amountInWords(invoice.total)

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto">

        {/* ── Back + Actions bar ─────────────────────────── */}
        <div className="flex items-center justify-between mb-4 gap-2">
          <Link href="/invoices" className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary flex-shrink-0">
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Invoices</span>
          </Link>

          {/* Desktop action buttons */}
          <div className="hidden sm:flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => toast.success("Download ho raha hai! 📥")}>
              <Download className="w-3.5 h-3.5" /> Download
            </Button>
            <Button variant="outline" size="sm" onClick={() => toast.success("Print preview khul raha hai! 🖨️")}>
              <Printer className="w-3.5 h-3.5" /> Print
            </Button>
            <Button size="sm" onClick={() => toast.success("Invoice WhatsApp pe bhej diya! 💬")}>
              <Send className="w-3.5 h-3.5" /> Send via WA
            </Button>
          </div>

          {/* Mobile — just WhatsApp send button */}
          <Button size="sm" className="sm:hidden" onClick={() => toast.success("Invoice WhatsApp pe bhej diya! 💬")}>
            <Send className="w-3.5 h-3.5" /> Send WA
          </Button>
        </div>

        {/* ── Invoice Document ───────────────────────────── */}
        <div className="bg-white rounded-2xl border border-border overflow-hidden shadow-sm">

          {/* Header Band */}
          <div className="bg-dark-navy p-4 lg:p-6 text-white">
            <div className="flex justify-between items-start gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-7 h-7 lg:w-8 lg:h-8 rounded-lg bg-brand-orange flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-sm">B</span>
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-sm lg:text-lg font-lexend leading-tight truncate">{currentUser.business}</p>
                    <p className="text-white/60 text-[11px]">GSTIN: {currentUser.gstin}</p>
                  </div>
                </div>
                <p className="text-white/60 text-xs mt-1">{currentUser.city}, {currentUser.state}</p>
                <p className="text-white/60 text-[11px] truncate">{currentUser.phone}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-white/60 text-[11px] uppercase tracking-wider mb-1">
                  {isQuote ? "Quotation" : "Tax Invoice"}
                </p>
                <p className="text-lg lg:text-2xl font-bold font-lexend">{invoice.invoiceNo}</p>
                <span
                  className="inline-block text-xs font-semibold px-2 py-0.5 rounded-full mt-1"
                  style={{ background: statusStyle.bg, color: statusStyle.color }}
                >
                  {invoice.status}
                </span>
              </div>
            </div>
          </div>

          {/* Bill To / Dates — stack on mobile */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 lg:p-6 border-b border-border">
            <div>
              <p className="text-xs font-semibold text-text-placeholder uppercase tracking-wider mb-1.5">Bill To</p>
              <p className="font-bold text-text-primary">{invoice.customerName}</p>
              <p className="text-sm text-text-secondary">{invoice.company}</p>
              <p className="text-sm text-text-secondary">{invoice.city}, {invoice.state}</p>
              {invoice.gstin && (
                <p className="text-xs text-text-placeholder mt-1">GSTIN: {invoice.gstin}</p>
              )}
            </div>
            <div className="sm:text-right">
              <div className="space-y-1">
                {[
                  { label: "Date",    value: formatDate(invoice.date) },
                  { label: isQuote ? "Valid Until" : "Due Date", value: formatDate(invoice.dueDate) },
                ].map(item => (
                  <div key={item.label} className="flex sm:justify-end gap-4">
                    <span className="text-xs text-text-placeholder w-20 sm:w-auto">{item.label}</span>
                    <span className="text-sm font-medium text-text-primary">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Items Table — horizontally scrollable on mobile */}
          <div className="p-4 lg:p-6">
            <div className="overflow-x-auto -mx-1">
              <table className="w-full min-w-[480px]">
                <thead>
                  <tr className="bg-page-bg rounded-lg">
                    <th className="text-left py-2 px-3 text-xs font-semibold text-text-secondary rounded-l-lg">#</th>
                    <th className="text-left py-2 px-3 text-xs font-semibold text-text-secondary">Product</th>
                    <th className="text-right py-2 px-3 text-xs font-semibold text-text-secondary">Qty</th>
                    <th className="text-right py-2 px-3 text-xs font-semibold text-text-secondary">Unit</th>
                    <th className="text-right py-2 px-3 text-xs font-semibold text-text-secondary">Rate</th>
                    <th className="text-right py-2 px-3 text-xs font-semibold text-text-secondary rounded-r-lg">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {invoice.items.map((item, i) => (
                    <tr key={i} className="hover:bg-page-bg/50">
                      <td className="py-3 px-3 text-sm text-text-placeholder">{i + 1}</td>
                      <td className="py-3 px-3">
                        <p className="text-sm font-medium text-text-primary whitespace-nowrap">{item.name}</p>
                        <p className="text-xs text-text-placeholder">GST: {item.gstRate}%</p>
                      </td>
                      <td className="py-3 px-3 text-sm text-text-primary text-right">{item.qty.toLocaleString("en-IN")}</td>
                      <td className="py-3 px-3 text-sm text-text-secondary text-right">{item.unit}</td>
                      <td className="py-3 px-3 text-sm text-text-primary text-right whitespace-nowrap">{formatIndianPriceFull(item.price)}</td>
                      <td className="py-3 px-3 text-sm font-semibold text-text-primary text-right whitespace-nowrap">
                        {formatIndianPriceFull(item.qty * item.price)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Tax Summary */}
          <div className="px-4 lg:px-6 pb-4 lg:pb-6">
            <div className="flex justify-end">
              <div className="w-full max-w-xs space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Subtotal</span>
                  <span className="font-medium">{formatIndianPriceFull(invoice.subtotal)}</span>
                </div>
                {hasCGSTSGST ? (
                  <>
                    <div className="flex justify-between text-sm">
                      <span className="text-text-secondary">CGST (9%)</span>
                      <span>{formatIndianPriceFull(invoice.cgst)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-text-secondary">SGST (9%)</span>
                      <span>{formatIndianPriceFull(invoice.sgst)}</span>
                    </div>
                  </>
                ) : invoice.igst > 0 ? (
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">IGST (18%)</span>
                    <span>{formatIndianPriceFull(invoice.igst)}</span>
                  </div>
                ) : null}
                <div className="border-t border-border pt-2">
                  <div className="flex justify-between">
                    <span className="font-bold text-text-primary">TOTAL</span>
                    <span className="font-bold text-xl text-brand-orange font-lexend">
                      {formatIndianPriceFull(invoice.total)}
                    </span>
                  </div>
                </div>
                <div className="bg-page-bg rounded-lg p-2">
                  <p className="text-[11px] text-text-secondary italic">{words}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Status */}
          <div className={cn(
            "mx-4 lg:mx-6 mb-4 lg:mb-6 p-4 rounded-xl border",
            invoice.status === "Paid" ? "bg-success/5 border-success/20" : "bg-danger/5 border-danger/20"
          )}>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {invoice.status === "Paid"
                  ? <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
                  : <AlertCircle className="w-5 h-5 text-danger flex-shrink-0" />
                }
                <div>
                  <p className={cn("text-sm font-semibold", invoice.status === "Paid" ? "text-success" : "text-danger")}>
                    {invoice.status === "Paid" ? "Payment Received" : "Payment Pending"}
                  </p>
                  {invoice.paidOn && (
                    <p className="text-xs text-text-secondary">Paid on {formatDate(invoice.paidOn)}</p>
                  )}
                </div>
              </div>
              {invoice.status !== "Paid" && (
                <Button size="sm" className="flex-shrink-0" onClick={() => toast.success("Payment mark ho gaya! ✅")}>
                  Mark Paid
                </Button>
              )}
            </div>
          </div>

          {/* Notes */}
          {invoice.notes && (
            <div className="px-4 lg:px-6 pb-4 lg:pb-6">
              <p className="text-xs font-semibold text-text-placeholder uppercase tracking-wider mb-1">Notes</p>
              <p className="text-sm text-text-secondary italic">{invoice.notes}</p>
            </div>
          )}
        </div>

        {/* Mobile bottom action bar */}
        <div className="sm:hidden fixed bottom-16 left-0 right-0 bg-white border-t border-border px-4 py-3 flex gap-2 z-20">
          <button
            onClick={() => toast.success("Download ho raha hai! 📥")}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg border border-border text-sm font-semibold text-text-primary bg-white active:bg-page-bg"
          >
            <Download className="w-4 h-4" /> PDF
          </button>
          <button
            onClick={() => toast.success("Print preview khul raha hai! 🖨️")}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg border border-border text-sm font-semibold text-text-primary bg-white active:bg-page-bg"
          >
            <Printer className="w-4 h-4" /> Print
          </button>
          <button
            onClick={() => toast.success("Invoice WhatsApp pe bhej diya! 💬")}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-[#25D366] text-white text-sm font-semibold active:opacity-90"
          >
            <Send className="w-4 h-4" /> WhatsApp
          </button>
        </div>

      </div>
    </AppLayout>
  )
}
