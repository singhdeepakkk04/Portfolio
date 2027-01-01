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
      {image && (
        <div className="h-28 overflow-hidden border-b bg-white sm:h-32">
          <img
            src={image}
            alt={`${title} logo`}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-lg font-semibold leading-snug tracking-tight sm:text-xl">{title}</h3>
        {dates && <p className="mt-1 text-xs font-medium text-muted-foreground">{dates}</p>}
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
        {technologies && technologies.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {technologies.map((t) => (
              <Badge key={t} variant="secondary" className="px-2 py-0.5 text-[11px] font-medium">
                {t}
              </Badge>
            ))}
          </div>
        )}
        {hasLink && (
          <div className="mt-auto pt-5">
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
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
