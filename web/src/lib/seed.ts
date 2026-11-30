import type { Db } from "./types"

function atDay(offset: number, hour: number, minute = 0) {
  const date = new Date()
  date.setDate(date.getDate() + offset)
  date.setHours(hour, minute, 0, 0)
  return date.toISOString()
}

export function createSeed(): Db {
  return {
    members: [{ email: "lea@ligne.club", firstName: "Léa" }],
    sessions: [
      {
        id: "session-course-passee",
        practice: "course",
        title: "Sortie longue",
        startsAt: atDay(-1, 7),
        durationMin: 75,
        capacity: 8,
        trialPriceCents: 2500,
        memberPriceCents: 1500,
      },
      {
        id: "session-crossfit",
        practice: "crossfit",
        title: "Force",
        startsAt: atDay(2, 18, 30),
        durationMin: 60,
        capacity: 10,
        trialPriceCents: 2500,
        memberPriceCents: 1500,
      },
      {
        id: "session-course",
        practice: "course",
        title: "Fractionné",
        startsAt: atDay(4, 7),
        durationMin: 50,
        capacity: 12,
        trialPriceCents: 2000,
        memberPriceCents: 1200,
      },
      {
        id: "session-hyrox",
        practice: "hyrox",
        title: "Simulation",
        startsAt: atDay(6, 10),
        durationMin: 70,
        capacity: 1,
        trialPriceCents: 3000,
        memberPriceCents: 2000,
      },
    ],
    shoes: [
      { id: "shoe-route-42", model: "Route", size: 42, loanPriceCents: 1200, buyPriceCents: 16000 },
      { id: "shoe-route-43", model: "Route", size: 43, loanPriceCents: 1200, buyPriceCents: 16000 },
      { id: "shoe-train-42", model: "Train", size: 42, loanPriceCents: 1000, buyPriceCents: 14000 },
      { id: "shoe-hyrox-42", model: "Hyrox", size: 42, loanPriceCents: 1500, buyPriceCents: 18000 },
      { id: "shoe-hyrox-43", model: "Hyrox", size: 43, loanPriceCents: 1500, buyPriceCents: 18000 },
    ],
    bookings: [
      {
        id: "booking-lea",
        sessionId: "session-course-passee",
        shoeId: "shoe-route-42",
        firstName: "Léa",
        email: "lea@ligne.club",
        member: true,
        sessionPriceCents: 1500,
        loanPriceCents: 1200,
        buyPriceCents: 16000,
        status: "reserved",
        createdAt: atDay(-2, 12),
      },
      {
        id: "booking-hyrox-plein",
        sessionId: "session-hyrox",
        shoeId: "shoe-hyrox-42",
        firstName: "Noah",
        email: "noah@ligne.club",
        member: false,
        sessionPriceCents: 3000,
        loanPriceCents: 1500,
        buyPriceCents: 18000,
        status: "reserved",
        createdAt: atDay(-1, 9),
      },
    ],
  }
}
