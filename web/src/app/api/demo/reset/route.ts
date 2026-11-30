import { resetDemo } from "@/lib/orders"

export async function POST() {
  if (process.env.DEMO_RESET !== "1") {
    return new Response("disabled", { status: 404 })
  }
  await resetDemo()
  return Response.json({ ok: true })
}
