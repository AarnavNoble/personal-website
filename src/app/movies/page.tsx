import type { Metadata } from "next";
import { FILMS, FILM_STATS, LETTERBOXD } from "@/lib/films";
import { PosterGrid } from "@/components/dither/FilmStrip";

export const metadata: Metadata = { title: "Movies | Aarnav Noble" };

// Picked by hand; titles must match src/lib/films.ts.
const TOP_FOUR = ["Portrait of a Lady on Fire", "Interstellar", "You Can See Everything", "Oldboy"];

const top = TOP_FOUR.map((title) => FILMS.find((f) => f.title === title)).filter((f) => f !== undefined);
const rest = FILMS.filter((f) => !top.includes(f));

export default function Movies() {
  return (
    <main className="wrap page">
      <header className="page-head">
        <h1 className="mega">
          <span>Movies.</span>
          {FILM_STATS && <span className="dim">{FILM_STATS.watched} watched so far.</span>}
        </h1>
        <p className="jump"><a href={LETTERBOXD} target="_blank" rel="noopener">Letterboxd</a></p>
      </header>

      <section>
        <h2 className="sub-head">My top four</h2>
        <PosterGrid films={top} profile={LETTERBOXD} large />
      </section>

      <section className="sub-section">
        <h2 className="sub-head">More favourites</h2>
        <PosterGrid films={rest} profile={LETTERBOXD} start={top.length} />
      </section>
    </main>
  );
}
