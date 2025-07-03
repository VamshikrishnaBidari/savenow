interface StructuredDataProps {
  platform?: "instagram" | "youtube";
}

export default function StructuredData({ platform = "instagram" }: StructuredDataProps) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "SaveNow",
    description:
      platform === "instagram"
        ? "Download Instagram videos, photos, reels, and IGTV for free"
        : "Download YouTube videos and shorts in various formats for free",
    url: "https://savenow.me",
    applicationCategory: "UtilityApplication",
    operatingSystem: "Web Browser",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    featureList:
      platform === "instagram"
        ? [
            "Instagram Video Download",
            "Instagram Photo Download",
            "Instagram Reels Download",
            "IGTV Download",
            "Carousel Download",
          ]
        : [
            "YouTube Video Download",
            "YouTube Shorts Download",
            "MP3 Conversion",
            "MP4 Download",
            "4K Video Download",
          ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      ratingCount: "1250",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
