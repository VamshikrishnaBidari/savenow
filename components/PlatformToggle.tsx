"use client";

import { Instagram, Youtube } from "lucide-react";

interface PlatformToggleProps {
  selectedPlatform: "instagram" | "youtube";
  onPlatformChange: (platform: "instagram" | "youtube") => void;
}

export default function PlatformToggle({
  selectedPlatform,
  onPlatformChange,
}: PlatformToggleProps) {
  return (
    <div className="flex bg-black/10 rounded-2xl p-1 backdrop-blur-sm">
      <button
        onClick={() => onPlatformChange("instagram")}
        className={`flex items-center justify-center px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 min-w-[120px] ${
          selectedPlatform === "instagram"
            ? "bg-white text-primary-blue shadow-lg transform scale-105"
            : "text-white/70 hover:text-white hover:bg-white/10"
        }`}
      >
        <Instagram className="w-4 h-4 mr-2" />
        Instagram
      </button>
      <button
        onClick={() => onPlatformChange("youtube")}
        className={`flex items-center justify-center px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 min-w-[120px] ${
          selectedPlatform === "youtube"
            ? "bg-white text-primary-blue shadow-lg transform scale-105"
            : "text-white/70 hover:text-white hover:bg-white/10"
        }`}
      >
        <Youtube className="w-4 h-4 mr-2" />
        YouTube
      </button>
    </div>
  );
}
