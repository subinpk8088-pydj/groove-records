import Reveal from "../components/Reveal";

export default function About() {
  return (
    <div className="pt-32 pb-24 md:pt-40 md:pb-32">
      <div className="max-w-3xl mx-auto px-5 md:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-inkSoft mb-3">
            Our Story
          </p>
          <h1 className="font-display text-4xl md:text-5xl tracking-tight mb-8">
            About Groove
          </h1>
        </Reveal>

        <Reveal delay={0.05} className="mb-10">
          <img
            src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200&q=80"
            alt="Crates of vinyl records in a shop"
            className="w-full aspect-video object-cover rounded-2xl"
          />
        </Reveal>

        <Reveal delay={0.1} className="prose-none font-body text-inkSoft leading-relaxed flex flex-col gap-5 text-[15px]">
          <p>
            Groove started in 2014 as a folding table at a weekend flea
            market, three crates of records and a hand-written price list.
            A decade later, we've got a proper storefront, but the
            approach hasn't changed: every record gets played and graded
            honestly before it goes on the shelf.
          </p>
          <p>
            We're not trying to be the biggest shop in town — just the one
            where you can trust the condition notes and actually talk to
            someone who's heard the record. If something's rough, we say
            so. If it's mint, we say that too.
          </p>
          <p>
            New arrivals come in every week from estate sales, trades, and
            a small list of reissue labels we trust. Stop by, or browse
            the crate online — either way, we're glad you're here.
          </p>
        </Reveal>
      </div>
    </div>
  );
}
