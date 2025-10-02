"use client"

import type React from "react"
import { motion } from "framer-motion"
import { FiHeart, FiShoppingCart } from "react-icons/fi"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useCart } from "@/lib/cart-context"
import { useWishlist } from "@/lib/wishlist-context"
import { useState } from "react"
import type { Product } from "@/lib/products-store"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart()
  const { addToWishlist, isInWishlist } = useWishlist()
  const [showNotification, setShowNotification] = useState(false)

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addToCart({
      id: product.id,
      name: product.name,
      image: product.image,
      price: product.price,
      color: product.color,
    })
    setShowNotification(true)
    setTimeout(() => setShowNotification(false), 2000)
  }

  const handleAddToWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    addToWishlist({
      id: product.id,
      name: product.name,
      image: product.image,
      price: product.price,
      originalPrice: product.originalPrice,
      discount: product.discount,
      category: product.category,
      color: product.color,
    })
  }

  const inWishlist = isInWishlist(product.id)

  return (
    <motion.div
      whileHover={{ y: -4, transition: { duration: 0.3 } }}
      className="bg-card rounded-lg overflow-hidden border border-border cursor-pointer transition-all duration-300 hover:border-primary hover:shadow-lg group relative"
    >
      {showNotification && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="absolute top-4 left-1/2 -translate-x-1/2 z-20 bg-success text-success-foreground px-4 py-2 rounded-lg shadow-lg text-sm font-medium"
        >
          تمت الإضافة إلى السلة ✓
        </motion.div>
      )}

      <Link href={`/products/${product.id}`}>
        <div className="relative overflow-hidden">
          {product.discount && product.discount > 0 && (
            <div className="absolute top-3 right-3 z-10 bg-success text-success-foreground px-3 py-1 rounded-full text-sm font-semibold">
              -{product.discount}%
            </div>
          )}

          <div className="aspect-[3/4] overflow-hidden bg-muted">
            <img
              src={product.image || "/placeholder.svg"}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>

          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
            <Button size="icon" variant="secondary" className="rounded-full" onClick={handleAddToWishlist}>
              <FiHeart className={`h-5 w-5 ${inWishlist ? "fill-destructive text-destructive" : ""}`} />
            </Button>
            <Button size="icon" variant="secondary" className="rounded-full" onClick={handleAddToCart}>
              <FiShoppingCart className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </Link>

      <div className="p-4 space-y-2">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>{product.category}</span>
          <span>•</span>
          <span>{product.color}</span>
        </div>

        <h3 className="font-semibold text-lg line-clamp-1">{product.name}</h3>

        <div className="flex items-center gap-2">
          <span className="text-xl font-bold text-primary">{product.price} درهم</span>
          {product.discount && product.discount > 0 && product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">{product.originalPrice} درهم</span>
          )}
        </div>

        <Link href={`/products/${product.id}`}>
          <Button
            variant="outline"
            className="w-full mt-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
          >
            المزيد من التفاصيل
          </Button>
        </Link>
      </div>
    </motion.div>
  )
}
