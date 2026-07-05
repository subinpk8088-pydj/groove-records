import { Link } from "react-router-dom";
import { Plus, Star } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function RecordCard({ record }) {
  const { addItem } = useCart();

  return (
    <div className="group">
      <div className="relative">
        <Link to={`/shop/${record.id}`} className="record-art block rounded-xl overflow-hidden aspect-square bg-creamSoft">
          <img src={record.cover} alt={record.title} loading="lazy" className="w-full h-full object-cover" />
        </Link>

        {record.featured && (
          <span className="absolute top-3 left-3 flex items-center gap-1 bg-mustard text-ink text-[11px] font-semibold px-2.5 py-1 rounded-full">
            <Star size={11} fill="currentColor" />
            Featured
          </span>
        )}

        <button
          onClick={() => addItem(record)}
          aria-label={`Add ${record.title} to cart`}
          className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-ink text-cream flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-maroon"
        >
          <Plus size={18} />
        </button>
      </div>

      <Link to={`/shop/${record.id}`} className="block mt-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-display text-lg leading-tight">{record.title}</h3>
            <p className="font-body text-sm text-inkSoft">{record.artist}</p>
          </div>
          <p className="font-mono text-sm font-semibold text-maroon whitespace-nowrap">
            ${record.price}
          </p>
        </div>
        <p className="font-mono text-[11px] uppercase tracking-wider text-inkSoft mt-2">
          {record.genre} &middot; {record.year}
        </p>
      </Link>
    </div>
  );
}
