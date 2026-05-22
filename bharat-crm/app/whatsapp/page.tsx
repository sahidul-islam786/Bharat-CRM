"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { MessageCircle, Send, Phone, Search, Check, CheckCheck } from "lucide-react"
import { toast } from "sonner"
import AppLayout from "@/components/AppLayout"
import PageHeader from "@/components/PageHeader"
import { leads } from "@/lib/data"

const conversations = leads.slice(0, 6).map(lead => ({
  id: lead.id,
  name: lead.name,
  company: lead.company,
  avatar: lead.name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2),
  lastMessage: lead.notes.slice(0, 60) + "...",
  time: lead.lastContacted ? "2:30 PM" : "Yesterday",
  unread: Math.random() > 0.5 ? Math.floor(Math.random() * 5) + 1 : 0,
  stage: lead.stage,
}))

const templateMessages = [
  { label: "Quotation Ready", text: "Namaste! Aapka quotation taiyaar hai. Price list bhej raha hun." },
  { label: "Follow-up", text: "Namaste! Kya aapne hamari price list dekhi? Koi sawaal ho to batayein." },
  { label: "Payment Reminder", text: "Namaste! Aapke invoice ki payment pending hai. Please confirm karein." },
  { label: "Intro", text: "Namaste! Main Bharat CRM se hun. Aapki requirements ke baare mein baat karna chahta hun." },
]

export default function WhatsAppPage() {
  const [selected, setSelected] = useState<string | null>(null)
  const [message, setMessage] = useState("")
  const [search, setSearch] = useState("")

  const selectedLead = conversations.find(c => c.id === selected)
  const filtered = conversations.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.company.toLowerCase().includes(search.toLowerCase())
  )

  const handleSend = () => {
    if (!message.trim()) return
    toast.success(`Message bheja gaya ${selectedLead?.name} ko! 💬`)
    setMessage("")
  }

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto">
        <PageHeader
          title="WhatsApp"
          subtitle="Leads se seedha baat karein"
        />

        <div className="bg-white rounded-xl border border-border overflow-hidden flex" style={{ height: "calc(100vh - 200px)", minHeight: 500 }}>
          {/* Conversation List */}
          <div className="w-full max-w-xs border-r border-border flex flex-col">
            <div className="p-3 border-b border-border">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-text-placeholder" />
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search karein..."
                  className="w-full bg-page-bg border-none rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none"
                />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto">
              {filtered.map(conv => (
                <button
                  key={conv.id}
                  onClick={() => setSelected(conv.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-page-bg transition-colors border-b border-border/50 text-left ${selected === conv.id ? "bg-brand-orange/5 border-l-2 border-l-brand-orange" : ""}`}
                >
                  <div className="w-10 h-10 rounded-full bg-dark-navy flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {conv.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-text-primary truncate">{conv.name}</p>
                      <span className="text-[10px] text-text-disabled flex-shrink-0 ml-1">{conv.time}</span>
                    </div>
                    <p className="text-xs text-text-secondary truncate">{conv.lastMessage}</p>
                  </div>
                  {conv.unread > 0 && (
                    <span className="w-5 h-5 rounded-full bg-[#25D366] text-white text-[10px] font-bold flex items-center justify-center flex-shrink-0">
                      {conv.unread}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Chat Area */}
          {selected && selectedLead ? (
            <div className="flex-1 flex flex-col">
              {/* Chat Header */}
              <div className="px-4 py-3 border-b border-border flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-dark-navy flex items-center justify-center text-white text-xs font-bold">
                  {selectedLead.avatar}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-sm text-text-primary">{selectedLead.name}</p>
                  <p className="text-xs text-text-secondary">{selectedLead.company}</p>
                </div>
                <button
                  onClick={() => toast.success(`Calling ${selectedLead.name}... 📞`)}
                  className="w-8 h-8 rounded-full bg-[#25D366]/10 flex items-center justify-center"
                >
                  <Phone className="w-4 h-4 text-[#25D366]" />
                </button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3" style={{ background: "#ECE5DD" }}>
                <div className="flex justify-start">
                  <div className="bg-white rounded-xl rounded-tl-none px-3 py-2 max-w-xs shadow-sm">
                    <p className="text-sm text-text-primary">Namaste! Mujhe steel pipes chahiye.</p>
                    <p className="text-[10px] text-text-disabled text-right mt-1 flex items-center justify-end gap-1">10:30 AM <CheckCheck className="w-3 h-3 text-blue-500" /></p>
                  </div>
                </div>
                <div className="flex justify-end">
                  <div className="bg-[#DCF8C6] rounded-xl rounded-tr-none px-3 py-2 max-w-xs shadow-sm">
                    <p className="text-sm text-text-primary">Namaste ji! Bilkul, kaunsi size chahiye?</p>
                    <p className="text-[10px] text-text-disabled text-right mt-1 flex items-center justify-end gap-1">10:32 AM <CheckCheck className="w-3 h-3 text-blue-500" /></p>
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="bg-white rounded-xl rounded-tl-none px-3 py-2 max-w-xs shadow-sm">
                    <p className="text-sm text-text-primary">{selectedLead.lastMessage}</p>
                    <p className="text-[10px] text-text-disabled text-right mt-1">2:15 PM</p>
                  </div>
                </div>
              </div>

              {/* Templates */}
              <div className="px-4 py-2 border-t border-border flex gap-2 overflow-x-auto">
                {templateMessages.map(t => (
                  <button
                    key={t.label}
                    onClick={() => setMessage(t.text)}
                    className="flex-shrink-0 text-xs bg-page-bg border border-border rounded-full px-3 py-1.5 hover:border-brand-orange hover:text-brand-orange transition-colors"
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {/* Input */}
              <div className="px-4 py-3 border-t border-border flex gap-2">
                <input
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && handleSend()}
                  placeholder="Message likhein..."
                  className="flex-1 bg-page-bg border border-border rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/20"
                />
                <button
                  onClick={handleSend}
                  className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center text-white"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <MessageCircle className="w-16 h-16 text-text-disabled mx-auto mb-3" />
                <p className="font-lexend font-semibold text-text-primary">Conversation choose karein</p>
                <p className="text-text-secondary text-sm">Baayein taraf se kisi se baat shuru karein</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  )
}
