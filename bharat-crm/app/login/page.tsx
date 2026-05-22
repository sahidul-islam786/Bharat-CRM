"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Zap, Shield, Users, TrendingUp, Eye, EyeOff } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"

const trustBadges = [
  { icon: Shield, text: "GST Ready" },
  { icon: Users, text: "10,000+ Users" },
  { icon: TrendingUp, text: "IndiaMart Integration" },
]

export default function LoginPage() {
  const router = useRouter()
  const [phone, setPhone] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleLogin = async () => {
    if (!phone || !password) {
      toast.error("Phone aur password daalein!")
      return
    }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    toast.success("Login ho gaya! Swagat hai 🙏")
    router.push("/dashboard")
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Left Panel - Dark Navy (Desktop) */}
      <div className="hidden lg:flex lg:w-1/2 bg-dark-navy flex-col justify-between p-12">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-brand-orange flex items-center justify-center">
            <Zap className="w-6 h-6 text-white" fill="white" />
          </div>
          <div>
            <p className="text-white font-lexend font-bold text-xl">Bharat CRM</p>
            <p className="text-white/40 text-xs">for Indian SMBs</p>
          </div>
        </div>

        {/* Main tagline */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-5xl font-bold font-hind leading-tight mb-2" style={{ color: "#FF9933" }}>
              आपका Business,
            </p>
            <p className="text-5xl font-bold font-hind leading-tight mb-6" style={{ color: "#FFFFFF" }}>
              आपकी भाषा।
            </p>
            <p className="text-white/60 text-lg leading-relaxed max-w-md">
              India&apos;s first CRM built for IndiaMart, JustDial, and WhatsApp leads.
              In your language, for your business.
            </p>
          </motion.div>

          {/* Trust Badges */}
          <div className="flex flex-wrap gap-3 mt-8">
            {trustBadges.map((badge) => (
              <div key={badge.text} className="flex items-center gap-2 bg-white/10 rounded-lg px-3 py-2">
                <badge.icon className="w-4 h-4 text-india-saffron" />
                <span className="text-white/80 text-sm font-medium">{badge.text}</span>
              </div>
            ))}
          </div>

          {/* Quote */}
          <p className="mt-8 text-white/30 text-sm italic">
            &ldquo;Maine apna pehla ₹10L deal Bharat CRM se close kiya!&rdquo; — Rajesh, Mumbai Steel Trader
          </p>
        </div>

        {/* Bottom decorative */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-1 bg-india-saffron rounded-full" />
          <div className="w-4 h-1 bg-white/20 rounded-full" />
          <div className="w-2 h-1 bg-white/10 rounded-full" />
        </div>
      </div>

      {/* Right Panel - White Form */}
      <div className="flex-1 flex flex-col bg-white">
        {/* Mobile Header */}
        <div className="lg:hidden bg-brand-orange px-6 py-8 text-white">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" fill="white" />
            </div>
            <span className="font-lexend font-bold text-xl">Bharat CRM</span>
          </div>
          <p className="font-hind text-2xl font-bold opacity-90">Aapka Business, Aapki Bhasha</p>
        </div>

        {/* Form */}
        <div className="flex-1 flex items-center justify-center px-6 py-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-sm"
          >
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-text-primary font-lexend">Welcome Back! 🙏</h2>
              <p className="text-text-secondary text-sm mt-1">Login karein aur kaam shuru karein</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">
                  Mobile Number / Email
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-text-secondary font-medium">
                    🇮🇳 +91
                  </span>
                  <input
                    type="text"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder="98765 43210"
                    className="w-full border border-border rounded-lg pl-16 pr-4 py-3 text-base text-text-primary placeholder-text-placeholder focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition-all"
                    inputMode="numeric"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Password daalein"
                    className="w-full border border-border rounded-lg px-4 py-3 pr-11 text-base text-text-primary placeholder-text-placeholder focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition-all"
                    onKeyDown={e => e.key === "Enter" && handleLogin()}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-text-placeholder hover:text-text-secondary"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                <div className="flex justify-end mt-1">
                  <button className="text-xs text-blue-accent hover:underline">Password bhool gaye?</button>
                </div>
              </div>

              <Button
                onClick={handleLogin}
                disabled={loading}
                size="lg"
                className="w-full text-base font-semibold"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Login ho raha hai...
                  </span>
                ) : (
                  "Login Karein"
                )}
              </Button>
            </div>

            <div className="mt-6 text-center">
              <p className="text-text-secondary text-sm">
                Naya account chahiye?{" "}
                <button
                  onClick={() => router.push("/onboarding")}
                  className="text-brand-orange font-semibold hover:underline"
                >
                  Free Register Karein
                </button>
              </p>
            </div>

            {/* Demo hint */}
            <div className="mt-4 p-3 bg-page-bg rounded-lg border border-border">
              <p className="text-xs text-text-secondary text-center">
                Demo: Koi bhi number + password daalein to login karein
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
