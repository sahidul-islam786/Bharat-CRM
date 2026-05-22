"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { type LucideIcon } from "lucide-react"

interface StatCardProps {
  icon: LucideIcon
  value: string
  label: string
  trend?: string
  trendUp?: boolean
  href?: string
  iconBg?: string
  iconColor?: string
  valueColor?: string
}

export default function StatCard({
  icon: Icon,
  value,
  label,
  trend,
  trendUp,
  href,
  iconBg = "#F4F7FA",
  iconColor = "#1E2E3D",
  valueColor = "#1E2E3D",
}: StatCardProps) {
  const content = (
    <motion.div
      whileHover={{ y: -3, boxShadow: "0 8px 24px rgba(0,0,0,0.10)" }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-xl border border-border p-3 lg:p-4 cursor-pointer h-full"
    >
      <div className="flex items-start justify-between mb-2 lg:mb-3">
        <div
          className="w-8 h-8 lg:w-10 lg:h-10 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{ background: iconBg }}
        >
          <Icon className="w-4 h-4 lg:w-5 lg:h-5" style={{ color: iconColor }} />
        </div>
        {trend && (
          <span className={`text-[10px] lg:text-xs font-semibold px-1.5 py-0.5 rounded ${trendUp ? "bg-success/10 text-success" : "bg-danger/10 text-danger"}`}>
            {trend}
          </span>
        )}
      </div>
      {/* Responsive font size: smaller on mobile */}
      <p className="text-lg lg:text-2xl font-bold font-lexend leading-tight" style={{ color: valueColor }}>
        {value}
      </p>
      <p className="text-text-secondary text-xs lg:text-sm mt-0.5 lg:mt-1 leading-snug">{label}</p>
    </motion.div>
  )

  if (href) return <Link href={href} className="block h-full">{content}</Link>
  return content
}
