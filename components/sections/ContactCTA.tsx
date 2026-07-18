import FadeIn from "@/components/ui/FadeIn";
import Button from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export default function ContactCTA() {
  return (
    <section className="py-24">
      <div className="max-w-5xl mx-auto px-6">
        <FadeIn>
          <div className="relative rounded-xl4 overflow-hidden bg-gradient-primary p-12 md:p-20 text-center">
            <div className="absolute inset-0 bg-text-primary/10" />
            <div className="relative">
              <h2 className="text-3xl md:text-5xl font-semibold text-white tracking-tight max-w-2xl mx-auto">
                Let&apos;s build something exceptional together
              </h2>
              <p className="mt-4 text-white/80 max-w-xl mx-auto">
                Tell us about your project and we&apos;ll get back to you within one business day.
              </p>
              <div className="mt-8">
                <Button href="/contact" variant="secondary" size="lg">
                  Get In Touch <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
