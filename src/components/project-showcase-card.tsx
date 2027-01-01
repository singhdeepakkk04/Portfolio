import { Badge } from "@/components/ui/badge";
import { ArrowUpRight } from "lucide-react";

interface Props {
  title: string;
  description: string;
  dates?: string;
  technologies?: readonly string[];
  href?: string;
  /** Used as the accessible label of the link, e.g. "View Project" / "Website". */
  cta?: string;
  image?: string;
}

/**
 * Portfolio project card: logo tile + title/dates -> description -> tech chips.
 * The whole card is the link. A round arrow button fades in at the top-right corner on
 * hover/focus (mouse devices); on touch devices it is always visible. It is positioned
 * absolutely, so it reserves no space: no blank strip, no layout shift.
 */
export function ProjectShowcaseCard({
  title,
  description,
  dates,
  technologies,
  href,
  cta = "View Project",
  image,
}: Props) {
  const hasLink = !!href && href !== "#";
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lg">
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-4">
          {image && (
            <div className="h-14 w-24 shrink-0 overflow-hidden rounded-lg border bg-white sm:w-28">
              <img src={image} alt={`${title} logo`} loading="lazy" className="h-full w-full object-cover" />
            </div>
          )}
          <div className={hasLink ? "min-w-0 pr-11" : "min-w-0"}>
            <h3 className="text-base font-semibold leading-snug tracking-tight sm:text-lg">{title}</h3>
            {dates && <p className="mt-0.5 text-xs font-medium text-muted-foreground">{dates}</p>}
          </div>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{description}</p>
        {technologies && technologies.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {technologies.map((t) => (
              <Badge key={t} variant="secondary" className="px-2 py-0.5 text-[11px] font-medium">
                {t}
              </Badge>
            ))}
          </div>
        )}
      </div>

      {hasLink && (
        <>
          {/* whole-card link */}
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${cta}: ${title}`}
            className="absolute inset-0 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          {/* corner button: no reserved space; hover-only for mouse, always on for touch */}
          <span
            aria-hidden="true"
            title={cta}
            className={[
              "pointer-events-none absolute right-4 top-4 inline-flex size-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md",
              "transition-all duration-300",
              "[@media(hover:hover)]:scale-90 [@media(hover:hover)]:opacity-0",
              "[@media(hover:hover)]:group-hover:scale-100 [@media(hover:hover)]:group-hover:opacity-100",
              "[@media(hover:hover)]:group-focus-within:scale-100 [@media(hover:hover)]:group-focus-within:opacity-100",
            ].join(" ")}
          >
            <ArrowUpRight className="size-5" />
          </span>
        </>
      )}
    </article>
  );
}
