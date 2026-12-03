import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center border font-body motion-safe:transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "border-transparent bg-accent text-accent-text shadow-1 hover:bg-accent-hover",
        secondary:
          "border-border bg-surface-muted text-text hover:bg-surface",
        ghost: "border-transparent bg-transparent text-text hover:bg-surface-muted",
      },
      size: {
        sm: "gap-atelier-2 px-atelier-3 py-atelier-1 text-atelier-sm rounded-control",
        md: "gap-atelier-2 px-atelier-4 py-atelier-2 text-atelier-md rounded-control",
        lg: "gap-atelier-3 px-atelier-5 py-atelier-3 text-atelier-lg rounded-control",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  type,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-exemple="true"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
      {...(asChild ? {} : { type: type ?? "button" })}
    />
  )
}

export { Button, buttonVariants }
