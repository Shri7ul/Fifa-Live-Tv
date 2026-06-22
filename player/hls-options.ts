import type { HlsConfig } from "hls.js";

export const hlsPlayerConfig = {
  enableWorker: true,
  lowLatencyMode: true,
  backBufferLength: 90,
  maxBufferLength: 45,
  maxMaxBufferLength: 90,
  manifestLoadingTimeOut: 12000,
  levelLoadingTimeOut: 12000,
  fragLoadingTimeOut: 16000,
} satisfies Partial<HlsConfig>;
