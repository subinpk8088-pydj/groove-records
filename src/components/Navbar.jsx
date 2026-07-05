import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { Disc3, Menu, X, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/about", label: "About" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { count } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-cream/95 backdrop-blur border-b border-line" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between">
        <NavLink to="/" className="flex items-center gap-2">
          <Disc3 size={24} className="text-maroon" strokeWidth={1.75} />
          <span className="font-display text-2xl tracking-tight">Groove</span>
        </NavLink>

        <div className="hidden md:flex items-center gap-8">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                `font-body text-sm font-medium transition-colors ${
                  isActive ? "text-maroon" : "text-inkSoft hover:text-ink"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}

          <NavLink
            to="/cart"
            className={({ isActive }) =>
              `relative flex items-center gap-1.5 font-body text-sm font-medium transition-colors ${
                isActive ? "text-maroon" : "text-inkSoft hover:text-ink"
              }`
            }
          >
            <ShoppingBag size={17} />
            Crate
            {count > 0 && (
              <span className="absolute -top-2 -right-3 w-4 h-4 rounded-full bg-maroon text-cream text-[10px] flex items-center justify-center font-semibold cart-pop">
                {count}
              </span>
            )}
          </NavLink>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <NavLink to="/cart" className="relative text-ink">
            <ShoppingBag size={20} />
            {count > 0 && (
              <span className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-maroon text-cream text-[10px] flex items-center justify-center font-semibold">
                {count}
              </span>
            )}
          </NavLink>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-cream border-t border-line px-5 py-5 flex flex-col gap-4">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              onClick={() => setOpen(false)}
              className="font-body text-sm font-medium text-inkSoft"
            >
              {l.label}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
}
