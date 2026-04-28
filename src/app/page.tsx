import Link from "next/link";
import ScrollReveal from "@/components/scroll-reveal";
import ImageCarousel from "@/components/image-carousel";
import FAQ from "@/components/faq";
import { complianceNotes, features } from "@/data/site-data";

export default function Home() {
  return (
    <div className="pb-12">
      <section className="Daneenon-container py-10 sm:py-14">
        <ScrollReveal>
          <div className="section-card p-6 sm:p-10">
            <p className="inline-block rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-sky-700">
              Home Care Comfort
            </p>
            <h1 className="mt-4 text-3xl font-semibold leading-tight text-slate-900 sm:text-5xl">
              Daneenon Intelligent Portable Bed Bath Machine
            </h1>
            <p className="mt-4 max-w-3xl text-base text-slate-600 sm:text-lg">
              Built for dignified bedside hygiene: portable, warm-water comfort, waterproof operation,
              and no need for the user to get out of bed.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/product"
                className="soft-button rounded-full bg-sky-600 px-6 py-3 font-semibold text-white"
              >
                Explore Product Detail
              </Link>
              <a
                href="#compliance"
                className="rounded-full border border-sky-200 px-6 py-3 font-semibold text-slate-700"
              >
                View Compliance Notes
              </a>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <section className="Daneenon-container">
        <ScrollReveal>
          <ImageCarousel />
        </ScrollReveal>
      </section>

      {/* ✅ 修复：统一卡片高度，自适应文字，不遮挡内容 */}
      <section className="Daneenon-container mt-8 grid gap-4 sm:grid-cols-2">
        {features.map((feature) => (
          <ScrollReveal key={feature.title} className="h-full">
            <article className="section-card h-full flex flex-col p-5 sm:p-6">
              <h2 className="text-xl font-semibold text-slate-800">{feature.title}</h2>
              {/* flex-grow 让描述自动填充空间，保证底部对齐 */}
              <p className="mt-2 flex-grow text-slate-600">{feature.desc}</p>
            </article>
          </ScrollReveal>
        ))}
      </section>

      <section id="compliance" className="Daneenon-container mt-8">
        <ScrollReveal>
          <div className="section-card p-5 sm:p-7">
            <h2 className="text-2xl font-semibold text-slate-800">Compliance & Disclaimer</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-600">
              {complianceNotes.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <p className="mt-4 rounded-xl bg-amber-50 p-3 text-sm text-amber-800">
              Product Disclaimer: The information on this website is for product presentation and caregiver support context only. It does not replace professional medical advice.
            </p>
          </div>
        </ScrollReveal>
      </section>

      <section className="Daneenon-container mt-8">
        <ScrollReveal>
          <FAQ />
        </ScrollReveal>
      </section>
    </div>
  );
}