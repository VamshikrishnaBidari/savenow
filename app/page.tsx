import { Metadata } from "next";
import HeroSection from "@/components/HeroSection";
import InfoArticle from "@/components/InfoArticle";
import StructuredData from "@/components/StructuredData";

export async function generateMetadata({
  params: _params,
  searchParams,
}: {
  params: { [key: string]: string | string[] };
  searchParams?: { [key: string]: string | string[] };
}): Promise<Metadata> {
  const platform = searchParams?.platform === "youtube" ? "youtube" : "instagram";

  const titles = {
    instagram:
      "Instagram Video Downloader - Download Instagram Videos, Photos & Reels | SaveNow",
    youtube:
      "YouTube Video Downloader - Download YouTube Videos & Shorts Free | SaveNow",
  };

  const descriptions = {
    instagram:
      "Download Instagram videos, photos, reels, IGTV and carousel posts for free. Fast, secure, and easy-to-use Instagram downloader. No registration required.",
    youtube:
      "Free YouTube video downloader. Download YouTube videos, Shorts, and music in HD quality. Convert to MP3, MP4, WEBM formats. No software installation needed.",
  };

  return {
    title: titles[platform],
    description: descriptions[platform],
    keywords:
      platform === "instagram"
        ? "Instagram video downloader, Instagram photo downloader, Instagram reels downloader, IGTV downloader, Instagram carousel downloader"
        : "YouTube video downloader, YouTube shorts downloader, YouTube to MP3, YouTube to MP4, free video downloader",
    openGraph: {
      title: titles[platform],
      description: descriptions[platform],
      type: "website",
      url: `https://savenow.me${platform === "youtube" ? "?platform=youtube" : ""}`,
    },
    twitter: {
      card: "summary_large_image",
      title: titles[platform],
      description: descriptions[platform],
    },
    alternates: {
      canonical: `https://savenow.me${platform === "youtube" ? "?platform=youtube" : ""}`,
    },
  };
}

export default async function Home({ searchParams }: {
  searchParams?: { [key: string]: string | string[] };
}) {
  const platform = (searchParams?.platform === "youtube" ? "youtube" : "instagram") as
    | "instagram"
    | "youtube";

  return (
    <>
      <StructuredData platform={platform} />
      <HeroSection initialPlatform={platform} />
      <InfoArticle platform={platform} />
    </>
  );
}
