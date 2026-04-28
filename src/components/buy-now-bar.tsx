import Link from "next/link";

export default function BuyNowBar() {
  return (
    <div className="fixed inset-x-0 top-0 z-50 border-b border-sky-200/80 bg-white/95 backdrop-blur">
      <div className="Daneenon-container flex items-center justify-between py-3">
        <p className="text-sm font-medium text-slate-600">Daneenon Portable Bed Bath Machine</p>
        <Link
          href="/product"
          className="soft-button rounded-full bg-sky-500 px-5 py-2 text-sm font-semibold text-white"
        >
          Buy Now
        </Link>
      </div>
    </div>
  );
}
