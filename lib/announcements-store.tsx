"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export interface Announcement {
  id: number
  message: string
  startDate: string
  endDate: string
  isActive: boolean
}

interface AnnouncementsContextType {
  announcements: Announcement[]
  activeAnnouncement: Announcement | null
  addAnnouncement: (announcement: Omit<Announcement, "id">) => void
  updateAnnouncement: (id: number, announcement: Partial<Announcement>) => void
  deleteAnnouncement: (id: number) => void
}

const AnnouncementsContext = createContext<AnnouncementsContextType | undefined>(undefined)

export function AnnouncementsProvider({ children }: { children: ReactNode }) {
  const [announcements, setAnnouncements] = useState<Announcement[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const savedAnnouncements = localStorage.getItem("hijab-announcements")
    if (savedAnnouncements) {
      setAnnouncements(JSON.parse(savedAnnouncements))
    }
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("hijab-announcements", JSON.stringify(announcements))
    }
  }, [announcements, isLoaded])

  const activeAnnouncement =
    announcements.find((a) => {
      if (!a.isActive) return false
      const now = new Date()
      const start = new Date(a.startDate)
      const end = new Date(a.endDate)
      return now >= start && now <= end
    }) || null

  const addAnnouncement = (announcement: Omit<Announcement, "id">) => {
    const newId = announcements.length > 0 ? Math.max(...announcements.map((a) => a.id)) + 1 : 1
    setAnnouncements([...announcements, { ...announcement, id: newId }])
  }

  const updateAnnouncement = (id: number, updatedAnnouncement: Partial<Announcement>) => {
    setAnnouncements(announcements.map((a) => (a.id === id ? { ...a, ...updatedAnnouncement } : a)))
  }

  const deleteAnnouncement = (id: number) => {
    setAnnouncements(announcements.filter((a) => a.id !== id))
  }

  return (
    <AnnouncementsContext.Provider
      value={{ announcements, activeAnnouncement, addAnnouncement, updateAnnouncement, deleteAnnouncement }}
    >
      {children}
    </AnnouncementsContext.Provider>
  )
}

export function useAnnouncements() {
  const context = useContext(AnnouncementsContext)
  if (context === undefined) {
    throw new Error("useAnnouncements must be used within an AnnouncementsProvider")
  }
  return context
}
