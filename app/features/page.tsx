import SectionHeading from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/ui/Stagger";
import ContactCTA from "@/components/sections/ContactCTA";
import { FEATURES } from "@/constants/data";
import { ArrowUpRight } from "lucide-react";

export const metadata = { title: "Features — UNITECH" };

export default function FeaturesPage() {
  return (
    <>
      <section className="pt-40 pb-16 mesh-bg text-center">
        <div className="max-w-3xl mx-auto px-6">
          <span className="inline-block mb-4 px-4 py-1 rounded-full bg-primary-50 text-primary-600 text-xs font-semibold uppercase">Features</span>
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">
            Every feature your <span className="gradient-text">product needs</span>
          </h1>
          <p className="mt-6 text-lg text-text-secondary leading-relaxed">
            A complete capability set built into every UNITECH engagement.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6">
          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((feature) => (
              <StaggerItem key={feature.title}>
                <div className="group relative p-7 rounded-xl3 border border-border bg-white overflow-hidden hover:-translate-y-1 hover:shadow-soft-lg transition-all duration-300">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-primary scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
                  <feature.icon className="w-7 h-7 text-primary mb-4" />
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed mb-4">{feature.description}</p>
                  <button className="text-xs font-semibold text-primary inline-flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn More <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
