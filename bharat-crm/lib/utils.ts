import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatIndianPrice(amount: number): string {
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)}Cr`
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`
  if (amount >= 1000) return `₹${(amount / 1000).toFixed(0)}K`
  return `₹${amount.toLocaleString("en-IN")}`
}

export function formatIndianPriceFull(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`
}

const ones = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine",
  "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"]
const tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"]

function numToWords(n: number): string {
  if (n === 0) return ""
  if (n < 20) return ones[n]
  if (n < 100) return tens[Math.floor(n / 10)] + (n % 10 !== 0 ? " " + ones[n % 10] : "")
  if (n < 1000) return ones[Math.floor(n / 100)] + " Hundred" + (n % 100 !== 0 ? " " + numToWords(n % 100) : "")
  if (n < 100000) return numToWords(Math.floor(n / 1000)) + " Thousand" + (n % 1000 !== 0 ? " " + numToWords(n % 1000) : "")
  if (n < 10000000) return numToWords(Math.floor(n / 100000)) + " Lakh" + (n % 100000 !== 0 ? " " + numToWords(n % 100000) : "")
  return numToWords(Math.floor(n / 10000000)) + " Crore" + (n % 10000000 !== 0 ? " " + numToWords(n % 10000000) : "")
}

export function amountInWords(amount: number): string {
  const rupees = Math.floor(amount)
  const paise = Math.round((amount - rupees) * 100)
  let result = "Rupees " + (numToWords(rupees) || "Zero")
  if (paise > 0) result += " and " + numToWords(paise) + " Paise"
  return result + " Only"
}

export function getStageColor(stage: string): string {
  const map: Record<string, string> = {
    NEW: "#516F90", CALLED: "#0085A1",
    WARM: "#9B6A00", HOT: "#FF6B3D",
    WON: "#006B5A", LOST: "#B30000",
  }
  return map[stage] || "#516F90"
}

export function getStageBg(stage: string): string {
  const map: Record<string, string> = {
    NEW: "#EEF0F3", CALLED: "#E0F4FF",
    WARM: "#FFF5D6", HOT: "#FFF0EC",
    WON: "#D4F5F0", LOST: "#FFE0E1",
  }
  return map[stage] || "#EEF0F3"
}

export function getAIScoreColor(score: number): string {
  if (score >= 80) return "#00B69B"
  if (score >= 60) return "#F5BE5E"
  return "#F04E55"
}

export function getSourceEmoji(source: string): string {
  const map: Record<string, string> = {
    "IndiaMart Lead": "🏭",
    "IndiaMart": "🏭",
    "JustDial Lead": "📞",
    "JustDial": "📞",
    "WhatsApp Direct": "💬",
    "Facebook Ad": "📘",
    "Instagram Ad": "📸",
    "Google Ad": "🔍",
    "Website Form": "🌐",
    "Walk-in": "🚶",
    "Phone Call": "📱",
    "Reference": "👥",
    "Exhibition or Event": "🎪",
  }
  return map[source] || "📋"
}

export function getInitials(name: string): string {
  return name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2)
}

export function getRelativeTime(timestamp: string): string {
  const now = new Date("2026-05-20")
  const date = new Date(timestamp)
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)
  if (diffMins < 1) return "Just now"
  if (diffMins < 60) return `${diffMins} min ago`
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`
  if (diffDays === 1) return "Yesterday"
  if (diffDays < 7) return `${diffDays} days ago`
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "short" })
}

export function calculateGST(subtotal: number, gstRate: number, sameState: boolean) {
  const gstAmount = subtotal * (gstRate / 100)
  if (sameState) {
    return { cgst: gstAmount / 2, sgst: gstAmount / 2, igst: 0, total: subtotal + gstAmount }
  }
  return { cgst: 0, sgst: 0, igst: gstAmount, total: subtotal + gstAmount }
}

export function formatDate(dateStr: string): string {
  if (!dateStr) return "—"
  const date = new Date(dateStr)
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
}
