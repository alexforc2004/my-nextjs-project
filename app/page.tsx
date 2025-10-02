import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { FeaturedProducts } from "@/components/featured-products"
import { Footer } from "@/components/footer"
import { AnnouncementBanner } from "@/components/announcement-banner"
import { FeedbackForm } from "@/components/feedback-form"

export default function Page() {
  return (
    <div className="min-h-screen flex flex-col">
      <AnnouncementBanner />
      <Header />
      <main className="flex-1">
        <Hero />
        <FeaturedProducts />
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <FeedbackForm />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
