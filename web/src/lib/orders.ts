import { keptPriceCents } from "./money"
import {
  availableShoes,
  changeDb,
  memberByEmail,
  readDb,
  resetDemo,
  sessionEnd,
  spotsLeft,
} from "./store"
import type { Booking, Session, Shoe } from "./types"

/**
 * Porte des commandes. Aujourd’hui : fichier local.
 * Medusa remplacera ce module. Les écrans n’appellent que ces fonctions.
 */

export { resetDemo }

export type SessionRow = Session & { spotsLeft: number; ended: boolean }

function withMeta(db: Awaited<ReturnType<typeof readDb>>, session: Session): SessionRow {
  return {
    ...session,
    spotsLeft: spotsLeft(db, session.id, session.capacity),
    ended: Date.now() >= sessionEnd(session.startsAt, session.durationMin),
  }
}

export async function listSessions(): Promise<SessionRow[]> {
  const db = await readDb()
  return db.sessions
    .map((session) => withMeta(db, session))
    .sort((a, b) => a.startsAt.localeCompare(b.startsAt))
}

export async function getSession(id: string) {
  const db = await readDb()
  const session = db.sessions.find((item) => item.id === id)
  if (!session) return null
  const sizes = [...new Set(db.shoes.map((shoe) => shoe.size))].sort((a, b) => a - b)
  return {
    session: withMeta(db, session),
    sizes,
  }
}

export async function shoesForSize(size: number): Promise<Shoe[]> {
  const db = await readDb()
  return availableShoes(db, size)
}

export async function book(input: {
  sessionId: string
  shoeId: string
  firstName: string
  email: string
}): Promise<{ error: string } | { booking: Booking }> {
  const email = input.email.trim().toLowerCase()
  const firstName = input.firstName.trim()
  if (!firstName) return { error: "Le prénom manque." }
  if (!email.includes("@") || !email.includes(".")) return { error: "L’e-mail n’est pas valide." }

  return changeDb((db) => {
    const session = db.sessions.find((item) => item.id === input.sessionId)
    if (!session) return { error: "Cette séance n’existe pas." }
    if (Date.now() >= sessionEnd(session.startsAt, session.durationMin)) {
      return { error: "Cette séance est déjà passée." }
    }
    if (spotsLeft(db, session.id, session.capacity) <= 0) {
      return { error: "Cette séance est complète." }
    }
    const chosen = db.shoes.find((item) => item.id === input.shoeId)
    if (!chosen || !availableShoes(db, chosen.size).some((item) => item.id === chosen.id)) {
      return { error: "Cette paire n’est plus disponible." }
    }
    const member = memberByEmail(db, email)
    const booking: Booking = {
      id: `booking-${Date.now()}`,
      sessionId: session.id,
      shoeId: chosen.id,
      firstName: member?.firstName || firstName,
      email,
      member: Boolean(member),
      sessionPriceCents: member ? session.memberPriceCents : session.trialPriceCents,
      loanPriceCents: chosen.loanPriceCents,
      buyPriceCents: chosen.buyPriceCents,
      status: "reserved",
      createdAt: new Date().toISOString(),
    }
    db.bookings.push(booking)
    return { booking }
  })
}

export type BookingView = {
  booking: Booking
  session: SessionRow
  shoe: Shoe
  keptPriceCents: number
  canDecide: boolean
  canCancel: boolean
}

function toView(db: Awaited<ReturnType<typeof readDb>>, booking: Booking): BookingView | null {
  const session = db.sessions.find((item) => item.id === booking.sessionId)
  const shoe = db.shoes.find((item) => item.id === booking.shoeId)
  if (!session || !shoe) return null
  const row = withMeta(db, session)
  return {
    booking,
    session: row,
    shoe,
    keptPriceCents: keptPriceCents(booking.buyPriceCents, booking.loanPriceCents),
    canDecide: row.ended && booking.status === "reserved",
    canCancel: !row.ended && booking.status === "reserved",
  }
}

export async function bookingsForEmail(email: string): Promise<BookingView[]> {
  const db = await readDb()
  const needle = email.trim().toLowerCase()
  return db.bookings
    .filter((booking) => booking.email === needle && booking.status !== "cancelled")
    .map((booking) => toView(db, booking))
    .filter((view): view is BookingView => Boolean(view))
    .sort((a, b) => b.session.startsAt.localeCompare(a.session.startsAt))
}

export async function deskList(): Promise<BookingView[]> {
  const db = await readDb()
  return db.bookings
    .filter((booking) => booking.status !== "cancelled")
    .map((booking) => toView(db, booking))
    .filter((view): view is BookingView => Boolean(view))
    .sort((a, b) => a.session.startsAt.localeCompare(b.session.startsAt))
}

export async function cancelBooking(id: string): Promise<{ error: string } | { ok: true }> {
  return changeDb((db) => {
    const booking = db.bookings.find((item) => item.id === id)
    if (!booking) return { error: "Réservation introuvable." }
    const session = db.sessions.find((item) => item.id === booking.sessionId)
    if (!session) return { error: "Séance introuvable." }
    if (Date.now() >= sessionEnd(session.startsAt, session.durationMin)) {
      return { error: "La séance a commencé. Annuler n’est plus possible." }
    }
    if (booking.status !== "reserved") return { error: "Cette réservation n’est plus active." }
    booking.status = "cancelled"
    return { ok: true as const }
  })
}

export async function decide(
  id: string,
  choice: "returned" | "kept",
): Promise<{ error: string } | { ok: true }> {
  return changeDb((db) => {
    const booking = db.bookings.find((item) => item.id === id)
    if (!booking) return { error: "Réservation introuvable." }
    const session = db.sessions.find((item) => item.id === booking.sessionId)
    if (!session) return { error: "Séance introuvable." }
    if (Date.now() < sessionEnd(session.startsAt, session.durationMin)) {
      return { error: "La décision se prend après la séance." }
    }
    if (booking.status !== "reserved") return { error: "Le choix est déjà fait." }
    booking.status = choice
    return { ok: true as const }
  })
}
