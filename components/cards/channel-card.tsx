"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import { Heart, Play } from "lucide-react";
import { ChannelLogo } from "@/components/channel-logo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Channel } from "@/types/channel";

interface ChannelCardProps {
  channel: Channel;
  active: boolean;
  favorite: boolean;
  onPlay: (channel: Channel) => void;
  onToggleFavorite: (channel: Channel) => void;
}

export const ChannelCard = memo(function ChannelCard({
  channel,
  active,
  favorite,
  onPlay,
  onToggleFavorite,
}: ChannelCardProps) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className={cn(
        "group flex h-[220px] flex-col justify-between rounded-2xl border border-border bg-card p-4 transition-colors hover:border-accent/40",
        active && "border-accent/70",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <ChannelLogo
          name={channel.name}
          src={channel.logo}
          className="size-16 shrink-0 rounded-2xl"
        />
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-accent/30 bg-accent/10 px-2 py-1 text-[11px] font-semibold uppercase tracking-normal text-accent">
            Live
          </span>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onToggleFavorite(channel);
            }}
            className={cn(
              "grid size-9 place-items-center rounded-xl border border-border text-muted transition-colors hover:text-accent",
              favorite && "border-accent/40 bg-accent/10 text-accent",
            )}
            aria-label={`Toggle ${channel.name} favorite`}
          >
            <Heart className={cn("size-4", favorite && "fill-current")} />
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onPlay(channel)}
        className="min-w-0 text-left"
      >
        <h3 className="line-clamp-2 text-base font-semibold tracking-normal text-foreground">
          {channel.name}
        </h3>
        <p className="mt-2 truncate text-sm text-muted">
          {channel.category} · {channel.host}
        </p>
      </button>

      <Button
        type="button"
        variant={active ? "default" : "secondary"}
        onClick={() => onPlay(channel)}
        className={cn("w-full", active && "text-zinc-950")}
      >
        <Play className={cn(active && "fill-current")} />
        Play
      </Button>
    </motion.article>
  );
});
