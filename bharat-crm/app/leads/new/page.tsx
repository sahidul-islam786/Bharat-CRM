"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import {
  ArrowLeft, Mic, MicOff, Plus, X, Zap
} from "lucide-react"
import Link from "next/link"
import { toast } from "sonner"
import AppLayout from "@/components/AppLayout"
import { Button } from "@/components/ui/button"
import { leadSources, industries, indianStates, teamMembers } from "@/lib/data"

const tags = ["High Value", "VIP", "Bulk Order", "Monthly Contract", "Export", "Government", "Repeat Buyer", "Price Sensitive"]

export default function NewLeadPage() {
  const router = useRouter()
  const [isListening, setIsListening] = useState(false)
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    company: "",
    city: "",
    state: "Maharashtra",
    source: "",
    assignedTo: "u2",
    industry: "",
    requirement: "",
    value: "",
    notes: "",
    stage: "NEW",
  })

  const handleVoiceEntry = async () => {
    setIsListening(true)
    await new Promise(r => setTimeout(r, 2000))
    setForm({
      ...form,
      name: "Vikram Malhotra",
      phone: "+91 99001 55001",
      company: "Malhotra Constructions",
      city: "Nagpur",
      state: "Maharashtra",
      source: "WhatsApp Direct",
      industry: "Construction",
      requirement: "TMT bars for 3-floor residential building, need 1000kg",
      value: "95000",
    })
    setIsListening(false)
    toast.success("Voice entry complete! Details fill ho gaye 🎙️")
  }

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag])
  }

  const handleSubmit = () => {
    if (!form.name || !form.phone) {
      toast.error("Name aur phone number required hai!")
      return
    }
    toast.success("Lead add ho gaya! 🎉")
    router.push("/leads")
  }

  const updateForm = (key: string, value: string) => setForm(prev => ({ ...prev, [key]: value }))

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <Link href="/leads">
            <button className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-page-bg transition-colors border border-border">
              <ArrowLeft className="w-4 h-4 text-text-secondary" />
            </button>
          </Link>
          <div>
            <h1 className="text-xl font-bold text-text-primary font-lexend">Add New Lead</h1>
            <p className="text-sm text-text-secondary">Nayi inquiry capture karein</p>
          </div>
          {/* Voice Entry Button */}
          <div className="ml-auto">
            <button
              onClick={handleVoiceEntry}
              disabled={isListening}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                isListening
                  ? "bg-danger text-white animate-pulse"
                  : "bg-ai-purple/10 text-ai-purple hover:bg-ai-purple/20"
              }`}
            >
              {isListening ? (
                <>
                  <MicOff className="w-4 h-4" />
                  Listening...
                </>
              ) : (
                <>
                  <Mic className="w-4 h-4" />
                  Voice Entry
                </>
              )}
            </button>
          </div>
        </div>

        {/* Voice Animation */}
        {isListening && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="bg-danger/5 border border-danger/20 rounded-xl p-4 mb-4 text-center"
          >
            <div className="flex items-center justify-center gap-1 mb-2">
              {[1, 2, 3, 4, 5].map(i => (
                <motion.div
                  key={i}
                  className="w-1 bg-danger rounded-full"
                  animate={{ height: [8, 20, 8] }}
                  transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.1 }}
                />
              ))}
            </div>
            <p className="text-sm text-danger font-medium">Sun raha hoon... Lead ki details bolein</p>
          </motion.div>
        )}

        <div className="space-y-4">
          {/* Basic Info */}
          <div className="bg-white rounded-xl border border-border p-5">
            <h2 className="font-semibold text-text-primary mb-4 font-lexend flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-brand-orange text-white text-xs flex items-center justify-center font-bold">1</span>
              Basic Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">Full Name *</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={e => updateForm("name", e.target.value)}
                  placeholder="Ramesh Gupta"
                  className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">Mobile Number *</label>
                <input
                  type="text"
                  value={form.phone}
                  onChange={e => updateForm("phone", e.target.value)}
                  placeholder="+91 99001 21001"
                  className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={e => updateForm("email", e.target.value)}
                  placeholder="ramesh@example.com"
                  className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">Company Name</label>
                <input
                  type="text"
                  value={form.company}
                  onChange={e => updateForm("company", e.target.value)}
                  placeholder="Gupta Enterprises"
                  className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">City</label>
                <input
                  type="text"
                  value={form.city}
                  onChange={e => updateForm("city", e.target.value)}
                  placeholder="Mumbai"
                  className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">State</label>
                <select
                  value={form.state}
                  onChange={e => updateForm("state", e.target.value)}
                  className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange"
                >
                  {indianStates.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* Lead Source */}
          <div className="bg-white rounded-xl border border-border p-5">
            <h2 className="font-semibold text-text-primary mb-4 font-lexend flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-blue-accent text-white text-xs flex items-center justify-center font-bold">2</span>
              Lead Source
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {leadSources.map(source => (
                <button
                  key={source}
                  onClick={() => updateForm("source", source)}
                  className={`px-3 py-2 rounded-lg text-xs font-medium text-left transition-all border ${
                    form.source === source
                      ? "bg-brand-orange/10 border-brand-orange text-brand-orange"
                      : "bg-page-bg border-transparent text-text-secondary hover:border-border hover:text-text-primary"
                  }`}
                >
                  {source}
                </button>
              ))}
            </div>
          </div>

          {/* Classification */}
          <div className="bg-white rounded-xl border border-border p-5">
            <h2 className="font-semibold text-text-primary mb-4 font-lexend flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-success text-white text-xs flex items-center justify-center font-bold">3</span>
              Classification
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">Industry</label>
                <select
                  value={form.industry}
                  onChange={e => updateForm("industry", e.target.value)}
                  className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange"
                >
                  <option value="">Select Industry</option>
                  {industries.map(i => <option key={i} value={i}>{i}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">Deal Value (₹)</label>
                <input
                  type="number"
                  value={form.value}
                  onChange={e => updateForm("value", e.target.value)}
                  placeholder="125000"
                  className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">Assign To</label>
                <select
                  value={form.assignedTo}
                  onChange={e => updateForm("assignedTo", e.target.value)}
                  className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange"
                >
                  {teamMembers.filter(m => m.role === "salesperson" || m.role === "manager").map(m => (
                    <option key={m.id} value={m.id}>{m.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">Requirement</label>
                <input
                  type="text"
                  value={form.requirement}
                  onChange={e => updateForm("requirement", e.target.value)}
                  placeholder="MS Steel Pipes 500kg..."
                  className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange"
                />
              </div>
            </div>
          </div>

          {/* Tags */}
          <div className="bg-white rounded-xl border border-border p-5">
            <h2 className="font-semibold text-text-primary mb-4 font-lexend flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-ai-purple text-white text-xs flex items-center justify-center font-bold">4</span>
              Tags
            </h2>
            <div className="flex flex-wrap gap-2">
              {tags.map(tag => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all border ${
                    selectedTags.includes(tag)
                      ? "bg-ai-purple/10 border-ai-purple text-ai-purple"
                      : "bg-page-bg border-border text-text-secondary hover:border-ai-purple/30"
                  }`}
                >
                  {selectedTags.includes(tag) ? <X className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div className="bg-white rounded-xl border border-border p-5">
            <h2 className="font-semibold text-text-primary mb-4 font-lexend flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-warning text-white text-xs flex items-center justify-center font-bold">5</span>
              Notes
            </h2>
            <textarea
              value={form.notes}
              onChange={e => updateForm("notes", e.target.value)}
              placeholder="Koi important details likhein jo yaad rakhni ho..."
              rows={4}
              className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange resize-none"
            />
          </div>

          {/* AI Score Preview */}
          {form.name && form.value && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-ai-purple/5 border border-ai-purple/20 rounded-xl p-4"
            >
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-ai-purple" fill="#7B61FF" />
                <span className="text-sm font-semibold text-ai-purple">AI Score Preview</span>
              </div>
              <p className="text-xs text-text-secondary mt-1">
                Is lead ka estimated AI Score: <strong className="text-ai-purple">~{Math.min(30 + Math.floor(Number(form.value) / 5000), 95)}</strong> hoga
              </p>
            </motion.div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center gap-3 pb-6">
            <Link href="/leads" className="flex-1">
              <Button variant="outline" className="w-full">Cancel</Button>
            </Link>
            <Button onClick={handleSubmit} className="flex-1">
              <Plus className="w-4 h-4" />
              Lead Add Karein
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
