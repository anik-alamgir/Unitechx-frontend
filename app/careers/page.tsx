"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/ui/Stagger";
import FadeIn from "@/components/ui/FadeIn";
import Button from "@/components/ui/Button";
import { JOB_OPENINGS, BENEFITS, HIRING_PROCESS } from "@/constants/data";
import { Sparkles, MapPin, Briefcase } from "lucide-react";

export default function CareersPage() {
  return (
    <>
      <section className="pt-40 pb-16 mesh-bg text-center">
        <div className="max-w-3xl mx-auto px-6">
          <span className="inline-block mb-4 px-4 py-1 rounded-full bg-primary-50 text-primary-600 text-xs font-semibold uppercase">Careers</span>
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">
            Build your career with <span className="gradient-text">UNITECH</span>
          </h1>
          <p className="mt-6 text-lg text-text-secondary leading-relaxed">
            We&apos;re a remote-first team of craftspeople who care deeply about the work we ship.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <FadeIn>
            <Sparkles className="w-8 h-8 text-primary mb-4" />
            <h2 className="text-2xl font-semibold mb-4">Our Culture</h2>
            <p className="text-text-secondary leading-relaxed">
              We believe great software comes from happy, trusted teams. We give people ownership,
              autonomy, and the resources to do their best work — wherever they are in the world.
            </p>
          </FadeIn>
          <StaggerGroup className="grid grid-cols-2 gap-4">
            {BENEFITS.map((b) => (
              <StaggerItem key={b}>
                <div className="p-5 rounded-xl2 bg-bg-secondary border border-border text-sm font-medium">{b}</div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="py-16 bg-bg-secondary">
        <div className="max-w-5xl mx-auto px-6">
          <SectionHeading eyebrow="Process" title="How We Hire" />
          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-6">
            {HIRING_PROCESS.map((step, i) => (
              <FadeIn key={step.step} delay={i * 0.08} className="text-center">
                <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center mx-auto font-semibold mb-3">{i + 1}</div>
                <h4 className="font-semibold text-sm">{step.step}</h4>
                <p className="text-xs text-text-secondary mt-1">{step.description}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <SectionHeading eyebrow="Join Us" title="Open Positions" />
          <StaggerGroup className="mt-12 space-y-4">
            {JOB_OPENINGS.map((job) => (
              <StaggerItem key={job.title}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-6 rounded-xl3 border border-border bg-white hover:shadow-soft transition-all duration-300 gap-4">
                  <div>
                    <h4 className="font-semibold">{job.title}</h4>
                    <div className="flex items-center gap-4 mt-2 text-xs text-text-secondary">
                      <span className="flex items-center gap-1"><Briefcase className="w-3.5 h-3.5" /> {job.department}</span>
                      <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {job.location}</span>
                      <span>{job.type}</span>
                    </div>
                  </div>
                  <Button href="#apply" variant="secondary" size="sm">Apply Now</Button>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section id="apply" className="py-20 bg-bg-secondary scroll-mt-24">
        <div className="max-w-xl mx-auto px-6">
          <SectionHeading eyebrow="Apply" title="Submit Your Application" />
          <FadeIn>
            <form className="mt-10 space-y-4" onSubmit={(e) => e.preventDefault()}>
              <input required placeholder="Full Name" className="w-full px-4 py-3 rounded-xl2 border border-border text-sm focus:outline-none focus:border-primary" />
              <input required type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-xl2 border border-border text-sm focus:outline-none focus:border-primary" />
              <input placeholder="Role you're applying for" className="w-full px-4 py-3 rounded-xl2 border border-border text-sm focus:outline-none focus:border-primary" />
              <input type="url" placeholder="Portfolio / LinkedIn URL" className="w-full px-4 py-3 rounded-xl2 border border-border text-sm focus:outline-none focus:border-primary" />
              <textarea placeholder="Tell us about yourself" rows={4} className="w-full px-4 py-3 rounded-xl2 border border-border text-sm focus:outline-none focus:border-primary" />
              <Button type="submit" className="w-full justify-center">Submit Application</Button>
            </form>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
