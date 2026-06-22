"use client";

import { useEffect, useState } from "react";
import Hls, { ErrorTypes } from "hls.js";
import { hlsPlayerConfig } from "@/player/hls-options";
import { isHlsSource } from "@/player/playback";
import type { Channel } from "@/types/channel";

interface HlsPlayerProps {
  channel: Channel;
  reloadKey: number;
  videoRef: React.RefObject<HTMLVideoElement | null>;
}

export function HlsPlayer({ channel, reloadKey, videoRef }: HlsPlayerProps) {
  const [loading, setLoading] = useState(true);
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    let hls: Hls | null = null;
    let recoveryAttempts = 0;
    let mounted = true;
    const setMountedLoading = (value: boolean) => mounted && setLoading(value);
    const setMountedOffline = (value: boolean) => mounted && setOffline(value);

    setMountedLoading(true);
    setMountedOffline(false);
    video.pause();
    video.removeAttribute("src");
    video.load();

    const handlePlaying = () => {
      setMountedLoading(false);
      setMountedOffline(false);
    };
    const handleWaiting = () => setMountedLoading(true);
    const handleVideoError = () => {
      setMountedLoading(false);
      setMountedOffline(true);
    };

    video.addEventListener("playing", handlePlaying);
    video.addEventListener("canplay", handlePlaying);
    video.addEventListener("waiting", handleWaiting);
    video.addEventListener("error", handleVideoError);

    const play = () => {
      video.play().catch(() => {
        setMountedLoading(false);
      });
    };

    if (isHlsSource(channel.url) && Hls.isSupported()) {
      hls = new Hls(hlsPlayerConfig);
      hls.loadSource(channel.url);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, play);
      hls.on(Hls.Events.ERROR, (_event, data) => {
        if (!data.fatal) {
          return;
        }

        recoveryAttempts += 1;

        if (data.type === ErrorTypes.NETWORK_ERROR && recoveryAttempts <= 4) {
          hls?.startLoad();
          return;
        }

        if (data.type === ErrorTypes.MEDIA_ERROR && recoveryAttempts <= 3) {
          hls?.recoverMediaError();
          return;
        }

        setMountedLoading(false);
        setMountedOffline(true);
        hls?.destroy();
      });
    } else if (
      video.canPlayType("application/vnd.apple.mpegurl") ||
      !isHlsSource(channel.url)
    ) {
      video.src = channel.url;
      video.load();
      play();
    } else {
      setMountedLoading(false);
      setMountedOffline(true);
    }

    return () => {
      mounted = false;
      video.removeEventListener("playing", handlePlaying);
      video.removeEventListener("canplay", handlePlaying);
      video.removeEventListener("waiting", handleWaiting);
      video.removeEventListener("error", handleVideoError);
      hls?.destroy();
    };
  }, [channel.id, channel.url, reloadKey, videoRef]);

  return (
    <div className="relative h-full w-full overflow-hidden bg-black">
      <video
        ref={videoRef}
        className="h-full w-full bg-black object-contain"
        controls
        muted
        autoPlay
        playsInline
        preload="metadata"
      />

      {loading ? (
        <div className="pointer-events-none absolute inset-0 grid place-items-center bg-black/45">
          <div className="size-10 animate-spinSoft rounded-full border-2 border-zinc-700 border-t-accent" />
        </div>
      ) : null}

      {offline ? (
        <div className="absolute inset-0 grid place-items-center bg-black/78 px-6 text-center">
          <div>
            <p className="text-base font-semibold text-foreground">
              Stream offline
            </p>
            <p className="mt-2 text-sm text-muted">
              {channel.host} is not responding.
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
