"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SlidersHorizontal } from "lucide-react";
import { ChannelRail } from "@/components/cards/channel-rail";
import { VirtualChannelGrid } from "@/components/cards/virtual-channel-grid";
import { HeroPlayer } from "@/components/player/hero-player";
import { DesktopSidebar } from "@/components/sidebar/desktop-sidebar";
import { SettingsPanel } from "@/components/settings-panel";
import { SectionTabs } from "@/components/section-tabs";
import { TopNavigation } from "@/components/top-navigation";
import { MobileNavigation } from "@/components/mobile-navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { useTheme } from "@/hooks/use-theme";
import type {
  AppView,
  Channel,
  PlaylistCollection,
  PlaylistKey,
} from "@/types/channel";

interface IPTVAppProps {
  playlists: PlaylistCollection;
}

export function IPTVApp({ playlists }: IPTVAppProps) {
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const defaultChannelId = playlists.bangladesh[0]?.id ?? playlists.sports[0]?.id;
  const [activeSection, setActiveSection] =
    useState<PlaylistKey>("bangladesh");
  const [activeView, setActiveView] = useState<AppView>("channels");
  const [searchQuery, setSearchQuery] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [selectedChannelId, setSelectedChannelId] = useLocalStorage(
    "pulse-selected-channel",
    defaultChannelId,
  );
  const [favoriteIds, setFavoriteIds] = useLocalStorage<string[]>(
    "pulse-favorite-channels",
    [],
  );
  const [recentIds, setRecentIds] = useLocalStorage<string[]>(
    "pulse-recent-channels",
    [],
  );
  const { theme, toggleTheme } = useTheme();

  const allChannels = useMemo(
    () => [...playlists.bangladesh, ...playlists.sports],
    [playlists.bangladesh, playlists.sports],
  );
  const channelById = useMemo(
    () => new Map(allChannels.map((channel) => [channel.id, channel])),
    [allChannels],
  );
  const favoriteIdSet = useMemo(() => new Set(favoriteIds), [favoriteIds]);
  const selectedChannel =
    channelById.get(selectedChannelId) ??
    playlists[activeSection][0] ??
    allChannels[0];

  const favoriteChannels = useMemo(
    () =>
      favoriteIds
        .map((id) => channelById.get(id))
        .filter((channel): channel is Channel => Boolean(channel)),
    [channelById, favoriteIds],
  );
  const recentChannels = useMemo(
    () =>
      recentIds
        .map((id) => channelById.get(id))
        .filter((channel): channel is Channel => Boolean(channel)),
    [channelById, recentIds],
  );
  const continueWatchingChannels = useMemo(() => {
    const ordered = [selectedChannel, ...recentChannels].filter(Boolean);
    const seen = new Set<string>();

    return ordered.filter((channel) => {
      if (seen.has(channel.id)) {
        return false;
      }

      seen.add(channel.id);
      return true;
    });
  }, [recentChannels, selectedChannel]);

  const gridBaseChannels = useMemo(() => {
    if (activeView === "favorites") {
      return favoriteChannels;
    }

    return playlists[activeSection];
  }, [activeSection, activeView, favoriteChannels, playlists]);

  const filteredChannels = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    if (!normalizedQuery) {
      return gridBaseChannels;
    }

    return gridBaseChannels.filter((channel) =>
      [channel.name, channel.category, channel.country, channel.host].some(
        (value) => value.toLowerCase().includes(normalizedQuery),
      ),
    );
  }, [gridBaseChannels, searchQuery]);

  const playChannel = useCallback(
    (channel: Channel) => {
      setSelectedChannelId(channel.id);
      setActiveSection(channel.playlist);
      setRecentIds((currentIds) => [
        channel.id,
        ...currentIds.filter((id) => id !== channel.id),
      ].slice(0, 24));
    },
    [setRecentIds, setSelectedChannelId],
  );

  const toggleFavorite = useCallback(
    (channel: Channel) => {
      setFavoriteIds((currentIds) =>
        currentIds.includes(channel.id)
          ? currentIds.filter((id) => id !== channel.id)
          : [channel.id, ...currentIds],
      );
    },
    [setFavoriteIds],
  );

  const openSection = useCallback(
    (section: PlaylistKey) => {
      const firstChannel = playlists[section][0];

      setActiveSection(section);
      setActiveView("channels");

      if (firstChannel) {
        setSelectedChannelId(firstChannel.id);
      }
    },
    [playlists, setSelectedChannelId],
  );

  const openFavorites = useCallback(() => {
    setActiveView("favorites");
  }, []);

  const openSearch = useCallback(() => {
    setActiveView("channels");
    window.setTimeout(() => searchInputRef.current?.focus(), 0);
  }, []);

  const title =
    activeView === "favorites"
      ? "Favorite Channels"
      : activeSection === "bangladesh"
        ? "Bangladesh"
        : "Sports";

  if (!selectedChannel) {
    return (
      <main className="grid min-h-screen place-items-center bg-background px-6 text-center text-foreground">
        <div>
          <SlidersHorizontal className="mx-auto mb-4 size-8 text-muted" />
          <p className="text-lg font-semibold">No channels available</p>
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <DesktopSidebar
        activeSection={activeSection}
        activeView={activeView}
        onSectionChange={openSection}
        onFavoritesClick={openFavorites}
        onSettingsClick={() => setActiveView("settings")}
      />

      <div className="lg:pl-24">
        <TopNavigation
          searchQuery={searchQuery}
          favoriteCount={favoriteIds.length}
          favoritesActive={activeView === "favorites"}
          theme={theme}
          searchInputRef={searchInputRef}
          onSearchChange={setSearchQuery}
          onFavoritesClick={openFavorites}
          onThemeToggle={toggleTheme}
        />

        <main className="mx-auto flex max-w-[1600px] flex-col gap-8 px-4 pb-28 pt-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <SectionTabs
              activeSection={activeSection}
              bangladeshCount={playlists.bangladesh.length}
              sportsCount={playlists.sports.length}
              onSectionChange={openSection}
            />
            <div className="flex flex-wrap gap-2">
              <Badge>{allChannels.length} channels</Badge>
              <Badge>{selectedChannel.category}</Badge>
              <Badge>{selectedChannel.host}</Badge>
            </div>
          </div>

          <HeroPlayer
            channel={selectedChannel}
            isFavorite={favoriteIdSet.has(selectedChannel.id)}
            reloadKey={reloadKey}
            onToggleFavorite={toggleFavorite}
            onRefresh={() => setReloadKey((currentKey) => currentKey + 1)}
          />

          <div className="grid gap-5 xl:grid-cols-3">
            <ChannelRail
              title="Recently Watched"
              channels={recentChannels}
              onPlay={playChannel}
            />
            <ChannelRail
              title="Favorite Channels"
              channels={favoriteChannels}
              onPlay={playChannel}
            />
            <ChannelRail
              title="Continue Watching"
              channels={continueWatchingChannels}
              onPlay={playChannel}
            />
          </div>

          <AnimatePresence mode="wait">
            {activeView === "settings" ? (
              <motion.div
                key="settings"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <SettingsPanel
                  theme={theme}
                  channelCount={allChannels.length}
                  favoriteCount={favoriteIds.length}
                  recentCount={recentIds.length}
                  onThemeToggle={toggleTheme}
                />
              </motion.div>
            ) : (
              <motion.section
                key="channels"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="min-w-0"
              >
                <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <h2 className="text-2xl font-semibold tracking-normal">
                      {title}
                    </h2>
                    <p className="mt-1 text-sm text-muted">
                      {filteredChannels.length} live channels
                    </p>
                  </div>

                  {searchQuery ? (
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() => setSearchQuery("")}
                    >
                      Clear search
                    </Button>
                  ) : null}
                </div>

                <VirtualChannelGrid
                  channels={filteredChannels}
                  selectedChannelId={selectedChannel.id}
                  favoriteIds={favoriteIdSet}
                  onPlay={playChannel}
                  onToggleFavorite={toggleFavorite}
                />
              </motion.section>
            )}
          </AnimatePresence>
        </main>
      </div>

      <MobileNavigation
        activeSection={activeSection}
        activeView={activeView}
        onSectionChange={openSection}
        onFavoritesClick={openFavorites}
        onSearchClick={openSearch}
      />
    </div>
  );
}
