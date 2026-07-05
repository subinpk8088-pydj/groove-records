import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import { useCart } from "../context/CartContext";
import Reveal from "../components/Reveal";

const INITIAL = { name: "", email: "", address: "", city: "", zip: "" };

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Name is required.";
  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^\S+@\S+\.\S+$/.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }
  if (!values.address.trim()) errors.address = "Shipping address is required.";
  if (!values.city.trim()) errors.city = "City is required.";
  if (!values.zip.trim()) {
    errors.zip = "ZIP code is required.";
  } else if (!/^\d{5}(-\d{4})?$/.test(values.zip.trim())) {
    errors.zip = "Enter a valid ZIP code.";
  }
  return errors;
}

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle");
  const [orderNumber, setOrderNumber] = useState(null);

  const shipping = subtotal > 0 && subtotal < 50 ? 6 : 0;
  const total = subtotal + shipping;

  if (items.length === 0 && status !== "success") {
    return <Navigate to="/cart" replace />;
  }

  function handleChange(e) {
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  }

  function handleBlur(e) {
    setTouched((t) => ({ ...t, [e.target.name]: true }));
    setErrors(validate({ ...values }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    setTouched({ name: true, email: true, address: true, city: true, zip: true });
    if (Object.keys(validationErrors).length > 0) return;

    setStatus("submitting");
    setTimeout(() => {
      setOrderNumber(`GR-${Math.floor(100000 + Math.random() * 900000)}`);
      setStatus("success");
      clearCart();
    }, 900);
  }

  if (status === "success") {
    return (
      <div className="pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="max-w-lg mx-auto px-5 md:px-8 text-center">
          <Reveal>
            <CheckCircle2 size={44} className="mx-auto text-maroon mb-5" />
            <h1 className="font-display text-4xl tracking-tight mb-3">Order confirmed</h1>
            <p className="font-body text-inkSoft mb-2">
              Thanks, {values.name.split(" ")[0]}. Your order{" "}
              <span className="font-mono font-semibold text-ink">{orderNumber}</span> is
              being packed.
            </p>
            <p className="font-body text-sm text-inkSoft mb-8">
              A confirmation has been sent to {values.email}.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-ink text-cream font-body text-sm font-semibold px-6 py-3 rounded-full hover:bg-maroon transition-colors"
            >
              Keep Browsing
            </Link>
          </Reveal>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 md:pt-40 md:pb-32">
      <div className="max-w-5xl mx-auto px-5 md:px-8">
        <Link
          to="/cart"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-inkSoft hover:text-ink transition-colors mb-8"
        >
          <ArrowLeft size={14} />
          Back to Cart
        </Link>

        <div className="grid md:grid-cols-[1fr_320px] gap-10">
          <Reveal>
            <h1 className="font-display text-3xl tracking-tight mb-8">Checkout</h1>
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              <div>
                <label htmlFor="name" className="font-mono text-[11px] uppercase tracking-wider text-inkSoft">
                  Full name
                </label>
                <input
                  id="name"
                  name="name"
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`mt-1.5 w-full border rounded-lg px-3 py-2.5 text-sm outline-none transition-colors bg-white ${
                    touched.name && errors.name ? "border-red-400" : "border-line focus:border-maroon"
                  }`}
                  placeholder="Alex Rivera"
                />
                {touched.name && errors.name && <p className="text-xs text-red-500 mt-1.5">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="email" className="font-mono text-[11px] uppercase tracking-wider text-inkSoft">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`mt-1.5 w-full border rounded-lg px-3 py-2.5 text-sm outline-none transition-colors bg-white ${
                    touched.email && errors.email ? "border-red-400" : "border-line focus:border-maroon"
                  }`}
                  placeholder="alex@email.com"
                />
                {touched.email && errors.email && <p className="text-xs text-red-500 mt-1.5">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="address" className="font-mono text-[11px] uppercase tracking-wider text-inkSoft">
                  Shipping address
                </label>
                <input
                  id="address"
                  name="address"
                  value={values.address}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`mt-1.5 w-full border rounded-lg px-3 py-2.5 text-sm outline-none transition-colors bg-white ${
                    touched.address && errors.address ? "border-red-400" : "border-line focus:border-maroon"
                  }`}
                  placeholder="123 Vinyl Lane"
                />
                {touched.address && errors.address && <p className="text-xs text-red-500 mt-1.5">{errors.address}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="city" className="font-mono text-[11px] uppercase tracking-wider text-inkSoft">
                    City
                  </label>
                  <input
                    id="city"
                    name="city"
                    value={values.city}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`mt-1.5 w-full border rounded-lg px-3 py-2.5 text-sm outline-none transition-colors bg-white ${
                      touched.city && errors.city ? "border-red-400" : "border-line focus:border-maroon"
                    }`}
                    placeholder="Asheville"
                  />
                  {touched.city && errors.city && <p className="text-xs text-red-500 mt-1.5">{errors.city}</p>}
                </div>
                <div>
                  <label htmlFor="zip" className="font-mono text-[11px] uppercase tracking-wider text-inkSoft">
                    ZIP code
                  </label>
                  <input
                    id="zip"
                    name="zip"
                    value={values.zip}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`mt-1.5 w-full border rounded-lg px-3 py-2.5 text-sm outline-none transition-colors bg-white ${
                      touched.zip && errors.zip ? "border-red-400" : "border-line focus:border-maroon"
                    }`}
                    placeholder="28801"
                  />
                  {touched.zip && errors.zip && <p className="text-xs text-red-500 mt-1.5">{errors.zip}</p>}
                </div>
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="mt-2 bg-ink text-cream font-body text-sm font-semibold py-3.5 rounded-full hover:bg-maroon transition-colors disabled:opacity-60"
              >
                {status === "submitting" ? "Placing order..." : `Place Order — $${total.toFixed(2)}`}
              </button>
            </form>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="border border-line rounded-2xl p-6 h-fit bg-white">
              <h2 className="font-display text-xl mb-5">Order Summary</h2>
              <div className="flex flex-col gap-3 mb-5 max-h-64 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <img src={item.cover} alt={item.title} className="w-12 h-12 rounded-lg object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-body truncate">{item.title}</p>
                      <p className="font-mono text-xs text-inkSoft">Qty {item.qty}</p>
                    </div>
                    <p className="font-mono text-sm">${(item.price * item.qty).toFixed(2)}</p>
                  </div>
                ))}
              </div>
              <div className="flex justify-between text-sm font-body mb-2 border-t border-line pt-4">
                <span className="text-inkSoft">Subtotal</span>
                <span className="font-mono">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm font-body mb-4">
                <span className="text-inkSoft">Shipping</span>
                <span className="font-mono">{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between font-display text-lg border-t border-line pt-4">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
