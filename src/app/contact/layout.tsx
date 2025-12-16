import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us - Get in Touch with Tor Taxi Göteborg",
  description:
    "Contact Tor Taxi Göteborg for taxi bookings, inquiries, or support. Available 24/7 for airport transfers and city rides. Book online or reach out to our customer service team.",
  keywords: [
    "contact tor taxi",
    "taxi booking göteborg",
    "taxi customer service",
    "book taxi online",
  ],
  openGraph: {
    title: "Contact Tor Taxi Göteborg",
    description:
      "Get in touch with Tor Taxi for bookings and inquiries. 24/7 customer support.",
    url: "https://tortaxi.se/contact",
    type: "website",
  },
  alternates: {
    canonical: "https://tortaxi.se/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
