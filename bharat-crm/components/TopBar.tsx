"use client"

import { useState } from "react"
import Link from "next/link"
import { Search, Bell, Zap, X } from "lucide-react"
import { currentUser } from "@/lib/data"

export default function TopBar() {
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)

  return (
    <header className="h-14 bg-white border-b border-border fixed top-0 right-0 left-0 lg:left-60 z-20 flex items-center px-3 lg:px-5 gap-2">
      {/* Mobile Logo (hidden when search open) */}
      {!mobileSearchOpen && (
        <Link href="/dashboard" className="flex items-center gap-2 lg:hidden flex-shrink-0">
          <div className="w-8 h-8 rounded-lg bg-brand-orange flex items-center justify-center shadow-sm">
            <Zap className="w-4 h-4 text-white" fill="white" />
          </div>
          <span className="text-dark-navy font-lexend font-bold text-[15px]">Bharat CRM</span>
        </Link>
      )}

      {/* Mobile Search Bar (expands full width) */}
      {mobileSearchOpen ? (
        <div className="flex-1 flex items-center gap-2 lg:hidden">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-placeholder" />
            <input
              autoFocus
              type="text"
              placeholder="Leads, invoices dhundho..."
              className="w-full bg-page-bg rounded-xl pl-9 pr-4 py-2 text-sm text-text-primary placeholder-text-placeholder border border-border focus:border-brand-orange focus:outline-none"
            />
          </div>
          <button
            onClick={() => setMobileSearchOpen(false)}
            className="w-9 h-9 flex items-center justify-center rounded-xl bg-page-bg border border-border"
          >
            <X className="w-4 h-4 text-text-secondary" />
          </button>
        </div>
      ) : null}

      {/* Desktop search */}
      <div className="hidden lg:flex flex-1 max-w-sm">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-placeholder" />
          <input
            type="text"
            placeholder="Search leads, invoices..."
            className="w-full bg-page-bg rounded-lg pl-9 pr-4 py-2 text-sm text-text-primary placeholder-text-placeholder border border-transparent focus:border-border focus:outline-none focus:ring-1 focus:ring-blue-accent/30 transition-all"
          />
        </div>
      </div>

      <div className="flex-1 lg:hidden" />

      {/* Right actions */}
      <div className="flex items-center gap-1.5">
        {/* Search icon (mobile only, when search closed) */}
        {!mobileSearchOpen && (
          <button
            onClick={() => setMobileSearchOpen(true)}
            className="lg:hidden w-9 h-9 flex items-center justify-center rounded-xl hover:bg-page-bg transition-colors"
            aria-label="Search"
          >
            <Search className="w-5 h-5 text-text-secondary" />
          </button>
        )}

        {/* Notification bell */}
        {!mobileSearchOpen && (
          <button className="relative w-9 h-9 flex items-center justify-center rounded-xl hover:bg-page-bg transition-colors" aria-label="Notifications">
            <Bell className="w-5 h-5 text-text-secondary" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-brand-orange rounded-full ring-2 ring-white" />
          </button>
        )}

        {/* Clickable Profile Avatar */}
        {!mobileSearchOpen && (
          <Link
            href="/settings"
            title="Open profile settings"
            aria-label="Open profile settings"
            className="w-8 h-8 rounded-full bg-brand-orange flex items-center justify-center text-white text-xs font-bold cursor-pointer shadow-sm hover:ring-2 hover:ring-brand-orange/30 transition-all"
          >
            {currentUser.avatar}
          </Link>
        )}
      </div>
    </header>
  )
}
