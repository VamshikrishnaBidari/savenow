import { Metadata } from "next";
import HeroSection from "@/components/HeroSection";
import InfoArticle from "@/components/InfoArticle";
import StructuredData from "@/components/StructuredData";

interface PageProps {
  searchParams?: Promise<{ platform?: "instagram" | "youtube" }>;
}

export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const platform = (await searchParams)?.platform

  const titles = {
    instagram:
      "Instagram Video Downloader - Download Instagram Videos, & Reels | SaveNow",
    youtube:
      "YouTube Video Downloader - Download YouTube Videos & Shorts Free | SaveNow",
  };

  const descriptions = {
    instagram:
      "Download Instagram videos, photos, reels, IGTV and carousel posts for free. Fast, secure, and easy-to-use Instagram downloader. No registration required.",
    youtube:
      "Free YouTube video downloader. Download YouTube videos, Shorts, and music in HD quality. Convert to MP3, MP4, WEBM formats. No software installation needed.",
  };

    // Define a type for your platform keys to ensure type safety.
  type Platform = keyof typeof titles;

  // Check if the platform from the URL is a valid key.
  const safePlatform =
    platform && Object.keys(titles).includes(platform)
      ? (platform as Platform)
      : "youtube"; // Default to 'youtube' if the platform is invalid or missing.


  return {
    title: titles[safePlatform],
    description: descriptions[safePlatform],
    keywords:
      safePlatform === "instagram"
        ? "Instagram video downloader, Instagram photo downloader, Instagram reels downloader, IGTV downloader, Instagram carousel downloader"
        : "YouTube video downloader, YouTube shorts downloader, YouTube to MP3, YouTube to MP4, free video downloader",
    openGraph: {
      title: titles[safePlatform],
      description: descriptions[safePlatform],
      type: "website",
      url: `https://savenow.me${safePlatform === "youtube" ? "?platform=youtube" : ""}`,
    },
    twitter: {
      card: "summary_large_image",
      title: titles[safePlatform],
      description: descriptions[safePlatform],
    },
    alternates: {
      canonical: `https://savenow.me${safePlatform === "youtube" ? "?platform=youtube" : ""}`,
    },
  };
}

export default async function Home({ searchParams }: PageProps) {
  
  const params = await searchParams;
  const platform = params?.platform;

  return (
    <>
      <StructuredData platform={platform} />
      <HeroSection initialPlatform={platform} />
      <InfoArticle platform={platform} />
    </>
  );
}
