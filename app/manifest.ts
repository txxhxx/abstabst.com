import type { MetadataRoute } from "next";
import { en } from "@/dictionaries/en";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: en.meta.siteName,
    short_name: en.meta.siteName,
    description: en.meta.description,
    start_url: "/",
    display: "browser",
    background_color: "#f9fafb",
    theme_color: "#f9fafb",
    icons: [
      { src: "/favicon.ico", sizes: "any", type: "image/x-icon" },
      { src: "/en/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/en/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
