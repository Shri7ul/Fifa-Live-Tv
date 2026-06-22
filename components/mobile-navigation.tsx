"use client";

import { Heart, MapPin, Search, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";
import type { AppView, PlaylistKey } from "@/types/channel";

interface MobileNavigationProps {
  activeSection: PlaylistKey;
  activeView: AppView;
  onSectionChange: (section: PlaylistKey) => void;
  onFavoritesClick: () => void;
  onSearchClick: () => void;
}

export function MobileNavigation({
  activeSection,
  activeView,
  onSectionChange,
  onFavoritesClick,
  onSearchClick,
}: MobileNavigationProps) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/92 px-4 py-3 backdrop-blur-xl lg:hidden">
      <div className="mx-auto grid max-w-md grid-cols-4 gap-2">
        <MobileNavButton
          active={activeView === "channels" && activeSection === "bangladesh"}
          icon={MapPin}
          label="Bangladesh"
          onClick={() => onSectionChange("bangladesh")}
        />
        <MobileNavButton
          active={activeView === "channels" && activeSection === "sports"}
          icon={Trophy}
          label="Sports"
          onClick={() => onSectionChange("sports")}
        />
        <MobileNavButton
          active={activeView === "favorites"}
          icon={Heart}
          label="Favorites"
          onClick={onFavoritesClick}
        />
        <MobileNavButton
          active={false}
          icon={Search}
          label="Search"
          onClick={onSearchClick}
        />
      </div>
    </nav>
  );
}

interface MobileNavButtonProps {
  active: boolean;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  onClick: () => void;
}

function MobileNavButton({
  active,
  icon: Icon,
  label,
  onClick,
}: MobileNavButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex min-h-14 flex-col items-center justify-center gap-1 rounded-2xl text-[11px] font-medium text-muted transition-colors",
        active && "bg-card text-accent",
      )}
    >
      <Icon className="size-5" />
      <span className="max-w-full truncate">{label}</span>
    </button>
  );
}
