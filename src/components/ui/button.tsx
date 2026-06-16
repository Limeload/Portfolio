import { cn } from "@/lib/utils"
import { ButtonHTMLAttributes, forwardRef } from "react"

type Variant = "default" | "secondary"
type Size = "default" | "icon" | "sm" | "lg"

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center font-medium transition-colors disabled:opacity-50 disabled:pointer-events-none",
          variant === "default" &&
            "bg-[var(--fig-purple)] text-white hover:bg-[var(--fig-purple2)]",
          variant === "secondary" &&
            "bg-[var(--bg-3,#383838)] text-[var(--fg)] hover:bg-[var(--fig-hover,#444)]",
          size === "default" && "h-9 px-4 py-2 rounded-lg text-sm",
          size === "sm" && "h-8 px-3 rounded-md text-xs",
          size === "lg" && "h-11 px-6 rounded-lg text-base",
          size === "icon" && "rounded-full",
          className
        )}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"
