"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import TypewriterText from "./TypewriterText";
import PlatformToggle from "./PlatformToggle";
import SearchBar from "./SearchBar";
import VideoDetails from "./VideoDetails";
import axios from "axios";
import ytdl from "ytdl-core";
import { toast } from "@/hooks/use-toast";
import { get } from "http";

// 1. Unified MediaInfo interface to handle both YouTube and Instagram data
interface MediaInfo {
  platform: "youtube" | "instagram";
  title: string;
  thumbnail: string;
  formats: {
    formatId: string;
    qualityLabel: string;
    fileExtension: string;
    type?: "video" | "audio";
    hasAudio?: boolean;
    hasVideo?: boolean;
    fileSize?: number;
    url?: string;
    audioBitrate?: number;
    height?: number;
    requiresMerge?: boolean; // Instagram-specific
  }[];
  sourceUrl: string;
  videoId?: string; // YouTube-specific
  duration?: number; // YouTube-specific
  entries?: {
    // Instagram carousel-specific
    thumbnail: string;
    title?: string;
    formats: {
      formatId: string;
      qualityLabel: string;
      fileExtension: string;
      fileSize?: number;
      url?: string;
    }[];
  }[];
}

interface HeroSectionProps {
  initialPlatform?: "instagram" | "youtube";
}

export default function HeroSection({
  initialPlatform = "instagram",
}: HeroSectionProps) {
  const [selectedPlatform, setSelectedPlatform] = useState<
    "instagram" | "youtube"
  >(initialPlatform);
  const [isLoading, setIsLoading] = useState(false);
  // 2. Consolidated state for all media info
  const [mediaInfo, setMediaInfo] = useState<MediaInfo | null>(null);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const searchParams = useSearchParams();

  const getVideoInfo = async (videoUrl: string) => {
  try {
      const res = await fetch(`/api/info?url=${encodeURIComponent(videoUrl)}`);
      const data = await res.json();

      if (res.ok) {
        console.log('Video metadata:', data);
        console.log('CDN video URL:', data.videoStreams?.[0]?.url);
        console.log('CDN audio URL:', data.audioStreams?.[0]?.url);
      } else {
        console.error('Error from API:', data.error);
      }
    } catch (err) {
      console.error('Network error:', err);
    }
  };

  useEffect(() => {
    // Ping the backend's health check endpoint to wake it up if it's sleeping.
    // This improves the user experience for the first search request.
    const healthCheckUrl = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/health`;
    fetch(healthCheckUrl).catch((err) => {
      // It's common for this to fail if the server is cold-starting, so we just log it.
      console.warn(
        "Backend health check ping failed. Server might be waking up.",
        err,
      );
    });
  }, []); 

  // Update URL when platform changes
  useEffect(() => {
    const params = new URLSearchParams(searchParams);
    if (selectedPlatform !== initialPlatform) {
      params.set("platform", selectedPlatform);
      router.push(`/?${params.toString()}`, { scroll: false });
    }
  }, [selectedPlatform, router, searchParams, initialPlatform]);

  const isValidYoutubeUrl = (url: string) => {
    const youtubeRegex =
      /^(https?:\/\/)?(www\.)?(m\.)?(youtube\.com|youtu\.be)\/(watch\?v=|embed\/|v\/|shorts\/)?([a-zA-Z0-9_-]{11})(\S*)?$/;
    return youtubeRegex.test(url);
  };

  const isValidInstagramUrl = (url: string) => {
    const instagramRegex =
      /(?:(?:http|https):\/\/)?(?:www\.)?(?:instagram\.com|instagr\.am)\/reel\/([a-zA-Z0-9_-]+)/;
    return instagramRegex.test(url);
  };

  const handleSearch = async (url: string) => {
    // Validate URL based on selected platform
    if (selectedPlatform === "youtube" && !isValidYoutubeUrl(url)) {
      const errorMessage = "Please enter a valid YouTube video URL.";
      setError(errorMessage);
      toast({
        title: "Invalid URL",
        description: errorMessage,
        variant: "destructive",
      });
      return;
    }
    if (selectedPlatform === "instagram" && !isValidInstagramUrl(url)) {
      const errorMessage = "Please enter a valid Instagram Reel URL.";
      setError(errorMessage);
      toast({
        title: "Invalid URL. Paste Instagram Reel URL",
        description: errorMessage,
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setMediaInfo(null);
    setError(null);

    if (selectedPlatform === "youtube" && isValidYoutubeUrl(url)) {
      try {
        try {
          await getVideoInfo(url);
        } catch (error) {
          console.error("Error fetching ytdl-core info:", error);
        }
        const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/media-info/youtube`, { url });
        // 3. Transform YouTube API response to the unified MediaInfo structure
        const youtubeData = response.data;
        setMediaInfo({
          platform: "youtube",
          videoId: youtubeData.videoId,
          title: youtubeData.title,
          thumbnail: youtubeData.thumbnail,
          duration: youtubeData.duration,
          formats: youtubeData.formats,
          sourceUrl: url,
        });
        document.title = `Download "${youtubeData.title}" - SaveNow`;
      } catch (err: any) {
        const errorMessage =
          err.response?.data?.error ||
          "Failed to process the video URL. Please try again.";
        setError(errorMessage);
        toast({
          title: "Error",
          description: errorMessage,
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    } else if (selectedPlatform === "instagram" && isValidInstagramUrl(url)) {
      try {
        const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/media-info/instagram`, { url });
        // 3. Transform Instagram API response to the unified MediaInfo structure
        const instaData = response.data;
        setMediaInfo({
          platform: "instagram",
          title: instaData.title,
          thumbnail: instaData.thumbnail,
          formats: instaData.formats || [], // Ensure formats is always an array
          entries: instaData.entries,
          sourceUrl: url,
        });
        document.title = `Download "${instaData.title}" - SaveNow`;
      } catch (err: any) {
        const errorMessage =
          err.response?.data?.error ||
          "Failed to process the video URL. Please try again.";
        setError(errorMessage);
        toast({
          title: "Error",
          description: errorMessage,
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleReset = () => {
    setMediaInfo(null);
    setError(null);
    document.title = "SaveNow - Fast & Free Video Downloader"; // Reset title
  };

  return (
    <>
      {/* 4. Update conditional rendering to use the single mediaInfo state */}
      <div
        className={`${mediaInfo ? "hidden" : "min-h-[50vh]"} bg-theme-gradient flex flex-col items-center justify-center px-4 py-8 relative overflow-hidden`}
      >
        <div className="w-full max-w-md space-y-6 text-center z-10">
          {/* Conditional Rendering: Show Search or Results */}
          {!mediaInfo ? (
            <>
              {/* Platform Toggle */}
              <div className="flex justify-center">
                <PlatformToggle
                  selectedPlatform={selectedPlatform}
                  onPlatformChange={(platform) => {
                    setSelectedPlatform(platform);
                    handleReset(); // Reset on platform change
                  }}
                />
              </div>

              {/* Search Bar */}
              <div className="flex justify-center">
                <SearchBar
                  onSearch={handleSearch}
                  isLoading={isLoading}
                  platform={selectedPlatform}
                />
              </div>

              {/* Typewriter Text */}
              <div className="mt-12">
                <TypewriterText
                  text="SAVE NOW!"
                  className="text-4xl md:text-5xl lg:text-6xl font-black text-white font-montserrat tracking-wider"
                  speed={120}
                  pauseDuration={3000}
                />
              </div>
            </>
          ) : (
            <></>
          )}

          {/* Loading Indicator */}
          {isLoading && (
            <div className="flex items-center justify-center space-x-2 text-white/80 pt-4">
              <div
                className="w-2 h-2 bg-white rounded-full animate-bounce"
                style={{ animationDelay: "0ms" }}
              />
              <div
                className="w-2 h-2 bg-white rounded-full animate-bounce"
                style={{ animationDelay: "150ms" }}
              />
              <div
                className="w-2 h-2 bg-white rounded-full animate-bounce"
                style={{ animationDelay: "300ms" }}
              />
              <span className="ml-3 text-sm font-medium">
                Processing your video...
              </span>
            </div>
          )}

          {/* Error Display */}
          {error && !isLoading && (
            <div className="mt-4 text-red-400 bg-red-900/30 rounded-lg p-3 text-sm font-medium">
              {error}
            </div>
          )}
        </div>
      </div>
      {/* Video Details Section */}
      {mediaInfo && (
        <>
          <div className="bg-theme-gradient-linear w-full p-4 text-center">
            <TypewriterText
              text="SAVE NOW!"
              className="text-2xl md:text-3xl font-black text-white font-montserrat tracking-wider"
              speed={120}
              pauseDuration={3000}
            />
          </div>
          <VideoDetails mediaInfo={mediaInfo} onReset={handleReset} />
        </>
      )}
    </>
  );
}
