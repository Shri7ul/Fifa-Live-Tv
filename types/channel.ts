export type PlaylistKey = "bangladesh" | "sports";

export type AppView = "channels" | "favorites" | "settings";

export interface Channel {
  id: string;
  name: string;
  url: string;
  logo?: string;
  category: string;
  country: string;
  host: string;
  playlist: PlaylistKey;
  playlistLabel: string;
  tvgId?: string;
  tvgName?: string;
  referrer?: string;
  origin?: string;
}

export interface PlaylistCollection {
  bangladesh: Channel[];
  sports: Channel[];
}
