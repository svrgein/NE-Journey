import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "NE Journey — Roadmap Network Engineer",
    short_name: "NE Journey",
    description:
      "Belajar network engineer dari nol: 33 materi, quiz, 142 istilah, 18 video, dan roadmap 12 bulan.",
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#e9edf6",
    theme_color: "#059669",
    categories: ["education", "productivity"],
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
