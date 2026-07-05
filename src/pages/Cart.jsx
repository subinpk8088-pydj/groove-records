import { Link } from "react-router-dom";
import { Minus, Plus, X, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "../context/CartContext";
import Reveal from "../components/Reveal";

export default function Cart() {
  const { items, updateQty, removeItem, subtotal } = useCart();
  const shipping = subtotal > 0 && subtotal < 50 ? 6 : 0;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="max-w-2xl mx-auto px-5 md:px-8 text-center py-24 border border-dashed border-line rounded-2xl">
          <ShoppingBag size={32} className="mx-auto text-inkSoft mb-4" />
          <p className="font-display text-xl mb-2">Your crate is empty</p>
          <p className="font-body text-sm text-inkSoft mb-6">
            Find something worth spinning.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-ink text-cream font-body text-sm font-semibold px-6 py-3 rounded-full hover:bg-maroon transition-colors"
          >
            Browse the Crate
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 md:pt-40 md:pb-32">
      <div className="max-w-5xl mx-auto px-5 md:px-8">
        <Reveal className="mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-inkSoft mb-3">
            Your Crate
          </p>
          <h1 className="font-display text-4xl md:text-5xl tracking-tight">Cart</h1>
        </Reveal>

        <div className="grid md:grid-cols-[1fr_320px] gap-10">
          <Reveal className="flex flex-col gap-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 border border-line rounded-2xl p-4 bg-white"
              >
                <Link to={`/shop/${item.id}`} className="w-20 h-20 rounded-lg overflow-hidden shrink-0">
                  <img src={item.cover} alt={item.title} className="w-full h-full object-cover" />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link to={`/shop/${item.id}`} className="font-display text-lg leading-tight block truncate">
                    {item.title}
                  </Link>
                  <p className="font-body text-sm text-inkSoft">{item.artist}</p>
                  <p className="font-mono text-sm font-semibold mt-1">${item.price}</p>
                </div>

                <div className="flex items-center border border-line rounded-full shrink-0">
                  <button
                    onClick={() => updateQty(item.id, item.qty - 1)}
                    aria-label="Decrease quantity"
                    className="w-8 h-8 flex items-center justify-center hover:text-maroon transition-colors"
                  >
                    <Minus size={13} />
                  </button>
                  <span className="w-7 text-center font-mono text-sm">{item.qty}</span>
                  <button
                    onClick={() => updateQty(item.id, item.qty + 1)}
                    aria-label="Increase quantity"
                    className="w-8 h-8 flex items-center justify-center hover:text-maroon transition-colors"
                  >
                    <Plus size={13} />
                  </button>
                </div>

                <button
                  onClick={() => removeItem(item.id)}
                  aria-label={`Remove ${item.title} from cart`}
                  className="text-inkSoft hover:text-maroon transition-colors shrink-0"
                >
                  <X size={16} />
                </button>
              </div>
            ))}
          </Reveal>

          <Reveal delay={0.1}>
            <div className="border border-line rounded-2xl p-6 h-fit sticky top-24 bg-white">
              <h2 className="font-display text-xl mb-5">Order Summary</h2>
              <div className="flex justify-between text-sm font-body mb-2">
                <span className="text-inkSoft">Subtotal</span>
                <span className="font-mono">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm font-body mb-5">
                <span className="text-inkSoft">Shipping</span>
                <span className="font-mono">{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
              </div>
              {shipping > 0 && (
                <p className="font-mono text-[11px] text-maroon mb-5">
                  Add ${(50 - subtotal).toFixed(2)} more for free shipping.
                </p>
              )}
              <div className="flex justify-between font-display text-lg border-t border-line pt-4 mb-6">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <Link
                to="/checkout"
                className="flex items-center justify-center gap-2 bg-ink text-cream font-body text-sm font-semibold py-3 rounded-full hover:bg-maroon transition-colors"
              >
                Checkout
                <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
