import { useMemo, useState } from "react";
import Reveal from "../components/Reveal";
import RecordCard from "../components/RecordCard";
import { RECORDS, GENRES } from "../data/records";

export default function Shop() {
  const [genre, setGenre] = useState("All");
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    return RECORDS.filter((r) => {
      const matchesGenre = genre === "All" || r.genre === genre;
      const matchesQuery =
        !query ||
        r.title.toLowerCase().includes(query.toLowerCase()) ||
        r.artist.toLowerCase().includes(query.toLowerCase());
      return matchesGenre && matchesQuery;
    });
  }, [genre, query]);

  return (
    <div className="pt-32 pb-24 md:pt-40 md:pb-32">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <Reveal className="mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-inkSoft mb-3">
            The Crate
          </p>
          <h1 className="font-display text-4xl md:text-5xl tracking-tight">
            Shop All Records
          </h1>
        </Reveal>

        <Reveal className="flex flex-col sm:flex-row gap-4 mb-10">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by artist or title"
            className="flex-1 border border-line rounded-full px-5 py-2.5 text-sm outline-none focus:border-maroon transition-colors bg-white"
          />
          <div className="flex flex-wrap gap-2">
            {["All", ...GENRES].map((g) => (
              <button
                key={g}
                onClick={() => setGenre(g)}
                className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                  genre === g
                    ? "bg-ink text-cream border-ink"
                    : "border-line text-inkSoft hover:border-ink/40 bg-white"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </Reveal>

        <p className="font-mono text-xs text-inkSoft mb-8">
          {results.length} {results.length === 1 ? "record" : "records"}
        </p>

        {results.length === 0 ? (
          <div className="text-center py-24 border border-dashed border-line rounded-2xl">
            <p className="font-display text-xl mb-2">No records match</p>
            <p className="font-body text-sm text-inkSoft">Try a different genre or search term.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {results.map((record, i) => (
              <Reveal key={record.id} delay={(i % 6) * 0.05}>
                <RecordCard record={record} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
