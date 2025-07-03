import { NextResponse } from "next/server";
import { create } from "youtube-dl-exec";
import path from "path";

// const ytDlpPath = path.resolve(
//   process.cwd(),
//   "node_modules/youtube-dl-exec/bin/yt-dlp.exe",
// );

const ytDlpPath = path.resolve(process.cwd(), "bin/yt-dlp");

// 👇 Create a custom instance with correct binary path
const youtubeDl = create(ytDlpPath);

// Define a type for the raw format from youtube-dl-exec
interface YtdlFormat {
  url: string;
  filesize?: number;
  filesize_approx?: number;
  format_note?: string;
  ext: string;
  vcodec: string;
  acodec: string;
  format_id: string;
  resolution?: string;
  height?: number;
  abr?: number; // audio bitrate
}

// Define the structure of the JSON payload from youtube-dl-exec
interface YtdlPayload {
  id: string;
  title: string;
  thumbnail: string;
  duration: number;
  formats: YtdlFormat[];
}

// Define a type for the sanitized format
interface SanitizedFormat {
  formatId: string;
  qualityLabel: string;
  fileExtension: string;
  fileSize?: number;
  type: "video" | "audio";
  hasAudio: boolean;
  hasVideo: boolean;
  audioBitrate?: number;
  height?: number;
  requiresMerge?: boolean; // Flag for video-only formats
}

// Define a type for the API response
interface VideoInfoResponse {
  videoId: string;
  title: string;
  thumbnail: string;
  duration: number;
  formats: SanitizedFormat[];
}

export async function POST(request: Request) {
  try {
    const { url } = await request.json();

    if (!url || typeof url !== "string") {
      return NextResponse.json({ error: "URL is required" }, { status: 400 });
    }

    // Playlist detection
    if (url.includes("list=")) {
      return NextResponse.json(
        {
          error:
            "Playlist URLs are not supported yet. Please paste a single video link.",
        },
        { status: 400 },
      );
    }

    // No format selector needed, fetch all formats and filter in-memory for speed.
    const videoInfo = await youtubeDl(url, {
      dumpSingleJson: true,
      noWarnings: true,
      preferFreeFormats: true,
      // No 'format' key here - this is intentional
    });

    if (!videoInfo || typeof videoInfo !== "object") {
      return NextResponse.json(
        { error: "Could not retrieve video information." },
        { status: 500 },
      );
    }

    const videoDetails = videoInfo as YtdlPayload;

    // Efficiently process formats in a single pass
    const bestAudioFormats: YtdlFormat[] = [];
    const videoWithAudioFormats: YtdlFormat[] = [];
    const uniqueVideoOnlyFormats = new Map<number, YtdlFormat>();

    for (const format of videoDetails.formats) {
      // Basic filtering for valid formats
      if (!format.url || !(format.filesize || format.filesize_approx)) continue;
      if (format.format_note?.includes("storyboard") || format.ext === "mhtml")
        continue;

      const hasVideo = format.vcodec !== "none";
      const hasAudio = format.acodec !== "none";

      if (hasAudio && !hasVideo && format.ext === "m4a") {
        // Category: Audio-only (M4A)
        bestAudioFormats.push(format);
      } else if (hasVideo && hasAudio) {
        // Category: Video with Audio
        videoWithAudioFormats.push(format);
      } else if (
        hasVideo &&
        !hasAudio &&
        format.ext === "mp4" &&
        (format.height || 0) <= 720
      ) {
        // Category: Video-only (MP4, <= 720p)
        const height = format.height || 0;
        const existing = uniqueVideoOnlyFormats.get(height);
        // Keep only the one with the largest file size for a given height
        if (!existing || (format.filesize || 0) > (existing.filesize || 0)) {
          uniqueVideoOnlyFormats.set(height, format);
        }
      }
    }

    // Sort the collected audio formats by bitrate and take the top 2
    const topAudioFormats = bestAudioFormats
      .sort((a, b) => (b.abr || 0) - (a.abr || 0))
      .slice(0, 2);

    // Combine the efficiently filtered lists
    const finalFormats = [
      ...videoWithAudioFormats,
      ...Array.from(uniqueVideoOnlyFormats.values()),
      ...topAudioFormats,
    ];

    const sanitizedFormats: SanitizedFormat[] = finalFormats.map(
      (format: YtdlFormat) => {
        const hasVideo = format.vcodec !== "none";
        const hasAudio = format.acodec !== "none";
        let qualityLabel = "Unknown";

        if (hasVideo) {
          // For video-only formats, label them as if they have audio because we will merge it.
          if (!hasAudio) {
            qualityLabel = `${format.height}p - Video & Audio (Merged)`;
          } else {
            qualityLabel = `${format.height}p - Video & Audio`;
          }
        } else if (hasAudio) {
          qualityLabel = `Audio Only (${format.abr}kbps)`;
        }

        return {
          formatId: format.format_id,
          qualityLabel,
          fileExtension: format.ext,
          fileSize: format.filesize || format.filesize_approx,
          type: hasVideo ? "video" : "audio",
          hasAudio,
          hasVideo,
          audioBitrate: format.abr,
          height: format.height,
          // Mark for merging if it's video-only and not a pre-merged format
          requiresMerge: hasVideo && !hasAudio,
        };
      },
    );

    const responsePayload: VideoInfoResponse = {
      videoId: videoDetails.id,
      title: videoDetails.title,
      thumbnail: videoDetails.thumbnail,
      duration: videoDetails.duration,
      formats: sanitizedFormats,
    };

    return NextResponse.json(responsePayload);
  } catch (error) {
    console.error("API Error:", error);
    const errorMessage =
      error instanceof Error ? error.message : "An unknown error occurred";
    // Provide a more user-friendly error message
    if (errorMessage.includes("Unsupported URL")) {
      return NextResponse.json(
        { error: "The provided URL is not supported." },
        { status: 400 },
      );
    }
    return NextResponse.json(
      { error: "Failed to process the request.", details: errorMessage },
      { status: 500 },
    );
  }
}
