import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Dataplexor",
    short_name: "Dataplexor",
    description:
      "Production AI on data you can prove: data foundations, software and governed AI for the enterprise.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#2338ec",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
