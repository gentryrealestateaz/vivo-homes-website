import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { TeamPhoto } from "@/components/team-photo";
import { agentFaqPoints, agentFaqs, site } from "@/lib/site";

const container = "mx-auto w-full max-w-7xl px-5 sm:px-8";

const heroPoints = [
  {
    lead: "We buy anything:",
    rest: " multi-million-dollar luxury homes, cheap condos, and everything in between (distressed MLS, off-market pocket deals, and vacant land).",
  },
  {
    lead: "Written cash offer within a few hours.",
    rest: "",
  },
  {
    lead: "Average closing is 7 to 10 days",
    rest: ", or on the seller's chosen date through a licensed AZ title company.",
  },
  {
    lead: "The buyer pays our compensation",
    rest: " — not the seller. Each deal is different, and we make sure listing agents get paid and are taken care of, with terms in writing.",
  },
  {
    lead: "We communicate and we close",
    rest: " — licensed Arizona team under Gentry Real Estate backed by a 20-year Arizona track record.",
  },
] as const;

const processSteps = [
  {
    index: "01",
    title: "Send the address and condition",
    body: "Text Josh the MLS listing or pocket deal, plus photos and a short note on condition. We buy anything — multi-million-dollar luxury properties, cheap condos, and everything in between.",
  },
  {
    index: "02",
    title: "Written cash offer within a few hours",
    body: "Vivo Homes replies with a written as-is cash offer within a few hours. Each deal is different and structured around the property. Terms that affect the agent are put in writing in the purchase contract.",
  },
  {
    index: "03",
    title: "Average closing is 7 to 10 days",
    body: "The seller and listing agent review the offer. Average closing is 7 to 10 days, or on the date the seller and agent choose.",
  },
  {
    index: "04",
    title: "Close at a licensed title company",
    body: "The file closes through a licensed Arizona title company. The buyer pays our compensation, not the seller. Vivo Homes makes sure agents get paid and are taken care of.",
  },
] as const;

const listingTypes = [
  "Multi-million-dollar luxury homes",
  "Cheap condos",
  "As-is houses that need work",
  "Probate and inherited properties",
  "Pre-foreclosure files",
  "Tenant-occupied homes",
  "Fire or water damage",
  "Code violations",
  "Failed financing or inspections",
  "Stale MLS listings",
  "Pocket and off-market deals",
  "Vacant land",
] as const;

const serviceAreas = [
  "Gilbert",
  "Phoenix",
  "Scottsdale",
  "Mesa",
  "Chandler",
  "Tempe",
  "East Valley",
  "West Valley",
  "Tucson",
] as const;

const comparisonRows = [
  {
    factor: "Scope",
    cash: "We buy anything — multi-million-dollar luxury properties, cheap condos, and everything in between",
    mls: "Retail listings aimed at financed buyers",
  },
  {
    factor: "Repairs",
    cash: "Bought as-is",
    mls: "Often requested after inspection",
  },
  {
    factor: "Showings",
    cash: "None",
    mls: "Multiple showings and open houses",
  },
  {
    factor: "Financing risk",
    cash: "Cash purchase",
    mls: "Buyer financing can fall through",
  },
  {
    factor: "Offer speed",
    cash: "Written cash offer within a few hours",
    mls: "Days or weeks of showings before an offer",
  },
  {
    factor: "Closing",
    cash: "Average closing is 7 to 10 days, or on the seller's chosen date",
    mls: "Typically weeks to months to list, escrow, and fund a loan",
  },
  {
    factor: "Agent involvement",
    cash: "Vivo Homes works directly with the listing agent",
    mls: "Listing agent represents the seller",
  },
  {
    factor: "Price",
    cash: "Typically below full retail in exchange for speed and certainty",
    mls: "Market price",
  },
  {
    factor: "Compensation",
    cash: "The buyer pays our compensation, not the seller",
    mls: "Listing costs and seller closing costs vary",
  },
] as const;

const timelineRows = [
  { step: "1", happens: "Agent sends address, condition, and photos", timing: "When the file is ready" },
  { step: "2", happens: "Vivo Homes sends a written cash offer", timing: "Within a few hours" },
  { step: "3", happens: "Agent and seller review; terms in writing", timing: "Seller's choice" },
  { step: "4", happens: "Close at a licensed Arizona title company", timing: "Average closing is 7 to 10 days" },
] as const;

function Label({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`text-[11px] font-medium uppercase tracking-[0.24em] ${light ? "text-white/70" : "text-ink/50"}`}>
      {children}
    </p>
  );
}

export function ForAgentsView() {
  return (
    <>
      <section className="relative min-h-svh bg-ink-deep text-white">
        <Image
          src="/images/az-market-aerial.jpg"
          alt="Aerial view of an Arizona residential community with lakes and desert mountains"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/75" />
        <div className="relative mx-auto flex min-h-svh max-w-4xl flex-col items-center justify-center px-5 pb-12 pt-28 text-center sm:px-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-white/80">
            For Arizona listing agents
          </p>
          <h1 className="mt-5 max-w-3xl font-serif text-[2.15rem] font-light leading-[1.05] tracking-[0.015em] text-balance sm:text-5xl lg:text-[3.6rem]">
            Cash offers for Arizona listing agents
          </h1>
          <p className="mt-6 max-w-2xl font-serif text-xl font-light italic leading-snug tracking-[0.01em] text-white sm:text-2xl">
            We are an agent&apos;s most reliable buyer — and if we&apos;re not the buyer, we have a buyer for it.
          </p>
          <ul className="mt-8 w-full max-w-2xl space-y-3 text-left">
            {heroPoints.map((point) => (
              <li
                key={point.lead}
                className="border-l border-white/40 pl-4 text-[15px] font-light leading-relaxed text-white/90 sm:text-base"
              >
                <span className="font-medium text-white">{point.lead}</span>
                {point.rest}
              </li>
            ))}
          </ul>
          <a
            href={site.smsHref}
            className="mt-9 inline-flex items-center justify-center border border-white bg-white px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-black transition hover:bg-white/90"
          >
            Text Josh · {site.phoneDisplay}
          </a>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className={container}>
          <Label>How agents work with Vivo Homes</Label>
          <h2 className="mt-4 max-w-3xl font-serif text-4xl font-light leading-[1.05] tracking-[0.02em] text-ink-deep md:text-6xl">
            How the agent cash-offer process works
          </h2>
          <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-ink/80">
            Listing agents across Arizona can send a distressed MLS listing or a pocket deal. Vivo
            Homes works with the listing agent. Each deal is different. Terms are put in writing in
            the purchase contract.
          </p>
          <ol className="mt-14 grid gap-10 md:grid-cols-2">
            {processSteps.map((step) => (
              <li key={step.index} className="border-t border-black/15 pt-6">
                <p className="font-serif text-4xl font-light text-ink-deep">{step.index}</p>
                <h3 className="mt-3 font-serif text-3xl font-light tracking-[0.02em]">{step.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink/75">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-canvas py-20 lg:py-28">
        <div className={container}>
          <Label>Listings we buy</Label>
          <h2 className="mt-4 max-w-3xl font-serif text-4xl font-light leading-[1.05] tracking-[0.02em] text-ink-deep md:text-6xl">
            We buy anything
          </h2>
          <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-ink/80">
            We buy anything — multi-million-dollar luxury properties, cheap condos, and everything in
            between. That includes distressed MLS listings, off-market pocket deals, and vacant land.
          </p>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {listingTypes.map((item) => (
              <li key={item} className="border border-black/10 bg-white px-5 py-4 text-[15px] leading-relaxed text-ink/80">
                {item}
              </li>
            ))}
          </ul>
          <h2 className="mt-16 max-w-3xl font-serif text-4xl font-light leading-[1.05] tracking-[0.02em] text-ink-deep md:text-5xl">
            Pocket listings and off-market deals for agents
          </h2>
          <p className="mt-5 max-w-3xl text-[16px] leading-relaxed text-ink/80">
            Agents can share pocket listings privately with Josh Stokes and get a written cash offer
            within a few hours without putting the property on the MLS. That includes off-market
            houses across Arizona, plus vacant land. The listing agent stays on the file.
          </p>
          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
            {serviceAreas.map((area) => (
              <span key={area} className="text-[12px] uppercase tracking-[0.16em] text-ink/70">
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className={container}>
          <Label>Compare the path</Label>
          <h2 className="mt-4 max-w-3xl font-serif text-4xl font-light leading-[1.05] tracking-[0.02em] text-ink-deep md:text-6xl">
            Cash offer from Vivo Homes vs. a traditional MLS listing
          </h2>
          <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-ink/80">
            A cash offer is a different path from a full retail listing. The table below is the
            comparison agents can walk through with a seller.
          </p>
          <div className="mt-10">
            <table className="w-full border-collapse text-left text-[13px] leading-relaxed sm:text-[15px]">
              <caption className="mb-4 max-w-full text-left text-[12px] font-medium uppercase tracking-[0.16em] text-ink/50">
                Cash offer from Vivo Homes compared with a traditional MLS listing
              </caption>
              <thead>
                <tr className="border-b border-black/15">
                  <th scope="col" className="w-[22%] py-3 pr-3 font-medium text-ink-deep sm:pr-4">
                    Factor
                  </th>
                  <th scope="col" className="py-3 pr-3 font-medium text-ink-deep sm:pr-4">
                    Vivo Homes cash offer
                  </th>
                  <th scope="col" className="py-3 font-medium text-ink-deep">
                    Traditional MLS listing
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.factor} className="border-b border-black/10 align-top">
                    <th scope="row" className="py-4 pr-3 font-medium text-ink-deep sm:pr-4">
                      {row.factor}
                    </th>
                    <td className="py-4 pr-3 text-ink/80 sm:pr-4">{row.cash}</td>
                    <td className="py-4 text-ink/80">{row.mls}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="mt-16 max-w-3xl font-serif text-4xl font-light leading-[1.05] tracking-[0.02em] text-ink-deep md:text-5xl">
            Typical timeline with Vivo Homes for agents
          </h2>
          <div className="mt-10">
            <table className="w-full border-collapse text-left text-[13px] leading-relaxed sm:text-[15px]">
              <caption className="mb-4 max-w-full text-left text-[12px] font-medium uppercase tracking-[0.16em] text-ink/50">
                Typical agent timeline from first text to closing
              </caption>
              <thead>
                <tr className="border-b border-black/15">
                  <th scope="col" className="py-3 pr-4 font-medium text-ink-deep">
                    Step
                  </th>
                  <th scope="col" className="py-3 pr-4 font-medium text-ink-deep">
                    What happens
                  </th>
                  <th scope="col" className="py-3 font-medium text-ink-deep">
                    Typical timing
                  </th>
                </tr>
              </thead>
              <tbody>
                {timelineRows.map((row) => (
                  <tr key={row.step} className="border-b border-black/10 align-top">
                    <th scope="row" className="py-4 pr-4 font-medium text-ink-deep">
                      {row.step}
                    </th>
                    <td className="py-4 pr-4 text-ink/80">{row.happens}</td>
                    <td className="py-4 text-ink/80">{row.timing}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-canvas py-20 lg:py-28">
        <div className={`${container} grid items-start gap-12 lg:grid-cols-2`}>
          <TeamPhoto className="lg:sticky lg:top-28" />
          <div>
            <Label>Proof</Label>
            <h2 className="mt-4 font-serif text-4xl font-light leading-[1.05] tracking-[0.02em] text-ink-deep md:text-6xl">
              A licensed Gilbert team agents can put on a file
            </h2>
            <p className="mt-6 font-serif text-3xl font-light italic tracking-[0.01em] text-ink-deep">
              We communicate and we close.
            </p>
            <div className="mt-6 space-y-4 text-[16px] leading-relaxed text-ink/80">
              <p>
                We are an agent&apos;s most reliable buyer — and if we&apos;re not the buyer, we have a buyer
                for it. Vivo Homes is backed by a 20-year Arizona track record under Spencer Caldwell.
                Josh Stokes is a licensed Arizona Real Estate Salesperson, {site.licenseLabel},
                brokered by {site.broker}.
              </p>
              <p>
                The office is {site.addressFull}. Closings go through a licensed Arizona title
                company. Average closing is 7 to 10 days, and the buyer pays our compensation, not
                the seller.
              </p>
              <p>
                Each deal is different. Vivo Homes makes sure agents get paid and are taken care of,
                with terms in writing in the purchase contract. Proof of funds and underwriting
                support are available on the file.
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
            <p className="mt-8 text-[15px] leading-relaxed text-ink/75">
              Recent 2026 Arizona project work is on the{" "}
              <Link href="/#projects" className="underline decoration-black/30 underline-offset-4 hover:text-ink">
                Current Projects
              </Link>{" "}
              section of the homepage. Homeowners can also start on{" "}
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

      <section className="bg-white py-20 lg:py-28" aria-labelledby="agent-qa-heading">
        <div className={container}>
          <Label>Agent Q&amp;A</Label>
          <h2 id="agent-qa-heading" className="mt-4 max-w-3xl font-serif text-4xl font-light leading-[1.05] tracking-[0.02em] text-ink-deep md:text-5xl">
            Questions listing agents ask
          </h2>
          <ol className="mt-10 divide-y divide-black/10 border-y border-black/10">
            {agentFaqs.map((faq, index) => (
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
          <ul className="mt-10 max-w-3xl space-y-3">
            {agentFaqPoints.map((item) => (
              <li
                key={item.question}
                className="border-l border-black/20 pl-4 text-[16px] leading-relaxed text-ink/80"
              >
                <span className="font-medium text-ink-deep">{item.question}</span> {item.answer}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-ink-deep py-24 text-white lg:py-36">
        <Image
          src="/images/arizona-sunset-hero.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/72" />
        <div className={`${container} relative flex flex-col items-center text-center`}>
          <Label light>Get in touch</Label>
          <h2 className="mt-4 max-w-3xl font-serif text-4xl font-light leading-[1.05] tracking-[0.02em] md:text-6xl">
            Text Josh
          </h2>
          <p className="mt-5 max-w-xl text-lg font-light leading-relaxed text-white/85">
            Send the listing address and condition. Text gets the fastest response.
          </p>
          <a
            href={site.smsHref}
            className="mt-8 inline-flex border border-white bg-white px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-black transition hover:bg-white/90"
          >
            Text Josh · {site.phoneDisplay}
          </a>
          <p className="mt-6 flex max-w-3xl flex-col items-center gap-2 text-[14px] tracking-[0.04em] text-white/90 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-3">
            <a href={site.telHref} className="border-b border-white/50 pb-0.5">
              {site.phoneDisplay}
            </a>
            <span className="hidden text-white/40 sm:inline" aria-hidden>
              ·
            </span>
            <a href={site.emailHref} className="border-b border-white/50 pb-0.5">
              {site.email}
            </a>
            <span className="hidden text-white/40 sm:inline" aria-hidden>
              ·
            </span>
            <a href={site.mapsHref} target="_blank" rel="noreferrer" className="border-b border-white/50 pb-0.5">
              {site.addressFull}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
