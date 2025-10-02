"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"
import { FiFilter } from "react-icons/fi"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AnnouncementBanner } from "@/components/announcement-banner"
import { useProducts } from "@/lib/products-store"

export default function ProductsPage() {
  const { products: allProducts } = useProducts()
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [selectedColor, setSelectedColor] = useState<string>("all")
  const [sortBy, setSortBy] = useState<string>("featured")

  const categories = ["all", ...Array.from(new Set(allProducts.map((p) => p.category)))]
  const categoryLabels: Record<string, string> = {
    all: "جميع الفئات",
    Modern: "عصري",
    Classic: "كلاسيكي",
    Luxury: "فاخر",
    Chic: "أنيق",
  }

  const colors = ["all", ...Array.from(new Set(allProducts.map((p) => p.color)))]
  const colorLabels: Record<string, string> = {
    all: "جميع الألوان",
    Rose: "وردي",
    Black: "أسود",
    Beige: "بيج",
    Bordeaux: "بوردو",
    Grey: "رمادي",
    White: "أبيض",
    Brown: "بني",
    Green: "أخضر",
  }

  let filteredProducts = allProducts.filter((product) => {
    const categoryMatch = selectedCategory === "all" || product.category === selectedCategory
    const colorMatch = selectedColor === "all" || product.color === selectedColor
    return categoryMatch && colorMatch
  })

  if (sortBy === "price-low") {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price)
  } else if (sortBy === "price-high") {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <AnnouncementBanner />
      <Header />
      <main className="flex-1">
        {/* Page Header */}
        <section className="bg-primary text-primary-foreground py-12">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">منتجاتنا</h1>
            <p className="text-lg text-primary-foreground/80">استكشفي مجموعتنا الحصرية من العبايات الأنيقة</p>
          </div>
        </section>

        {/* Filters Section */}
        <section className="py-8 border-b border-border">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
              <div className="flex items-center gap-2">
                <FiFilter className="h-5 w-5 text-muted-foreground" />
                <span className="font-medium">الفلاتر:</span>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                {/* Category Filter */}
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-full sm:w-[180px]">
                    <SelectValue placeholder="الفئة" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {categoryLabels[cat] || cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {/* Color Filter */}
                <Select value={selectedColor} onValueChange={setSelectedColor}>
                  <SelectTrigger className="w-full sm:w-[180px]">
                    <SelectValue placeholder="اللون" />
                  </SelectTrigger>
                  <SelectContent>
                    {colors.map((color) => (
                      <SelectItem key={color} value={color}>
                        {colorLabels[color] || color}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {/* Sort By */}
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-full sm:w-[180px]">
                    <SelectValue placeholder="ترتيب حسب" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="featured">مميز</SelectItem>
                    <SelectItem value="price-low">السعر: من الأقل للأعلى</SelectItem>
                    <SelectItem value="price-high">السعر: من الأعلى للأقل</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Active Filters */}
            {(selectedCategory !== "all" || selectedColor !== "all") && (
              <div className="flex gap-2 mt-4 flex-wrap">
                {selectedCategory !== "all" && (
                  <Button variant="secondary" size="sm" onClick={() => setSelectedCategory("all")}>
                    {categoryLabels[selectedCategory] || selectedCategory} ×
                  </Button>
                )}
                {selectedColor !== "all" && (
                  <Button variant="secondary" size="sm" onClick={() => setSelectedColor("all")}>
                    {colorLabels[selectedColor] || selectedColor} ×
                  </Button>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            {filteredProducts.length > 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              >
                {filteredProducts.map((product) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <div className="text-center py-12">
                <p className="text-lg text-muted-foreground">لا توجد منتجات تطابق الفلاتر المحددة.</p>
                <Button
                  className="mt-4"
                  onClick={() => {
                    setSelectedCategory("all")
                    setSelectedColor("all")
                  }}
                >
                  مسح الفلاتر
                </Button>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
