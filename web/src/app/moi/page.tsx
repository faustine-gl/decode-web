export const instant = false

import { habit } from "@/content/habit"
import { BookingCard } from "@/components/booking-card"
import { Shell } from "@/components/shell"
import { bookingsForEmail } from "@/lib/orders"

export default async function MinePage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string; erreur?: string }>
}) {
  const query = await searchParams
  const email = query.email?.trim().toLowerCase() || ""
  const bookings = email ? await bookingsForEmail(email) : []

  return (
    <Shell>
      <h1>Mes séances</h1>
      <p className="muted">{habit.memberHint}</p>
      <form className="stack" action="/moi" method="get">
        <label>
          E-mail
          <input name="email" type="email" defaultValue={email} required data-testid="lookup-email" />
        </label>
        <button type="submit">Voir</button>
      </form>
      {query.erreur ? (
        <p className="alert" role="alert">
          {query.erreur}
        </p>
      ) : null}
      {email && bookings.length === 0 ? (
        <p className="alert" data-testid="empty-bookings">
          Aucune séance pour cet e-mail.
        </p>
      ) : null}
      <div data-testid="booking-list">
        {bookings.map((view) => (
          <BookingCard key={view.booking.id} view={view} from="moi" />
        ))}
      </div>
    </Shell>
  )
}
