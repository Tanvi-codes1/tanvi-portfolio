import { Section } from "@/components/layout/section";
import { ContactSection } from "@/components/contact-section";
import { AnimatedReveal } from "@/components/animated-reveal";

export default function ContactPage() {
  return (
    <main>
      <Section className="flex min-h-[60vh] items-center justify-center">
        <AnimatedReveal>
          <ContactSection />
        </AnimatedReveal>
      </Section>
    </main>
  );
}
