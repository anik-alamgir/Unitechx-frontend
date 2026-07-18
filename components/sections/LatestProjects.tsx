import Image from "next/image";
import { PROJECTS } from "@/constants/data";
import SectionHeading from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/ui/Stagger";
import Button from "@/components/ui/Button";
import { ArrowUpRight } from "lucide-react";

export default function LatestProjects() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading eyebrow="Our Work" title="Latest projects" description="A selection of products we've helped bring to life." />

        <StaggerGroup className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((project) => (
            <StaggerItem key={project.title}>
              <a href={project.link} className="group block rounded-xl3 overflow-hidden border border-border bg-white shadow-soft hover:shadow-soft-lg transition-all duration-300">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <span className="text-xs font-semibold text-primary uppercase tracking-wide">{project.category}</span>
                  <h3 className="mt-2 text-xl font-semibold flex items-center gap-2">
                    {project.title}
                    <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h3>
                  <p className="mt-2 text-sm text-text-secondary">{project.description}</p>
                </div>
              </a>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <div className="mt-12 text-center">
          <Button href="/portfolio" variant="secondary">View Full Portfolio</Button>
        </div>
      </div>
    </section>
  );
}
