"use client";

import {
  CSSProperties,
  KeyboardEvent,
  PointerEvent,
  useMemo,
  useRef,
  useState,
} from "react";
import { testimonials } from "@/data/site";

type SlideDirection = "next" | "previous";

function ArrowIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d={direction === "left" ? "M15 5 8 12l7 7" : "m9 5 7 7-7 7"}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TestimonialsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState<SlideDirection>("next");
  const pointerStart = useRef<number | null>(null);
  const pointerPosition = useRef<number | null>(null);

  const orderedTestimonials = useMemo(
    () =>
      testimonials.map(
        (_, offset) => testimonials[(activeIndex + offset) % testimonials.length],
      ),
    [activeIndex],
  );

  function move(direction: -1 | 1) {
    setSlideDirection(direction > 0 ? "next" : "previous");
    setActiveIndex(
      (current) =>
        (current + direction + testimonials.length) % testimonials.length,
    );
  }

  function selectTestimonial(index: number) {
    if (index === activeIndex) return;

    const forwardDistance =
      (index - activeIndex + testimonials.length) % testimonials.length;
    const backwardDistance =
      (activeIndex - index + testimonials.length) % testimonials.length;

    setSlideDirection(forwardDistance <= backwardDistance ? "next" : "previous");
    setActiveIndex(index);
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    pointerStart.current = event.clientX;
    pointerPosition.current = event.clientX;
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (pointerStart.current === null) return;
    pointerPosition.current = event.clientX;
  }

  function resetPointer(event: PointerEvent<HTMLDivElement>) {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    pointerStart.current = null;
    pointerPosition.current = null;
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    if (pointerStart.current === null) return;

    const end = pointerPosition.current ?? event.clientX;
    const distance = pointerStart.current - end;

    if (Math.abs(distance) > 45) move(distance > 0 ? 1 : -1);
    resetPointer(event);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      move(-1);
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      move(1);
    }
  }

  return (
    <div
      className="testimonials-carousel"
      aria-roledescription="carrusel"
      aria-label="Testimonios de eventos en Áurea"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div className="testimonials-stage">
        <button
          className="testimonial-arrow testimonial-arrow--previous"
          type="button"
          onClick={() => move(-1)}
          aria-label="Testimonio anterior"
        >
          <ArrowIcon direction="left" />
        </button>

        <div
          className="testimonials-viewport"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={resetPointer}
        >
          <div
            className={`testimonials-track testimonials-track--${slideDirection}`}
            key={activeIndex}
            aria-live="polite"
          >
            {orderedTestimonials.map((testimonial, index) => (
              <article
                className={`testimonial-slide${index === 0 ? " is-active" : ""}`}
                key={`${testimonial.author}-${activeIndex}`}
                style={{ "--card-delay": `${index * 80}ms` } as CSSProperties}
              >
                <div className="testimonial-card-top">
                  <span className="testimonial-quote" aria-hidden="true">
                    “
                  </span>
                  <span className="testimonial-stars" aria-label="5 de 5 estrellas">
                    {Array.from({ length: 5 }, (_, starIndex) => (
                      <span
                        className="testimonial-star"
                        aria-hidden="true"
                        key={starIndex}
                        style={
                          { "--star-delay": `${starIndex * 45}ms` } as CSSProperties
                        }
                      >
                        ★
                      </span>
                    ))}
                  </span>
                </div>
                <blockquote>
                  <p>{testimonial.quote}</p>
                  <footer>
                    <strong>{testimonial.author}</strong>
                    <span>{testimonial.event}</span>
                  </footer>
                </blockquote>
              </article>
            ))}
          </div>
        </div>

        <button
          className="testimonial-arrow testimonial-arrow--next"
          type="button"
          onClick={() => move(1)}
          aria-label="Testimonio siguiente"
        >
          <ArrowIcon direction="right" />
        </button>
      </div>

      <div className="testimonials-indicators" aria-label="Elegir testimonio">
        {testimonials.map((testimonial, index) => (
          <button
            key={testimonial.author}
            type="button"
            className={index === activeIndex ? "is-active" : ""}
            onClick={() => selectTestimonial(index)}
            aria-label={`Mostrar testimonio ${index + 1}: ${testimonial.author}`}
            aria-current={index === activeIndex ? "true" : undefined}
          />
        ))}
      </div>
    </div>
  );
}
