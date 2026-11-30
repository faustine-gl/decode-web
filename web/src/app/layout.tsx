import type { Metadata } from "next"
import { Newsreader, Public_Sans } from "next/font/google"
import { habit } from "@/content/habit"
import "./globals.css"

const display = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-display",
})

const sans = Public_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
})

export const metadata: Metadata = {
  title: habit.name,
  description: habit.sentence,
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${display.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  )
}
