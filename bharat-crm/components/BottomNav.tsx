"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Users, Plus, MessageCircle, BarChart3 } from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { icon: LayoutDashboard, label: "Home",      href: "/dashboard" },
  { icon: Users,           label: "Leads",     href: "/leads" },
  { icon: Plus,            label: "Add",       href: "/leads/new", special: true },
  { icon: MessageCircle,  label: "WhatsApp",  href: "/whatsapp" },
  { icon: BarChart3,       label: "Reports",   href: "/more/reports" },
]

export default function BottomNav() {
  const pathname = usePathname()

  return (
    <nav
      className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-border bottom-nav-safe"
      style={{ paddingBottom: "max(env(safe-area-inset-bottom, 8px), 8px)" }}
    >
      <div className="flex items-stretch h-14">
        {navItems.map((item) => {
          const active =
            pathname === item.href ||
            (!item.special && item.href !== "/dashboard" && pathname.startsWith(item.href))

          if (item.special) {
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex-1 flex items-center justify-center"
                aria-label="Add Lead"
              >
                <div className="w-12 h-12 rounded-2xl bg-brand-orange flex items-center justify-center shadow-lg shadow-brand-orange/30 -mt-3">
                  <Plus className="w-6 h-6 text-white" strokeWidth={2.5} />
                </div>
              </Link>
            )
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex-1 flex flex-col items-center justify-center gap-0.5 py-1 text-[11px] font-medium transition-colors",
                active ? "text-brand-orange" : "text-text-placeholder"
              )}
            >
              <item.icon
                className={cn("w-5 h-5 transition-transform", active ? "text-brand-orange scale-110" : "text-text-placeholder")}
              />
              <span className={active ? "text-brand-orange" : ""}>{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
