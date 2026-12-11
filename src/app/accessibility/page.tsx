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
          <p>Last updated: December 11, 2026</p>
          <Section title="Our Commitment">
            Jin Cook is committed to making jincooks.com usable by as many people as possible, including people with disabilities. The pages of jincooks.com are designed and checked to meet the Web Content Accessibility Guidelines (WCAG) 2.1, Level AA, and we review the site regularly against that standard.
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
            Our menu, food photos and dish descriptions are provided by our ordering partners, Toast (pickup) and DoorDash (delivery), and orders are placed on their websites and apps. Those services are operated by third parties and are outside our control, so they may not meet the same standard. At some locations a Yelp waitlist link may also appear; Yelp is a third-party service and we cannot guarantee that it is fully accessible. If anything on our site or on those services is hard to use, please tell us and we will work on it, or help you place your order directly.
          </Section>
          <Section title="Status">
            We have tested the site with automated accessibility tools, manual keyboard checks and a screen-reader check (VoiceOver on Mac), and fixed the problems found. This statement describes our goals and our efforts; it is not a certification, and no website can promise to be perfect for everyone. We continue to improve the site as we find issues.
          </Section>
          <Section title="Recent Updates">
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>December 11, 2026:</strong> Added this list of updates and listed third-party limitations (Yelp waitlist).</li>
              <li><strong>December 10, 2026:</strong> Published this Accessibility Statement. Added pause buttons for background video and the photo slideshow, text descriptions for every content photo (including on our Korean, Chinese and Spanish pages), language tags for Korean text, Escape-key closing for menus and pop-ups, and larger, higher-contrast controls.</li>
            </ul>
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
