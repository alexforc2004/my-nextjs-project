"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"
import { fadeInUp } from "@/lib/animations"

interface AnimatedWrapperProps {
  children: ReactNode
  className?: string
  delay?: number
}

export function AnimatedWrapper({ children, className = "", delay = 0 }: AnimatedWrapperProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={fadeInUp}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
