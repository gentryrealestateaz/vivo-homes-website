import Image from "next/image";
import Link from "next/link";
import { TeamPhoto } from "@/components/team-photo";
import { cityPages, type CityPage } from "@/lib/cities";
import { site } from "@/lib/site";

const container = "mx-auto w-full max-w-7xl px-5 sm:px-8";

export function CityLandingView({ city }: { city: CityPage }) {
  const otherCities = cityPages.filter((item) => item.slug !== city.slug);

  return (
    <>
      <section className="bg-canvas pt-28 pb-20 sm:pt-32 lg:pb-28">
        <div className={`${container} grid items-start gap-12 lg:grid-cols-2`}>
          <TeamPhoto priority className="lg:sticky lg:top-28" />
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-ink/50">{city.eyebrow}</p>
            <h1 className="mt-4 font-serif text-4xl font-light leading-[1.05] tracking-[0.02em] text-ink-deep md:text-6xl">
              {city.headline}
            </h1>
            <p className="mt-6 font-serif text-3xl font-light italic tracking-[0.01em] text-ink-deep">{city.lede}</p>
            <div className="mt-6 space-y-4 text-[16px] leading-relaxed text-ink/80">
              {city.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p>
                Closings go through a licensed Arizona title company. Average closing is 7 to 10 days,
                and the buyer pays our compensation, not the seller. Each deal is different. Vivo Homes
                makes sure agents get paid and are taken care of, with terms in writing in the purchase
                contract.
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
                <a
                  href={site.emailHref}
                  className="mt-1 block text-ink underline decoration-black/25 underline-offset-4 hover:decoration-black/60"
                >
                  {site.email}
                </a>
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={site.smsHref}
                className="inline-flex items-center justify-center border border-ink-deep bg-ink-deep px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-black"
              >
                Text Josh · {site.phoneDisplay}
              </a>
              <a
                href={site.telHref}
                className="text-[13px] tracking-[0.04em] text-ink underline decoration-black/25 underline-offset-4 hover:decoration-black/60"
              >
                Text or call Josh at {site.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28" aria-labelledby="city-market-heading">
        <div className={container}>
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-ink/50">
            {city.name} housing stock
          </p>
          <h2
            id="city-market-heading"
            className="mt-4 max-w-3xl font-serif text-4xl font-light leading-[1.05] tracking-[0.02em] text-ink-deep md:text-5xl"
          >
            Neighborhoods, zip codes, and the files that stall in {city.name}
          </h2>
          <div className="mt-10 grid gap-10 lg:grid-cols-2">
            <div>
              <h3 className="font-serif text-2xl font-light tracking-[0.02em] text-ink-deep">
                Neighborhoods agents send from
              </h3>
              <ul className="mt-4 space-y-2 text-[16px] leading-relaxed text-ink/80">
                {city.neighborhoods.map((neighborhood) => (
                  <li key={neighborhood} className="border-l border-black/20 pl-4">
                    {neighborhood}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-serif text-2xl font-light tracking-[0.02em] text-ink-deep">
                {city.name} zip codes
              </h3>
              <p className="mt-4 text-[16px] leading-relaxed text-ink/80">{city.zips.join(" · ")}</p>
              <div className="mt-6 space-y-4 text-[16px] leading-relaxed text-ink/80">
                {city.housing.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-12">
            <h3 className="font-serif text-2xl font-light tracking-[0.02em] text-ink-deep">
              What listing agents send from {city.name}
            </h3>
            <ul className="mt-4 max-w-3xl space-y-3 text-[16px] leading-relaxed text-ink/80">
              {city.files.map((item) => (
                <li key={item} className="border-l border-black/20 pl-4">
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-3xl text-[16px] leading-relaxed text-ink/80">{city.projectNote}</p>
            <p className="mt-4 max-w-3xl text-[16px] leading-relaxed text-ink/80">
              Homeowners in {city.name} can send a house the same way, including inherited, vacant, or
              as-is properties. Agents and sellers both start with a text. The wider Arizona process is
              on{" "}
              <Link href="/for-agents" className="underline decoration-black/30 underline-offset-4 hover:text-ink">
                For Agents
              </Link>
              , and homeowners can also start on{" "}
              <Link
                href="/sell-my-house-fast-arizona"
                className="underline decoration-black/30 underline-offset-4 hover:text-ink"
              >
                Sell a House in Arizona
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="bg-canvas py-20 lg:py-28" aria-labelledby="city-qa-heading">
        <div className={container}>
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-ink/50">
            {city.name} Q&amp;A
          </p>
          <h2
            id="city-qa-heading"
            className="mt-4 max-w-3xl font-serif text-4xl font-light leading-[1.05] tracking-[0.02em] text-ink-deep md:text-5xl"
          >
            Questions {city.name} agents and sellers ask
          </h2>
          <ol className="mt-10 divide-y divide-black/10 border-y border-black/10">
            {city.faqs.map((faq, index) => (
              <li key={faq.question} className="grid gap-3 py-7 sm:grid-cols-[3.5rem_1fr] sm:gap-6">
                <p className="font-serif text-2xl font-light text-ink-deep/70">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <div>
                  <h3 className="max-w-4xl font-serif text-2xl font-light leading-[1.2] tracking-[0.02em] text-ink-deep md:text-3xl">
                    {faq.question}
                  </h3>
                  <p className="mt-3 max-w-3xl text-[16px] leading-relaxed text-ink/80">{faq.answer}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-10 max-w-3xl text-[15px] leading-relaxed text-ink/70">
            <Link href="/" className="underline decoration-black/30 underline-offset-4 hover:text-ink">
              Home
            </Link>
            <span className="text-ink/40"> · </span>
            <Link href="/for-agents" className="underline decoration-black/30 underline-offset-4 hover:text-ink">
              For Agents
            </Link>
            <span className="text-ink/40"> · </span>
            <Link href="/areas-we-buy" className="underline decoration-black/30 underline-offset-4 hover:text-ink">
              Areas We Buy
            </Link>
            {otherCities.map((item) => (
              <span key={item.slug}>
                <span className="text-ink/40"> · </span>
                <Link href={item.path} className="underline decoration-black/30 underline-offset-4 hover:text-ink">
                  {item.name}
                </Link>
              </span>
            ))}
          </p>
        </div>
      </section>
    </>
  );
}
