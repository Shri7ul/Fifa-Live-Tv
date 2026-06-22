import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Channel, PlaylistKey } from "@/types/channel";
import {
  getHost,
  getPlaylistCountry,
  getPlaylistLabel,
  normalizeText,
  parseExtInf,
} from "@/utils/playlist";

interface PendingChannel {
  name: string;
  attributes: Record<string, string>;
  referrer?: string;
  origin?: string;
}

export async function parseBangladeshPlaylist() {
  return parsePlaylistFile("Bangladesh_TV.m3u", "bangladesh");
}

export async function parseSportsPlaylist() {
  return parsePlaylistFile("CricHD.m3u", "sports");
}

async function parsePlaylistFile(fileName: string, playlist: PlaylistKey) {
  const filePath = path.join(process.cwd(), fileName);
  const content = await readFile(filePath, "utf8");

  return parseM3U(content, playlist);
}

function parseM3U(content: string, playlist: PlaylistKey): Channel[] {
  const channels: Channel[] = [];
  const lines = content
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  let pending: PendingChannel | null = null;

  for (const line of lines) {
    if (line.startsWith("#EXTINF:")) {
      const parsed = parseExtInf(line);
      pending = {
        name:
          parsed.attributes["tvg-name"] ||
          parsed.name ||
          parsed.attributes["tvg-id"] ||
          "",
        attributes: parsed.attributes,
      };
      continue;
    }

    if (line.startsWith("#EXTVLCOPT:") && pending) {
      const option = parseVlcOption(line);

      if (option.key === "http-referrer") {
        pending.referrer = option.value;
      }

      if (option.key === "http-origin") {
        pending.origin = option.value;
      }

      continue;
    }

    if (!line.startsWith("#") && pending) {
      const streamUrl = line;
      const name =
        normalizeText(pending.name) ||
        `${getPlaylistLabel(playlist)} Channel ${channels.length + 1}`;
      const category =
        normalizeText(pending.attributes["group-title"] || "") ||
        getPlaylistLabel(playlist);
      const logo =
        pending.attributes["tvg-logo"] ||
        pending.attributes.logo ||
        pending.attributes.tvgo ||
        undefined;

      channels.push({
        id: createChannelId(playlist, name, streamUrl),
        name,
        url: streamUrl,
        logo,
        category,
        country: getPlaylistCountry(playlist),
        host: getHost(streamUrl),
        playlist,
        playlistLabel: getPlaylistLabel(playlist),
        tvgId: pending.attributes["tvg-id"],
        tvgName: pending.attributes["tvg-name"],
        referrer: pending.referrer,
        origin: pending.origin,
      });

      pending = null;
    }
  }

  return channels;
}

function parseVlcOption(line: string) {
  const option = line.replace("#EXTVLCOPT:", "");
  const separatorIndex = option.indexOf("=");

  if (separatorIndex === -1) {
    return {
      key: option.trim().toLowerCase(),
      value: "",
    };
  }

  return {
    key: option.slice(0, separatorIndex).trim().toLowerCase(),
    value: option.slice(separatorIndex + 1).trim(),
  };
}

function createChannelId(playlist: PlaylistKey, name: string, streamUrl: string) {
  const hash = createHash("sha1")
    .update(`${playlist}:${name}:${streamUrl}`)
    .digest("hex")
    .slice(0, 12);
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 48);

  return `${playlist}-${slug || "channel"}-${hash}`;
}
