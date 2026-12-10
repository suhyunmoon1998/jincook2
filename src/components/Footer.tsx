import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-ink">
      <div className="mx-auto max-w-8xl px-6 md:px-10 lg:px-20 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="font-grotesk text-xs text-beige/65 text-center sm:text-left space-y-1">
          <p>© {new Date().getFullYear()} Jin Cook. All rights reserved.</p>
          <p>
            Jin Cook DTLA is operated by Hansik DTLT, Inc · Jin Cook Glendale is operated by P-Kura Concept, Inc ·
            Jin Cook Santa Monica is operated by GKF Restaurant, Inc
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-x-5 gap-y-2">
          <Link href="/order" className="font-grotesk text-xs text-beige/65 hover:text-beige transition-colors">
            Order
          </Link>
          <Link href="/contact" className="font-grotesk text-xs text-beige/65 hover:text-beige transition-colors">
            Locations
          </Link>
          <Link href="/ko" hrefLang="ko" lang="ko" className="font-grotesk text-xs text-beige/65 hover:text-beige transition-colors">
            한국어
          </Link>
          <Link href="/zh" hrefLang="zh-Hans" lang="zh-Hans" className="font-grotesk text-xs text-beige/65 hover:text-beige transition-colors">
            中文
          </Link>
          <Link href="/zh-tw" hrefLang="zh-Hant" lang="zh-Hant" className="font-grotesk text-xs text-beige/65 hover:text-beige transition-colors">
            繁體中文
          </Link>
          <Link href="/es" hrefLang="es" lang="es" className="font-grotesk text-xs text-beige/65 hover:text-beige transition-colors">
            Español
          </Link>
          <Link href="/privacy" className="font-grotesk text-xs text-beige/65 hover:text-beige transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms" className="font-grotesk text-xs text-beige/65 hover:text-beige transition-colors">
            Terms
          </Link>
          <Link href="/accessibility" className="font-grotesk text-xs text-beige/65 hover:text-beige transition-colors">
            Accessibility
          </Link>
        </div>
      </div>
    </footer>
  );
}
