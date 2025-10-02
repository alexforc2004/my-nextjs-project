"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FiPackage, FiMessageSquare, FiLogOut, FiPlus, FiTrash2, FiUser, FiBell, FiStar, FiCheck } from "react-icons/fi"
import Link from "next/link"
import { useProducts } from "@/lib/products-store"
import { useFeedback } from "@/lib/feedback-store"
import { useAnnouncements } from "@/lib/announcements-store"

export default function AdminDashboard() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const { products, addProduct, deleteProduct } = useProducts()
  const { feedbacks, deleteFeedback, approveFeedback, getPendingFeedbacks, getApprovedFeedbacks } = useFeedback()
  const { announcements, addAnnouncement, deleteAnnouncement } = useAnnouncements()

  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    originalPrice: "",
    category: "",
    color: "",
    stock: "",
    image: "",
  })

  const [newAnnouncement, setNewAnnouncement] = useState({
    message: "",
    startDate: "",
    endDate: "",
    isActive: true,
  })

  const [imagePreview, setImagePreview] = useState<string>("")

  useEffect(() => {
    const auth = localStorage.getItem("adminAuth")
    if (auth !== "true") {
      router.push("/admin/login")
    } else {
      setIsAuthenticated(true)
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("adminAuth")
    router.push("/admin/login")
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        const result = reader.result as string
        setImagePreview(result)
        setNewProduct({ ...newProduct, image: result })
      }
      reader.readAsDataURL(file)
    }
  }

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault()
    const price = Number.parseFloat(newProduct.price)
    const originalPrice = newProduct.originalPrice ? Number.parseFloat(newProduct.originalPrice) : price
    const discount = originalPrice > price ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0

    addProduct({
      name: newProduct.name,
      price,
      originalPrice,
      discount,
      category: newProduct.category,
      color: newProduct.color,
      stock: Number.parseInt(newProduct.stock),
      image: newProduct.image || "/placeholder.svg?height=400&width=300",
    })
    setNewProduct({ name: "", price: "", originalPrice: "", category: "", color: "", stock: "", image: "" })
    setImagePreview("")
  }

  const handleAddAnnouncement = (e: React.FormEvent) => {
    e.preventDefault()
    addAnnouncement(newAnnouncement)
    setNewAnnouncement({ message: "", startDate: "", endDate: "", isActive: true })
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>جاري التحميل...</p>
      </div>
    )
  }

  const pendingFeedbacks = getPendingFeedbacks()
  const approvedFeedbacks = getApprovedFeedbacks()

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b border-border bg-card shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/" className="text-2xl font-bold text-primary">
                Hijab Elegance
              </Link>
              <span className="text-sm text-muted-foreground">لوحة التحكم</span>
            </div>
            <Button variant="outline" onClick={handleLogout} className="gap-2 bg-transparent">
              <FiLogOut className="h-4 w-4" />
              تسجيل الخروج
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">إجمالي المنتجات</CardTitle>
              <FiPackage className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{products.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">التقييمات المعلقة</CardTitle>
              <FiMessageSquare className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{pendingFeedbacks.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">الإعلانات النشطة</CardTitle>
              <FiBell className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{announcements.filter((a) => a.isActive).length}</div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="products" className="space-y-6">
          <TabsList>
            <TabsTrigger value="products" className="gap-2">
              <FiPackage className="h-4 w-4" />
              المنتجات
            </TabsTrigger>
            <TabsTrigger value="announcements" className="gap-2">
              <FiBell className="h-4 w-4" />
              الإعلانات
            </TabsTrigger>
            <TabsTrigger value="feedback" className="gap-2">
              <FiMessageSquare className="h-4 w-4" />
              التعليقات
            </TabsTrigger>
          </TabsList>

          {/* Products Tab */}
          <TabsContent value="products" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FiPlus className="h-5 w-5" />
                  إضافة منتج جديد
                </CardTitle>
                <CardDescription>أضف منتجاً جديداً إلى المتجر</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAddProduct} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">اسم المنتج</Label>
                      <Input
                        id="name"
                        value={newProduct.name}
                        onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="price">السعر (درهم)</Label>
                      <Input
                        id="price"
                        type="number"
                        value={newProduct.price}
                        onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="originalPrice">السعر الأصلي (اختياري)</Label>
                      <Input
                        id="originalPrice"
                        type="number"
                        value={newProduct.originalPrice}
                        onChange={(e) => setNewProduct({ ...newProduct, originalPrice: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="category">الفئة</Label>
                      <Input
                        id="category"
                        value={newProduct.category}
                        onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="color">اللون</Label>
                      <Input
                        id="color"
                        value={newProduct.color}
                        onChange={(e) => setNewProduct({ ...newProduct, color: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="stock">المخزون</Label>
                      <Input
                        id="stock"
                        type="number"
                        value={newProduct.stock}
                        onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="image">صورة المنتج</Label>
                    <Input id="image" type="file" accept="image/*" onChange={handleImageChange} />
                    {imagePreview && (
                      <div className="mt-2">
                        <img
                          src={imagePreview || "/placeholder.svg"}
                          alt="Preview"
                          className="w-32 h-40 object-cover rounded-lg"
                        />
                      </div>
                    )}
                  </div>

                  <Button type="submit" className="w-full md:w-auto">
                    <FiPlus className="ml-2 h-4 w-4" />
                    إضافة المنتج
                  </Button>
                </form>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>قائمة المنتجات</CardTitle>
                <CardDescription>إدارة منتجات المتجر</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {products.map((product) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex items-center gap-4 p-4 border border-border rounded-lg"
                    >
                      <img
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        className="w-16 h-20 object-cover rounded"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold">{product.name}</h3>
                        <div className="flex gap-4 mt-1 text-sm text-muted-foreground">
                          <span>{product.price} درهم</span>
                          <span>•</span>
                          <span>{product.category}</span>
                          <span>•</span>
                          <span>المخزون: {product.stock}</span>
                        </div>
                      </div>
                      <Button variant="outline" size="icon" onClick={() => deleteProduct(product.id)}>
                        <FiTrash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Announcements Tab */}
          <TabsContent value="announcements" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FiPlus className="h-5 w-5" />
                  إضافة إعلان جديد
                </CardTitle>
                <CardDescription>أنشئ إعلاناً جديداً مع تحديد وقت العرض</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAddAnnouncement} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="message">نص الإعلان</Label>
                    <Textarea
                      id="message"
                      value={newAnnouncement.message}
                      onChange={(e) => setNewAnnouncement({ ...newAnnouncement, message: e.target.value })}
                      placeholder="مثال: 🎉 عرض خاص: خصم 10% على جميع المنتجات!"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="startDate">تاريخ البداية</Label>
                      <Input
                        id="startDate"
                        type="datetime-local"
                        value={newAnnouncement.startDate}
                        onChange={(e) => setNewAnnouncement({ ...newAnnouncement, startDate: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="endDate">تاريخ النهاية</Label>
                      <Input
                        id="endDate"
                        type="datetime-local"
                        value={newAnnouncement.endDate}
                        onChange={(e) => setNewAnnouncement({ ...newAnnouncement, endDate: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <Button type="submit" className="w-full md:w-auto">
                    <FiPlus className="ml-2 h-4 w-4" />
                    إضافة الإعلان
                  </Button>
                </form>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>قائمة الإعلانات</CardTitle>
                <CardDescription>إدارة الإعلانات المجدولة</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {announcements.map((announcement) => (
                    <motion.div
                      key={announcement.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="p-4 border border-border rounded-lg"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <p className="font-semibold">{announcement.message}</p>
                          <div className="flex gap-4 mt-2 text-sm text-muted-foreground">
                            <span>من: {new Date(announcement.startDate).toLocaleString("ar-MA")}</span>
                            <span>إلى: {new Date(announcement.endDate).toLocaleString("ar-MA")}</span>
                          </div>
                          <span
                            className={`inline-block mt-2 px-2 py-1 text-xs rounded ${announcement.isActive ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"}`}
                          >
                            {announcement.isActive ? "نشط" : "غير نشط"}
                          </span>
                        </div>
                        <Button variant="ghost" size="icon" onClick={() => deleteAnnouncement(announcement.id)}>
                          <FiTrash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                  {announcements.length === 0 && (
                    <p className="text-center text-muted-foreground py-8">لا توجد إعلانات حالياً</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Feedback Tab */}
          <TabsContent value="feedback" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>التقييمات المعلقة</CardTitle>
                <CardDescription>مراجعة وقبول تقييمات العملاء</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingFeedbacks.map((feedback) => (
                    <motion.div
                      key={feedback.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="p-4 border border-border rounded-lg"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                            <FiUser className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <h4 className="font-semibold">{feedback.name}</h4>
                            <p className="text-sm text-muted-foreground">{feedback.email}</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => approveFeedback(feedback.id)}
                            className="gap-2"
                          >
                            <FiCheck className="h-4 w-4 text-success" />
                            نشر
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => deleteFeedback(feedback.id)}>
                            <FiTrash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 mb-2">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <FiStar
                            key={i}
                            className={`h-4 w-4 ${
                              i < Math.floor(feedback.rating)
                                ? "fill-yellow-400 text-yellow-400"
                                : i < feedback.rating
                                  ? "fill-yellow-400 text-yellow-400"
                                  : "text-gray-300"
                            }`}
                          />
                        ))}
                        <span className="mr-2 text-sm font-semibold">{feedback.rating}</span>
                      </div>

                      <p className="text-sm text-foreground mb-2">{feedback.message}</p>

                      {feedback.image && (
                        <div className="mt-3">
                          <img
                            src={feedback.image || "/placeholder.svg"}
                            alt="Product"
                            className="w-32 h-32 object-cover rounded-lg"
                          />
                        </div>
                      )}

                      <p className="text-xs text-muted-foreground mt-2">
                        {new Date(feedback.date).toLocaleString("ar-MA")}
                      </p>
                    </motion.div>
                  ))}
                  {pendingFeedbacks.length === 0 && (
                    <p className="text-center text-muted-foreground py-8">لا توجد تقييمات معلقة حالياً</p>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>التقييمات المنشورة</CardTitle>
                <CardDescription>إدارة التقييمات المعتمدة والمنشورة على الموقع</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {approvedFeedbacks.map((feedback) => (
                    <motion.div
                      key={feedback.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="p-4 border border-border rounded-lg bg-success/5"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                            <FiUser className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <h4 className="font-semibold">{feedback.name}</h4>
                            <p className="text-sm text-muted-foreground">{feedback.email}</p>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => deleteFeedback(feedback.id)}
                          title="حذف التقييم"
                        >
                          <FiTrash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>

                      <div className="flex items-center gap-1 mb-2">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <FiStar
                            key={i}
                            className={`h-4 w-4 ${
                              i < Math.floor(feedback.rating)
                                ? "fill-yellow-400 text-yellow-400"
                                : i < feedback.rating
                                  ? "fill-yellow-400 text-yellow-400"
                                  : "text-gray-300"
                            }`}
                          />
                        ))}
                        <span className="mr-2 text-sm font-semibold">{feedback.rating}</span>
                      </div>

                      <p className="text-sm text-foreground mb-2">{feedback.message}</p>

                      {feedback.image && (
                        <div className="mt-3">
                          <img
                            src={feedback.image || "/placeholder.svg"}
                            alt="Product"
                            className="w-32 h-32 object-cover rounded-lg"
                          />
                        </div>
                      )}

                      <div className="flex items-center gap-2 mt-2">
                        <span className="inline-block px-2 py-1 text-xs rounded bg-success/10 text-success">منشور</span>
                        <p className="text-xs text-muted-foreground">
                          {new Date(feedback.date).toLocaleString("ar-MA")}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                  {approvedFeedbacks.length === 0 && (
                    <p className="text-center text-muted-foreground py-8">لا توجد تقييمات منشورة حالياً</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
