import type { ReactNode } from "react"
import Link from "next/link"
import { habit } from "@/content/habit"

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="site">
      <header className="bar">
        <Link href="/" className="brand">
          {habit.name}
        </Link>
        <nav className="nav">
          <Link href="/">Séances</Link>
          <Link href="/moi">Mes séances</Link>
          <Link href="/accueil">Accueil</Link>
        </nav>
      </header>
      {children}
    </div>
  )
}
