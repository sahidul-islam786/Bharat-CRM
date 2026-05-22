"use client"

import { Zap, ArrowRight } from "lucide-react"
import { motion } from "framer-motion"
import Link from "next/link"

const defaultBriefing = "Aaj 5 follow-ups due hain. Fatima Khan ka invoice ₹4.67L overdue — abhi remind karein. Suresh Nair ka quote ₹4.03L pending — VIP referral, aaj close karein. Ravi Kumar aaj sabse active hai — 14 calls!"

export default function AIBriefingCard({
  briefing = defaultBriefing,
}: {
  briefing?: string
  onAction?: () => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative overflow-hidden rounded-xl p-4"
      style={{ background: "linear-gradient(135deg, #7B61FF 0%, #5B41DF 100%)" }}
    >
      {/* Decorative blobs */}
      <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-white/10 pointer-events-none" />
      <div className="absolute -bottom-4 -left-4 w-16 h-16 rounded-full bg-white/5 pointer-events-none" />

      <div className="relative">
        {/* Title row */}
        <div className="flex items-center gap-2 mb-2">
          <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0">
            <Zap className="w-4 h-4 text-white" fill="white" />
          </div>
          <div>
            <p className="text-white font-semibold text-sm leading-tight">Priya AI Daily Briefing</p>
            <p className="text-white/60 text-[10px]">Powered by Bharat AI</p>
          </div>
        </div>

        {/* Briefing text — slightly shorter on mobile via line-clamp */}
        <p className="text-white/90 text-xs lg:text-sm leading-relaxed mb-3 line-clamp-3 lg:line-clamp-none">
          {briefing}
        </p>

        <Link href="/followups">
          <button className="flex items-center gap-2 text-xs font-semibold text-white/80 hover:text-white transition-colors group">
            <span>Aaj ke follow-ups dekho</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </Link>
      </div>
    </motion.div>
  )
}
