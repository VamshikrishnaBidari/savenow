"use client";

import { useState } from "react";
import Image from "next/image";
import { formatBytes } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

interface MediaInfo {
  platform: "youtube" | "instagram";
  title: string;
  thumbnail: string;
  formats: {
    formatId: string;
    qualityLabel: string;
    fileExtension: string;
    fileSize?: number;
    requiresMerge?: boolean; // Specific to YouTube
    url?: string; // Specific to Instagram
  }[];
  videoId?: string; // Specific to YouTube
  duration?: number; // Specific to YouTube
  sourceUrl?: string; // Link that was pasted.
}

interface MediaDetailsProps {
  mediaInfo: MediaInfo;
  onReset: () => void;
}

export default function VideoDetails({
  mediaInfo,
  onReset,
}: MediaDetailsProps) {
  const [selectedFormatId, setSelectedFormatId] = useState<string>("");
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState<number | null>(null);
  const { toast } = useToast();

  const handleFormatChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedFormatId(e.target.value);
  };

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  const handleDownload = async () => {
    if (!selectedFormatId || isDownloading) return;

    const format = mediaInfo.formats.find(
      (f) => f.formatId === selectedFormatId,
    );
    if (!format) {
      toast({
        title: "Error",
        description: "Selected format not found.",
        variant: "destructive",
      });
      return;
    }

    setIsDownloading(true);
    setDownloadProgress(0);
    toast({
      title: "Preparing Download",
      description: "Your file is being prepared...",
    });

    try {
      // Handle Instagram download (direct link)
      if (mediaInfo.platform === "instagram" && format.url) {
        try {
          // Fetch the video data as a blob
          const response = await fetch(format.url);
          if (!response.ok) {
            throw new Error(
              `Failed to fetch file: ${response.status} ${response.statusText}`,
            );
          }
          const blob = await response.blob();

          // Create a temporary URL for the blob
          const blobUrl = window.URL.createObjectURL(blob);

          // Create a temporary anchor element to trigger the download
          const a = document.createElement("a");
          a.style.display = "none";
          a.href = blobUrl;
          a.download = `SaveNow_${mediaInfo.title.replace(/[\\/:*?"<>|]/g, "_")}.${format.fileExtension}`;

          document.body.appendChild(a);
          a.click();

          // Clean up by revoking the blob URL and removing the anchor
          window.URL.revokeObjectURL(blobUrl);
          a.remove();

          toast({
            title: "Download Started",
            description: "Your file is downloading.",
          });
        } catch (fetchError) {
          console.error(
            "Direct fetch failed, falling back to opening in new tab.",
            fetchError,
          );
          toast({
            title: "Direct Download Failed",
            description:
              "Opening video in a new tab as a fallback. You can save it from there.",
            variant: "destructive",
          });
          // Fallback: Open the URL in a new tab if the fetch fails (e.g., due to CORS)
          window.open(format.url, "_blank");
        } finally {
          setIsDownloading(false);
          setDownloadProgress(null);
        }
        return;
      }

      // Handle YouTube download (server-side processing)
      if (mediaInfo.platform === "youtube" && mediaInfo.videoId) {
        const encodedTitle = encodeURIComponent(mediaInfo.title);
        const searchParams = new URLSearchParams({
          videoId: mediaInfo.videoId,
          formatId: selectedFormatId,
          title: encodedTitle,
          ext: format.fileExtension,
          requiresMerge: format.requiresMerge ? "true" : "false",
        });

        const downloadUrl = `/api/download?${searchParams.toString()}`;
        const response = await fetch(downloadUrl);

        if (!response.ok || !response.body) {
          const errorData = await response.json().catch(() => ({
            error: "An unknown error occurred during download.",
          }));
          throw new Error(
            errorData.error || `HTTP error! status: ${response.status}`,
          );
        }

        const contentLength = response.headers.get("Content-Length");
        const totalSize = contentLength ? parseInt(contentLength, 10) : 0;
        let receivedSize = 0;

        const reader = response.body.getReader();
        const chunks: Uint8Array[] = [];

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          chunks.push(value);
          receivedSize += value.length;
          if (totalSize > 0) {
            const progress = Math.round((receivedSize / totalSize) * 100);
            setDownloadProgress(progress);
          } else {
            setDownloadProgress(-1); // Indeterminate state
          }
        }

        toast({
          title: "Download Complete",
          description: "Finalizing file...",
        });

        const blob = new Blob(chunks);
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `SaveNow_${mediaInfo.title.replace(/[\\/:*?"<>|]/g, "_")}.${format.fileExtension}`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);
      } else {
        throw new Error(
          "Unsupported platform or missing required information for download.",
        );
      }
    } catch (error: any) {
      console.error("Download failed:", error);
      toast({
        title: "Download Failed",
        description:
          error.message || "An unexpected error occurred. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsDownloading(false);
      setDownloadProgress(null);
    }
  };

  const downloadButtonText = isDownloading
    ? `Downloading... ${downloadProgress !== null && downloadProgress >= 0 ? `${downloadProgress}%` : ""}`
    : selectedFormatId
      ? "Download Now"
      : "Select Format First";

  return (
    <article className="w-full max-w-4xl mx-auto bg-gray-900 shadow-2xl p-0 text-white animate-fade-in-up">
      {/* Mobile: Title First */}
      <header className="block lg:hidden p-6 pb-4">
        <h1 className="text-xl font-bold leading-tight text-white mb-2">
          {mediaInfo.title}
        </h1>
        {mediaInfo.duration && (
          <p className="text-sm text-gray-300">
            Duration: {formatDuration(mediaInfo.duration)}
          </p>
        )}
      </header>

      <div className="flex flex-col lg:flex-row">
        {/* Desktop: Title & Info Side */}
        <div className="hidden lg:flex lg:w-1/2 flex-col justify-center p-8 space-y-4">
          <header>
            <h1 className="text-2xl font-bold leading-tight text-white mb-3">
              {mediaInfo.title}
            </h1>
            {mediaInfo.duration && (
              <p className="text-gray-300 mb-6">
                Duration: {formatDuration(mediaInfo.duration)}
              </p>
            )}
          </header>

          {/* Format Selector */}
          <div className="space-y-3">
            <label
              htmlFor="format-select"
              className="block text-sm font-medium text-gray-200"
            >
              Choose Quality & Format:
            </label>
            <select
              id="format-select"
              value={selectedFormatId}
              onChange={handleFormatChange}
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              aria-label="Select video format and quality"
            >
              <option value="" disabled className="bg-gray-800 text-gray-300">
                Select a format to download
              </option>
              {mediaInfo.formats.map((format) => (
                <option
                  key={format.formatId}
                  value={format.formatId}
                  className="bg-gray-800 text-white"
                >
                  {`${format.qualityLabel} (${format.fileExtension.toUpperCase()})`}
                  {format.fileSize && ` - ${formatBytes(format.fileSize)}`}
                </option>
              ))}
            </select>
          </div>

          {/* Download Button */}
          <button
            onClick={handleDownload}
            disabled={!selectedFormatId || isDownloading}
            className={`inline-block items-center w-full text-center px-6 py-4 font-bold transition-all duration-300 shadow-lg 
              ${
                selectedFormatId && !isDownloading
                  ? "bg-theme-gradient-linear text-black transform hover:scale-[1.02]"
                  : "bg-gray-600 text-gray-400 cursor-not-allowed"
              }`}
          >
            <span>{downloadButtonText}</span>
            {isDownloading && (
              <Loader2 className="inline-block ml-4 w-5 h-5 animate-spin" />
            )}
          </button>
          {/* --- Progress Bar --- */}
          {isDownloading && (
            <div className="w-full bg-gray-700 rounded-full h-2.5 mt-2 relative overflow-hidden">
              {downloadProgress !== null && downloadProgress > 0 ? (
                // Determinate bar (for direct downloads)
                <div
                  className="bg-blue-500 h-2.5 rounded-full transition-all duration-200 ease-linear"
                  style={{ width: `${downloadProgress || 0}%` }}
                ></div>
              ) : (
                // Indeterminate marquee bar (for merged downloads)
                <div className="absolute h-full w-1/4 bg-blue-500 rounded-full animate-marquee"></div>
              )}
            </div>
          )}
        </div>

        {/* Thumbnail Side */}
        <div className="lg:w-1/2 p-6 lg:p-8">
          <div className="aspect-video relative overflow-hidden rounded-lg shadow-lg">
            <Image
              src={mediaInfo.thumbnail}
              alt={`Video thumbnail: ${mediaInfo.title}`}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>
        </div>

        {/* Mobile: Controls Below Thumbnail */}
        <div className="block lg:hidden p-6 pt-4 space-y-4">
          {/* Format Selector */}
          <div className="space-y-3">
            <label
              htmlFor="format-select-mobile"
              className="block text-sm font-medium text-gray-200"
            >
              Choose Quality & Format:
            </label>
            <select
              id="format-select-mobile"
              value={selectedFormatId}
              onChange={handleFormatChange}
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              aria-label="Select video format and quality"
            >
              <option value="" disabled className="bg-gray-800 text-gray-300">
                Select a format to download
              </option>
              {mediaInfo.formats.map((format) => (
                <option
                  key={format.formatId}
                  value={format.formatId}
                  className="bg-gray-800 text-white"
                >
                  {`${format.qualityLabel} (${format.fileExtension.toUpperCase()})`}
                  {format.fileSize && ` - ${formatBytes(format.fileSize)}`}
                </option>
              ))}
            </select>
          </div>

          {/* Download Button */}
          <button
            onClick={handleDownload}
            disabled={!selectedFormatId || isDownloading}
            className={`inline-block items-center w-full text-center px-6 py-4 font-bold transition-all duration-300 shadow-lg 
              ${
                selectedFormatId && !isDownloading
                  ? "bg-blue-600 hover:bg-blue-700 text-white transform hover:scale-[1.02]"
                  : "bg-gray-600 text-gray-400 cursor-not-allowed"
              }`}
          >
            <span>{downloadButtonText}</span>
            {isDownloading && (
              <Loader2 className="inline-block ml-4 w-5 h-5 animate-spin" />
            )}
          </button>
          {/* --- Progress Bar --- */}
          {isDownloading && (
            <div className="w-full bg-gray-700 rounded-full h-2.5 mt-2 relative overflow-hidden">
              {downloadProgress !== null && downloadProgress > 0 ? (
                // Determinate bar (for direct downloads)
                <div
                  className="bg-blue-500 h-2.5 rounded-full transition-all duration-200 ease-linear"
                  style={{ width: `${downloadProgress || 0}%` }}
                ></div>
              ) : (
                // Indeterminate marquee bar (for merged downloads)
                <div className="absolute h-full w-1/4 bg-blue-500 rounded-full animate-marquee"></div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Reset Button */}
      <footer className="p-6 pt-4 text-center border-t border-gray-800">
        <button
          onClick={onReset}
          className="px-6 py-2 text-sm font-semibold text-gray-300 bg-gray-800 rounded-full hover:bg-gray-700 hover:text-white transition-colors"
        >
          Download Another Video
        </button>
      </footer>
    </article>
  );
}
