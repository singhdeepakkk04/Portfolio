import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";

interface Props {
  title: string;
  description: string;
  dates?: string;
  technologies?: readonly string[];
  href?: string;
  cta?: string;
  /** Wide wordmark / cover image. Shown as a banner, never behind the text. */
  image?: string;
}

/**
 * Portfolio project card: banner -> title + dates -> description -> tech chips -> CTA.
 * Content flows top-down (no empty half-card), the CTA is always visible (works on
 * touch) and sits at the bottom so cards of different text length still line up.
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
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lg">
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-4">
          {image && (
            <div className="h-14 w-24 shrink-0 overflow-hidden rounded-lg border bg-white sm:w-28">
              <img src={image} alt={`${title} logo`} loading="lazy" className="h-full w-full object-cover" />
            </div>
          )}
          <div className="min-w-0">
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
        {hasLink && (
          <div className="mt-auto pt-4">
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={[
                "inline-flex h-10 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground",
                "transition-all duration-300 hover:bg-primary/90",
                // Mouse devices: hidden until the card is hovered / focused. Touch devices have no
                // hover, so there it stays visible.
                "[@media(hover:hover)]:translate-y-2 [@media(hover:hover)]:opacity-0",
                "[@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100",
                "[@media(hover:hover)]:focus-visible:translate-y-0 [@media(hover:hover)]:focus-visible:opacity-100",
              ].join(" ")}
            >
              {cta}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
