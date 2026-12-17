import {
  Building2,
  Compass,
  Blocks,
  Home,
  Landmark,
  Droplets,
  Trees,
  GraduationCap,
} from "lucide-react";
import type { ServiceItem } from "@/data/elisand";

export function ServiceIcon({
  name,
  className = "w-5 h-5",
}: {
  name: ServiceItem["icon"];
  className?: string;
}) {
  switch (name) {
    case "building":
      return <Building2 className={className} />;
    case "compass":
      return <Compass className={className} />;
    case "blocks":
      return <Blocks className={className} />;
    case "home":
      return <Home className={className} />;
    case "landmark":
      return <Landmark className={className} />;
    case "droplets":
      return <Droplets className={className} />;
    case "trees":
      return <Trees className={className} />;
    case "graduation":
      return <GraduationCap className={className} />;
  }
}
