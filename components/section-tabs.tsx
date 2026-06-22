"use client";

import { motion } from "framer-motion";
import { Dumbbell, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PlaylistKey } from "@/types/channel";

interface SectionTabsProps {
  activeSection: PlaylistKey;
  bangladeshCount: number;
  sportsCount: number;
  onSectionChange: (section: PlaylistKey) => void;
}

const sections = [
  {
    key: "bangladesh" as const,
    label: "Bangladesh",
    icon: MapPin,
  },
  {
    key: "sports" as const,
    label: "Sports",
    icon: Dumbbell,
  },
];

export function SectionTabs({
  activeSection,
  bangladeshCount,
  sportsCount,
  onSectionChange,
}: SectionTabsProps) {
  return (
    <div className="flex w-full gap-2 rounded-2xl border border-border bg-card p-1 sm:w-auto">
      {sections.map((section) => {
        const Icon = section.icon;
        const active = activeSection === section.key;
        const count =
          section.key === "bangladesh" ? bangladeshCount : sportsCount;

        return (
          <button
            key={section.key}
            type="button"
            onClick={() => onSectionChange(section.key)}
            className={cn(
              "relative flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl px-4 text-sm font-medium text-muted transition-colors sm:min-w-44",
              active && "text-zinc-950",
            )}
          >
            {active ? (
              <motion.span
                layoutId="active-section"
                className="absolute inset-0 rounded-xl bg-accent"
                transition={{ type: "spring", stiffness: 380, damping: 34 }}
              />
            ) : null}
            <span className="relative flex items-center gap-2">
              <Icon className="size-4" />
              {section.label}
              <span
                className={cn(
                  "rounded-full border border-border px-2 py-0.5 text-xs",
                  active && "border-zinc-950/20",
                )}
              >
                {count}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
