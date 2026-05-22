"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Users,
  MessageCircle,
  FileText,
  Package,
  UserCog,
  BarChart3,
  Settings,
  HelpCircle,
  Zap,
  Calendar,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { currentUser } from "@/lib/data"

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: Users, label: "Leads", href: "/leads" },
  { icon: Calendar, label: "Follow-ups", href: "/followups" },
  { icon: MessageCircle, label: "WhatsApp", href: "/whatsapp" },
  { icon: FileText, label: "Invoices", href: "/invoices" },
  { icon: Package, label: "Products", href: "/products" },
  { icon: UserCog, label: "Team", href: "/team" },
  { icon: BarChart3, label: "Reports", href: "/more/reports" },
  { icon: Settings, label: "Settings", href: "/settings" },
  { icon: HelpCircle, label: "Help", href: "/help" },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="hidden lg:flex flex-col w-60 min-h-screen bg-dark-navy fixed left-0 top-0 z-30">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-white/10">
        <div className="w-9 h-9 rounded-lg bg-brand-orange flex items-center justify-center">
          <Zap className="w-5 h-5 text-white" fill="white" />
        </div>
        <div>
          <p className="text-white font-lexend font-bold text-base leading-tight">Bharat CRM</p>
          <p className="text-white/40 text-[10px] font-hind">Aapka Business</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => {
          const active = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href))
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-all duration-150 group",
                active
                  ? "bg-brand-orange/15 text-brand-orange border-l-2 border-brand-orange"
                  : "text-white/60 hover:text-white hover:bg-white/10 border-l-2 border-transparent"
              )}
            >
              <item.icon className={cn("w-4.5 h-4.5 flex-shrink-0", active ? "text-brand-orange" : "text-white/50 group-hover:text-white")} size={18} />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>

      {/* User info at bottom */}
      <div className="px-4 py-4 border-t border-white/10">
        <Link href="/settings" className="flex items-center gap-3 rounded-lg p-2 -m-2 hover:bg-white/10 transition-colors" title="Open profile settings">
          <div className="w-9 h-9 rounded-full bg-brand-orange flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
            {currentUser.avatar}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-sm font-medium truncate">{currentUser.name}</p>
            <p className="text-white/40 text-[11px] truncate">{currentUser.business}</p>
          </div>
          <span className="text-[10px] bg-india-saffron/20 text-india-saffron px-1.5 py-0.5 rounded font-medium">
            {currentUser.plan}
          </span>
        </Link>
      </div>
    </aside>
  )
}
