import "./globals.css";
import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://savenow.me"),
  title: {
    default: "SaveNow - Download Videos from Instagram & YouTube",
    template: "%s | SaveNow",
  },
  description:
    "Fast and easy video downloader for Instagram and YouTube. Save your favorite videos instantly with SaveNow.",
  keywords:
    "video downloader, Instagram video downloader, YouTube video downloader, Instagram downloader, YouTube downloader, save videos, download videos",
  authors: [{ name: "SaveNow" }],
  creator: "SaveNow",
  publisher: "SaveNow",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://savenow.me",
    siteName: "SaveNow",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={montserrat.className}>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
