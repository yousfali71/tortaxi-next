import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Booking Confirmation - Tor Taxi Göteborg",
  description:
    "Your taxi booking confirmation. Review your ride details and prepare for pickup.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ConfirmationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
