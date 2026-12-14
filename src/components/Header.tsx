import Image from "next/image";
import { basePath } from "@/lib/base-path";

const navLinks = [
  { label: "Teams & draw", href: "#draw" },
  { label: "Sports", href: "#sports" },
  { label: "Gallery", href: "#gallery" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--hairline)] bg-[var(--ink)]/95 backdrop-blur">
      <div className="mx-auto flex items-center justify-between gap-3 px-6 py-4 sm:gap-6 md:grid md:grid-cols-[1fr_auto_1fr] lg:px-10">
        <a
          href="#top"
          title="Back to top"
          className="flex min-w-0 items-center gap-3 text-sm font-semibold uppercase tracking-[0.1em] text-cream transition-colors duration-200 hover:text-terracotta sm:shrink-0 sm:tracking-[0.18em] md:tracking-[0.1em] xl:tracking-[0.18em]"
        >
          <Image
            src={`${basePath}/brand/iart-logo.svg`}
            alt="International Ahmadiyya Racquetball Tournament logo"
            width={48}
            height={48}
            priority
            className="h-9 w-9 shrink-0 sm:h-12 sm:w-12"
          />
          <span className="text-[10px] leading-tight sm:text-sm md:text-xs xl:text-sm">
            International Ahmadiyya
            <br />
            Racketball Tournament 2026
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex lg:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              title={link.label}
              className="text-sm text-muted transition-colors duration-200 hover:text-cream"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 md:justify-self-end">
          <a
            href="#register"
            className="hidden cursor-pointer rounded-full bg-terracotta px-5 py-2.5 text-sm font-medium text-cream transition-colors duration-200 hover:bg-terracotta-dark sm:inline-block"
          >
            Register now
          </a>
        </div>
      </div>
    </header>
  );
}
