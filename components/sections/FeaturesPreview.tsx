import { FEATURES } from "@/constants/data";
import SectionHeading from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/ui/Stagger";
import Button from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export default function FeaturesPreview() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Why UNITECH"
          title="Everything a premium product needs"
          description="A complete feature set baked into every engagement, not sold as add-ons."
        />

        <StaggerGroup className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.slice(0, 8).map((feature) => (
            <StaggerItem key={feature.title}>
              <div className="relative h-full p-6 rounded-xl3 border border-border bg-white hover:-translate-y-1 hover:shadow-soft-lg transition-all duration-300 overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-primary-soft opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative">
                  <feature.icon className="w-7 h-7 text-primary mb-4" />
                  <h3 className="font-semibold mb-1.5">{feature.title}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed">{feature.description}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <div className="mt-12 text-center">
          <Button href="/features" variant="secondary">
            Explore All Features <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
