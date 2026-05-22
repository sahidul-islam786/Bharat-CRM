"use client"

import { Package, AlertCircle } from "lucide-react"
import { motion } from "framer-motion"
import { formatIndianPriceFull } from "@/lib/utils"

interface Product {
  id: string
  name: string
  sku: string
  unit: string
  price: number
  gstRate: number
  hsnCode: string
  category: string
  stock: number
  minOrderQty: number
}

interface ProductCardProps {
  product: Product
}

const categoryColors: Record<string, { color: string; bg: string }> = {
  Pipes: { color: "#0085A1", bg: "#E0F4FF" },
  Bars: { color: "#FF6B3D", bg: "#FFF0EC" },
  Sheets: { color: "#7B61FF", bg: "#EDE8FF" },
  Angles: { color: "#00B69B", bg: "#D4F5F0" },
  Sections: { color: "#9B6A00", bg: "#FFF5D6" },
  Plates: { color: "#516F90", bg: "#EEF0F3" },
  Wire: { color: "#25D366", bg: "#DCF8C6" },
  Mesh: { color: "#1877F2", bg: "#E8F0FE" },
}

export default function ProductCard({ product }: ProductCardProps) {
  const catStyle = categoryColors[product.category] || { color: "#516F90", bg: "#EEF0F3" }
  const lowStock = product.stock < 500

  return (
    <motion.div
      whileHover={{ y: -2, boxShadow: "0 4px 16px rgba(0,0,0,0.08)" }}
      transition={{ duration: 0.15 }}
      className="bg-white rounded-xl border border-border p-4"
    >
      <div className="flex items-start justify-between mb-3">
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center"
          style={{ background: catStyle.bg }}
        >
          <Package className="w-5 h-5" style={{ color: catStyle.color }} />
        </div>
        <span
          className="text-xs font-medium px-2 py-0.5 rounded-full"
          style={{ background: catStyle.bg, color: catStyle.color }}
        >
          {product.category}
        </span>
      </div>

      <h3 className="font-semibold text-text-primary text-sm mb-1 leading-snug">{product.name}</h3>
      <p className="text-xs text-text-placeholder mb-3">SKU: {product.sku}</p>

      <div className="flex items-baseline gap-1 mb-1">
        <span className="text-lg font-bold text-brand-orange font-lexend">
          {formatIndianPriceFull(product.price)}
        </span>
        <span className="text-xs text-text-secondary">/ {product.unit}</span>
      </div>

      <div className="flex items-center justify-between text-xs text-text-secondary mb-3">
        <span>HSN: {product.hsnCode}</span>
        <span>GST: {product.gstRate}%</span>
      </div>

      <div className="flex items-center justify-between text-xs">
        <div className={`flex items-center gap-1 ${lowStock ? "text-danger" : "text-success"}`}>
          {lowStock && <AlertCircle className="w-3 h-3" />}
          <span>Stock: {product.stock.toLocaleString("en-IN")} {product.unit}s</span>
        </div>
        <span className="text-text-placeholder">Min: {product.minOrderQty} {product.unit}s</span>
      </div>
    </motion.div>
  )
}
