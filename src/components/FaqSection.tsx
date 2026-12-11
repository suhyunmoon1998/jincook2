import { faqs } from "@/data/faq";
import { locations } from "@/data/locations";

export default function FaqSection() {
  const list = faqs();
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: list.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <>
      <section aria-labelledby="about-locations" className="mt-16 lg:mt-24">
        <h2 id="about-locations" className="font-brush text-[32px] lg:text-[44px] leading-[1.1]">About each location</h2>
        <div className="mt-6 grid gap-8 lg:grid-cols-3">
          {locations.map((l) => (
            <div key={l.id}>
              <h3 className="text-xl font-semibold">{l.fullName}</h3>
              <p className="mt-2 leading-relaxed">{l.about}</p>
            </div>
          ))}
        </div>
      </section>
      <section aria-labelledby="faq" className="mt-16 lg:mt-24">
        <h2 id="faq" className="font-brush text-[32px] lg:text-[44px] leading-[1.1]">Frequently asked questions</h2>
        <dl className="mt-6 grid gap-6 max-w-3xl">
          {list.map((f) => (
            <div key={f.q}>
              <dt className="text-lg font-semibold">{f.q}</dt>
              <dd className="mt-1 leading-relaxed">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
