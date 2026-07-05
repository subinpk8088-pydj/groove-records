import { useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { Minus, Plus, ArrowLeft, Check, ShoppingBag } from "lucide-react";
import { getRecordById, RECORDS } from "../data/records";
import { useCart } from "../context/CartContext";
import Reveal from "../components/Reveal";
import RecordCard from "../components/RecordCard";

export default function RecordDetail() {
  const { id } = useParams();
  const record = getRecordById(id);
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!record) return <Navigate to="/shop" replace />;

  const more = RECORDS.filter((r) => r.id !== record.id && r.artist === record.artist);
  const similar = more.length > 0 ? more : RECORDS.filter((r) => r.id !== record.id && r.genre === record.genre).slice(0, 3);

  function handleAdd() {
    addItem(record, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  return (
    <div className="pt-28 pb-24 md:pt-32 md:pb-32">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-inkSoft hover:text-ink transition-colors mb-8"
        >
          <ArrowLeft size={14} />
          Back to Shop
        </Link>

        <div className="grid md:grid-cols-2 gap-12">
          <Reveal>
            <div className="record-art rounded-2xl overflow-hidden aspect-square shadow-xl">
              <img src={record.cover} alt={record.title} className="w-full h-full object-cover" />
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="font-mono text-xs uppercase tracking-wider text-maroon mb-2">
              {record.genre} &middot; {record.year}
            </p>
            <h1 className="font-display text-4xl md:text-5xl tracking-tight mb-1">{record.title}</h1>
            <p className="font-body text-lg text-inkSoft mb-6">{record.artist}</p>

            <p className="font-mono text-2xl font-semibold mb-1">${record.price}</p>
            <p className="font-body text-sm text-inkSoft mb-8">Condition: {record.condition}</p>

            <p className="font-body text-inkSoft leading-relaxed mb-8">{record.description}</p>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center border border-line rounded-full">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-9 h-9 flex items-center justify-center hover:text-maroon transition-colors"
                >
                  <Minus size={14} />
                </button>
                <span className="w-8 text-center font-mono text-sm">{qty}</span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-9 h-9 flex items-center justify-center hover:text-maroon transition-colors"
                >
                  <Plus size={14} />
                </button>
              </div>

              <button
                onClick={handleAdd}
                className="flex-1 flex items-center justify-center gap-2 bg-ink text-cream font-body text-sm font-semibold py-3 rounded-full hover:bg-maroon transition-colors"
              >
                {added ? (
                  <>
                    <Check size={16} /> Added to Crate
                  </>
                ) : (
                  <>
                    <ShoppingBag size={16} /> Add to Crate
                  </>
                )}
              </button>
            </div>

            <div className="border-t border-line pt-8">
              <h2 className="font-display text-xl mb-4">Tracklist</h2>
              <ul className="flex flex-col gap-2">
                {record.tracklist.map((t) => (
                  <li key={t.no} className="flex items-center justify-between text-sm font-body py-2 border-b border-line last:border-0">
                    <span className="text-inkSoft font-mono w-6">{t.no}.</span>
                    <span className="flex-1 ml-2">{t.title}</span>
                    <span className="font-mono text-inkSoft">{t.length}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {similar.length > 0 && (
          <div className="mt-24">
            <Reveal>
              <h2 className="font-display text-3xl tracking-tight mb-8">You Might Also Like</h2>
            </Reveal>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {similar.map((r, i) => (
                <Reveal key={r.id} delay={i * 0.06}>
                  <RecordCard record={r} />
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
