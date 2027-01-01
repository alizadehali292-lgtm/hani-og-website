import type { Metadata } from "next";
import Link from "next/link";
import { Star } from "lucide-react";
import { TIMMA_RATING, timmaRatingLabels } from "@/content/timma-rating";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const rating = timmaRatingLabels();
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pt-20 pb-16 sm:px-8 sm:pt-28">
        <p className="text-sm uppercase tracking-[0.2em] text-clay">
          Kampaamo &amp; kauneushoitola · Helsinki
        </p>
        <h1 className="mt-5 max-w-3xl text-balance font-display text-4xl leading-[1.05] sm:text-6xl">
          Luova kauneusmatka Töölössä.
        </h1>
        <p className="mt-6 max-w-xl text-pretty text-lg text-ink-soft">
          Astu sisään ja rentoudu. Leikkaukset, värit ja kampaukset ammattitaidolla —
          kiireettömästi, sinun tyylilläsi.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link
            href="/ajanvaraus"
            className="rounded-sm bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-clay-deep"
          >
            Varaa aika
          </Link>
          <Link
            href="/palvelut"
            className="rounded-sm border border-line-strong px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-ink"
          >
            Katso palvelut &amp; hinnat
          </Link>
        </div>
        <p className="mt-5 flex flex-wrap items-center gap-x-2 text-sm text-ink-soft">
          <a
            href={TIMMA_RATING.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-11 items-center gap-2 hover:text-ink"
          >
            <Star className="size-4 fill-clay text-clay" aria-hidden />
            <span className="font-medium text-ink">{rating.score}</span>
            <span className="underline decoration-line-strong underline-offset-4 group-hover:decoration-ink">
              {rating.count}
            </span>
          </a>
          <span className="text-xs text-ink-faint">({rating.checkedOn})</span>
        </p>
      </section>

      <section className="border-y border-line bg-card">
        <div className="mx-auto grid max-w-6xl gap-px overflow-hidden bg-line sm:grid-cols-3">
          {[
            ["Leikkaukset", "Tyylillesi sopivat leikkaukset kaikenpituisille hiuksille."],
            ["Värit & raidat", "Moniväriraidat ja balayage tuovat eloa hiuksiisi."],
            ["Kampaukset & meikit", "Juhliin, häihin ja arkeen — viimeistelty lopputulos."],
          ].map(([title, body]) => (
            <div key={title} className="bg-card p-8">
              <h2 className="font-display text-xl">{title}</h2>
              <p className="mt-2 text-sm text-ink-soft">{body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
