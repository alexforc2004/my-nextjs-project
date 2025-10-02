"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { useRouter } from "next/navigation"
import { FiCreditCard, FiDollarSign, FiCheckCircle } from "react-icons/fi"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Textarea } from "@/components/ui/textarea"
import { useCart } from "@/lib/cart-context"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { OrderReceipt } from "@/components/order-receipt"
import Link from "next/link"

export default function CheckoutPage() {
  const router = useRouter()
  const { cart, cartTotal, clearCart } = useCart()
  const [paymentMethod, setPaymentMethod] = useState("cash")
  const [isProcessing, setIsProcessing] = useState(false)
  const [orderComplete, setOrderComplete] = useState(false)
  const [orderData, setOrderData] = useState<any>(null)

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    postalCode: "",
    notes: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)

    // Simulate order processing
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const orderInfo = {
      fullName: formData.fullName,
      phone: formData.phone,
      email: formData.email,
      address: formData.address,
      city: formData.city,
      products: cart.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image,
        size: item.size,
      })),
      total: cartTotal,
    }

    setOrderData(orderInfo)
    clearCart()
    setIsProcessing(false)
    setOrderComplete(true)
  }

  if (cart.length === 0 && !orderComplete) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-background py-12">
          <div className="container mx-auto px-4">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-20">
              <h2 className="text-3xl font-bold mb-4">السلة فارغة</h2>
              <p className="text-muted-foreground mb-8">يرجى إضافة منتجات إلى السلة أولاً</p>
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

  if (orderComplete && orderData) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-background py-12">
          <div className="container mx-auto px-4 max-w-3xl">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="text-center mb-8">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: "spring" }}>
                  <FiCheckCircle className="mx-auto h-20 w-20 text-green-600 mb-4" />
                </motion.div>
                <h1 className="text-4xl font-bold mb-2">تم تأكيد طلبك بنجاح!</h1>
                <p className="text-lg text-muted-foreground">يرجى تحميل صورة الطلب والتواصل معنا عبر واتساب</p>
              </div>

              <OrderReceipt orderData={orderData} />

              <div className="flex gap-4 justify-center mt-8">
                <Link href="/products">
                  <Button size="lg">متابعة التسوق</Button>
                </Link>
                <Link href="/">
                  <Button size="lg" variant="outline">
                    العودة للرئيسية
                  </Button>
                </Link>
              </div>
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
            إتمام الطلب
          </motion.h1>

          <form onSubmit={handleSubmit}>
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Checkout Form */}
              <div className="lg:col-span-2 space-y-6">
                {/* Customer Information */}
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
                  <Card className="p-6">
                    <h2 className="text-2xl font-bold mb-6">معلومات العميل</h2>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="fullName">الاسم الكامل *</Label>
                        <Input
                          id="fullName"
                          name="fullName"
                          required
                          value={formData.fullName}
                          onChange={handleInputChange}
                          placeholder="أدخل اسمك الكامل"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">رقم الهاتف *</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="0612345678"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <Label htmlFor="email">البريد الإلكتروني</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="example@email.com"
                        />
                      </div>
                    </div>
                  </Card>
                </motion.div>

                {/* Shipping Address */}
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
                  <Card className="p-6">
                    <h2 className="text-2xl font-bold mb-6">عنوان التوصيل</h2>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="address">العنوان الكامل *</Label>
                        <Textarea
                          id="address"
                          name="address"
                          required
                          value={formData.address}
                          onChange={handleInputChange}
                          placeholder="رقم الشارع، الحي، المدينة"
                          rows={3}
                        />
                      </div>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="city">المدينة *</Label>
                          <Input
                            id="city"
                            name="city"
                            required
                            value={formData.city}
                            onChange={handleInputChange}
                            placeholder="الدار البيضاء"
                          />
                        </div>
                        <div>
                          <Label htmlFor="postalCode">الرمز البريدي</Label>
                          <Input
                            id="postalCode"
                            name="postalCode"
                            value={formData.postalCode}
                            onChange={handleInputChange}
                            placeholder="20000"
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="notes">ملاحظات إضافية</Label>
                        <Textarea
                          id="notes"
                          name="notes"
                          value={formData.notes}
                          onChange={handleInputChange}
                          placeholder="أي تعليمات خاصة للتوصيل"
                          rows={2}
                        />
                      </div>
                    </div>
                  </Card>
                </motion.div>

                {/* Payment Method */}
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
                  <Card className="p-6">
                    <h2 className="text-2xl font-bold mb-6">طريقة الدفع</h2>
                    <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                      <div className="space-y-4">
                        <div className="flex items-center space-x-2 space-x-reverse border rounded-lg p-4 cursor-pointer hover:bg-accent">
                          <RadioGroupItem value="cash" id="cash" />
                          <Label htmlFor="cash" className="flex items-center gap-3 cursor-pointer flex-1">
                            <FiDollarSign className="h-6 w-6 text-green-600" />
                            <div>
                              <p className="font-semibold">الدفع عند الاستلام</p>
                              <p className="text-sm text-muted-foreground">ادفع نقداً عند استلام طلبك</p>
                            </div>
                          </Label>
                        </div>

                        <div className="flex items-center space-x-2 space-x-reverse border rounded-lg p-4 cursor-pointer hover:bg-accent opacity-50">
                          <RadioGroupItem value="card" id="card" disabled />
                          <Label htmlFor="card" className="flex items-center gap-3 cursor-pointer flex-1">
                            <FiCreditCard className="h-6 w-6 text-blue-600" />
                            <div>
                              <p className="font-semibold">الدفع بالبطاقة</p>
                              <p className="text-sm text-muted-foreground">قريباً - غير متاح حالياً</p>
                            </div>
                          </Label>
                        </div>
                      </div>
                    </RadioGroup>
                  </Card>
                </motion.div>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
                  <Card className="p-6 sticky top-24">
                    <h2 className="text-2xl font-bold mb-6">ملخص الطلب</h2>

                    <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
                      {cart.map((item) => (
                        <div key={`${item.id}-${item.size}`} className="flex justify-between text-sm">
                          <span className="flex-1">
                            {item.name} {item.size && `(${item.size})`} × {item.quantity}
                          </span>
                          <span className="font-semibold">{item.price * item.quantity} درهم</span>
                        </div>
                      ))}
                    </div>

                    <div className="border-t pt-4 space-y-3 mb-6">
                      <div className="flex justify-between text-lg">
                        <span>المجموع الفرعي:</span>
                        <span className="font-semibold">{cartTotal} درهم</span>
                      </div>
                      <div className="flex justify-between text-lg">
                        <span>التوصيل:</span>
                        <span className="font-semibold text-green-600">مجاني</span>
                      </div>
                      <div className="border-t pt-3">
                        <div className="flex justify-between text-xl font-bold">
                          <span>المجموع الكلي:</span>
                          <span className="text-primary">{cartTotal} درهم</span>
                        </div>
                      </div>
                    </div>

                    <Button type="submit" size="lg" className="w-full" disabled={isProcessing}>
                      {isProcessing ? "جاري المعالجة..." : "تأكيد الطلب"}
                    </Button>

                    <p className="text-xs text-muted-foreground text-center mt-4">
                      بالنقر على "تأكيد الطلب"، أنت توافق على شروط وأحكام الموقع
                    </p>
                  </Card>
                </motion.div>
              </div>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </>
  )
}
