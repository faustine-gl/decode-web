export type Practice = "course" | "crossfit" | "hyrox"

export type Session = {
  id: string
  practice: Practice
  title: string
  startsAt: string
  durationMin: number
  capacity: number
  trialPriceCents: number
  memberPriceCents: number
}

export type Shoe = {
  id: string
  model: string
  size: number
  loanPriceCents: number
  buyPriceCents: number
}

export type BookingStatus = "reserved" | "returned" | "kept" | "cancelled"

export type Booking = {
  id: string
  sessionId: string
  shoeId: string
  firstName: string
  email: string
  member: boolean
  sessionPriceCents: number
  loanPriceCents: number
  buyPriceCents: number
  status: BookingStatus
  createdAt: string
}

export type Member = {
  email: string
  firstName: string
}

export type Db = {
  sessions: Session[]
  shoes: Shoe[]
  bookings: Booking[]
  members: Member[]
}
