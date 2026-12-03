import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Lien exigé par 21st.dev lors d'une republication. Gardé dans le code,
// parce que l'installeur retire le commentaire de tête.
const heroSourceUrl =
  "https://21st.dev/@kedhareswer/components/sneaker-product-hero"

const heroVariants = cva("bg-surface font-body text-text", {
  variants: {
    variant: {
      editorial: "",
      media: "",
    },
  },
  defaultVariants: {
    variant: "editorial",
  },
})

const panelVariants = cva("min-w-0 bg-accent text-accent-text", {
  variants: {
    variant: {
      editorial: "aspect-square md:aspect-auto md:h-full",
      media: "p-atelier-4 md:p-atelier-6 [&_img]:h-auto [&_img]:w-full [&_svg]:h-auto [&_svg]:w-full",
    },
  },
  defaultVariants: {
    variant: "editorial",
  },
})

function Hero({
  title,
  children,
  action,
  media,
  variant = "editorial",
  className,
}: React.ComponentProps<"section"> &
  VariantProps<typeof heroVariants> & {
    title: string
    action?: React.ReactNode
    media?: React.ReactNode
  }) {
  const headingId = React.useId()
  const resolved = variant ?? "editorial"

  return (
    <section
      aria-labelledby={headingId}
      data-source={heroSourceUrl}
      className={cn(heroVariants({ variant: resolved }), className)}
    >
      <div className="grid min-w-0 grid-cols-1 md:grid-cols-2">
        <div className="flex min-w-0 flex-col justify-center gap-atelier-4 p-atelier-4 md:p-atelier-6">
          <h1 id={headingId} className="font-display text-atelier-lg text-balance">
            {title}
          </h1>
          {children ? (
            <div className="max-w-prose text-text-muted">{children}</div>
          ) : null}
          {action ? <div className="flex flex-wrap gap-atelier-3">{action}</div> : null}
        </div>
        <div className={panelVariants({ variant: resolved })}>
          {resolved === "media" ? media : null}
        </div>
      </div>
    </section>
  )
}

export { Hero, heroVariants }
