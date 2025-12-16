import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers - Join Tor Taxi Göteborg Team",
  description:
    "Looking for taxi driver jobs in Göteborg? Join Tor Taxi team! We offer competitive pay, flexible schedules, and modern vehicles. Apply now for taxi driver positions in Göteborg.",
  keywords: [
    "taxi driver jobs göteborg",
    "taxi careers",
    "driving jobs sweden",
    "join taxi company",
  ],
  openGraph: {
    title: "Careers at Tor Taxi Göteborg",
    description:
      "Join our team! Explore taxi driver opportunities in Göteborg.",
    url: "https://tortaxi.se/careers",
    type: "website",
  },
  alternates: {
    canonical: "https://tortaxi.se/careers",
  },
};

export default function CareersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
