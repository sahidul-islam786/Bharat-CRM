"use client"

import { useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Plus, Trash2, FileText, Receipt } from "lucide-react"
import { toast } from "sonner"
import AppLayout from "@/components/AppLayout"
import { Button } from "@/components/ui/button"
import { leads, products } from "@/lib/data"
import { formatIndianPriceFull, amountInWords } from "@/lib/utils"

interface InvoiceItem {
  productId: string
  name: string
  qty: number
  unit: string
  price: number
  gstRate: number
}

export default function NewInvoicePage() {
  const router = useRouter()
  const [type, setType] = useState<"invoice" | "quotation">("invoice")
  const [selectedLead, setSelectedLead] = useState("")
  const [items, setItems] = useState<InvoiceItem[]>([
    { productId: "", name: "", qty: 1, unit: "kg", price: 0, gstRate: 18 }
  ])
  const [discount, setDiscount] = useState(0)
  const [notes, setNotes] = useState("")

  const lead = leads.find(l => l.id === selectedLead)
  const sellerState = "Maharashtra"
  const buyerState = lead?.state || ""
  const sameState = sellerState === buyerState

  const subtotal = items.reduce((s, item) => s + item.qty * item.price, 0)
  const discountAmount = subtotal * (discount / 100)
  const discountedSubtotal = subtotal - discountAmount
  const gstBase = discountedSubtotal
  const totalGST = items.reduce((s, item) => {
    const itemSubtotal = item.qty * item.price
    return s + itemSubtotal * (item.gstRate / 100)
  }, 0) * (1 - discount / 100)
  const cgst = sameState ? totalGST / 2 : 0
  const sgst = sameState ? totalGST / 2 : 0
  const igst = !sameState ? totalGST : 0
  const total = gstBase + totalGST

  const addItem = () => {
    setItems([...items, { productId: "", name: "", qty: 1, unit: "kg", price: 0, gstRate: 18 }])
  }

  const removeItem = (i: number) => setItems(items.filter((_, idx) => idx !== i))

  const updateItem = useCallback((i: number, key: keyof InvoiceItem, value: string | number) => {
    setItems(prev => {
      const newItems = [...prev]
      if (key === "productId" && typeof value === "string") {
        const product = products.find(p => p.id === value)
        if (product) {
          newItems[i] = { ...newItems[i], productId: value, name: product.name, unit: product.unit, price: product.price, gstRate: product.gstRate }
        }
      } else {
        (newItems[i] as unknown as Record<string, string | number>)[key] = value
      }
      return newItems
    })
  }, [])

  const handleSubmit = () => {
    if (!selectedLead) { toast.error("Customer select karein!"); return }
    if (items.some(i => !i.name || i.qty <= 0)) { toast.error("Sab items properly fill karein!"); return }
    const invoiceNo = type === "invoice" ? "INV-2026-45" : "QUO-2026-45"
    toast.success(`${type === "invoice" ? "Invoice" : "Quotation"} ${invoiceNo} create ho gaya! 🎉`)
    router.push("/invoices")
  }

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <Link href="/invoices">
            <button className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-page-bg border border-border">
              <ArrowLeft className="w-4 h-4 text-text-secondary" />
            </button>
          </Link>
          <div>
            <h1 className="text-xl font-bold text-text-primary font-lexend">
              {type === "invoice" ? "New Invoice" : "New Quotation"}
            </h1>
          </div>
        </div>

        {/* Type Toggle */}
        <div className="flex items-center gap-1 bg-page-bg border border-border rounded-xl p-1 mb-5 w-fit">
          <button
            onClick={() => setType("invoice")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              type === "invoice" ? "bg-dark-navy text-white shadow-sm" : "text-text-secondary hover:text-text-primary"
            }`}
          >
            <Receipt className="w-4 h-4" />
            Invoice
          </button>
          <button
            onClick={() => setType("quotation")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              type === "quotation" ? "bg-dark-navy text-white shadow-sm" : "text-text-secondary hover:text-text-primary"
            }`}
          >
            <FileText className="w-4 h-4" />
            Quotation
          </button>
        </div>

        <div className="space-y-4">
          {/* Customer Selection */}
          <div className="bg-white rounded-xl border border-border p-5">
            <h3 className="font-semibold text-text-primary mb-3 font-lexend">Customer / Lead</h3>
            <select
              value={selectedLead}
              onChange={e => setSelectedLead(e.target.value)}
              className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange"
            >
              <option value="">Select a lead/customer...</option>
              {leads.map(l => (
                <option key={l.id} value={l.id}>{l.name} — {l.company} ({l.city})</option>
              ))}
            </select>
            {lead && (
              <div className="mt-3 p-3 bg-page-bg rounded-lg">
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div><span className="text-text-placeholder">Company: </span><span className="text-text-primary font-medium">{lead.company}</span></div>
                  <div><span className="text-text-placeholder">State: </span><span className="text-text-primary font-medium">{lead.state}</span></div>
                  <div><span className="text-text-placeholder">Phone: </span><span className="text-text-primary font-medium">{lead.phone}</span></div>
                  <div>
                    <span className="text-text-placeholder">GST Type: </span>
                    <span className={`font-medium ${sameState ? "text-success" : "text-blue-accent"}`}>
                      {sameState ? "CGST + SGST (Same State)" : "IGST (Interstate)"}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Items */}
          <div className="bg-white rounded-xl border border-border p-5">
            <h3 className="font-semibold text-text-primary mb-4 font-lexend">Products / Services</h3>
            <div className="space-y-3">
              {items.map((item, i) => (
                <div key={i} className="p-3 bg-page-bg rounded-xl border border-border">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                    <div>
                      <label className="text-xs text-text-secondary mb-1 block">Product</label>
                      <select
                        value={item.productId}
                        onChange={e => updateItem(i, "productId", e.target.value)}
                        className="w-full border border-border rounded-lg px-2.5 py-2 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-brand-orange/20"
                      >
                        <option value="">Select product...</option>
                        {products.map(p => (
                          <option key={p.id} value={p.id}>{p.name} (₹{p.price}/{p.unit})</option>
                        ))}
                      </select>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className="text-xs text-text-secondary mb-1 block">Qty</label>
                        <input
                          type="number"
                          value={item.qty}
                          onChange={e => updateItem(i, "qty", Number(e.target.value))}
                          className="w-full border border-border rounded-lg px-2.5 py-2 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-brand-orange/20"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-text-secondary mb-1 block">Rate (₹)</label>
                        <input
                          type="number"
                          value={item.price}
                          onChange={e => updateItem(i, "price", Number(e.target.value))}
                          className="w-full border border-border rounded-lg px-2.5 py-2 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-brand-orange/20"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-text-secondary mb-1 block">Amount</label>
                        <div className="border border-border rounded-lg px-2.5 py-2 text-sm bg-gray-50 font-semibold text-text-primary">
                          ₹{(item.qty * item.price).toLocaleString("en-IN")}
                        </div>
                      </div>
                    </div>
                  </div>
                  {items.length > 1 && (
                    <div className="flex justify-end">
                      <button
                        onClick={() => removeItem(i)}
                        className="flex items-center gap-1 text-xs text-danger hover:text-red-700"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Remove
                      </button>
                    </div>
                  )}
                </div>
              ))}
              <button
                onClick={addItem}
                className="flex items-center gap-2 text-sm text-brand-orange font-medium hover:text-orange-600"
              >
                <Plus className="w-4 h-4" />
                Add Product Row
              </button>
            </div>
          </div>

          {/* Discount */}
          <div className="bg-white rounded-xl border border-border p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-text-primary font-lexend">Discount</h3>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={discount}
                  onChange={e => setDiscount(Number(e.target.value))}
                  min={0}
                  max={100}
                  className="w-20 border border-border rounded-lg px-3 py-1.5 text-sm text-center focus:outline-none focus:ring-1 focus:ring-brand-orange/20"
                />
                <span className="text-sm text-text-secondary">%</span>
              </div>
            </div>
          </div>

          {/* GST Calculation */}
          <div className="bg-white rounded-xl border border-border p-5">
            <h3 className="font-semibold text-text-primary mb-4 font-lexend">Tax Calculation</h3>
            <div className="space-y-2">
              {[
                { label: "Subtotal", value: formatIndianPriceFull(subtotal) },
                ...(discount > 0 ? [{ label: `Discount (${discount}%)`, value: `-${formatIndianPriceFull(discountAmount)}` }] : []),
                ...(sameState ? [
                  { label: "CGST (9%)", value: formatIndianPriceFull(cgst) },
                  { label: "SGST (9%)", value: formatIndianPriceFull(sgst) },
                ] : [
                  { label: "IGST (18%)", value: formatIndianPriceFull(igst) },
                ]),
              ].map(row => (
                <div key={row.label} className="flex justify-between text-sm">
                  <span className="text-text-secondary">{row.label}</span>
                  <span>{row.value}</span>
                </div>
              ))}
              <div className="border-t border-border pt-2 flex justify-between">
                <span className="font-bold text-text-primary">Total</span>
                <span className="font-bold text-xl text-brand-orange font-lexend">{formatIndianPriceFull(total)}</span>
              </div>
              {total > 0 && (
                <p className="text-xs text-text-secondary italic bg-page-bg rounded-lg p-2">{amountInWords(total)}</p>
              )}
            </div>
          </div>

          {/* Notes */}
          <div className="bg-white rounded-xl border border-border p-5">
            <h3 className="font-semibold text-text-primary mb-3 font-lexend">Notes</h3>
            <textarea
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="Payment terms, delivery notes, special instructions..."
              rows={3}
              className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange resize-none"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 pb-6">
            <Link href="/invoices" className="flex-1">
              <Button variant="outline" className="w-full">Cancel</Button>
            </Link>
            <Button variant="outline" className="flex-1" onClick={() => toast.success("Draft save ho gaya! 📄")}>
              Save Draft
            </Button>
            <Button className="flex-1" onClick={handleSubmit}>
              Create & Send
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
