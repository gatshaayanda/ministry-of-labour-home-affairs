import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/", name: "Ministry of Labour and Home Affairs", short_name: "Ministry Services",
    description: "Public service information, citizen enquiries and service updates from Botswana's Ministry of Labour and Home Affairs.",
    start_url: "/", scope: "/", display: "standalone", background_color: "#f6f5f0", theme_color: "#12345b",
    orientation: "portrait-primary", lang: "en", categories: ["government", "utilities"], prefer_related_applications: false,
    icons: [\n      { src: "/ministry-icon.svg", sizes: "192x192", type: "image/svg+xml", purpose: "any" },\n      { src: "/ministry-icon.svg", sizes: "512x512", type: "image/svg+xml", purpose: "any maskable" }\n    ],
    shortcuts: [
      { name: "Browse services", short_name: "Services", description: "Explore Ministry services and public guidance", url: "/" },
      { name: "Citizen account", short_name: "Account", description: "Review your Ministry enquiries and updates", url: "/?view=account" }
    ]
  };
}
