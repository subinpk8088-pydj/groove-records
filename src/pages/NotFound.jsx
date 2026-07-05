import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Reveal from "../components/Reveal";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-5">
      <Reveal className="text-center">
        <p className="font-display text-ink/15 text-8xl mb-4">404</p>
        <h1 className="font-display text-2xl mb-3">Record not found</h1>
        <p className="font-body text-inkSoft mb-8 max-w-sm mx-auto">
          That one might be out of print. Let's get you back to the crate.
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 bg-ink text-cream font-body text-sm font-semibold px-6 py-3 rounded-full hover:bg-maroon transition-colors"
        >
          <ArrowLeft size={15} />
          Browse the Crate
        </Link>
      </Reveal>
    </div>
  );
}
