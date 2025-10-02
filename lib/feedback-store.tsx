"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export interface Feedback {
  id: number
  name: string
  email: string
  message: string
  rating: number
  image?: string
  status: "pending" | "approved" | "rejected"
  date: string
}

interface FeedbackContextType {
  feedbacks: Feedback[]
  addFeedback: (feedback: Omit<Feedback, "id" | "date" | "status">) => void
  deleteFeedback: (id: number) => void
  approveFeedback: (id: number) => void
  getApprovedFeedbacks: () => Feedback[]
  getPendingFeedbacks: () => Feedback[]
}

const FeedbackContext = createContext<FeedbackContextType | undefined>(undefined)

export function FeedbackProvider({ children }: { children: ReactNode }) {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const savedFeedbacks = localStorage.getItem("hijab-feedbacks")
    if (savedFeedbacks) {
      setFeedbacks(JSON.parse(savedFeedbacks))
    }
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("hijab-feedbacks", JSON.stringify(feedbacks))
    }
  }, [feedbacks, isLoaded])

  const addFeedback = (feedback: Omit<Feedback, "id" | "date" | "status">) => {
    const newId = feedbacks.length > 0 ? Math.max(...feedbacks.map((f) => f.id)) + 1 : 1
    const newFeedback: Feedback = {
      ...feedback,
      id: newId,
      status: "pending",
      date: new Date().toISOString(),
    }
    setFeedbacks([newFeedback, ...feedbacks])
  }

  const deleteFeedback = (id: number) => {
    setFeedbacks(feedbacks.filter((f) => f.id !== id))
  }

  const approveFeedback = (id: number) => {
    setFeedbacks(feedbacks.map((f) => (f.id === id ? { ...f, status: "approved" } : f)))
  }

  const getApprovedFeedbacks = () => feedbacks.filter((f) => f.status === "approved")
  const getPendingFeedbacks = () => feedbacks.filter((f) => f.status === "pending")

  return (
    <FeedbackContext.Provider
      value={{ feedbacks, addFeedback, deleteFeedback, approveFeedback, getApprovedFeedbacks, getPendingFeedbacks }}
    >
      {children}
    </FeedbackContext.Provider>
  )
}

export function useFeedback() {
  const context = useContext(FeedbackContext)
  if (context === undefined) {
    throw new Error("useFeedback must be used within a FeedbackProvider")
  }
  return context
}
