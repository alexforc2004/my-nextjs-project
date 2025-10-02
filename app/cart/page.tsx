"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { FiTrash2, FiMinus, FiPlus, FiShoppingBag } from "react-icons/fi"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useCart } from "@/lib/cart-context"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart()

  if (cart.length === 0) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-background py-12">
          <div className="container mx-auto px-4">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-20">
              <FiShoppingBag className="mx-auto h-24 w-24 text-muted-foreground mb-6" />
              <h2 className="text-3xl font-bold mb-4">السلة فارغة</h2>
              <p className="text-muted-foreground mb-8">لم تقم بإضافة أي منتجات إلى السلة بعد</p>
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
            سلة التسوق
          </motion.h1>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item, index) => (
                <motion.div
                  key={`${item.id}-${item.size}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="p-4">
                    <div className="flex gap-4">
                      <div className="relative h-24 w-24 flex-shrink-0 rounded-lg overflow-hidden">
                        <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                      </div>

                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-1">{item.name}</h3>
                        {item.size && <p className="text-sm text-muted-foreground mb-2">المقاس: {item.size}</p>}
                        <p className="text-lg font-bold text-primary">{item.price} درهم</p>
                      </div>

                      <div className="flex flex-col items-end justify-between">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeFromCart(item.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <FiTrash2 className="h-5 w-5" />
                        </Button>

                        <div className="flex items-center gap-2 border rounded-lg">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="h-8 w-8"
                          >
                            <FiMinus className="h-4 w-4" />
                          </Button>
                          <span className="w-8 text-center font-semibold">{item.quantity}</span>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="h-8 w-8"
                          >
                            <FiPlus className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
                <Card className="p-6 sticky top-24">
                  <h2 className="text-2xl font-bold mb-6">ملخص الطلب</h2>

                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between text-lg">
                      <span>المجموع الفرعي:</span>
                      <span className="font-semibold">{cartTotal} درهم</span>
                    </div>
                    <div className="flex justify-between text-lg">
                      <span>التوصيل:</span>
                      <span className="font-semibold text-green-600">مجاني</span>
                    </div>
                    <div className="border-t pt-4">
                      <div className="flex justify-between text-xl font-bold">
                        <span>المجموع الكلي:</span>
                        <span className="text-primary">{cartTotal} درهم</span>
                      </div>
                    </div>
                  </div>

                  <Link href="/checkout">
                    <Button size="lg" className="w-full">
                      إتمام الطلب
                    </Button>
                  </Link>

                  <Link href="/products">
                    <Button variant="outline" size="lg" className="w-full mt-3 bg-transparent">
                      متابعة التسوق
                    </Button>
                  </Link>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
