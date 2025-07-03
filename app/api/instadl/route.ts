import { NextRequest, NextResponse } from "next/server";
import youtubeDl, { Payload } from "youtube-dl-exec";
// import path from "path";

// const ytDlpPath = path.resolve(
//   process.cwd(),
//   "node_modules/youtube-dl-exec/bin/yt-dlp.exe",
// );

// const ytDlpPath = path.resolve(process.cwd(), "bin/yt-dlp");

// 👇 Create a custom instance with correct binary path
// const youtubeDl = create(ytDlpPath);

const filterAndSortFormats = (formats: any[]) => {
  if (!formats) {
    return [];
  }

  // Filter out DASH formats (video-only or audio-only streams)
  const nonDashFormats = formats.filter(
    (f) => f.format_id && !f.format_id.toLowerCase().includes("dash"),
  );

  // From the non-DASH formats, find the ones with both video and audio if possible,
  // or just video if that's all that is available.
  const videoWithAudio = nonDashFormats;
  // .filter(
  //   f => f.vcodec !== 'none' && f.acodec !== 'none'
  // );

  // If we found formats with both, use them. Otherwise, use what we have.
  const formatsToUse =
    videoWithAudio.length > 0 ? videoWithAudio : nonDashFormats;

  // Sort for a clean presentation on the frontend
  formatsToUse.sort(
    (a, b) => (b.height || 0) - (a.height || 0) || (b.tbr || 0) - (a.tbr || 0),
  );

  return formatsToUse.map((f) => ({
    formatId: f.format_id,
    qualityLabel: f.format_note?.includes("DASH")
      ? `${f.height}p (DASH)`
      : f.resolution,
    fileExtension: f.ext,
    fileSize: f.filesize || f.filesize_approx,
    url: f.url,
    vcodec: f.vcodec,
    acodec: f.acodec,
  }));
};

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json();

    if (!url) {
      return NextResponse.json({ error: "URL is required" }, { status: 400 });
    }

    // Basic validation for instagram URL
    const instagramRegex =
      /^(https?:\/\/)?(www\.)?instagram\.com\/(p|reel|tv|stories)\/.+/;
    if (!instagramRegex.test(url)) {
      return NextResponse.json(
        { error: "Invalid Instagram URL provided." },
        { status: 400 },
      );
    }

    const metadata = await youtubeDl(url, {
      dumpSingleJson: true,
      noWarnings: true,
      callHome: false,
      noCheckCertificates: true,
    }) as Payload;

    if (!metadata) {
      return NextResponse.json(
        { error: "Could not get video metadata" },
        { status: 500 },
      );
    }

    // For instagram posts with multiple images/videos (carousel)
    // if (metadata.entries) {
    //   const entries = metadata.entries.map((entry: any) => ({
    //     thumbnail: entry.thumbnail,
    //     formats: filterAndSortFormats(entry.formats),
    //     title: entry.title,
    //   }));
    //   return NextResponse.json({
    //     title: metadata.title,
    //     entries: entries,
    //   });
    // }

    const formats = filterAndSortFormats(metadata.formats);
    const title = metadata.title;
    const thumbnail = metadata.thumbnail;

    return NextResponse.json({
      title,
      thumbnail,
      formats,
    });
  } catch (error) {
    console.error(error);
    if (error instanceof Error) {
      return NextResponse.json(
        { error: `Failed to fetch video data: ${error.message}` },
        { status: 500 },
      );
    }
    return NextResponse.json(
      { error: "An unknown error occurred" },
      { status: 500 },
    );
  }
}
