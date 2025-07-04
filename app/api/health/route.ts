import { NextResponse } from "next/server";

export async function GET() {
  const backendUrl = process.env.NEXT_PUBLIC_API_URL;

  if (!backendUrl) {
    return NextResponse.json(
      { error: "Backend URL is not configured." },
      { status: 500 },
    );
  }

  try {
    // Fetch the health status from your backend
    const response = await fetch(`${backendUrl}/api/v1/health`);

    if (!response.ok) {
      // If the backend is not healthy, forward the error status
      return NextResponse.json(
        { error: "Backend is not healthy." },
        { status: response.status },
      );
    }

    // If the backend is healthy, return an OK response
    const data = await response.text();
    return new NextResponse(data, { status: 200 });
  } catch (error) {
    console.error("Error checking backend health:", error);
    return NextResponse.json(
      { error: "Failed to connect to the backend." },
      { status: 503 }, // Service Unavailable
    );
  }
}
