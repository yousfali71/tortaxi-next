import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fixed Price Taxi Offers - Airport & City Transfers Göteborg",
  description:
    "Browse our fixed-price taxi offers for Landvetter Airport transfers and city rides in Göteborg. Transparent pricing, no hidden fees. Book your ride with guaranteed rates.",
  keywords: [
    "taxi offers göteborg",
    "fixed price taxi",
    "airport transfer deals",
    "landvetter taxi prices",
    "cheap taxi göteborg",
    "taxi packages",
  ],
  openGraph: {
    title: "Tor Taxi Offers - Fixed Price Rides in Göteborg",
    description:
      "Explore our fixed-price taxi offers for airport and city transfers. No surprises, just transparent pricing.",
    url: "https://tortaxi.se/offers",
    type: "website",
    images: [
      {
        url: "/assets/logo.png",
        width: 1200,
        height: 630,
        alt: "Tor Taxi Offers",
      },
    ],
  },
  alternates: {
    canonical: "https://tortaxi.se/offers",
  },
};

export default function OffersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
