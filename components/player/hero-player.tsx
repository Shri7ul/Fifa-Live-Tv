"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Expand,
  Heart,
  PictureInPicture2,
  RefreshCw,
  Server,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChannelLogo } from "@/components/channel-logo";
import { HlsPlayer } from "@/components/player/hls-player";
import { cn } from "@/lib/utils";
import type { Channel } from "@/types/channel";

interface HeroPlayerProps {
  channel: Channel;
  isFavorite: boolean;
  reloadKey: number;
  onToggleFavorite: (channel: Channel) => void;
  onRefresh: () => void;
}

type PictureInPictureVideo = HTMLVideoElement & {
  requestPictureInPicture?: () => Promise<unknown>;
};

export function HeroPlayer({
  channel,
  isFavorite,
  reloadKey,
  onToggleFavorite,
  onRefresh,
}: HeroPlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [canUsePiP, setCanUsePiP] = useState(false);

  useEffect(() => {
    setCanUsePiP(
      "pictureInPictureEnabled" in document && document.pictureInPictureEnabled,
    );
  }, []);

  const requestFullscreen = () => {
    frameRef.current?.requestFullscreen?.();
  };

  const requestPictureInPicture = () => {
    const video = videoRef.current as PictureInPictureVideo | null;
    video?.requestPictureInPicture?.().catch(() => undefined);
  };

  return (
    <section className="grid gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(360px,0.65fr)]">
      <motion.div
        ref={frameRef}
        layout
        className="aspect-video overflow-hidden rounded-2xl border border-border bg-black shadow-premium"
      >
        <HlsPlayer
          channel={channel}
          reloadKey={reloadKey}
          videoRef={videoRef}
        />
      </motion.div>

      <motion.aside
        key={channel.id}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, ease: "easeOut" }}
        className="flex min-h-full flex-col justify-between rounded-2xl border border-border bg-card p-5"
      >
        <div>
          <div className="mb-5 flex items-start gap-4">
            <ChannelLogo
              name={channel.name}
              src={channel.logo}
              priority
              className="size-20 shrink-0 rounded-2xl"
            />
            <div className="min-w-0">
              <div className="mb-3 flex flex-wrap gap-2">
                <Badge className="border-accent/30 bg-accent/10 text-accent">
                  Live
                </Badge>
                <Badge>{channel.playlistLabel}</Badge>
              </div>
              <h1 className="line-clamp-2 text-2xl font-semibold tracking-normal sm:text-3xl">
                {channel.name}
              </h1>
            </div>
          </div>

          <div className="grid gap-3 text-sm">
            <InfoRow label="Category" value={channel.category} />
            <InfoRow label="Country" value={channel.country} />
            <InfoRow label="Host" value={channel.host} icon />
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <Button
            type="button"
            variant={isFavorite ? "default" : "secondary"}
            onClick={() => onToggleFavorite(channel)}
            className={cn(isFavorite && "text-zinc-950")}
          >
            <Heart className={cn(isFavorite && "fill-current")} />
            Favorite
          </Button>
          <Button type="button" variant="secondary" onClick={requestFullscreen}>
            <Expand />
            Fullscreen
          </Button>
          <Button type="button" variant="secondary" onClick={onRefresh}>
            <RefreshCw />
            Refresh
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={requestPictureInPicture}
            disabled={!canUsePiP}
          >
            <PictureInPicture2 />
            PiP
          </Button>
        </div>
      </motion.aside>
    </section>
  );
}

function InfoRow({
  label,
  value,
  icon = false,
}: {
  label: string;
  value: string;
  icon?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-border bg-background/55 px-4 py-3">
      <span className="text-muted">{label}</span>
      <span className="flex min-w-0 items-center gap-2 text-right font-medium text-foreground">
        {icon ? <Server className="size-4 shrink-0 text-accent" /> : null}
        <span className="truncate">{value}</span>
      </span>
    </div>
  );
}
