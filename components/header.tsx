"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";

const container = "mx-auto w-full max-w-7xl px-5 sm:px-8";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const heroPage = pathname === "/" || pathname === "/sell-my-house-fast-arizona";
  const solid = scrolled || open || !heroPage;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-white transition-colors duration-300 ${
        solid ? "bg-[#0B0B0B]" : "bg-gradient-to-b from-black/55 to-transparent"
      }`}
    >
      <div className={`${container} flex items-center justify-between gap-4 py-4`}>
        <Link href="/" className="shrink-0" aria-label="Vivo Homes home">
          <Image
            src="/images/vivo-logo.png"
            alt="Vivo Homes"
            width={824}
            height={801}
            priority
            className="h-11 w-auto sm:h-12"
          />
        </Link>

        <nav className="hidden items-center gap-4 xl:gap-6 lg:flex" aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.18em] text-white/85 transition hover:text-white xl:tracking-[0.22em]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3 sm:gap-4">
          <a
            href={site.telHref}
            className="hidden text-[12px] font-medium tracking-[0.14em] text-white lg:inline"
          >
            {site.phoneCompact}
          </a>
          <a
            href={site.smsHref}
            className="hidden border border-white px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-white hover:text-black sm:inline-flex"
          >
            Text Josh
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center border border-white/70 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span aria-hidden className="flex w-4 flex-col gap-1.5">
              <span className={`h-px w-full bg-white ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
              <span className={`h-px w-full bg-white ${open ? "opacity-0" : ""}`} />
              <span className={`h-px w-full bg-white ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-nav" className="border-t border-white/15 bg-[#0B0B0B] lg:hidden">
          <nav className={`${container} flex flex-col py-4`} aria-label="Mobile">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-white/10 py-3 text-[12px] font-medium uppercase tracking-[0.2em]"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={site.smsHref}
              className="mt-5 border border-white px-4 py-3 text-center text-[11px] font-semibold uppercase tracking-[0.18em]"
            >
              Text Josh on the team today
            </a>
            <a href={site.telHref} className="mt-4 text-sm tracking-[0.12em]">
              {site.phoneCompact}
            </a>
            <a href={site.emailHref} className="mt-3 text-sm">
              {site.email}
            </a>
            <p className="mt-5 text-[12px] leading-relaxed text-white/70">
              {site.licensee} · {site.licenseLabel}
              <br />
              Brokered by {site.broker}
              <br />
              {site.addressFull}
            </p>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
