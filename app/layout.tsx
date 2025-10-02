import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { CartProvider } from "@/lib/cart-context"
import { WishlistProvider } from "@/lib/wishlist-context"
import { ProductsProvider } from "@/lib/products-store"
import { FeedbackProvider } from "@/lib/feedback-store"
import { AnnouncementsProvider } from "@/lib/announcements-store"
import "./globals.css"

export const metadata: Metadata = {
  title: "Hijab Elegance - حجاب إيليجانس",
  description: "متجرك للعبايات المغربية العصرية",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <ProductsProvider>
          <FeedbackProvider>
            <AnnouncementsProvider>
              <CartProvider>
                <WishlistProvider>
                  <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
                </WishlistProvider>
              </CartProvider>
            </AnnouncementsProvider>
          </FeedbackProvider>
        </ProductsProvider>
        <Analytics />
      </body>
    </html>
  )
}
