"use client"

import Sidebar from "./Sidebar"
import TopBar from "./TopBar"
import BottomNav from "./BottomNav"

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-page-bg">
      <Sidebar />
      <TopBar />
      {/* pt-14 = topbar height. pb-20 lg:pb-0 = space for bottom nav on mobile */}
      <main className="lg:ml-60 pt-14 pb-24 lg:pb-6 min-h-screen">
        <div className="px-3 py-4 lg:px-6 lg:py-6">
          {children}
        </div>
      </main>
      <BottomNav />
    </div>
  )
}
