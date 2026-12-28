import Image from "next/image";
import Link from "next/link";
import { cityPages } from "@/lib/cities";
import { site } from "@/lib/site";

const container = "mx-auto w-full max-w-7xl px-5 sm:px-8";

export function AreasWeBuyView() {
  return (
    <>
      <section className="bg-canvas pt-28 pb-16 sm:pt-32 lg:pb-20">
        <div className={container}>
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-ink/50">Areas we buy</p>
          <h1 className="mt-4 max-w-4xl font-serif text-4xl font-light leading-[1.05] tracking-[0.02em] text-ink-deep md:text-6xl">
            Distressed and as-is properties anywhere in Arizona
          </h1>
          <p className="mt-6 font-serif text-3xl font-light italic tracking-[0.01em] text-ink-deep">
            We communicate and we close.
          </p>
          <div className="mt-6 max-w-3xl space-y-4 text-[16px] leading-relaxed text-ink/80">
            <p>
              Vivo Homes buys distressed, inherited, stale, hoarder, and as-is properties anywhere in
              the state of Arizona. Our core go-to markets are the East Valley and Phoenix metro, not
              only the streets around the Gilbert office.
            </p>
            <p>
              We are licensed Arizona agents, brokered by {site.broker}. We buy the projects ourselves,
              or we have buyers for the project. We currently are closing over 100 deals a month, and
              almost all of those are done through the relationships we have with other licensed agents.
            </p>
            <p>
              Average closing is 7 to 10 days. The buyer pays our compensation, not the seller. Each
              deal is different. Vivo Homes makes sure agents get paid and are taken care of, with
              terms in writing in the purchase contract.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <span className="inline-flex bg-white px-3 py-2 ring-1 ring-black/10">
              <Image
                src="/images/gentry-logo.png"
                alt="Gentry Real Estate"
                width={2048}
                height={561}
                className="h-8 w-auto"
              />
            </span>
            <p className="text-sm leading-snug">
              Brokered by {site.broker}
              <span className="mt-1 block text-ink/65">
                {site.licensee} · {site.licenseLabel}
              </span>
              <span className="mt-1 block text-ink/65">{site.addressFull}</span>
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20" aria-labelledby="valley-cities-heading">
        <div className={container}>
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-ink/50">Statewide coverage</p>
          <h2
            id="valley-cities-heading"
            className="mt-4 max-w-4xl font-serif text-4xl font-light leading-[1.05] tracking-[0.02em] text-ink-deep md:text-5xl"
          >
            Core Valley markets — and everywhere else in Arizona
          </h2>
          <p className="mt-4 max-w-3xl text-[16px] leading-relaxed text-ink/80">
            These five cities are our highest-volume local pages, but we buy across the entire state.
          </p>
          <ul className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {cityPages.map((city) => (
              <li key={city.slug} className="flex h-full flex-col border border-black/10 bg-canvas p-6">
                <h3 className="font-serif text-3xl font-light tracking-[0.02em] text-ink-deep">
                  {city.name}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink/75">{city.hubSummary}</p>
                <Link
                  href={city.path}
                  className="mt-auto inline-flex pt-5 text-[12px] font-medium uppercase tracking-[0.16em] text-ink underline decoration-black/25 underline-offset-4 hover:decoration-black/60"
                >
                  {city.name} cash home buyers
                </Link>
              </li>
            ))}
            <li className="flex h-full flex-col border border-black/10 bg-canvas p-6">
              <h3 className="font-serif text-3xl font-light tracking-[0.02em] text-ink-deep">
                Everywhere Else in Arizona
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink/75">
                Glendale, Tempe, Peoria, Surprise, Tucson, Flagstaff, Prescott, Queen Creek, and rural
                or Northern Arizona. If it&apos;s in Arizona, send it over — we buy statewide.
              </p>
              <Link
                href="/for-agents"
                className="mt-auto inline-flex pt-5 text-[12px] font-medium uppercase tracking-[0.16em] text-ink underline decoration-black/25 underline-offset-4 hover:decoration-black/60"
              >
                Send a deal anywhere in AZ
              </Link>
            </li>
          </ul>
          <div className="mt-12 max-w-3xl">
            <p className="text-[16px] leading-relaxed text-ink/80">
              Text or call Josh at{" "}
              <a href={site.telHref} className="underline decoration-black/30 underline-offset-4 hover:text-ink">
                {site.phoneDisplay}
              </a>{" "}
              or email{" "}
              <a href={site.emailHref} className="underline decoration-black/30 underline-offset-4 hover:text-ink">
                {site.email}
              </a>
              .
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-ink/75">
              Listing agents can also start on{" "}
              <Link href="/for-agents" className="underline decoration-black/30 underline-offset-4 hover:text-ink">
                For Agents
              </Link>
              .
            </p>
            <a
              href={site.smsHref}
              className="mt-8 inline-flex items-center justify-center border border-ink-deep bg-ink-deep px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-black"
            >
              Text Josh · {site.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
