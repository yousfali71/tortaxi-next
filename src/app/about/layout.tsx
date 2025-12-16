import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us - Professional Taxi Service in Göteborg",
  description:
    "Learn about Tor Taxi Göteborg - your trusted taxi service provider. We offer fixed-price rides, airport transfers, and reliable transportation across Göteborg. Professional drivers, modern fleet, 24/7 service.",
  keywords: [
    "about tor taxi",
    "göteborg taxi company",
    "professional taxi service",
    "reliable transport göteborg",
  ],
  openGraph: {
    title: "About Tor Taxi Göteborg",
    description:
      "Professional taxi service in Göteborg with fixed prices and reliable drivers.",
    url: "https://tortaxi.se/about",
    type: "website",
  },
  alternates: {
    canonical: "https://tortaxi.se/about",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
