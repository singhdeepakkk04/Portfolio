"use client";

import { Dock, DockIcon } from "@/components/magicui/dock";
import { ModeToggle } from "@/components/mode-toggle";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    // Hysteresis: expand past 80px, collapse below 20px, so it never flickers
    // around a single threshold.
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled((prev) => (prev ? y > 20 : y > 80));
    };
    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
    <div className="pointer-events-auto fixed top-0 inset-x-0 z-30 h-[4.75rem] sm:h-[5.5rem] w-full border-b border-border/60 bg-background shadow-[0_1px_8px_rgba(0,0,0,0.04)]" />
    <div className="pointer-events-none fixed inset-x-0 top-0 z-30 mx-auto mt-3 sm:mt-4 flex origin-top h-full max-h-14 px-2 [will-change:transform] [transform:translateZ(0)]">
      <Dock
        className="z-50 pointer-events-auto relative mx-auto flex min-h-full h-full items-center px-1 bg-background [box-shadow:0_0_0_1px_rgba(0,0,0,.03),0_2px_4px_rgba(0,0,0,.05),0_12px_24px_rgba(0,0,0,.05)] [contain:layout_paint] transform-gpu dark:[border:1px_solid_rgba(255,255,255,.1)] dark:[box-shadow:0_-20px_80px_-20px_#ffffff1f_inset]"
        showLabel={isScrolled}
      >
        {DATA.navbar.map((item) => (
          <DockIcon key={item.href}>
            <Tooltip>
              <TooltipTrigger asChild>
                <Link
                  href={item.href}
                  target={item.openInNewTab || item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.openInNewTab || item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "icon" }),
                    "h-12 w-auto min-w-12 px-3.5 transition-transform duration-200 hover:scale-110"
                  )}
                >
                  <item.icon className="size-4" />
                  <span
 className={cn(
 "hidden overflow-hidden whitespace-nowrap transition-[max-width,opacity,margin] duration-300 ease-out sm:inline-block",
 isScrolled ? "ml-2 max-w-24 opacity-100" : "ml-0 max-w-0 opacity-0"
 )}
 >
 {item.label}
 </span>
                </Link>
              </TooltipTrigger>
              <TooltipContent>
                <p>{item.label}</p>
              </TooltipContent>
            </Tooltip>
          </DockIcon>
        ))}
        <Separator orientation="vertical" className="h-full" />
        {Object.entries(DATA.contact.social)
          .filter(([_, social]) => social.navbar)
          .map(([name, social]) => (
            <DockIcon key={name}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ variant: "ghost", size: "icon" }),
                      "h-12 w-auto min-w-12 px-3.5 transition-transform duration-200 hover:scale-110"
                    )}
                  >
                    <social.icon className="size-4 shrink-0" />
                    <span
 className={cn(
 "hidden overflow-hidden whitespace-nowrap transition-[max-width,opacity,margin] duration-300 ease-out sm:inline-block",
 isScrolled ? "ml-2 max-w-24 opacity-100" : "ml-0 max-w-0 opacity-0"
 )}
 >
 {name}
 </span>
                  </Link>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{name}</p>
                </TooltipContent>
              </Tooltip>
            </DockIcon>
          ))}
        <Separator orientation="vertical" className="h-full py-2" />
        <DockIcon>
          <Tooltip>
            <TooltipTrigger asChild>
              <ModeToggle />
            </TooltipTrigger>
            <TooltipContent>
              <p>Theme</p>
            </TooltipContent>
          </Tooltip>
        </DockIcon>
      </Dock>
    </div>
    </>
  );
}
