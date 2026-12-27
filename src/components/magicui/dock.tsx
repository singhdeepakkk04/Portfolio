"use client";

import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";
import React from "react";

export interface DockProps extends VariantProps<typeof dockVariants> {
  className?: string;
  children: React.ReactNode;
  showLabel?: boolean;
  // kept for API compatibility with the previous magnifying dock
  magnification?: number;
  distance?: number;
}

const dockVariants = cva(
  "mx-auto w-max h-full p-2 flex items-center rounded-full border"
);

const Dock = React.forwardRef<HTMLDivElement, DockProps>(
  ({ className, children }, ref) => (
    <div ref={ref} className={cn(dockVariants({ className }))}>
      {children}
    </div>
  )
);
Dock.displayName = "Dock";

const DockIcon = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
  showLabel?: boolean;
}) => (
  <div className={cn("flex items-center justify-center rounded-full", className)}>
    {children}
  </div>
);
DockIcon.displayName = "DockIcon";

export { Dock, DockIcon, dockVariants };
