import type { PlaylistKey } from "@/types/channel";

export interface ParsedExtInf {
  attributes: Record<string, string>;
  name: string;
}

export function parseExtInf(line: string): ParsedExtInf {
  const cleanLine = line.replace(/^#EXTINF:[^,]*/, (match) => match);
  const payload = cleanLine.replace(/^#EXTINF:-?\d+(?:\s*)?/, "");
  const commaIndex = findUnquotedComma(payload);
  const attributeText =
    commaIndex >= 0 ? payload.slice(0, commaIndex) : payload;
  const name = commaIndex >= 0 ? payload.slice(commaIndex + 1) : "";

  return {
    attributes: parseAttributes(attributeText),
    name: normalizeText(name),
  };
}

export function parseAttributes(value: string): Record<string, string> {
  const attributes: Record<string, string> = {};
  const attributePattern = /([\w:-]+)\s*=\s*"([^"]*)"/g;
  let match: RegExpExecArray | null;

  while ((match = attributePattern.exec(value)) !== null) {
    attributes[match[1].toLowerCase()] = match[2].trim();
  }

  return attributes;
}

export function normalizeText(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

export function getHost(streamUrl: string) {
  try {
    return new URL(streamUrl).hostname.replace(/^www\./, "");
  } catch {
    return "unknown";
  }
}

export function getPlaylistLabel(playlist: PlaylistKey) {
  return playlist === "bangladesh" ? "Bangladesh" : "Sports";
}

export function getPlaylistCountry(playlist: PlaylistKey) {
  return playlist === "bangladesh" ? "Bangladesh" : "International";
}

export function getChannelInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

function findUnquotedComma(value: string) {
  let quoted = false;

  for (let index = 0; index < value.length; index += 1) {
    const char = value[index];

    if (char === '"') {
      quoted = !quoted;
    }

    if (char === "," && !quoted) {
      return index;
    }
  }

  return -1;
}
