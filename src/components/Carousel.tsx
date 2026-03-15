"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

interface CarouselProps {
  images: string[];
  alt?: string;
  interval?: number;
  className?: string;
}

export default function Carousel({
  images,
  alt = "Carousel image",
  interval = 5000,
  className = "",
}: CarouselProps) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, interval);
    return () => clearInterval(timer);
  }, [images.length, interval]);

  if (!images.length) return null;

  return (
    <div className={`relative aspect-video w-full overflow-hidden ${className}`}>
      {images.map((src, i) => (
        <div
          key={`${src}-${i}`}
          className={`absolute inset-0 transition-transform duration-700 ease-in-out ${
            i === current
              ? "z-10 translate-x-0"
              : i < current
              ? "z-0 -translate-x-full"
              : "z-0 translate-x-full"
          }`}
        >
          <Image
            src={src}
            alt={`${alt} ${i + 1}`}
            fill
            className="object-cover"
            sizes="100vw"
            priority={i === 0}
          />
        </div>
      ))}
      {/* Dots */}
      {images.length > 1 && (
        <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2 w-2 rounded-full transition-all ${
                i === current ? "bg-cream w-6" : "bg-cream/40 hover:bg-cream/60"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
