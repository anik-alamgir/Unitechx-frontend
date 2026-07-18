import { SERVICES } from "@/constants/data";
import SectionHeading from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/ui/Stagger";
import Button from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export default function ServicesPreview() {
  return (
    <section className="py-24 bg-bg-secondary">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="What We Do"
          title="Services built around your product"
          description="From idea to scale, our team covers every layer of modern software development."
        />

        <StaggerGroup className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.slice(0, 6).map((service) => (
            <StaggerItem key={service.slug}>
              <div className="group h-full p-7 rounded-xl3 bg-white border border-border shadow-soft hover:shadow-soft-lg hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl2 bg-primary-50 flex items-center justify-center mb-5 group-hover:bg-primary transition-colors">
                  <service.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{service.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <div className="mt-12 text-center">
          <Button href="/services" variant="secondary">
            View All Services <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
