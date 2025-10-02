"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { FiTrash2, FiShoppingCart, FiHeart } from "react-icons/fi"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useWishlist } from "@/lib/wishlist-context"
import { useCart } from "@/lib/cart-context"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function WishlistPage() {
  const { wishlist, removeFromWishlist } = useWishlist()
  const { addToCart } = useCart()

  const handleAddToCart = (item: any) => {
    addToCart({
      id: item.id,
      name: item.name,
      image: item.image,
      price: item.price,
    })
  }

  if (wishlist.length === 0) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-background py-12">
          <div className="container mx-auto px-4">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-20">
              <FiHeart className="mx-auto h-24 w-24 text-muted-foreground mb-6" />
              <h2 className="text-3xl font-bold mb-4">قائمة المفضلة فارغة</h2>
              <p className="text-muted-foreground mb-8">لم تقم بإضافة أي منتجات إلى المفضلة بعد</p>
              <Link href="/products">
                <Button size="lg">تصفح المنتجات</Button>
              </Link>
            </motion.div>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background py-12">
        <div className="container mx-auto px-4">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold mb-8 text-center"
          >
            قائمة المفضلة
          </motion.h1>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {wishlist.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden group">
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      fill
                      className="object-cover transition-transform group-hover:scale-110"
                    />
                    <Button
                      variant="destructive"
                      size="icon"
                      className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => removeFromWishlist(item.id)}
                    >
                      <FiTrash2 className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="p-4">
                    <h3 className="font-semibold text-lg mb-2 line-clamp-1">{item.name}</h3>
                    <p className="text-xl font-bold text-primary mb-4">{item.price} درهم</p>

                    <div className="flex gap-2">
                      <Button className="flex-1" onClick={() => handleAddToCart(item)}>
                        <FiShoppingCart className="ml-2 h-4 w-4" />
                        أضف للسلة
                      </Button>
                      <Link href={`/products/${item.id}`} className="flex-1">
                        <Button variant="outline" className="w-full bg-transparent">
                          عرض
                        </Button>
                      </Link>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
