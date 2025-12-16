import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Service Areas - Taxi Coverage in Göteborg",
  description:
    "Tor Taxi serves all areas of Göteborg including Landvetter Airport, city center, suburbs, and surrounding regions. View our complete service coverage map and available routes.",
  keywords: [
    "taxi service areas göteborg",
    "taxi coverage",
    "landvetter airport taxi",
    "göteborg suburbs taxi",
  ],
  openGraph: {
    title: "Tor Taxi Service Areas in Göteborg",
    description:
      "Comprehensive taxi coverage across Göteborg and Landvetter Airport.",
    url: "https://tortaxi.se/location",
    type: "website",
  },
  alternates: {
    canonical: "https://tortaxi.se/location",
  },
};

export default function LocationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
