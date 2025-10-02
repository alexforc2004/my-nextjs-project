import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface IconWrapperProps {
  children: ReactNode
  className?: string
  size?: "sm" | "md" | "lg" | "xl"
}

export function IconWrapper({ children, className, size = "md" }: IconWrapperProps) {
  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6",
    xl: "w-8 h-8",
  }

  return <span className={cn("inline-flex items-center justify-center", sizeClasses[size], className)}>{children}</span>
}
