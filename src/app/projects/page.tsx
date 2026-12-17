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
      <section className="bg-surface border-b border-slate-900/10 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-[11px] uppercase tracking-[0.22em] text-crimson-600 font-semibold mb-4">
              Selected Track Record
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-navy-950 tracking-tight leading-[1.06]">
              Proof matters more than promises.
            </h1>
            <p className="text-slate-600 mt-5 text-base sm:text-lg leading-relaxed max-w-2xl">
              Every project represents a family, congregation, or organisation that
              trusted us with their budget. Select any build below to inspect its scope
              and delivery details.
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
