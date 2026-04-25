import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "@/components/scroll-reveal";
import SpecSelector from "@/components/spec-selector";

type ProductPageProps = {
  searchParams: Promise<{ checkout?: string }>;
};

export default async function ProductPage({ searchParams }: ProductPageProps) {
  const params = await searchParams;
  const checkoutState = params.checkout;

  return (
    <div className="daen-container pb-12 pt-6">
      {checkoutState === "success" ? (
        <div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">
          Payment completed successfully. Thank you for your order.
        </div>
      ) : null}
      {checkoutState === "cancel" ? (
        <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-700">
          Checkout was canceled. You can select a specification and try again anytime.
        </div>
      ) : null}
      <ScrollReveal>
        <div className="section-card overflow-hidden">
          <div className="grid gap-0 md:grid-cols-2">
            <div className="relative min-h-[280px]">
              <Image
                src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=80"
                alt="Daen bath machine used in bedridden care scene"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-wide text-sky-700">Product Detail</p>
              <h1 className="mt-2 text-3xl font-semibold leading-tight text-slate-900">
                Restore Bedside Bathing Comfort with Daen
              </h1>
              <p className="mt-4 text-slate-600">
                Daen supports portable in-bed hygiene workflows with stable warm water and waterproof-safe design,
                reducing transfer strain and preserving comfort for users with limited mobility.
              </p>
              <div className="mt-5 flex flex-wrap gap-2 text-sm">
                {["Portable", "Constant Temperature", "Waterproof", "No Need to Leave Bed"].map((tag) => (
                  <span key={tag} className="rounded-full bg-sky-100 px-3 py-1 text-sky-700">
                    {tag}
                  </span>
                ))}
              </div>
              <Link href="/" className="mt-6 inline-block text-sm font-semibold text-sky-700">
                ← Back to Homepage
              </Link>
            </div>
          </div>
        </div>
      </ScrollReveal>

      <section className="mt-6">
        <ScrollReveal>
          <SpecSelector />
        </ScrollReveal>
      </section>
    </div>
  );
}
