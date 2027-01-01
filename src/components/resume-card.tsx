"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ChevronRightIcon } from "lucide-react";
import Link from "next/link";
import React from "react";
import Markdown from "react-markdown";

interface ResumeCardProps {
  logoUrl: string;
  altText: string;
  title: string;
  subtitle?: string;
  href?: string;
  badges?: readonly string[];
  period: string;
  description?: string | readonly string[];
}
export const ResumeCard = ({
  logoUrl,
  altText,
  title,
  subtitle,
  href,
  badges,
  period,
  description,
}: ResumeCardProps) => {
  const [isExpanded, setIsExpanded] = React.useState(false);
  if (Array.isArray(description) && description.length === 0) description = undefined;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    if (description) {
      e.preventDefault();
      setIsExpanded(!isExpanded);
    }
  };

  return (
    <Link
      href={href || "#"}
      className="block cursor-pointer"
      onClick={handleClick}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Card className="flex border-none bg-card/50 shadow-none hover:bg-card/80 transition-all duration-300 hover:shadow-lg p-4">
        <div className="flex-none">
          <Avatar className="border size-12 m-auto bg-muted-background dark:bg-foreground">
            <AvatarImage
              src={logoUrl}
              alt={altText}
              className="object-contain"
            />
            <AvatarFallback>{altText[0]}</AvatarFallback>
          </Avatar>
        </div>
        <div className="flex-grow ml-4 items-center flex-col group">
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-x-2 gap-y-1 text-base">
              <h3 className="inline-flex flex-wrap items-center font-semibold leading-none text-xs sm:text-sm">
                {title}
                {badges && (
                  <span className="inline-flex gap-x-1">
                    {badges.map((badge, index) => (
                      <Badge
                        variant="secondary"
                        className="align-middle text-xs"
                        key={index}
                      >
                        {badge}
                      </Badge>
                    ))}
                  </span>
                )}
                {description && (
                  <ChevronRightIcon
                    className={cn(
                      "size-4 translate-x-0 transform opacity-60 sm:opacity-0 transition-all duration-300 ease-out group-hover:translate-x-1 group-hover:opacity-100",
                      isExpanded ? "rotate-90" : "rotate-0"
                    )}
                  />
                )}
              </h3>
              <div className="text-[13px] sm:text-sm tabular-nums text-muted-foreground sm:text-right">
                {period}
              </div>
            </div>
            {subtitle && <div className="font-sans text-[13px] sm:text-xs">{subtitle}</div>}
          </CardHeader>
          {description && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{
                opacity: isExpanded ? 1 : 0,

                height: isExpanded ? "auto" : 0,
              }}
              transition={{
                duration: 0.7,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-2 text-xs sm:text-sm text-left sm:text-justify sm:hyphens-auto pr-1 sm:pr-8"
            >
              {Array.isArray(description) ? (
                <ul className="list-disc list-outside ml-4 mt-2">
                  {description.map((item, index) => (
                    <li key={index} className="mt-1">
                      <Markdown components={{ p: ({ children }) => <>{children}</> }}>
                        {item}
                      </Markdown>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-2 text-xs sm:text-sm text-left sm:text-justify sm:hyphens-auto pr-1 sm:pr-8">
                  <Markdown components={{ p: ({ children }) => <>{children}</> }}>
                    {description as string}
                  </Markdown>
                </div>
              )}
            </motion.div>
          )}
        </div>
      </Card>
    </Link>
  );
};
