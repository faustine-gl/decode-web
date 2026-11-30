export const instant = false

import Link from "next/link"
import { habit, practiceLabel } from "@/content/habit"
import { Shell } from "@/components/shell"
import { when } from "@/lib/format"
import { euro } from "@/lib/money"
import { listSessions } from "@/lib/orders"

export default async function HomePage() {
  const sessions = await listSessions()
  const upcoming = sessions.filter((session) => !session.ended)

  return (
    <Shell>
      <p className="practices">{habit.practices.join(" · ")}</p>
      <h1>{habit.name}</h1>
      <p className="lede">{habit.sentence}</p>
      <p className="muted">{habit.memberHint}</p>
      {upcoming.length === 0 ? <p className="alert">Aucune séance à venir.</p> : null}
      <div className="timetable">
        {upcoming.map((session) => {
          const full = session.spotsLeft <= 0
          return (
            <Link
              key={session.id}
              href={`/seances/${session.id}`}
              className="row"
              data-testid={`session-${session.id}`}
            >
              <span className="tag">{practiceLabel[session.practice]}</span>
              <span>
                <strong>{session.title}</strong>
                <br />
                <span className="muted">{when(session.startsAt)}</span>
              </span>
              <span className="price">
                {full ? "Complet" : `${euro(session.trialPriceCents)} · ${session.spotsLeft} places`}
              </span>
            </Link>
          )
        })}
      </div>
    </Shell>
  )
}
