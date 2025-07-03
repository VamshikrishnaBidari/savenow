import { NextRequest, NextResponse } from "next/server";
import youtubeDl from "youtube-dl-exec";
// import path from "path";
import axios from "axios";

// const ytDlpPath = path.resolve(
//   process.cwd(),
//   "node_modules/youtube-dl-exec/bin/yt-dlp.exe",
// );

// const youtubeDl = create(ytDlpPath);

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const videoId = searchParams.get("videoId");
  const formatId = searchParams.get("formatId");
  const title = searchParams.get("title") || "video";
  const ext = searchParams.get("ext") || "mp4";
  const requiresMerge = searchParams.get("requiresMerge") === "true";

  if (!videoId || !formatId) {
    return NextResponse.json(
      { error: "Missing video ID or format ID" },
      { status: 400 },
    );
  }

  const videoUrl = `https://www.youtube.com/watch?v=${videoId}`;
  const safeFilename = title.replace(/[^a-z0-9_\-.]/gi, "_");

  try {
    if (requiresMerge) {
      // --- MERGE LOGIC ---
      console.log("Merge required. Fetching video and audio URLs...");

      // 1. Get URL for the selected video-only format
      const videoFormatUrl = await youtubeDl(videoUrl, {
        format: formatId,
        getUrl: true,
      });
      if (!videoFormatUrl || typeof videoFormatUrl !== "string") {
        throw new Error("Could not get video format URL for merging.");
      }

      // 2. Get URL for the best M4A audio format
      const audioFormatUrl = await youtubeDl(videoUrl, {
        format: "bestaudio[ext=m4a]/bestaudio",
        getUrl: true,
      });
      if (!audioFormatUrl || typeof audioFormatUrl !== "string") {
        throw new Error("Could not get audio format URL for merging.");
      }

      console.log("Calling external merge service...");
      // 3. Call the external merge service
      const axiosResponse = await axios.post(
        `${process.env.API_URL}/api/v1/merge`,
        {
          videoUrl: videoFormatUrl,
          audioUrl: audioFormatUrl,
          title: title,
        },
        {
          responseType: "stream",
          headers: { "Content-Type": "application/json" },
        },
      );
      const mergeResponse = {
        ok: axiosResponse.status >= 200 && axiosResponse.status < 300,
        statusText: axiosResponse.statusText,
        body: axiosResponse.data,
        text: async () => JSON.stringify(axiosResponse.data),
      };

      if (!mergeResponse.ok || !mergeResponse.body) {
        const errorBody = await mergeResponse.text();
        throw new Error(
          `Merge service failed: ${mergeResponse.statusText}. Details: ${errorBody}`,
        );
      }

      console.log("Streaming merged file to client.");

      // Create a new, true ReadableStream to send to the browser
      const stream = new ReadableStream({
        start(controller) {
          const backendStream = axiosResponse.data; // This is the Node.js stream

          backendStream.on("data", (chunk: Buffer) => {
            // As we receive a chunk from the backend, send it to the browser
            controller.enqueue(chunk);
          });

          backendStream.on("end", () => {
            // When the backend stream finishes, close the browser stream
            controller.close();
          });

          backendStream.on("error", (err: Error) => {
            // If the backend stream errors, error the browser stream
            controller.error(err);
          });
        },
      });

      // 4. Stream the merged file back to the client
      const headers = new Headers();
      headers.set(
        "Content-Disposition",
        `attachment; filename="savenow_${safeFilename}.mp4"`,
      );
      headers.set("Content-Type", "video/mp4");

      // By not setting Content-Length for merged files, we force a chunked
      // transfer encoding. This prevents the Next.js server from buffering the
      // entire response and ensures a true stream for the progress bar.

      return new NextResponse(stream, {
        status: 200,
        headers: headers,
      });
    } else {
      // --- DIRECT DOWNLOAD LOGIC ---
      const downloadUrl = await youtubeDl(videoUrl, {
        format: formatId,
        getUrl: true,
      });

      if (!downloadUrl || typeof downloadUrl !== "string") {
        return NextResponse.json(
          { error: "Could not get download URL." },
          { status: 500 },
        );
      }

      const videoResponse = await fetch(downloadUrl);

      if (!videoResponse.ok) {
        return NextResponse.json(
          { error: "Failed to fetch video content." },
          { status: 502 },
        );
      }

      const headers = new Headers();
      headers.set(
        "Content-Disposition",
        `attachment; filename="savenow_${safeFilename}.${ext}"`,
      );
      headers.set(
        "Content-Type",
        videoResponse.headers.get("Content-Type") || "application/octet-stream",
      );
      headers.set(
        "Content-Length",
        videoResponse.headers.get("Content-Length") || "",
      );

      return new NextResponse(videoResponse.body, {
        status: 200,
        headers: headers,
      });
    }
  } catch (error) {
    console.error("Download API Error:", error);
    const errorMessage =
      error instanceof Error ? error.message : "An unknown error occurred.";
    return NextResponse.json(
      { error: "Failed to process download.", details: errorMessage },
      { status: 500 },
    );
  }
}
