"use client";

import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import Button from "@/components/ui/Button";
import FAQ from "@/components/sections/FAQ";
import { FAQS } from "@/constants/data";

export default function ContactPage() {
  return (
    <>
      <section className="pt-40 pb-16 mesh-bg text-center">
        <div className="max-w-3xl mx-auto px-6">
          <span className="inline-block mb-4 px-4 py-1 rounded-full bg-primary-50 text-primary-600 text-xs font-semibold uppercase">Contact</span>
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">
            Let&apos;s start a <span className="gradient-text">conversation</span>
          </h1>
          <p className="mt-6 text-lg text-text-secondary leading-relaxed">
            Tell us about your project — we typically respond within one business day.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-5 gap-10">
          <FadeIn className="md:col-span-3 p-8 rounded-xl4 bg-white border border-border shadow-soft">
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-4">
                <input required placeholder="Full Name" className="px-4 py-3 rounded-xl2 border border-border text-sm focus:outline-none focus:border-primary" />
                <input required type="email" placeholder="Email Address" className="px-4 py-3 rounded-xl2 border border-border text-sm focus:outline-none focus:border-primary" />
              </div>
              <input placeholder="Company Name" className="w-full px-4 py-3 rounded-xl2 border border-border text-sm focus:outline-none focus:border-primary" />
              <select className="w-full px-4 py-3 rounded-xl2 border border-border text-sm text-text-secondary focus:outline-none focus:border-primary">
                <option>Project Type</option>
                <option>Web Development</option>
                <option>Mobile App</option>
                <option>AI Solutions</option>
                <option>Other</option>
              </select>
              <textarea required placeholder="Tell us about your project" rows={5} className="w-full px-4 py-3 rounded-xl2 border border-border text-sm focus:outline-none focus:border-primary" />
              <Button type="submit" className="w-full justify-center">Send Message</Button>
            </form>
          </FadeIn>

          <div className="md:col-span-2 space-y-6">
            <FadeIn delay={0.1} className="p-6 rounded-xl3 bg-bg-secondary border border-border space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-sm font-semibold">Email</p>
                  <p className="text-xs text-text-secondary">hello@unitech.com</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-sm font-semibold">Phone</p>
                  <p className="text-xs text-text-secondary">+1 (555) 010-2030</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-sm font-semibold">Office</p>
                  <p className="text-xs text-text-secondary">San Francisco, CA</p>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.2} className="rounded-xl3 overflow-hidden border border-border aspect-video bg-bg-secondary flex items-center justify-center">
              <span className="text-xs text-text-secondary">Interactive map placeholder</span>
            </FadeIn>

            <FadeIn delay={0.3} className="p-6 rounded-xl3 bg-primary text-white flex items-center gap-4">
              <MessageCircle className="w-8 h-8" />
              <div>
                <p className="text-sm font-semibold">Need a quick answer?</p>
                <p className="text-xs text-white/80">Start a live chat with our team.</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <FAQ items={FAQS} title="Common Questions" />
    </>
  );
}
