"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Phones: a horizontal scroll-snap carousel (one card in view, the next one peeking)
 * with tappable dots. md and up: the children render in whatever grid `className`
 * describes, exactly as before. Give each child `min-w-[88%] snap-center md:min-w-0`.
 */
export function MobileCarousel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const count = React.Children.toArray(children).filter(Boolean).length;

  const update = useCallback(() => {
    const el = ref.current;
    if (!el || el.children.length < 2) return;
    const first = el.children[0] as HTMLElement;
    const second = el.children[1] as HTMLElement;
    const step = second.offsetLeft - first.offsetLeft || first.offsetWidth;
    setActive(Math.min(el.children.length - 1, Math.max(0, Math.round(el.scrollLeft / step))));
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const goTo = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const first = el.children[0] as HTMLElement;
    const target = el.children[i] as HTMLElement;
    el.scrollTo({ left: target.offsetLeft - first.offsetLeft, behavior: "smooth" });
  };

  return (
    <div>
      <div
        ref={ref}
        onScroll={update}
        className={cn(
          "flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-3",
          "-mx-5 px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          "md:mx-0 md:overflow-visible md:px-0 md:pb-0",
          className
        )}
      >
        {children}
      </div>
      {count > 1 && (
        <div className="mt-3 flex items-center justify-center gap-2 md:hidden" role="tablist" aria-label="Testimonials">
          {Array.from({ length: count }).map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Show testimonial ${i + 1} of ${count}`}
              onClick={() => goTo(i)}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                i === active ? "w-6 bg-foreground" : "w-2 bg-foreground/25"
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}
