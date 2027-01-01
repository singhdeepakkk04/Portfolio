import { createClient } from "@sanity/client";
import { Icons } from "@/components/icons";
import { DATA, type ResumeData } from "@/data/resume";
import React from "react";

/**
 * Content comes from Sanity when it is reachable and a section has entries,
 * otherwise from the local fallback in src/data/resume.tsx. Both stay in sync:
 * the local file is the safety net, Sanity is the editable source.
 * The dataset is public, so no token is needed (and none must ever be added here).
 */
const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "6te92m58",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2026-01-01",
  useCdn: true,
  perspective: "published",
});

const img = (field: string, urlField: string) =>
  `"${urlField}": coalesce(${field}.asset->url, ${urlField})`;

const experience = `{ company, title, href, location, start, end, description, ${img("logo", "logoUrl")} }`;

const QUERY = `*[_id == "portfolio"][0]{
  name, location, description, summary,
  "avatarUrl": avatar.asset->url,
  skillGroups[]{ title, skills },
  work[]${experience},
  startups[]${experience},
  leadership[]${experience},
  education[]{ school, degree, href, start, end, ${img("logo", "logoUrl")} },
  projects[]{ title, href, dates, description, technologies, ctaLabel, "image": coalesce(image.asset->url, imageUrl) },
  hackathons[]{ title, dates, location, description, linkTitle, linkHref, ${img("logo", "logoUrl")} },
  certifications[]{ title, issuer, date, href, ${img("logo", "logoUrl")} },
  appreciations[]{ badge, date, message, authorName, authorTitle, authorCompany, linkedinUrl }
}`;

const nz = <T,>(v: T | null | undefined) => (v === null || v === undefined ? undefined : v);
const list = <T,>(remote: T[] | null | undefined, local: T[]) =>
  remote && remote.length > 0 ? remote : local;

const clean = (e: any) => {
  const o: any = {};
  for (const [k, v] of Object.entries(e)) if (v !== null) o[k] = v;
  return o;
};

export async function getPortfolioData(): Promise<ResumeData> {
  let r: any = null;
  try {
    r = await Promise.race([
      client.fetch(QUERY, {}, { next: { revalidate: 60 } } as any),
      new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), 4000)),
    ]);
  } catch (e) {
    console.error("Sanity fetch failed, using local data:", e);
  }
  if (!r) return DATA;

  const exp = (a: any[] | null | undefined, local: any[]) =>
    list(a?.map(clean), local).map((x: any) => ({
      badges: [],
      location: "",
      title: "",
      href: "",
      logoUrl: "",
      start: "",
      end: "",
      description: [],
      ...x,
    }));

  return {
    ...DATA,
    name: nz(r.name) ?? DATA.name,
    location: nz(r.location) ?? DATA.location,
    description: nz(r.description) ?? DATA.description,
    summary: nz(r.summary) ?? DATA.summary,
    avatarUrl: nz(r.avatarUrl) ?? DATA.avatarUrl,
    skillGroups: list(r.skillGroups?.map((g: any) => ({ title: g.title, skills: g.skills ?? [] })), DATA.skillGroups),
    work: exp(r.work, DATA.work),
    startups: exp(r.startups, DATA.startups),
    leadership: exp(r.leadership, DATA.leadership),
    education: list(r.education?.map(clean), DATA.education),
    projects: list(
      r.projects?.map((p: any) => {
        const c = clean(p);
        return {
          ...c,
          href: c.href ?? "",
          active: true,
          technologies: c.technologies ?? [],
          links: c.ctaLabel
            ? [{ type: c.ctaLabel, href: c.href ?? "", icon: React.createElement(Icons.globe, { className: "size-3" }) }]
            : [],
        };
      }),
      DATA.projects
    ),
    hackathons: list(
      r.hackathons?.map((h: any) => {
        const c = clean(h);
        return {
          ...c,
          image: c.logoUrl ?? "",
          links: c.linkHref
            ? [{ title: c.linkTitle || "Details", href: c.linkHref, icon: React.createElement(Icons.globe, { className: "h-4 w-4" }) }]
            : [],
        };
      }),
      DATA.hackathons
    ),
    certifications: list(r.certifications?.map(clean), DATA.certifications),
    appreciations: list(r.appreciations?.map(clean), DATA.appreciations),
  };
}
