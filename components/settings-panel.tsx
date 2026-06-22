"use client";

import { Database, Heart, Moon, Sun, Tv } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ThemeMode } from "@/hooks/use-theme";

interface SettingsPanelProps {
  theme: ThemeMode;
  channelCount: number;
  favoriteCount: number;
  recentCount: number;
  onThemeToggle: () => void;
}

export function SettingsPanel({
  theme,
  channelCount,
  favoriteCount,
  recentCount,
  onThemeToggle,
}: SettingsPanelProps) {
  return (
    <section className="grid gap-4 lg:grid-cols-3">
      <MetricCard icon={Tv} label="Channels" value={channelCount} />
      <MetricCard icon={Heart} label="Favorites" value={favoriteCount} />
      <MetricCard icon={Database} label="Recent" value={recentCount} />

      <div className="rounded-2xl border border-border bg-card p-5 lg:col-span-3">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold tracking-normal">Theme</h2>
            <p className="mt-1 text-sm text-muted">
              {theme === "dark" ? "Dark" : "Light"}
            </p>
          </div>
          <Button type="button" variant="secondary" onClick={onThemeToggle}>
            {theme === "dark" ? <Moon /> : <Sun />}
            Toggle theme
          </Button>
        </div>
      </div>
    </section>
  );
}

function MetricCard({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: number;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="mb-5 grid size-11 place-items-center rounded-xl border border-border text-accent">
        <Icon className="size-5" />
      </div>
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-1 text-3xl font-semibold tracking-normal">{value}</p>
    </div>
  );
}
