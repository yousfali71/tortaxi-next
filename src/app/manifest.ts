import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Tor Taxi Göteborg",
    short_name: "Tor Taxi",
    description:
      "Professional taxi service in Göteborg with fixed prices. Book airport transfers and city rides easily.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffc107",
    icons: [
      {
        src: "/assets/logo-mobile.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/assets/logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
