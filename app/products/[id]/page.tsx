"use client"

import type React from "react"

import { useState } from "react"
import { useParams } from "next/navigation"
import { motion } from "framer-motion"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { FiHeart, FiShoppingCart, FiStar } from "react-icons/fi"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { AnnouncementBanner } from "@/components/announcement-banner"
import { useCart } from "@/lib/cart-context"
import { useWishlist } from "@/lib/wishlist-context"

// Mock product data
const products = [
  {
    id: "1",
    name: "Abaya Elegante Rose",
    image: "/elegant-pink-moroccan-abaya-modern.jpg",
    originalPrice: 500,
    discountedPrice: 450,
    discount: 10,
    category: "Modern",
    color: "Rose",
    description: "Elegant modern abaya in beautiful rose color, perfect for special occasions.",
    sizes: ["S", "M", "L", "XL"],
    material: "Premium Cotton Blend",
    care: "Hand wash or gentle machine wash",
  },
]

export default function ProductDetailPage() {
  const params = useParams()
  const product = products.find((p) => p.id === params.id) || products[0]

  const [selectedSize, setSelectedSize] = useState<string>("")
  const [quantity, setQuantity] = useState(1)
  const [reviewName, setReviewName] = useState("")
  const [reviewComment, setReviewComment] = useState("")
  const [rating, setRating] = useState(5)
  const { addToCart } = useCart()
  const { addToWishlist, isInWishlist } = useWishlist()
  const [showNotification, setShowNotification] = useState(false)

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("الرجاء اختيار المقاس")
      return
    }
    addToCart({
      id: Number(product.id),
      name: product.name,
      image: product.image,
      price: product.discountedPrice,
      quantity: quantity,
      size: selectedSize,
      color: product.color,
    })
    setShowNotification(true)
    setTimeout(() => setShowNotification(false), 2000)
  }

  const handleAddToWishlist = () => {
    addToWishlist({
      id: Number(product.id),
      name: product.name,
      image: product.image,
      price: product.discountedPrice,
      originalPrice: product.originalPrice,
      discount: product.discount,
      category: product.category,
      color: product.color,
    })
  }

  const inWishlist = isInWishlist(Number(product.id))

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle review submission
    console.log("[v0] Review submitted:", { reviewName, reviewComment, rating })
    setReviewName("")
    setReviewComment("")
    setRating(5)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <AnnouncementBanner />
      <Header />
      <main className="flex-1 py-12">
        {showNotification && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-success text-success-foreground px-6 py-3 rounded-lg shadow-lg text-base font-medium"
          >
            تمت الإضافة إلى السلة ✓
          </motion.div>
        )}

        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Image */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative aspect-[3/4] rounded-lg overflow-hidden bg-muted"
            >
              <img
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.discount > 0 && (
                <div className="absolute top-4 right-4 bg-destructive text-destructive-foreground px-3 py-1 rounded-full text-sm font-semibold">
                  -{product.discount}%
                </div>
              )}
            </motion.div>

            {/* Product Details */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold mb-2">{product.name}</h1>
                <p className="text-muted-foreground">{product.category}</p>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-3xl font-bold text-primary">{product.discountedPrice} درهم</span>
                {product.discount > 0 && (
                  <span className="text-xl text-muted-foreground line-through">{product.originalPrice} درهم</span>
                )}
              </div>

              <p className="text-foreground leading-relaxed">{product.description}</p>

              {/* Size Selection */}
              <div className="space-y-3">
                <Label>اختاري المقاس</Label>
                <div className="flex gap-2">
                  {product.sizes.map((size) => (
                    <Button
                      key={size}
                      variant={selectedSize === size ? "default" : "outline"}
                      onClick={() => setSelectedSize(size)}
                      className="w-16"
                    >
                      {size}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="space-y-3">
                <Label>الكمية</Label>
                <div className="flex items-center gap-3">
                  <Button variant="outline" size="icon" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                    -
                  </Button>
                  <span className="w-12 text-center font-medium">{quantity}</span>
                  <Button variant="outline" size="icon" onClick={() => setQuantity(quantity + 1)}>
                    +
                  </Button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <Button className="flex-1" size="lg" onClick={handleAddToCart}>
                  <FiShoppingCart className="ml-2 h-5 w-5" />
                  أضف إلى السلة
                </Button>
                <Button variant="outline" size="lg" onClick={handleAddToWishlist}>
                  <FiHeart className={`h-5 w-5 ${inWishlist ? "fill-destructive text-destructive" : ""}`} />
                </Button>
              </div>

              {/* Product Info Tabs */}
              <Tabs defaultValue="details" className="mt-8">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="details">التفاصيل</TabsTrigger>
                  <TabsTrigger value="reviews">التقييمات</TabsTrigger>
                </TabsList>
                <TabsContent value="details" className="space-y-4 pt-4">
                  <div>
                    <h3 className="font-semibold mb-2">المادة</h3>
                    <p className="text-muted-foreground">{product.material}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">تعليمات العناية</h3>
                    <p className="text-muted-foreground">{product.care}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">اللون</h3>
                    <p className="text-muted-foreground">{product.color}</p>
                  </div>
                </TabsContent>
                <TabsContent value="reviews" className="pt-4">
                  <form onSubmit={handleSubmitReview} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">الاسم</Label>
                      <Input id="name" value={reviewName} onChange={(e) => setReviewName(e.target.value)} required />
                    </div>
                    <div className="space-y-2">
                      <Label>التقييم</Label>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button key={star} type="button" onClick={() => setRating(star)} className="text-2xl">
                            <FiStar
                              className={star <= rating ? "fill-primary text-primary" : "text-muted-foreground"}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="comment">تعليقك</Label>
                      <Textarea
                        id="comment"
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                        rows={4}
                        required
                      />
                    </div>
                    <Button type="submit">إرسال التقييم</Button>
                  </form>
                </TabsContent>
              </Tabs>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
