import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/ui/FadeIn";
import { StaggerGroup, StaggerItem } from "@/components/ui/Stagger";
import ContactCTA from "@/components/sections/ContactCTA";
import { TEAM, TIMELINE, VALUES, WHY_CHOOSE_US, AWARDS } from "@/constants/data";
import { CheckCircle2, Award } from "lucide-react";

export const metadata = { title: "About — UNITECH" };

export default function AboutPage() {
  return (
    <>
      <section className="pt-40 pb-20 mesh-bg">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <FadeIn>
            <span className="inline-block mb-4 px-4 py-1 rounded-full bg-primary-50 text-primary-600 text-xs font-semibold uppercase">Our Story</span>
            <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">
              Building software that <span className="gradient-text">moves businesses forward</span>
            </h1>
            <p className="mt-6 text-lg text-text-secondary leading-relaxed">
              UNITECH started in 2018 as a small team obsessed with craftsmanship. Today, we&apos;re a
              full-stack studio trusted by startups and enterprises alike to design, build, and scale
              software that matters.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8">
          <FadeIn className="p-10 rounded-xl4 bg-bg-secondary border border-border">
            <h3 className="text-2xl font-semibold mb-3">Our Mission</h3>
            <p className="text-text-secondary leading-relaxed">
              To help ambitious companies turn bold ideas into reliable, beautifully crafted software products.
            </p>
          </FadeIn>
          <FadeIn delay={0.1} className="p-10 rounded-xl4 bg-bg-secondary border border-border">
            <h3 className="text-2xl font-semibold mb-3">Our Vision</h3>
            <p className="text-text-secondary leading-relaxed">
              A world where every team — regardless of size — has access to enterprise-grade engineering.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 bg-bg-secondary">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeading eyebrow="What Drives Us" title="Our Core Values" />
          <StaggerGroup className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v) => (
              <StaggerItem key={v.title}>
                <div className="p-6 rounded-xl3 bg-white border border-border h-full">
                  <h4 className="font-semibold mb-2">{v.title}</h4>
                  <p className="text-sm text-text-secondary leading-relaxed">{v.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeading eyebrow="Leadership" title="Meet the Team" />
          <StaggerGroup className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-6">
            {TEAM.map((member) => (
              <StaggerItem key={member.name}>
                <div className="text-center">
                  <div className="relative aspect-square rounded-xl3 overflow-hidden mb-4">
                    <Image src={member.image} alt={member.name} fill className="object-cover" />
                  </div>
                  <h4 className="font-semibold text-sm">{member.name}</h4>
                  <p className="text-xs text-text-secondary mt-1">{member.role}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="py-20 bg-bg-secondary">
        <div className="max-w-3xl mx-auto px-6">
          <SectionHeading eyebrow="Our Journey" title="Company Timeline" />
          <div className="mt-14 relative pl-8 border-l-2 border-border space-y-10">
            {TIMELINE.map((item, i) => (
              <FadeIn key={item.year} delay={i * 0.08} className="relative">
                <div className="absolute -left-[39px] top-1 w-4 h-4 rounded-full bg-primary border-4 border-white shadow-soft" />
                <span className="text-sm font-semibold text-primary">{item.year}</span>
                <h4 className="text-lg font-semibold mt-1">{item.title}</h4>
                <p className="text-sm text-text-secondary mt-1 leading-relaxed">{item.description}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <FadeIn>
            <h3 className="text-2xl font-semibold mb-6">Why Choose Us</h3>
            <ul className="space-y-4">
              {WHY_CHOOSE_US.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-text-secondary text-sm">{point}</span>
                </li>
              ))}
            </ul>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h3 className="text-2xl font-semibold mb-6">Awards & Achievements</h3>
            <div className="space-y-4">
              {AWARDS.map((award) => (
                <div key={award.title} className="flex items-center gap-4 p-4 rounded-xl2 border border-border">
                  <div className="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{award.title}</p>
                    <p className="text-xs text-text-secondary">{award.org}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
