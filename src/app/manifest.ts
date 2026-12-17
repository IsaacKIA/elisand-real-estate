import type { MetadataRoute } from "next";
import { COMPANY } from "@/data/elisand";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${COMPANY.name} (${COMPANY.brand})`,
    short_name: "Elisand",
    description:
      "Construction, architectural design, cured block production, verified land & real estate, borehole drilling, landscaping, and equipment hire in Cape Coast, Ghana.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#06113c",
    icons: [
      {
        src: "/images/elisand-logo.jpg",
        sizes: "512x512",
        type: "image/jpeg",
      },
    ],
  };
}
