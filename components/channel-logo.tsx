"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { getChannelInitials } from "@/utils/playlist";

interface ChannelLogoProps {
  name: string;
  src?: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
}

export function ChannelLogo({
  name,
  src,
  className,
  imageClassName,
  priority = false,
}: ChannelLogoProps) {
  const [failed, setFailed] = useState(!src);

  return (
    <div
      className={cn(
        "grid place-items-center overflow-hidden rounded-xl border border-border bg-zinc-950 text-sm font-semibold text-accent light:bg-zinc-100",
        className,
      )}
    >
      {!failed && src ? (
        <img
          src={src}
          alt={`${name} logo`}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className={cn("h-full w-full object-contain p-2", imageClassName)}
          onError={() => setFailed(true)}
        />
      ) : (
        <span>{getChannelInitials(name) || "TV"}</span>
      )}
    </div>
  );
}
