import SectionHeading from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/ui/Stagger";
import Button from "@/components/ui/Button";
import ContactCTA from "@/components/sections/ContactCTA";
import { SERVICES } from "@/constants/data";
import { CheckCircle2, ArrowRight } from "lucide-react";

export const metadata = { title: "Services — UNITECH" };

export default function ServicesPage() {
  return (
    <>
      <section className="pt-40 pb-16 mesh-bg text-center">
        <div className="max-w-3xl mx-auto px-6">
          <span className="inline-block mb-4 px-4 py-1 rounded-full bg-primary-50 text-primary-600 text-xs font-semibold uppercase">Services</span>
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">
            Full-stack <span className="gradient-text">software services</span>
          </h1>
          <p className="mt-6 text-lg text-text-secondary leading-relaxed">
            Whatever stage your product is at, our team has a service built for it.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6">
          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICES.map((service) => (
              <StaggerItem key={service.slug}>
                <div id={service.slug} className="scroll-mt-28 h-full p-8 rounded-xl3 bg-white border border-border shadow-soft hover:shadow-soft-lg transition-all duration-300">
                  <div className="w-14 h-14 rounded-xl2 bg-primary-50 flex items-center justify-center mb-6">
                    <service.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed mb-5">{service.description}</p>

                  <p className="text-xs font-semibold uppercase tracking-wide text-text-secondary mb-2">Benefits</p>
                  <ul className="space-y-2 mb-5">
                    {service.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm text-text-secondary">
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" /> {b}
                      </li>
                    ))}
                  </ul>

                  <p className="text-xs font-semibold uppercase tracking-wide text-text-secondary mb-2">Our Process</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {service.process.map((p, i) => (
                      <span key={p} className="text-xs px-3 py-1.5 rounded-full bg-bg-secondary border border-border text-text-secondary">
                        {i + 1}. {p}
                      </span>
                    ))}
                  </div>

                  <Button href="/contact" variant="secondary" size="sm">
                    Discuss This Service <ArrowRight className="w-4 h-4" />
                  </Button>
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
