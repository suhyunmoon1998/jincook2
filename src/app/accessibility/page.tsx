import type { Metadata } from "next";
import LocationContacts from "@/components/LocationContacts";

export const metadata: Metadata = {
  title: "Accessibility Statement | Jin Cook",
  description:
    "Jin Cook is working to make jincooks.com usable by everyone. Read about our accessibility goals, features, known limitations and how to contact us.",
  alternates: { canonical: "/accessibility" },
};

export default function AccessibilityPage() {
  return (
    <section className="py-24 px-6" style={{ backgroundColor: "var(--color-bg)" }}>
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold mb-10" style={{ color: "var(--color-text)", letterSpacing: "-0.02em" }}>
          Accessibility Statement
        </h1>
        <div className="space-y-8 text-base leading-relaxed" style={{ color: "var(--color-muted)" }}>
          <p>Last updated: December 10, 2026</p>
          <Section title="Our Commitment">
            Jin Cook is committed to making jincooks.com usable by as many people as possible, including people with disabilities. We are working toward the Web Content Accessibility Guidelines (WCAG) 2.1, Level AA, and we review the site regularly against that standard.
          </Section>
          <Section title="What We Have Done">
            <ul className="list-disc pl-5 space-y-1">
              <li>Every page can be used with a keyboard alone, with a visible focus outline and a &ldquo;Skip to main content&rdquo; link.</li>
              <li>Pages use headings, landmarks and labels so screen readers can navigate them, and images carry text alternatives.</li>
              <li>Text and controls are designed to meet WCAG AA color-contrast ratios.</li>
              <li>Menus and pop-ups can be closed with the Escape key.</li>
              <li>An Accessibility options panel on every page lets visitors adjust text size, contrast and spacing.</li>
              <li>Background videos are not loaded for visitors who have asked their device to reduce motion.</li>
              <li>The site works on phones, tablets and desktop screens and can be zoomed without losing content.</li>
            </ul>
          </Section>
          <Section title="Known Limitations">
            Ordering is handled by our partners Toast (pickup) and DoorDash (delivery). Their websites and apps are outside our control and may not meet the same standard. Some photos and the map and review links come from third-party services. If anything on our site is hard to use, please tell us and we will work on it, or help you place your order directly.
          </Section>
          <Section title="Status">
            We have tested the site with automated accessibility tools and manual keyboard checks and fixed the problems found. This statement describes our goals and our efforts; it is not a certification, and no website can promise to be perfect for everyone. We continue to improve the site as we find issues.
          </Section>
          <Section title="Contact Us">
            If you have trouble using this site, need information in another format, or want to report an accessibility problem, call us at{" "}
            <a href="tel:+18082084090" className="underline" style={{ color: "var(--color-text)" }}>(808) 208-4090</a>
            , or contact the location nearest you. We aim to respond within two business days.
            <LocationContacts />
          </Section>
        </div>
      </div>
    </section>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-2" style={{ color: "var(--color-text)" }}>{title}</h2>
      <div>{children}</div>
    </div>
  );
}
