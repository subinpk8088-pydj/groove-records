import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "../components/Reveal";
import RecordCard from "../components/RecordCard";
import { RECORDS } from "../data/records";

export default function Home() {
  const featured = RECORDS.filter((r) => r.featured);

  return (
    <>
      <section className="relative pt-40 pb-24 md:pt-52 md:pb-32 groove-rings overflow-hidden">
        <div className="max-w-6xl mx-auto px-5 md:px-8 grid md:grid-cols-2 gap-12 items-center relative">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-maroon mb-5">
              New Arrivals Weekly
            </p>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl leading-[1.05] mb-6">
              Records worth
              <br />
              getting up for.
            </h1>
            <p className="font-body text-inkSoft text-base md:text-lg max-w-md mb-9 leading-relaxed">
              Groove is a small shop with a big crate — jazz, indie rock,
              folk, and electronic, hand-picked and graded honestly.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-ink text-cream font-body text-sm font-semibold px-6 py-3.5 rounded-full hover:bg-maroon transition-colors"
            >
              Browse the Crate
              <ArrowRight size={16} />
            </Link>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="record-art rounded-2xl overflow-hidden aspect-square shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1461784180009-27c1303a64b6?w=900&q=80"
                alt="Vinyl record on a turntable"
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <Reveal className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-inkSoft mb-3">
                Staff Picks
              </p>
              <h2 className="font-display text-4xl md:text-5xl tracking-tight">
                Featured This Week
              </h2>
            </div>
            <Link to="/shop" className="font-body text-sm font-semibold text-maroon hover:underline">
              View All &rarr;
            </Link>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featured.map((record, i) => (
              <Reveal key={record.id} delay={i * 0.06}>
                <RecordCard record={record} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
