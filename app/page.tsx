import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "CINRYVAN | Movies, TV, Anime & Games" },
  description:
    "Explore what CINRYVAN offers, from movie trailers and legal watch options to anime, game releases and entertainment news.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "CINRYVAN | Movies, TV, Anime & Games",
    description: "Find your next watch or your next game with CINRYVAN.",
    url: "/",
    type: "website",
  },
};

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center bg-zinc-950 px-6 py-20 text-white">
      <div className="mx-auto w-full max-w-3xl">
        <p className="text-sm font-semibold tracking-widest text-amber-400">
          CINRYVAN
        </p>

        <h1 className="mt-4 max-w-2xl text-4xl font-bold tracking-tight sm:text-6xl">
          Find your next watch or your next game.
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300">
          Browse movies, TV shows, anime and cartoons. Watch trailers, explore
          the cast and find legal viewing options. Discover upcoming games and
          catch up on entertainment and gaming news.
        </p>

        <p className="mt-8 text-sm text-zinc-300">
          Catalogue membership is US$1 per month.
        </p>

        <a
          href="/discover"
          className="mt-3 inline-flex rounded-lg bg-amber-400 px-6 py-3 font-semibold text-zinc-950 hover:bg-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400"
        >
          Enter CINRYVAN
        </a>
      </div>
    </main>
  );
}