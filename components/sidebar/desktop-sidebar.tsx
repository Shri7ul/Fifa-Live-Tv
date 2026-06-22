"use client";

import { Heart, MapPin, Settings, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";
import type { AppView, PlaylistKey } from "@/types/channel";

interface DesktopSidebarProps {
  activeSection: PlaylistKey;
  activeView: AppView;
  onSectionChange: (section: PlaylistKey) => void;
  onFavoritesClick: () => void;
  onSettingsClick: () => void;
}

export function DesktopSidebar({
  activeSection,
  activeView,
  onSectionChange,
  onFavoritesClick,
  onSettingsClick,
}: DesktopSidebarProps) {
  return (
    <aside className="fixed inset-y-0 left-0 z-50 hidden w-24 border-r border-border bg-background/94 px-4 py-6 backdrop-blur-xl lg:flex lg:flex-col lg:items-center">
      <div className="mb-10 grid size-12 place-items-center rounded-2xl border border-border bg-card text-accent">
        <Trophy className="size-5" />
      </div>

      <nav className="flex flex-1 flex-col items-center gap-3">
        <SidebarButton
          active={activeView === "channels" && activeSection === "bangladesh"}
          label="Bangladesh"
          icon={MapPin}
          onClick={() => onSectionChange("bangladesh")}
        />
        <SidebarButton
          active={activeView === "channels" && activeSection === "sports"}
          label="Sports"
          icon={Trophy}
          onClick={() => onSectionChange("sports")}
        />
        <SidebarButton
          active={activeView === "favorites"}
          label="Favorites"
          icon={Heart}
          onClick={onFavoritesClick}
        />
      </nav>

      <SidebarButton
        active={activeView === "settings"}
        label="Settings"
        icon={Settings}
        onClick={onSettingsClick}
      />
    </aside>
  );
}

interface SidebarButtonProps {
  active: boolean;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  onClick: () => void;
}

function SidebarButton({
  active,
  label,
  icon: Icon,
  onClick,
}: SidebarButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "group flex w-full flex-col items-center gap-2 rounded-2xl px-2 py-3 text-[11px] font-medium text-muted transition-colors hover:bg-card hover:text-foreground",
        active && "bg-card text-accent",
      )}
    >
      <Icon className="size-5" />
      <span className="max-w-20 truncate">{label}</span>
    </button>
  );
}
