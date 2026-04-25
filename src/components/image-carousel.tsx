"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  {
    src: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=1200&q=80",
    alt: "Caregiver using Daen beside a bed"
  },
  {
    src: "https://images.unsplash.com/photo-1576765607924-bd349a1af65e?auto=format&fit=crop&w=1200&q=80",
    alt: "Portable hygiene care setup in bedroom"
  },
  {
    src: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    alt: "Close view of soft warm-water care"
  }
];

export default function ImageCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4200);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="section-card overflow-hidden">
      <div className="relative h-[220px] w-full sm:h-[320px]">
        {slides.map((slide, i) => (
          <Image
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            fill
            sizes="(max-width: 768px) 100vw, 960px"
            priority={i === 0}
            className={`object-cover transition-opacity duration-700 ${i === index ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>
      <div className="flex justify-center gap-2 py-3">
        {slides.map((slide, i) => (
          <button
            key={slide.alt}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-2.5 w-2.5 rounded-full transition-colors ${i === index ? "bg-sky-500" : "bg-sky-200"}`}
          />
        ))}
      </div>
    </div>
  );
}
