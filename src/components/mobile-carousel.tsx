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
  const activeRef = useRef(0);
  const lastTouch = useRef(0);
  const visible = useRef(false);
  const count = React.Children.toArray(children).filter(Boolean).length;

  const update = useCallback(() => {
    const el = ref.current;
    if (!el || el.children.length < 2) return;
    const first = el.children[0] as HTMLElement;
    const second = el.children[1] as HTMLElement;
    const step = second.offsetLeft - first.offsetLeft || first.offsetWidth;
    const idx = Math.min(el.children.length - 1, Math.max(0, Math.round(el.scrollLeft / step)));
    activeRef.current = idx;
    setActive(idx);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const goTo = useCallback((i: number) => {
    const el = ref.current;
    if (!el) return;
    const first = el.children[0] as HTMLElement;
    const target = el.children[i] as HTMLElement;
    el.scrollTo({ left: target.offsetLeft - first.offsetLeft, behavior: "smooth" });
  }, []);

  // Auto-advance on phones: every 5s, looping. Pauses while the user is touching /
  // swiping (resumes 8s after the last interaction), while off-screen, and for
  // people who prefer reduced motion. Never runs in the desktop grid layout.
  useEffect(() => {
    const el = ref.current;
    if (!el || count < 2) return;
    const phone = window.matchMedia("(max-width: 767px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting), { threshold: 0.5 });
    io.observe(el);
    const mark = () => (lastTouch.current = Date.now());
    const events = ["touchstart", "pointerdown", "wheel", "keydown", "focusin"] as const;
    events.forEach((ev) => el.addEventListener(ev, mark, { passive: true }));
    const timer = window.setInterval(() => {
      if (!phone.matches || reduced.matches || !visible.current) return;
      if (Date.now() - lastTouch.current < 8000) return;
      goTo((activeRef.current + 1) % count);
    }, 5000);
    return () => {
      window.clearInterval(timer);
      io.disconnect();
      events.forEach((ev) => el.removeEventListener(ev, mark));
    };
  }, [count, goTo]);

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
              onClick={() => { lastTouch.current = Date.now(); goTo(i); }}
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
