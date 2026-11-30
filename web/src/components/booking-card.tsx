import { practiceLabel } from "@/content/habit"
import { cancelAction, decideAction } from "@/lib/actions"
import { when } from "@/lib/format"
import { euro } from "@/lib/money"
import type { BookingView } from "@/lib/orders"

const statusLabel = {
  reserved: "Réservée",
  returned: "Rendue",
  kept: "Gardée",
  cancelled: "Annulée",
}

export function BookingCard({ view, from }: { view: BookingView; from: "moi" | "accueil" }) {
  const { booking, session, shoe } = view
  return (
    <article className="card" data-testid={`booking-${booking.id}`}>
      <p className="tag">{practiceLabel[session.practice]}</p>
      <h2>{session.title}</h2>
      <p>{when(session.startsAt)}</p>
      <p>
        {booking.firstName} · {shoe.model} {shoe.size}
      </p>
      <p className="price">
        Séance {euro(booking.sessionPriceCents)}
        {booking.member ? " · tarif membre" : " · tarif essai"}
        {" · "}prêt {euro(booking.loanPriceCents)}
      </p>
      <p data-testid={`status-${booking.id}`}>{statusLabel[booking.status]}</p>
      {view.canDecide ? (
        <div className="actions">
          <p className="price" data-testid={`kept-price-${booking.id}`}>
            Si tu gardes : {euro(booking.buyPriceCents)} − {euro(booking.loanPriceCents)} ={" "}
            {euro(view.keptPriceCents)}
          </p>
          <form action={decideAction}>
            <input type="hidden" name="bookingId" value={booking.id} />
            <input type="hidden" name="email" value={booking.email} />
            <input type="hidden" name="from" value={from} />
            <input type="hidden" name="choice" value="returned" />
            <button type="submit" className="quiet" data-testid={`return-${booking.id}`}>
              Je rends
            </button>
          </form>
          <form action={decideAction}>
            <input type="hidden" name="bookingId" value={booking.id} />
            <input type="hidden" name="email" value={booking.email} />
            <input type="hidden" name="from" value={from} />
            <input type="hidden" name="choice" value="kept" />
            <button type="submit" data-testid={`keep-${booking.id}`}>
              Je garde
            </button>
          </form>
        </div>
      ) : null}
      {view.canCancel ? (
        <form action={cancelAction}>
          <input type="hidden" name="bookingId" value={booking.id} />
          <input type="hidden" name="email" value={booking.email} />
          <button type="submit" className="quiet" data-testid={`cancel-${booking.id}`}>
            Annuler
          </button>
        </form>
      ) : null}
    </article>
  )
}
