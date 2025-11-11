import { NextRequest } from 'next/server';

// Helper: Extract YouTube Video ID from full URL
function extractVideoId(url: string): string | null {
  try {
    const parsedUrl = new URL(url);
    if (parsedUrl.hostname === 'youtu.be') {
      return parsedUrl.pathname.slice(1);
    } else if (parsedUrl.hostname.includes('youtube.com')) {
      return parsedUrl.searchParams.get('v');
    }
    return null;
  } catch {
    return null;
  }
}

export async function GET(request: NextRequest) {
  const url = request.nextUrl.searchParams.get('url');

  if (!url) {
    return new Response(JSON.stringify({ error: 'Missing YouTube URL' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const videoId = extractVideoId(url);

  if (!videoId) {
    return new Response(JSON.stringify({ error: 'Invalid YouTube URL' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const invidiousInstances = [
    // 'https://vid.puffyan.us',
    // 'https://inv.vern.cc',
    "https://inv.nadeko.net",
    'https://invidious.nerdvpn.de',
    'https://invidious.snopyta.org',
    'https://invidious.projectsegfau.lt',
  ];

  let data = null;

  for (const base of invidiousInstances) {
    const endpoint = `${base}/api/v1/videos/${videoId}`;
    try {
      const res = await fetch(endpoint, {
        headers: { 'User-Agent': 'Mozilla/5.0' },
      });

      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        const text = await res.text();
        console.warn(`Non-JSON from ${base}:`, text.slice(0, 60));
        continue;
      }

      data = await res.json();
      break;
    } catch (err) {
      console.warn(`Failed to fetch from ${base}:`, err);
    }
  }

  if (!data) {
    return new Response(JSON.stringify({ error: 'All Invidious instances failed' }), {
      status: 502,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  return new Response(JSON.stringify(data), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
}
