"use client";

import Image from "next/image";
import { TouchEvent, useMemo, useRef, useState } from "react";
import { environmentImages } from "@/data/site";

export function EnvironmentCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStart = useRef<number | null>(null);

  const visibleImages = useMemo(
    () => [0, 1, 2].map((offset) => environmentImages[(activeIndex + offset) % environmentImages.length]),
    [activeIndex],
  );

  function move(direction: number) {
    setActiveIndex(
      (current) =>
        (current + direction + environmentImages.length) % environmentImages.length,
    );
  }

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    touchStart.current = event.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    if (touchStart.current === null) return;
    const end = event.changedTouches[0]?.clientX ?? touchStart.current;
    const distance = touchStart.current - end;

    if (Math.abs(distance) > 45) move(distance > 0 ? 1 : -1);
    touchStart.current = null;
  }

  return (
    <div className="environment-carousel" aria-roledescription="carrusel">
      <div
        className="environment-viewport"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="environment-grid" key={activeIndex}>
          {visibleImages.map((image, position) => (
            <figure
              className={`environment-slide ${position === 0 ? "is-primary" : ""}`}
              key={`${image.src}-${position}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                quality={85}
                sizes="(max-width: 700px) 94vw, 33vw"
              />
            </figure>
          ))}
        </div>
      </div>

      <div className="carousel-controls">
        <button type="button" onClick={() => move(-1)} aria-label="Imagen anterior">
          <span aria-hidden="true">←</span>
        </button>

        <div className="carousel-indicators" aria-label="Elegir imagen">
          {environmentImages.map((image, index) => (
            <button
              key={image.src}
              type="button"
              className={index === activeIndex ? "is-active" : ""}
              onClick={() => setActiveIndex(index)}
              aria-label={`Ir a imagen ${index + 1}`}
              aria-current={index === activeIndex ? "true" : undefined}
            />
          ))}
        </div>

        <button type="button" onClick={() => move(1)} aria-label="Imagen siguiente">
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}
