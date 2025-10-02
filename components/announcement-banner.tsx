"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { FiX, FiClock } from "react-icons/fi"
import { useAnnouncements } from "@/lib/announcements-store"

export function AnnouncementBanner() {
  const [isVisible, setIsVisible] = useState(true)
  const [currentTime, setCurrentTime] = useState("")
  const { activeAnnouncement } = useAnnouncements()

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      const timeString = now.toLocaleTimeString("ar-MA", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
      setCurrentTime(timeString)
    }

    updateTime()
    const interval = setInterval(updateTime, 1000)

    return () => clearInterval(interval)
  }, [])

  if (!isVisible || !activeAnnouncement) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: "auto", opacity: 1 }}
        exit={{ height: 0, opacity: 0 }}
        className="bg-gradient-to-r from-primary via-accent to-primary text-primary-foreground"
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-3 gap-4">
            <div className="flex-1 flex items-center justify-center gap-3 text-sm md:text-base">
              <span className="font-semibold">{activeAnnouncement.message}</span>
              <span className="hidden sm:inline">|</span>
              <div className="hidden sm:flex items-center gap-2">
                <FiClock className="h-4 w-4" />
                <span className="font-mono">{currentTime}</span>
              </div>
            </div>
            <button
              onClick={() => setIsVisible(false)}
              className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              aria-label="إغلاق الإعلان"
            >
              <FiX className="h-5 w-5" />
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
