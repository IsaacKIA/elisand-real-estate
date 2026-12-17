import Image from "next/image";
import { ProjectsGrid } from "@/components/ProjectsGrid";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects & Track Record",
  description:
    "Ongoing and completed construction, church, residential, and borehole/grounds projects by Elisand Real Estate Co. Ltd. in Cape Coast and the Central Region.",
};

export default function ProjectsPage() {
  return (
    <div className="bg-white">
      {/* Cinematic Photographic Hero */}
      <section className="relative bg-navy-950 text-white py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/church-project.jpg"
            alt="C.O.P Great Faith Assembly church building in Cape Coast"
            fill
            priority
            className="object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/88 to-navy-950/45" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-teal-100 font-semibold">
              Selected Track Record · Cape Coast & Central Region
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl font-medium tracking-tight leading-[1.05]">
              Proof matters more than promises.
            </h1>
            <div className="w-12 h-[2px] bg-crimson-500" />
            <p className="text-base sm:text-lg text-white/80 leading-relaxed">
              Select any project below to inspect its scope, location, and delivery
              highlights.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProjectsGrid />
        </div>
      </section>
    </div>
  );
}
