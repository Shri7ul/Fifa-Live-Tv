"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { ChannelLogo } from "@/components/channel-logo";
import type { Channel } from "@/types/channel";

interface ChannelRailProps {
  title: string;
  channels: Channel[];
  onPlay: (channel: Channel) => void;
}

export function ChannelRail({ title, channels, onPlay }: ChannelRailProps) {
  const visibleChannels = channels.slice(0, 10);

  return (
    <section className="min-w-0">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="text-sm font-semibold uppercase tracking-normal text-muted">
          {title}
        </h2>
        <span className="text-xs text-muted">{channels.length}</span>
      </div>

      {visibleChannels.length > 0 ? (
        <div className="flex gap-3 overflow-x-auto pb-2">
          {visibleChannels.map((channel) => (
            <RailCard key={channel.id} channel={channel} onPlay={onPlay} />
          ))}
        </div>
      ) : (
        <div className="grid h-28 place-items-center rounded-2xl border border-border bg-card/50 px-4 text-sm text-muted">
          Empty
        </div>
      )}
    </section>
  );
}

const RailCard = memo(function RailCard({
  channel,
  onPlay,
}: {
  channel: Channel;
  onPlay: (channel: Channel) => void;
}) {
  return (
    <motion.button
      type="button"
      whileHover={{ y: -3 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      onClick={() => onPlay(channel)}
      className="flex min-w-64 items-center gap-3 rounded-2xl border border-border bg-card p-3 text-left transition-colors hover:border-accent/40"
    >
      <ChannelLogo
        name={channel.name}
        src={channel.logo}
        className="size-14 shrink-0 rounded-xl"
      />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-foreground">
          {channel.name}
        </p>
        <p className="mt-1 truncate text-xs text-muted">{channel.category}</p>
      </div>
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-accent text-zinc-950">
        <Play className="size-4 fill-current" />
      </span>
    </motion.button>
  );
});
