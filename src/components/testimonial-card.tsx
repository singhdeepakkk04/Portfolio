import { Quote } from "lucide-react";

export interface TestimonialCardProps {
  message: string;
  /** Small tag at the top-right, e.g. "Great Job" / "Thank You" / "Testimonial". */
  badge?: string;
  date?: string;
  authorName: string;
  authorTitle?: string | null;
  authorCompany?: string | null;
  linkedinUrl?: string | null;
}

/** "COO at Ascent", "COO", or "Ascent" depending on what was provided. */
export function roleLine(title?: string | null, company?: string | null) {
  if (title && company) return `${title} at ${company}`;
  return title || company || "";
}

/** "Nov 25, 2026" (UTC, so server and browser agree). */
export function formatTestimonialDate(iso?: string | null) {
  if (!iso) return undefined;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return undefined;
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
}

/**
 * The single testimonial card. Both the hand-picked appreciations (Sanity / resume data)
 * and the visitor-submitted testimonials (Supabase, via the "Share a Testimonial" form)
 * render through this, so they always show the same fields the same way.
 */
export function TestimonialCard({
  message,
  badge,
  date,
  authorName,
  authorTitle,
  authorCompany,
  linkedinUrl,
}: TestimonialCardProps) {
  const role = roleLine(authorTitle, authorCompany);
  return (
    <div className="group relative flex h-full flex-col rounded-xl border bg-card/50 p-6 transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lg">
      <div className="mb-2 flex items-start justify-between gap-3">
        <Quote
          className="size-8 shrink-0 text-primary/15 transition-colors group-hover:text-primary/25"
          fill="currentColor"
        />
        {(badge || date) && (
          <div className="flex flex-col items-end gap-1">
            {badge && (
              <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
                {badge}
              </span>
            )}
            {date && <time className="text-xs text-muted-foreground">{date}</time>}
          </div>
        )}
      </div>
      <p className="mb-6 flex-1 text-left text-sm leading-relaxed text-foreground/90 sm:text-justify sm:hyphens-auto">
        {message}
      </p>
      <div className="flex items-center gap-3 border-t border-border/60 pt-4">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
          {authorName?.charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0">
          {linkedinUrl ? (
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 truncate font-semibold text-foreground hover:text-blue-500 hover:underline"
            >
              {authorName}
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="shrink-0 text-blue-500" aria-hidden="true">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
          ) : (
            <p className="truncate font-semibold text-foreground">{authorName}</p>
          )}
          {role && <p className="truncate text-xs text-muted-foreground">{role}</p>}
        </div>
      </div>
    </div>
  );
}
