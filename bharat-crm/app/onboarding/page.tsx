"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronRight, ChevronLeft, Zap, Check, Plus, X } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { indianStates } from "@/lib/data"

const languages = [
  { code: "hi", name: "हिंदी", label: "Hindi" },
  { code: "en", name: "English", label: "English" },
  { code: "mr", name: "मराठी", label: "Marathi" },
  { code: "gu", name: "ગુજરાતી", label: "Gujarati" },
  { code: "ta", name: "தமிழ்", label: "Tamil" },
  { code: "te", name: "తెలుగు", label: "Telugu" },
  { code: "bn", name: "বাংলা", label: "Bengali" },
  { code: "pa", name: "ਪੰਜਾਬੀ", label: "Punjabi" },
]

const businessTypes = [
  { id: "steel", emoji: "🔩", name: "Steel & Metal" },
  { id: "textile", emoji: "👗", name: "Textile & Clothing" },
  { id: "pharma", emoji: "💊", name: "Pharma & Medical" },
  { id: "food", emoji: "🍱", name: "Food & Restaurant" },
  { id: "construction", emoji: "🏗️", name: "Construction" },
  { id: "electronics", emoji: "📱", name: "Electronics" },
  { id: "auto", emoji: "🚗", name: "Automobile Parts" },
  { id: "chemicals", emoji: "🧪", name: "Chemicals" },
  { id: "agri", emoji: "🌾", name: "Agriculture" },
  { id: "retail", emoji: "🏪", name: "Retail / Wholesale" },
  { id: "logistics", emoji: "🚚", name: "Logistics" },
  { id: "other", emoji: "💼", name: "Other Business" },
]

const stepTitles = [
  "Choose Your Language",
  "What is your Business?",
  "Business Details",
  "Add Team Members",
]

export default function OnboardingPage() {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [selectedLang, setSelectedLang] = useState("hi")
  const [selectedBusiness, setSelectedBusiness] = useState("")
  const [form, setForm] = useState({
    businessName: "",
    ownerName: "",
    phone: "",
    city: "",
    state: "Maharashtra",
    gstin: "",
  })
  const [teamMembers, setTeamMembers] = useState<string[]>([""])

  const progress = ((step + 1) / 4) * 100

  const nextStep = () => {
    if (step === 0 && !selectedLang) { toast.error("Please select a language"); return }
    if (step === 1 && !selectedBusiness) { toast.error("Business type select karein"); return }
    if (step === 2) {
      if (!form.businessName || !form.ownerName || !form.phone) {
        toast.error("Sab details fill karein")
        return
      }
    }
    if (step < 3) setStep(step + 1)
    else {
      toast.success("Setup complete! Bharat CRM mein swagat hai 🎉")
      router.push("/dashboard")
    }
  }

  const addMember = () => setTeamMembers([...teamMembers, ""])
  const removeMember = (i: number) => setTeamMembers(teamMembers.filter((_, idx) => idx !== i))

  return (
    <div className="min-h-screen bg-page-bg flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-border px-6 py-4">
        <div className="max-w-lg mx-auto">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-brand-orange flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" fill="white" />
              </div>
              <span className="font-lexend font-bold text-text-primary">Bharat CRM Setup</span>
            </div>
            <span className="text-sm text-text-secondary">Step {step + 1} of 4</span>
          </div>
          {/* Progress bar */}
          <div className="h-2 bg-page-bg rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-brand-orange rounded-full"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <div className="flex justify-between mt-1">
            {stepTitles.map((title, i) => (
              <span
                key={i}
                className={`text-[10px] ${i === step ? "text-brand-orange font-semibold" : i < step ? "text-success" : "text-text-placeholder"}`}
              >
                {i < step ? "✓ " : ""}{title.split(" ")[0]}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-lg">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.25 }}
            >
              <h2 className="text-2xl font-bold text-text-primary font-lexend mb-2">
                {stepTitles[step]}
              </h2>

              {/* Step 0: Language */}
              {step === 0 && (
                <div>
                  <p className="text-text-secondary text-sm mb-4">CRM mein kaunsi bhasha use karein?</p>
                  <div className="grid grid-cols-2 gap-3">
                    {languages.map(lang => (
                      <button
                        key={lang.code}
                        onClick={() => setSelectedLang(lang.code)}
                        className={`p-4 rounded-xl border-2 text-left transition-all ${
                          selectedLang === lang.code
                            ? "border-brand-orange bg-brand-orange/5"
                            : "border-border bg-white hover:border-border hover:bg-page-bg"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-bold text-base text-text-primary">{lang.name}</p>
                            <p className="text-xs text-text-secondary">{lang.label}</p>
                          </div>
                          {selectedLang === lang.code && (
                            <div className="w-6 h-6 rounded-full bg-brand-orange flex items-center justify-center">
                              <Check className="w-3.5 h-3.5 text-white" />
                            </div>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 1: Business Type */}
              {step === 1 && (
                <div>
                  <p className="text-text-secondary text-sm mb-4">Aapka business kaisa hai?</p>
                  <div className="grid grid-cols-3 gap-3">
                    {businessTypes.map(biz => (
                      <button
                        key={biz.id}
                        onClick={() => setSelectedBusiness(biz.id)}
                        className={`p-3 rounded-xl border-2 text-center transition-all ${
                          selectedBusiness === biz.id
                            ? "border-brand-orange bg-brand-orange/5"
                            : "border-border bg-white hover:bg-page-bg"
                        }`}
                      >
                        <span className="text-2xl block mb-1">{biz.emoji}</span>
                        <p className="text-xs font-medium text-text-primary leading-tight">{biz.name}</p>
                        {selectedBusiness === biz.id && (
                          <div className="mt-1 flex justify-center">
                            <div className="w-4 h-4 rounded-full bg-brand-orange flex items-center justify-center">
                              <Check className="w-2.5 h-2.5 text-white" />
                            </div>
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2: Business Details */}
              {step === 2 && (
                <div className="space-y-4 bg-white rounded-xl border border-border p-5">
                  {[
                    { label: "Business Name *", key: "businessName", placeholder: "Sharma Steel Industries" },
                    { label: "Owner Name *", key: "ownerName", placeholder: "Rajesh Sharma" },
                    { label: "Phone Number *", key: "phone", placeholder: "+91 98765 43210" },
                    { label: "City", key: "city", placeholder: "Mumbai" },
                    { label: "GSTIN (optional)", key: "gstin", placeholder: "27AABCS1429B1ZB" },
                  ].map(field => (
                    <div key={field.key}>
                      <label className="block text-sm font-medium text-text-primary mb-1">{field.label}</label>
                      <input
                        type="text"
                        value={form[field.key as keyof typeof form]}
                        onChange={e => setForm({ ...form, [field.key]: e.target.value })}
                        placeholder={field.placeholder}
                        className="w-full border border-border rounded-lg px-3 py-2.5 text-sm text-text-primary placeholder-text-placeholder focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange"
                      />
                    </div>
                  ))}
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-1">State</label>
                    <select
                      value={form.state}
                      onChange={e => setForm({ ...form, state: e.target.value })}
                      className="w-full border border-border rounded-lg px-3 py-2.5 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange"
                    >
                      {indianStates.map(state => (
                        <option key={state} value={state}>{state}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {/* Step 3: Team Members */}
              {step === 3 && (
                <div>
                  <p className="text-text-secondary text-sm mb-4">
                    Apni team ke members add karein (optional). Baad mein bhi add kar sakte hain.
                  </p>
                  <div className="space-y-3">
                    {teamMembers.map((member, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <input
                          type="text"
                          value={member}
                          onChange={e => {
                            const newMembers = [...teamMembers]
                            newMembers[i] = e.target.value
                            setTeamMembers(newMembers)
                          }}
                          placeholder={`Team member ${i + 1} ka phone/email`}
                          className="flex-1 border border-border rounded-lg px-3 py-2.5 text-sm text-text-primary placeholder-text-placeholder focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange"
                        />
                        {teamMembers.length > 1 && (
                          <button
                            onClick={() => removeMember(i)}
                            className="w-9 h-9 flex items-center justify-center rounded-lg bg-danger/10 text-danger hover:bg-danger/20 transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    ))}
                    <button
                      onClick={addMember}
                      className="flex items-center gap-2 text-sm text-brand-orange font-medium hover:text-orange-600 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      Aur member add karein
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            {step > 0 ? (
              <Button variant="outline" onClick={() => setStep(step - 1)}>
                <ChevronLeft className="w-4 h-4" />
                Back
              </Button>
            ) : (
              <div />
            )}
            <Button onClick={nextStep} size="lg">
              {step === 3 ? "Setup Complete! 🎉" : (
                <>
                  Next
                  <ChevronRight className="w-4 h-4" />
                </>
              )}
            </Button>
          </div>

          {step === 3 && (
            <button
              onClick={() => { toast.success("Welcome to Bharat CRM! 🎉"); router.push("/dashboard") }}
              className="w-full text-center mt-3 text-sm text-text-secondary hover:text-text-primary"
            >
              Abhi skip karein, baad mein add karein
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
