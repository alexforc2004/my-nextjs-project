"use client"

import { motion } from "framer-motion"
import { ProductCard } from "@/components/product-card"
import { staggerContainer, fadeInUp } from "@/lib/animations"

// Mock data for featured products with 10% discount
const featuredProducts = [
  {
    id: 1,
    name: "Abaya Elegante Rose",
    image: "/elegant-pink-moroccan-abaya-modern.jpg",
    originalPrice: 500,
    discountedPrice: 450,
    discount: 10,
    category: "Modern",
    color: "Rose",
  },
  {
    id: 2,
    name: "Abaya Classique Noire",
    image: "/elegant-black-moroccan-abaya-classic.jpg",
    originalPrice: 450,
    discountedPrice: 405,
    discount: 10,
    category: "Classic",
    color: "Black",
  },
  {
    id: 3,
    name: "Abaya Moderne Beige",
    image: "/elegant-beige-moroccan-abaya-modern.jpg",
    originalPrice: 480,
    discountedPrice: 432,
    discount: 10,
    category: "Modern",
    color: "Beige",
  },
  {
    id: 4,
    name: "Abaya Luxe Bordeaux",
    image: "/elegant-burgundy-moroccan-abaya-luxury.jpg",
    originalPrice: 550,
    discountedPrice: 495,
    discount: 10,
    category: "Luxury",
    color: "Bordeaux",
  },
  {
    id: 5,
    name: "Abaya Chic Grise",
    image: "/elegant-grey-moroccan-abaya-chic.jpg",
    originalPrice: 470,
    discountedPrice: 423,
    discount: 10,
    category: "Chic",
    color: "Grey",
  },
]

export function FeaturedProducts() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">المنتجات المميزة</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">اكتشفي مجموعتنا الحصرية مع خصم خاص 10%</p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6"
        >
          {featuredProducts.map((product) => (
            <motion.div key={product.id} variants={fadeInUp}>
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
