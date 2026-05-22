"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Phone, MessageCircle, ChevronDown, Play } from "lucide-react"
import { toast } from "sonner"
import AppLayout from "@/components/AppLayout"
import PageHeader from "@/components/PageHeader"
import { Button } from "@/components/ui/button"

const faqs = [
  {
    q: "Lead kaise add karein?",
    a: "Leads page pe jaayein → '+Add Lead' button click karein → form fill karein (naam, phone, source) → Save karein. Aap voice se bhi lead add kar sakte hain — microphone button dabao aur bolein!"
  },
  {
    q: "IndiaMart kaise connect karein?",
    a: "Settings → Integrations → IndiaMart → 'Setup' click karein → apna IndiaMart email aur password daalo → 'Connect' click karein. Iske baad leads automatic har 5 minute mein aane lagenge."
  },
  {
    q: "GST Invoice kaise banayein?",
    a: "Invoices → '+New Invoice' → Lead select karein → Products add karein (qty aur rate auto-fill hote hain) → Customer ke state ke hisaab se GST auto-calculate hoga (CGST+SGST ya IGST) → 'Send WhatsApp' se directly bhejo."
  },
  {
    q: "Team member ko leads kaise assign karein?",
    a: "Lead add karte waqt ya lead detail page pe 'Assigned To' dropdown se team member choose karein. Manager view mein aap sabke leads dekh sakte hain aur reassign kar sakte hain."
  },
  {
    q: "Follow-up kaise schedule karein?",
    a: "Lead detail page pe 'Next Follow-up' section mein date aur time set karein. Follow-ups page pe aapko daily reminder milega. AI bhi best time suggest karta hai call karne ka."
  },
]

const videos = [
  { title: "Bharat CRM Setup Guide", duration: "3 min", emoji: "🚀" },
  { title: "Pehla Lead Add Karo", duration: "2 min", emoji: "👤" },
  { title: "GST Invoice Banao", duration: "4 min", emoji: "🧾" },
  { title: "IndiaMart Connect Karo", duration: "3 min", emoji: "🏭" },
  { title: "Team Manage Karo", duration: "2 min", emoji: "👥" },
]

export default function HelpPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto">
        <PageHeader title="Help & Support" subtitle="Koi bhi sawaal ho — hum hain" />

        {/* Support Buttons */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => toast.success("WhatsApp support se judiye! 💬 +91 98765 00000")}
            className="bg-[#25D366] text-white rounded-xl p-4 flex items-center gap-3 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div className="text-left">
              <p className="font-semibold text-sm">WhatsApp Support</p>
              <p className="text-white/70 text-xs">Seedha baat karein</p>
            </div>
          </motion.button>

          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => toast.success("Call karein: 1800-XXX-XXXX (toll free) 📞")}
            className="bg-blue-accent text-white rounded-xl p-4 flex items-center gap-3 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
              <Phone className="w-5 h-5" />
            </div>
            <div className="text-left">
              <p className="font-semibold text-sm">Call Support</p>
              <p className="text-white/70 text-xs">Mon–Sat 9AM–7PM</p>
            </div>
          </motion.button>
        </div>

        {/* FAQ Accordion */}
        <div className="bg-white rounded-xl border border-border mb-6 overflow-hidden">
          <div className="px-5 py-4 border-b border-border">
            <h2 className="font-lexend font-semibold text-text-primary">Aksar Pooche Jaane Wale Sawaal</h2>
            <p className="text-xs text-text-secondary">Frequently Asked Questions</p>
          </div>
          <div className="divide-y divide-border/50">
            {faqs.map((faq, i) => (
              <div key={i}>
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-4 hover:bg-page-bg transition-colors text-left"
                >
                  <span className="text-sm font-medium text-text-primary pr-4">{faq.q}</span>
                  <motion.div
                    animate={{ rotate: openFaq === i ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown className="w-4 h-4 text-text-placeholder flex-shrink-0" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-4">
                        <div className="bg-page-bg rounded-lg p-3">
                          <p className="text-sm text-text-secondary leading-relaxed">{faq.a}</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        {/* Video Tutorials */}
        <div className="bg-white rounded-xl border border-border overflow-hidden">
          <div className="px-5 py-4 border-b border-border">
            <h2 className="font-lexend font-semibold text-text-primary">Getting Started Videos</h2>
            <p className="text-xs text-text-secondary">Hindi mein sikho, 2–4 minute ke short videos</p>
          </div>
          <div className="divide-y divide-border/50">
            {videos.map((video, i) => (
              <motion.button
                key={i}
                whileHover={{ x: 2 }}
                onClick={() => toast.info("Video player coming soon! 🎬")}
                className="w-full flex items-center gap-4 px-5 py-3.5 hover:bg-page-bg transition-colors"
              >
                <div className="w-12 h-12 bg-page-bg rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                  {video.emoji}
                </div>
                <div className="flex-1 text-left">
                  <p className="text-sm font-medium text-text-primary">{video.title}</p>
                  <p className="text-xs text-text-secondary">{video.duration} • Hindi</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-brand-orange/10 flex items-center justify-center">
                  <Play className="w-3.5 h-3.5 text-brand-orange" fill="#FF6B3D" />
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Version Info */}
        <p className="text-center text-xs text-text-disabled mt-6">
          Bharat CRM v2.0.0 — Made with ❤️ in India 🇮🇳
        </p>
      </div>
    </AppLayout>
  )
}
