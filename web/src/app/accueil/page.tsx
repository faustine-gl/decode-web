export const instant = false

import { BookingCard } from "@/components/booking-card"
import { Shell } from "@/components/shell"
import { deskList } from "@/lib/orders"

export default async function DeskPage({
  searchParams,
}: {
  searchParams: Promise<{ erreur?: string }>
}) {
  const query = await searchParams
  const bookings = await deskList()

  return (
    <Shell>
      <h1>Accueil</h1>
      <p className="muted">
        Ici, le club note le retour ou l’achat si la personne ne le fait pas dans ses séances.
      </p>
      {query.erreur ? (
        <p className="alert" role="alert">
          {query.erreur}
        </p>
      ) : null}
      {bookings.length === 0 ? <p className="alert">Aucune réservation.</p> : null}
      {bookings.map((view) => (
        <BookingCard key={view.booking.id} view={view} from="accueil" />
      ))}
    </Shell>
  )
}
