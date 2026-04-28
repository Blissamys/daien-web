"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
// 直接从同级 images 文件夹导入本地图片
import slide1 from "../images/home1.png";
import slide2 from "../images/home2.png";
import slide3 from "../images/home3.png";

const slides = [
  {
    src: slide1,
    alt: "Caregiver using Daneenon beside a bed"
  },
  {
    src: slide2,
    alt: "Portable hygiene care setup in bedroom"
  },
  {
    src: slide3,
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
            key={i}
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
