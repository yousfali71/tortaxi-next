import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import StoreProvider from "@/providers/StoreProvider";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "swiper/css";
import "swiper/css/navigation";
import "mapbox-gl/dist/mapbox-gl.css";
import "react-toastify/dist/ReactToastify.css";
import "aos/dist/aos.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://tortaxi.se"),
  title: {
    default: "Tor Taxi Göteborg | Fixed-price airport & city rides",
    template: "%s | Tor Taxi Göteborg",
  },
  description:
    "Reserve your ride now. Fixed price to Landvetter and across Göteborg. Book taxi easily and pay the driver after the trip. Professional taxi service with transparent pricing.",
  keywords: [
    "taxi göteborg",
    "taxi landvetter",
    "airport transfer göteborg",
    "fixed price taxi",
    "book taxi online",
    "göteborg taxi service",
    "landvetter airport taxi",
    "taxi booking sweden",
    "billig taxi göteborg",
    "flygplatstransfer",
  ],
  authors: [{ name: "Tor Taxi", url: "https://tortaxi.se" }],
  creator: "Tor Taxi",
  publisher: "Tor Taxi",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "https://tortaxi.se",
    languages: {
      "sv-SE": "https://tortaxi.se",
      "en-US": "https://tortaxi.se/en",
    },
  },
  openGraph: {
    title: "Tor Taxi Göteborg | Fixed-price airport & city rides",
    description:
      "Reserve your ride now. Fixed price to Landvetter and across Göteborg. Book taxi easily and pay the driver after the trip.",
    url: "https://tortaxi.se",
    siteName: "Tor Taxi",
    locale: "sv_SE",
    type: "website",
    images: [
      {
        url: "/assets/logo.png",
        width: 1200,
        height: 630,
        alt: "Tor Taxi Göteborg - Professional Taxi Service",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tor Taxi Göteborg | Fixed-price airport & city rides",
    description:
      "Reserve your ride now. Fixed price to Landvetter and across Göteborg. Book taxi easily and pay the driver after the trip.",
    images: ["/assets/logo.png"],
  },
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
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sv" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Oswald:wght@200..700&family=Roboto:ital,wght@0,100..900;1,100..900&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-MNK92QXP');
            `,
          }}
        />
      </head>
      <body className={inter.className}>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-MNK92QXP"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
