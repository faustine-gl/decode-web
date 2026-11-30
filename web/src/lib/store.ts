import fs from "fs"
import path from "path"
import { connection } from "next/server"
import { createSeed } from "./seed"
import type { Db, Shoe } from "./types"

const filePath = () =>
  process.env.STORE_PATH || path.join(process.cwd(), "data", "runtime.json")

function read(): Db {
  const target = filePath()
  if (!fs.existsSync(target)) {
    const seed = createSeed()
    fs.mkdirSync(path.dirname(target), { recursive: true })
    fs.writeFileSync(target, JSON.stringify(seed, null, 2))
    return seed
  }
  return JSON.parse(fs.readFileSync(target, "utf8")) as Db
}

function write(db: Db) {
  const target = filePath()
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(target, JSON.stringify(db, null, 2))
}

let queue: Promise<unknown> = Promise.resolve()

function mutate<T>(change: (db: Db) => T): Promise<T> {
  const run = queue.then(() => {
    const db = read()
    const result = change(db)
    write(db)
    return result
  })
  queue = run.then(
    () => undefined,
    () => undefined,
  )
  return run
}

export function sessionEnd(startsAt: string, durationMin: number) {
  return new Date(startsAt).getTime() + durationMin * 60_000
}

export function isHeld(db: Db, shoeId: string) {
  return db.bookings.some((booking) => booking.shoeId === shoeId && booking.status === "reserved")
}

export function spotsLeft(db: Db, sessionId: string, capacity: number) {
  const taken = db.bookings.filter(
    (booking) => booking.sessionId === sessionId && booking.status === "reserved",
  ).length
  return capacity - taken
}

export function memberByEmail(db: Db, email: string) {
  return db.members.find((member) => member.email === email.toLowerCase())
}

export function availableShoes(db: Db, size: number): Shoe[] {
  return db.shoes.filter((shoe) => shoe.size === size && !isHeld(db, shoe.id) && !isKept(db, shoe.id))
}

function isKept(db: Db, shoeId: string) {
  return db.bookings.some((booking) => booking.shoeId === shoeId && booking.status === "kept")
}

export async function resetDemo() {
  const seed = createSeed()
  write(seed)
  return seed
}

export async function readDb() {
  await connection()
  return read()
}

export async function changeDb<T>(change: (db: Db) => T): Promise<T> {
  await connection()
  return mutate(change)
}
