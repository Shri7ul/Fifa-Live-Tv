"use client";

import type { RefObject } from "react";
import { Heart, Moon, Search, Sun, Tv } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { ThemeMode } from "@/hooks/use-theme";

interface TopNavigationProps {
  searchQuery: string;
  favoriteCount: number;
  favoritesActive: boolean;
  theme: ThemeMode;
  searchInputRef: RefObject<HTMLInputElement | null>;
  onSearchChange: (value: string) => void;
  onFavoritesClick: () => void;
  onThemeToggle: () => void;
}

export function TopNavigation({
  searchQuery,
  favoriteCount,
  favoritesActive,
  theme,
  searchInputRef,
  onSearchChange,
  onFavoritesClick,
  onThemeToggle,
}: TopNavigationProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/88 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-[1600px] items-center gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <div className="grid size-11 shrink-0 place-items-center rounded-2xl border border-border bg-card">
            <Tv className="size-5 text-accent" />
          </div>
          <div className="hidden min-w-0 sm:block">
            <p className="truncate text-base font-semibold tracking-normal">
              Pulse IPTV
            </p>
            <p className="truncate text-xs text-muted">Live television</p>
          </div>
        </div>

        <div className="relative ml-1 flex-1 sm:ml-4">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <Input
            ref={searchInputRef}
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search channels, category, country, host"
            className="h-11 rounded-2xl pl-10"
            aria-label="Search channels"
          />
        </div>

        <Button
          type="button"
          variant={favoritesActive ? "default" : "secondary"}
          size="icon"
          onClick={onFavoritesClick}
          aria-label="Open favorite channels"
          className={cn(favoritesActive && "text-zinc-950")}
        >
          <Heart className={cn(favoritesActive && "fill-current")} />
          <span className="sr-only">{favoriteCount} favorites</span>
        </Button>

        <Button
          type="button"
          variant="secondary"
          size="icon"
          onClick={onThemeToggle}
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <Moon /> : <Sun />}
        </Button>
      </div>
    </header>
  );
}
