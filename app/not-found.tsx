import Link from "next/link";
import { site } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="bg-canvas pt-28">
      <div className="mx-auto max-w-3xl px-5 py-24 sm:px-8">
        <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-ink/50">404</p>
        <h1 className="mt-4 font-serif text-5xl font-light tracking-[0.02em] text-ink-deep md:text-7xl">
          That page is not here.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/80">
          Text Josh on the team today, or return to the work.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a
            href={site.smsHref}
            className="inline-flex items-center justify-center border border-black bg-black px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white"
          >
            Text Josh on the team today
          </a>
          <Link
            href="/"
            className="inline-flex items-center justify-center border border-black px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-black"
          >
            Vivo Homes
          </Link>
        </div>
        <p className="mt-6 text-sm tracking-[0.08em] text-ink">{site.phoneCompact}</p>
        <p className="mt-8 text-sm leading-relaxed text-ink/65">
          {site.licensee} · {site.licenseLabel} · Brokered by {site.broker} · {site.addressFull}
        </p>
      </div>
    </section>
  );
}
