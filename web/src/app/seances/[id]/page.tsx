export const instant = false

import Link from "next/link"
import { notFound } from "next/navigation"
import { practiceLabel } from "@/content/habit"
import { Shell } from "@/components/shell"
import { bookAction } from "@/lib/actions"
import { when } from "@/lib/format"
import { euro } from "@/lib/money"
import { getSession, shoesForSize } from "@/lib/orders"

export default async function SessionPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>
  searchParams: Promise<{ erreur?: string; pointure?: string }>
}) {
  const { id } = await params
  const query = await searchParams
  const found = await getSession(id)
  if (!found) notFound()

  const { session, sizes } = found
  const size = Number(query.pointure || sizes[0] || 42)
  const shoes = await shoesForSize(size)
  const full = session.spotsLeft <= 0 || session.ended

  return (
    <Shell>
      <p className="tag">{practiceLabel[session.practice]}</p>
      <h1>{session.title}</h1>
      <p>{when(session.startsAt)}</p>
      <p className="price">
        Essai {euro(session.trialPriceCents)} · membre {euro(session.memberPriceCents)}
      </p>
      <p className="muted">
        {session.ended
          ? "Cette séance est passée."
          : full
            ? "Cette séance est complète."
            : `${session.spotsLeft} places. Le prêt est déduit si tu gardes la paire.`}
      </p>
      {query.erreur ? (
        <p className="alert" role="alert">
          {query.erreur}
        </p>
      ) : null}
      {full ? null : (
        <form className="stack" action={bookAction} data-testid="book-form">
          <input type="hidden" name="sessionId" value={session.id} />
          <label>
            Prénom
            <input name="firstName" required data-testid="input-prenom" />
          </label>
          <label>
            E-mail
            <input name="email" type="email" required data-testid="input-email" />
          </label>
          <PointureLink id={session.id} sizes={sizes} current={size} />
          <fieldset className="choices">
            <legend>Paire à tester</legend>
            {shoes.length === 0 ? (
              <p className="alert">Plus de paire en {size}.</p>
            ) : (
              shoes.map((shoe) => (
                <label key={shoe.id} className="choice">
                  <input type="radio" name="shoeId" value={shoe.id} required data-testid={`shoe-${shoe.id}`} />
                  <span>
                    {shoe.model} · prêt {euro(shoe.loanPriceCents)} · à garder{" "}
                    {euro(shoe.buyPriceCents - shoe.loanPriceCents)}
                  </span>
                </label>
              ))
            )}
          </fieldset>
          <button type="submit" disabled={shoes.length === 0} data-testid="submit-book">
            Réserver
          </button>
        </form>
      )}
    </Shell>
  )
}

function PointureLink({ id, sizes, current }: { id: string; sizes: number[]; current: number }) {
  return (
    <p className="muted">
      Voir une autre pointure :{" "}
      {sizes.map((item) =>
        item === current ? (
          <strong key={item}> {item} </strong>
        ) : (
          <Link key={item} href={`/seances/${id}?pointure=${item}`}>
            {" "}
            {item}{" "}
          </Link>
        ),
      )}
    </p>
  )
}
