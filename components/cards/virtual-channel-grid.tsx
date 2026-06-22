"use client";

import { useMemo, useRef } from "react";
import { ChannelCard } from "@/components/cards/channel-card";
import { EmptyState } from "@/components/empty-state";
import { useVirtualGrid } from "@/hooks/use-virtual-grid";
import type { Channel } from "@/types/channel";

interface VirtualChannelGridProps {
  channels: Channel[];
  selectedChannelId: string;
  favoriteIds: Set<string>;
  onPlay: (channel: Channel) => void;
  onToggleFavorite: (channel: Channel) => void;
}

export function VirtualChannelGrid({
  channels,
  selectedChannelId,
  favoriteIds,
  onPlay,
  onToggleFavorite,
}: VirtualChannelGridProps) {
  const gridRef = useRef<HTMLDivElement | null>(null);
  const { columns, startIndex, endIndex, offsetY, totalHeight } =
    useVirtualGrid({
      itemCount: channels.length,
      containerRef: gridRef,
      minItemWidth: 188,
      rowHeight: 236,
      gap: 16,
      overscan: 3,
    });
  const visibleChannels = useMemo(
    () => channels.slice(startIndex, endIndex),
    [channels, endIndex, startIndex],
  );

  if (channels.length === 0) {
    return <EmptyState title="No channels found" />;
  }

  return (
    <div ref={gridRef} className="relative" style={{ height: totalHeight }}>
      <div
        className="absolute inset-x-0 top-0 grid gap-4"
        style={{
          transform: `translateY(${offsetY}px)`,
          gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
        }}
      >
        {visibleChannels.map((channel) => (
          <ChannelCard
            key={channel.id}
            channel={channel}
            active={channel.id === selectedChannelId}
            favorite={favoriteIds.has(channel.id)}
            onPlay={onPlay}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>
    </div>
  );
}
