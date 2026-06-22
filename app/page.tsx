import { IPTVApp } from "@/components/iptv-app";
import {
  parseBangladeshPlaylist,
  parseSportsPlaylist,
} from "@/playlist/parsers";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function Home() {
  const [bangladeshChannels, sportsChannels] = await Promise.all([
    parseBangladeshPlaylist(),
    parseSportsPlaylist(),
  ]);

  return (
    <IPTVApp
      playlists={{
        bangladesh: bangladeshChannels,
        sports: sportsChannels,
      }}
    />
  );
}
