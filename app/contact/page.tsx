import { Section } from "@/components/layout/section";
import { ContactSection } from "@/components/contact-section";

export default function ContactPage() {
  return (
    <main>
      <Section className="flex min-h-[60vh] items-center justify-center">
        <ContactSection />
      </Section>
    </main>
  );
}
