import { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Trips - View Your Taxi Bookings | Tor Taxi",
  description:
    "Access your trip history and upcoming taxi bookings with Tor Taxi. Track your rides, view receipts, and manage your transportation in Göteborg.",
  robots: {
    index: false, // User account pages typically shouldn't be indexed
    follow: true,
  },
  alternates: {
    canonical: "https://tortaxi.se/trips",
  },
};

export default function TripsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
