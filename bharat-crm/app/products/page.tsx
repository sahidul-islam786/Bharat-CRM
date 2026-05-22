"use client"

import { useState } from "react"
import { Plus, Search } from "lucide-react"
import { toast } from "sonner"
import AppLayout from "@/components/AppLayout"
import PageHeader from "@/components/PageHeader"
import ProductCard from "@/components/ProductCard"
import { Button } from "@/components/ui/button"
import { products } from "@/lib/data"

const categories = ["All", "Pipes", "Bars", "Sheets", "Angles", "Sections", "Plates", "Wire", "Mesh"]

export default function ProductsPage() {
  const [search, setSearch] = useState("")
  const [activeCategory, setActiveCategory] = useState("All")

  const filtered = products.filter(p => {
    const matchSearch = !search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase()) ||
      p.hsnCode.includes(search)
    const matchCategory = activeCategory === "All" || p.category === activeCategory
    return matchSearch && matchCategory
  })

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto">
        <PageHeader
          title="Product Catalog"
          subtitle={`${products.length} products`}
          actions={
            <Button onClick={() => toast.success("Product add form khul raha hai!")}>
              <Plus className="w-4 h-4" />
              Add Product
            </Button>
          }
        />

        {/* Search */}
        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1 relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-placeholder" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Product, SKU, HSN dhundho..."
              className="w-full bg-white border border-border rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange"
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-5">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? "bg-dark-navy text-white"
                  : "bg-white border border-border text-text-secondary hover:text-text-primary hover:bg-page-bg"
              }`}
            >
              {cat}
              {cat !== "All" && (
                <span className="ml-1 text-[10px] opacity-60">
                  ({products.filter(p => p.category === cat).length})
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-text-secondary">
            <p>Koi product nahi mila</p>
          </div>
        )}

        {/* Desktop Table View */}
        <div className="hidden lg:block mt-8">
          <div className="bg-white rounded-xl border border-border overflow-hidden">
            <div className="px-5 py-4 border-b border-border">
              <h3 className="font-semibold text-text-primary font-lexend">Product List (Table View)</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-page-bg">
                  <tr>
                    {["Product Name", "SKU", "Category", "HSN", "Price", "Unit", "GST", "Stock"].map(h => (
                      <th key={h} className="text-left py-3 px-4 text-xs font-semibold text-text-secondary">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filtered.map(p => (
                    <tr key={p.id} className="hover:bg-page-bg/50 transition-colors">
                      <td className="py-3 px-4 text-sm font-medium text-text-primary">{p.name}</td>
                      <td className="py-3 px-4 text-xs text-text-secondary font-mono">{p.sku}</td>
                      <td className="py-3 px-4">
                        <span className="text-xs bg-page-bg text-text-secondary px-2 py-0.5 rounded">{p.category}</span>
                      </td>
                      <td className="py-3 px-4 text-xs text-text-secondary font-mono">{p.hsnCode}</td>
                      <td className="py-3 px-4 text-sm font-bold text-brand-orange">₹{p.price}</td>
                      <td className="py-3 px-4 text-xs text-text-secondary">{p.unit}</td>
                      <td className="py-3 px-4 text-xs text-text-secondary">{p.gstRate}%</td>
                      <td className="py-3 px-4">
                        <span className={`text-xs font-medium ${p.stock < 500 ? "text-danger" : "text-success"}`}>
                          {p.stock.toLocaleString("en-IN")}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
