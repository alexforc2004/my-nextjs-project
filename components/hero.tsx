"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { fadeInUp } from "@/lib/animations"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10 py-20 md:py-32">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-1/2 -left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Welcome Message */}
          <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold text-balance">مرحبا بكم في أفضل متجر للعبايات العصرية</h1>
            <p className="text-xl md:text-2xl text-muted-foreground text-balance">
              اكتشفي مجموعتنا الحصرية من العبايات المغربية العصرية
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link href="/products">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground px-8 py-6 text-lg font-semibold hover:bg-primary-hover hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 w-full sm:w-auto"
              >
                تسوقي الآن
              </Button>
            </Link>
            <Link href="/about">
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 w-full sm:w-auto border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
              >
                اعرفي المزيد
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            transition={{ delay: 0.4 }}
            className="mt-12 flex justify-center"
          >
            <div className="relative w-80 h-80 md:w-96 md:h-96">
              <img
                src="/logo-white.png"
                alt="Hijab Elegance by Asma"
                className="w-full h-full object-contain rounded-full shadow-2xl bg-white/90 p-8"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
