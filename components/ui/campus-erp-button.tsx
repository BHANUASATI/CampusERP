import * as React from "react"
import { cn } from "@/lib/utils"

interface CampusERPButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
  variant?: "primary" | "secondary" | "outline"
  size?: "sm" | "md" | "lg"
}

const CampusERPButton = React.forwardRef<HTMLButtonElement, CampusERPButtonProps>(
  ({ className, variant = "primary", size = "md", children, disabled, ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center font-semibold rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-500/50"

    const variantStyles = {
      primary:
        "bg-gradient-to-r from-red-600 to-blue-600 text-white hover:from-red-700 hover:to-blue-700 hover:scale-105 hover:shadow-lg",
      secondary: "bg-white text-slate-700 border border-slate-300 hover:bg-slate-50 hover:border-slate-400",
      outline: "bg-transparent text-red-600 border border-red-600 hover:bg-red-50",
    }

    const sizeStyles = {
      sm: "px-3 py-1.5 text-sm",
      md: "px-4 py-2 text-sm",
      lg: "px-6 py-3 text-base",
    }

    const disabledStyles = disabled
      ? "opacity-50 cursor-not-allowed hover:scale-100 hover:shadow-none bg-gradient-to-r from-gray-400 to-gray-500"
      : ""

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variantStyles[variant], sizeStyles[size], disabledStyles, className)}
        disabled={disabled}
        {...props}
      >
        {children}
      </button>
    )
  },
)

CampusERPButton.displayName = "CampusERPButton"

export { CampusERPButton }
