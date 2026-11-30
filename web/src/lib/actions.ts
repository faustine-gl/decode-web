"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { book, cancelBooking, decide } from "./orders"

function refresh() {
  revalidatePath("/", "layout")
}

export async function bookAction(formData: FormData) {
  const sessionId = String(formData.get("sessionId") || "")
  const result = await book({
    sessionId,
    shoeId: String(formData.get("shoeId") || ""),
    firstName: String(formData.get("firstName") || ""),
    email: String(formData.get("email") || ""),
  })
  if ("error" in result) {
    redirect(`/seances/${sessionId}?erreur=${encodeURIComponent(result.error)}`)
  }
  refresh()
  redirect(`/moi?email=${encodeURIComponent(result.booking.email)}`)
}

export async function cancelAction(formData: FormData) {
  const id = String(formData.get("bookingId") || "")
  const email = String(formData.get("email") || "")
  const result = await cancelBooking(id)
  if ("error" in result) {
    redirect(`/moi?email=${encodeURIComponent(email)}&erreur=${encodeURIComponent(result.error)}`)
  }
  refresh()
  redirect(`/moi?email=${encodeURIComponent(email)}`)
}

export async function decideAction(formData: FormData) {
  const id = String(formData.get("bookingId") || "")
  const email = String(formData.get("email") || "")
  const choice = formData.get("choice") === "kept" ? "kept" : "returned"
  const from = formData.get("from") === "accueil" ? "accueil" : "moi"
  const result = await decide(id, choice)
  if ("error" in result) {
    const target = from === "accueil" ? "/accueil" : `/moi?email=${encodeURIComponent(email)}`
    const join = target.includes("?") ? "&" : "?"
    redirect(`${target}${join}erreur=${encodeURIComponent(result.error)}`)
  }
  refresh()
  if (from === "accueil") redirect("/accueil")
  redirect(`/moi?email=${encodeURIComponent(email)}`)
}
