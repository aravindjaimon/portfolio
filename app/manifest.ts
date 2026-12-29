import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Aravind Jaimon | Senior Software Engineer",
    short_name: "Aravind Jaimon",
    description:
      "Full-stack TypeScript engineer and Engineering Lead at RaftLabs",
    start_url: "/",
    display: "standalone",
    background_color: "#faf9f3",
    theme_color: "#faf9f3",
    icons: [
      { src: "/icon", sizes: "32x32", type: "image/png" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
