import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { locations } from "@/data/locations";
import { content, dishImages, gallery, galleryTitle, LANGS, type Lang } from "@/data/i18n";
import { SITE_NAME, SITE_URL } from "@/lib/site";

/** hreflang map shared by "/" and every localized page. */
export const LANGUAGE_ALTERNATES: Record<string, string> = {
  en: "/",
  ko: "/ko",
  "zh-Hans": "/zh",
  "zh-Hant": "/zh-tw",
  es: "/es",
  "x-default": "/",
};

export function localizedMetadata(lang: Lang): Metadata {
  const c = content[lang];
  return {
    title: c.title,
    description: c.description,
    keywords: c.keywords,
    alternates: { canonical: `/${lang}`, languages: LANGUAGE_ALTERNATES },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: c.ogLocale,
      url: `/${lang}`,
      title: c.title,
      description: c.description,
      images: [{ url: "/photos/food-5.jpg", width: 1200, height: 1200, alt: "Jin Cook" }],
    },
  };
}

export default function LocalizedLanding({ lang }: { lang: Lang }) {
  const c = content[lang];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/${lang}`,
    url: `${SITE_URL}/${lang}`,
    name: c.title,
    description: c.description,
    inLanguage: c.tag,
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
    about: locations.map((l) => ({ "@id": `${SITE_URL}/contact#${l.id}` })),
  };

  return (
    <div lang={c.tag} className="bg-background pt-28 pb-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="mx-auto max-w-4xl px-6">
        <nav aria-label="Language" className="mb-8 flex flex-wrap gap-4 text-sm">
          <Link href="/" hrefLang="en" lang="en" className="underline hover:opacity-70">{c.englishSite}</Link>
          {LANGS.map((l) =>
            l === lang ? (
              <span key={l} aria-current="page" className="font-semibold">{content[l].label}</span>
            ) : (
              <Link key={l} href={`/${l}`} hrefLang={content[l].tag} lang={content[l].tag} className="underline hover:opacity-70">
                {content[l].label}
              </Link>
            ),
          )}
        </nav>

        <h1 className="font-brush text-[40px] sm:text-[56px] leading-[1.1] text-ink">{c.h1}</h1>
        <p className="mt-6 max-w-[40rem] text-[17px] leading-[1.8] text-ink/80">{c.intro}</p>

        <h2 className="mt-14 text-2xl font-semibold text-ink">{c.dishesTitle}</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2">
          {c.dishes.map((d, i) => (
            <li key={d.name} className="rounded-lg border border-ink/15 p-4">
              {dishImages[lang][i] && (
                <div className="relative mb-3 aspect-[4/3] overflow-hidden rounded-md bg-ink/5">
                  <Image
                    src={dishImages[lang][i].src}
                    alt={dishImages[lang][i].alt}
                    fill
                    sizes="(min-width: 640px) 380px, 90vw"
                    className="object-cover"
                  />
                </div>
              )}
              <h3 className="text-lg font-semibold text-ink">
                {d.name}
                {d.ko && <>{" "}<span lang="ko" className="ml-2 text-base font-normal text-ink/60">{d.ko}</span></>}
              </h3>
              <p className="mt-1 text-ink/75">{d.desc}</p>
            </li>
          ))}
        </ul>

        <h2 className="mt-14 text-2xl font-semibold text-ink">{galleryTitle[lang]}</h2>
        <ul className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {gallery.map((g) => (
            <li key={g.src} className="relative aspect-square overflow-hidden rounded-md bg-ink/5">
              <Image src={g.src} alt={g.alt[lang]} fill sizes="(min-width: 640px) 280px, 45vw" className="object-cover" />
            </li>
          ))}
        </ul>

        <h2 className="mt-14 text-2xl font-semibold text-ink">{c.orderTitle}</h2>
        <p className="mt-3 text-ink/80">{c.orderText}</p>
        <div className="mt-5 space-y-6">
          {locations.map((l) => (
            <div key={l.id}>
              <p className="font-semibold text-ink">{l.fullName}</p>
              <div className="mt-2 flex flex-wrap gap-3">
                <a href={l.pickupUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">{c.pickup}</a>
                <a href={l.deliveryUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark">{c.delivery}</a>
              </div>
            </div>
          ))}
        </div>

        <h2 id="locations" className="mt-14 text-2xl font-semibold text-ink">{c.locationsTitle}</h2>
        <div className="mt-5 grid gap-6 md:grid-cols-3">
          {locations.map((l) => (
            <section key={l.id} aria-labelledby={`loc-${l.id}`}>
              <h3 id={`loc-${l.id}`} className="text-lg font-semibold text-ink">{l.fullName}</h3>
              <address className="mt-1 not-italic text-ink/80">{l.address}</address>
              <p className="mt-1">
                <a href={`tel:+1${l.phone.replace(/\D/g, "")}`} className="underline hover:opacity-70">{c.call}: {l.phone}</a>
              </p>
              <ul className="mt-2 text-sm text-ink/75">
                {l.hours.map((h) => (
                  <li key={h.label}>{c.hoursLabels[h.label] ?? h.label}: {h.time}</li>
                ))}
              </ul>
              <a href={l.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block underline hover:opacity-70">{c.directions}</a>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
