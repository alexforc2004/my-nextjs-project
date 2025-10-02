"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { FiStar, FiUser, FiMessageSquare } from "react-icons/fi"
import { useFeedback } from "@/lib/feedback-store"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function ReviewsPage() {
  const { getApprovedFeedbacks } = useFeedback()
  const approvedReviews = getApprovedFeedbacks()

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">آراء عملائنا</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">اكتشف تجارب عملائنا الكرام مع منتجاتنا</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {approvedReviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <FiUser className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{review.name}</h3>
                      <div className="flex items-center gap-1 mt-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <FiStar
                            key={i}
                            className={`h-4 w-4 ${
                              i < Math.floor(review.rating)
                                ? "fill-yellow-400 text-yellow-400"
                                : i < review.rating
                                  ? "fill-yellow-400 text-yellow-400"
                                  : "text-gray-300"
                            }`}
                          />
                        ))}
                        <span className="mr-2 text-sm font-semibold">{review.rating}</span>
                      </div>
                    </div>
                  </div>

                  {review.image && (
                    <div className="mb-4">
                      <img
                        src={review.image || "/placeholder.svg"}
                        alt="Product"
                        className="w-full h-48 object-cover rounded-lg"
                      />
                    </div>
                  )}

                  <p className="text-sm text-foreground leading-relaxed mb-3">{review.message}</p>

                  <p className="text-xs text-muted-foreground">{new Date(review.date).toLocaleDateString("ar-MA")}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {approvedReviews.length === 0 && (
          <div className="text-center py-16">
            <FiMessageSquare className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">لا توجد تقييمات منشورة بعد</h3>
            <p className="text-muted-foreground">كن أول من يشارك تجربته معنا!</p>
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}
