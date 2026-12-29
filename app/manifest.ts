import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Aravind Jaimon | Lead Software Engineer",
    short_name: "Aravind Jaimon",
    description:
      "Aravind Jaimon, lead software engineer and first engineer at RaftLabs",
    start_url: "/",
    display: "standalone",
    background_color: "#EEF2F5",
    theme_color: "#EEF2F5",
    icons: [
      { src: "/icon", sizes: "32x32", type: "image/png" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
