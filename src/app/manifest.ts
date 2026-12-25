import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Prabhat Kanti Pandit — Portfolio",
    short_name: "Prabhat",
    description:
      "Senior Associate (Assistant Manager) at PwC India | Full-Stack, Mobile & AI Engineer (7+ Years).",
    start_url: "/",
    display: "standalone",
    background_color: "#060913",
    theme_color: "#4f46e5",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
