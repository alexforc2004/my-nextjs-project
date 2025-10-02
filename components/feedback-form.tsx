"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FiMessageSquare, FiSend, FiStar, FiImage } from "react-icons/fi"
import { useFeedback } from "@/lib/feedback-store"

export function FeedbackForm() {
  const { addFeedback } = useFeedback()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [image, setImage] = useState<string>("")
  const [imagePreview, setImagePreview] = useState<string>("")
  const [submitted, setSubmitted] = useState(false)

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        const result = reader.result as string
        setImagePreview(result)
        setImage(result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    addFeedback({ name, email, message, rating, image })
    setName("")
    setEmail("")
    setMessage("")
    setRating(0)
    setImage("")
    setImagePreview("")
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-2xl">
          <FiMessageSquare className="h-6 w-6 text-primary" />
          رأيك يهمنا
        </CardTitle>
        <CardDescription>شاركنا تجربتك وملاحظاتك لنخدمك بشكل أفضل</CardDescription>
      </CardHeader>
      <CardContent>
        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-8"
          >
            <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <FiSend className="h-8 w-8 text-success" />
            </div>
            <h3 className="text-xl font-semibold mb-2">شكراً لك!</h3>
            <p className="text-muted-foreground">تم إرسال تقييمك بنجاح. سيتم مراجعته ونشره قريباً.</p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">الاسم الكامل</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="أدخل اسمك الكامل"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">البريد الإلكتروني</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@email.com"
                required
              />
            </div>

            <div className="space-y-2">
              <Label>التقييم</Label>
              <div className="flex gap-2 items-center">
                {[0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5].map((value) => {
                  const isHalf = value % 1 !== 0
                  const starIndex = Math.ceil(value)
                  const isActive = rating >= value
                  const isHovered = hoveredRating >= value

                  return (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setRating(value)}
                      onMouseEnter={() => setHoveredRating(value)}
                      onMouseLeave={() => setHoveredRating(0)}
                      className="relative focus:outline-none"
                    >
                      <FiStar
                        className={`h-8 w-8 transition-colors ${
                          isActive || isHovered ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                        }`}
                      />
                    </button>
                  )
                })}
                <span className="mr-2 text-sm text-muted-foreground">
                  {rating > 0 ? `${rating} / 5` : "اختر التقييم"}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">رسالتك</Label>
              <Textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="شاركنا رأيك أو اقتراحاتك..."
                rows={5}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="image" className="flex items-center gap-2">
                <FiImage className="h-4 w-4" />
                صورة المنتج (اختياري)
              </Label>
              <Input id="image" type="file" accept="image/*" onChange={handleImageChange} />
              {imagePreview && (
                <div className="mt-2">
                  <img
                    src={imagePreview || "/placeholder.svg"}
                    alt="Preview"
                    className="w-32 h-32 object-cover rounded-lg"
                  />
                </div>
              )}
            </div>

            <Button type="submit" className="w-full" size="lg" disabled={rating === 0}>
              <FiSend className="ml-2 h-5 w-5" />
              إرسال التقييم
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  )
}
