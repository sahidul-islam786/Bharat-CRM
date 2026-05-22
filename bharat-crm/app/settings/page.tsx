"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  User, Building2, Link as LinkIcon, Bell, Globe,
  ChevronRight, CheckCircle, XCircle, Copy, X, LogOut,
  Shield, Users, Code, Zap
} from "lucide-react"
import { toast } from "sonner"
import AppLayout from "@/components/AppLayout"
import PageHeader from "@/components/PageHeader"
import { Button } from "@/components/ui/button"
import { currentUser } from "@/lib/data"

export default function SettingsPage() {
  const [showIndiamart, setShowIndiamart] = useState(false)
  const [showWebCode, setShowWebCode] = useState(false)
  const [showLogout, setShowLogout] = useState(false)
  const [indiamartEmail, setIndiamartEmail] = useState("")
  const [indiamartPass, setIndiamartPass] = useState("")
  const [language, setLanguage] = useState<"en" | "hi">("en")
  const [notifications, setNotifications] = useState({
    newLead: true,
    followupDue: true,
    invoicePaid: true,
    teamActivity: false,
  })

  const integrations = [
    {
      name: "IndiaMart",
      icon: "🏭",
      status: "connected",
      description: "Leads auto-import every 5 minutes",
      action: () => toast.success("IndiaMart jud gaya hai! Testing connection..."),
      actionLabel: "Test",
    },
    {
      name: "JustDial",
      icon: "📞",
      status: "disconnected",
      description: "Connect to auto-import JustDial leads",
      action: () => toast.info("JustDial setup karein — Setup pe click karein"),
      actionLabel: "Setup",
    },
    {
      name: "WhatsApp Business",
      icon: "💬",
      status: "connected",
      description: "WhatsApp messages sync ho rahe hain",
      action: () => toast.success("WhatsApp connected hai!"),
      actionLabel: "Test",
    },
    {
      name: "Website Form",
      icon: "🌐",
      status: "connected",
      description: "Website se leads aa rahe hain",
      action: () => setShowWebCode(!showWebCode),
      actionLabel: "View Code",
    },
    {
      name: "Facebook Ads",
      icon: "📘",
      status: "coming",
      description: "Phase 2 mein aayega",
      action: null,
      actionLabel: null,
    },
    {
      name: "Tally Integration",
      icon: "📊",
      status: "coming",
      description: "Phase 2 mein aayega",
      action: null,
      actionLabel: null,
    },
  ]

  const handleIndiamartConnect = () => {
    if (!indiamartEmail || !indiamartPass) {
      toast.error("Email aur password daalein!")
      return
    }
    toast.success("✅ IndiaMart jud gaya! Leads har 5 minute mein aayenge 🎉")
    setShowIndiamart(false)
  }

  const websiteCode = `<script src="https://bharatcrm.in/widget.js"
        data-key="sk_live_abc123xyz">
</script>`

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto">
        <PageHeader title="Settings" subtitle="Apna account configure karein" />

        {/* Profile Card */}
        <div className="bg-white rounded-xl border border-border p-5 mb-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-lexend font-semibold text-text-primary">Profile</h2>
            <Button variant="outline" size="sm" onClick={() => toast.success("Profile update ho gayi! ✅")}>
              <User className="w-3.5 h-3.5" />
              Edit
            </Button>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-brand-orange flex items-center justify-center text-white font-bold text-lg">
              {currentUser.avatar}
            </div>
            <div>
              <h3 className="font-semibold text-text-primary">{currentUser.name}</h3>
              <p className="text-text-secondary text-sm">{currentUser.email}</p>
              <p className="text-text-secondary text-sm">{currentUser.business}</p>
              <span className="text-[11px] bg-india-saffron/15 text-india-saffron px-2 py-0.5 rounded-full font-medium mt-1 inline-block">
                {currentUser.plan} Plan
              </span>
            </div>
          </div>
        </div>

        {/* Business Settings */}
        <div className="bg-white rounded-xl border border-border mb-5 overflow-hidden">
          <div className="px-5 py-3.5 border-b border-border">
            <h2 className="font-lexend font-semibold text-text-primary flex items-center gap-2">
              <Building2 className="w-4 h-4 text-brand-orange" />
              Business
            </h2>
          </div>
          {[
            { label: "Business Profile", desc: "Name, GSTIN, address" },
            { label: "CRM Rules & Stages", desc: "Lead stages aur rules configure karein" },
            { label: "My Modules", desc: "Features enable/disable karein" },
          ].map(item => (
            <button
              key={item.label}
              onClick={() => toast.info(`${item.label} — Coming soon!`)}
              className="w-full flex items-center justify-between px-5 py-3.5 hover:bg-page-bg transition-colors border-b border-border/50 last:border-0"
            >
              <div>
                <p className="text-sm font-medium text-text-primary">{item.label}</p>
                <p className="text-xs text-text-secondary">{item.desc}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-text-placeholder" />
            </button>
          ))}
        </div>

        {/* Integrations */}
        <div className="bg-white rounded-xl border border-border mb-5 overflow-hidden">
          <div className="px-5 py-3.5 border-b border-border">
            <h2 className="font-lexend font-semibold text-text-primary flex items-center gap-2">
              <LinkIcon className="w-4 h-4 text-blue-accent" />
              Integrations
            </h2>
          </div>
          <div className="divide-y divide-border/50">
            {integrations.map(item => (
              <div key={item.name} className="px-5 py-3.5 flex items-center gap-3">
                <span className="text-2xl">{item.icon}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-text-primary">{item.name}</p>
                    {item.status === "connected" && (
                      <span className="flex items-center gap-1 text-[11px] text-success bg-success/10 px-1.5 py-0.5 rounded-full">
                        <CheckCircle className="w-3 h-3" />Connected
                      </span>
                    )}
                    {item.status === "disconnected" && (
                      <span className="flex items-center gap-1 text-[11px] text-danger bg-danger/10 px-1.5 py-0.5 rounded-full">
                        <XCircle className="w-3 h-3" />Not Connected
                      </span>
                    )}
                    {item.status === "coming" && (
                      <span className="text-[11px] text-text-disabled bg-page-bg px-1.5 py-0.5 rounded-full border border-border">
                        Coming Soon
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-text-secondary">{item.description}</p>
                </div>
                {item.action && item.actionLabel && (
                  <button
                    onClick={() => {
                      if (item.name === "IndiaMart" && item.status === "disconnected") {
                        setShowIndiamart(true)
                      } else {
                        item.action?.()
                      }
                    }}
                    className="text-xs font-medium text-blue-accent hover:underline flex-shrink-0"
                  >
                    {item.actionLabel}
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Website Code Snippet */}
          <AnimatePresence>
            {showWebCode && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="border-t border-border px-5 py-4 overflow-hidden"
              >
                <p className="text-xs font-medium text-text-secondary mb-2">Website mein yeh code daalo:</p>
                <div className="bg-dark-navy rounded-lg p-3 relative">
                  <pre className="text-green-400 text-xs font-mono whitespace-pre-wrap">{websiteCode}</pre>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(websiteCode)
                      toast.success("Code copy ho gaya! ✅")
                    }}
                    className="absolute top-2 right-2 flex items-center gap-1 text-xs text-white/60 hover:text-white bg-white/10 px-2 py-1 rounded"
                  >
                    <Copy className="w-3 h-3" />
                    Copy
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Account Settings */}
        <div className="bg-white rounded-xl border border-border mb-5 overflow-hidden">
          <div className="px-5 py-3.5 border-b border-border">
            <h2 className="font-lexend font-semibold text-text-primary flex items-center gap-2">
              <Shield className="w-4 h-4 text-ai-purple" />
              Account
            </h2>
          </div>
          <div className="px-5 py-3.5 border-b border-border/50 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-primary">Language / भाषा</p>
              <p className="text-xs text-text-secondary">App ki bhasha chunein</p>
            </div>
            <div className="flex rounded-lg overflow-hidden border border-border">
              {(["en", "hi"] as const).map(lang => (
                <button
                  key={lang}
                  onClick={() => { setLanguage(lang); toast.success(lang === "hi" ? "Hindi select ho gayi! 🙏" : "English selected!") }}
                  className={`px-3 py-1.5 text-xs font-medium ${
                    language === lang
                      ? "bg-brand-orange text-white"
                      : "bg-white text-text-secondary hover:bg-page-bg"
                  }`}
                >
                  {lang === "en" ? "EN" : "हिं"}
                </button>
              ))}
            </div>
          </div>
          <div className="px-5 py-3.5 border-b border-border/50">
            <p className="text-sm font-medium text-text-primary mb-3">Notifications</p>
            <div className="space-y-2">
              {Object.entries(notifications).map(([key, val]) => {
                const labels: Record<string, string> = {
                  newLead: "Naya lead aane pe",
                  followupDue: "Follow-up due hone pe",
                  invoicePaid: "Invoice pay hone pe",
                  teamActivity: "Team activity pe",
                }
                return (
                  <label key={key} className="flex items-center justify-between cursor-pointer">
                    <span className="text-sm text-text-secondary">{labels[key]}</span>
                    <button
                      onClick={() => setNotifications(prev => ({ ...prev, [key]: !val }))}
                      className={`relative inline-flex w-10 h-5 rounded-full transition-colors ${val ? "bg-brand-orange" : "bg-border"}`}
                    >
                      <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${val ? "translate-x-5" : "translate-x-0.5"}`} />
                    </button>
                  </label>
                )
              })}
            </div>
          </div>
          <div className="px-5 py-3.5 border-b border-border/50 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-primary">Subscription</p>
              <p className="text-xs text-text-secondary">{currentUser.plan} Plan — ₹2,499/month</p>
            </div>
            <Button variant="outline" size="sm" onClick={() => toast.info("Upgrade options coming soon!")}>
              Upgrade
            </Button>
          </div>
          <div className="px-5 py-3.5">
            <button
              onClick={() => setShowLogout(true)}
              className="w-full flex items-center gap-2 text-sm font-medium text-danger hover:bg-danger/5 rounded-lg px-3 py-2 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>

        {/* IndiaMart Dialog */}
        <AnimatePresence>
          {showIndiamart && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
              onClick={() => setShowIndiamart(false)}
            >
              <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }}
                className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl"
                onClick={e => e.stopPropagation()}
              >
                <div className="flex items-center justify-between mb-5">
                  <h3 className="font-lexend font-bold text-lg">🏭 IndiaMart Connect Karein</h3>
                  <button onClick={() => setShowIndiamart(false)}><X className="w-5 h-5 text-text-secondary" /></button>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1.5">IndiaMart Email</label>
                    <input type="email" value={indiamartEmail} onChange={e => setIndiamartEmail(e.target.value)} placeholder="aapka@email.com"
                      className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Password</label>
                    <input type="password" value={indiamartPass} onChange={e => setIndiamartPass(e.target.value)} placeholder="Password"
                      className="w-full border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange" />
                  </div>
                </div>
                <Button className="w-full mt-5" onClick={handleIndiamartConnect}>
                  <Zap className="w-4 h-4" />
                  Connect IndiaMart
                </Button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Logout Confirmation */}
        <AnimatePresence>
          {showLogout && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            >
              <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }}
                className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl"
              >
                <h3 className="font-lexend font-bold text-lg text-text-primary mb-2">Logout karna chahte hain?</h3>
                <p className="text-text-secondary text-sm mb-5">Aap sure hain? Aapko dobara login karna padega.</p>
                <div className="flex gap-3">
                  <Button variant="outline" className="flex-1" onClick={() => setShowLogout(false)}>Cancel</Button>
                  <Button
                    className="flex-1 bg-danger hover:bg-danger/90"
                    onClick={() => { window.location.href = "/login" }}
                  >
                    Logout
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AppLayout>
  )
}
