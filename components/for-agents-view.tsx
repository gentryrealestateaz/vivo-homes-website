import Image from "next/image";
import Link from "next/link";
import { TeamPhoto } from "@/components/team-photo";
import { cityPages } from "@/lib/cities";
import { agentFaqPoints, agentFaqs, site } from "@/lib/site";

const container = "mx-auto w-full max-w-7xl px-5 sm:px-8";

export function ForAgentsView() {
  return (
    <>
      <section className="bg-canvas pt-28 pb-20 sm:pt-32 lg:pb-28">
        <div className={`${container} grid items-start gap-12 lg:grid-cols-2`}>
          <TeamPhoto priority className="lg:sticky lg:top-28" />
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-ink/50">Proof</p>
            <h1 className="mt-4 font-serif text-4xl font-light leading-[1.05] tracking-[0.02em] text-ink-deep md:text-6xl">
              A licensed Gilbert team agents can put on a file
            </h1>
            <p className="mt-6 font-serif text-3xl font-light italic tracking-[0.01em] text-ink-deep">
              We communicate and we close.
            </p>
            <div className="mt-6 space-y-4 text-[16px] leading-relaxed text-ink/80">
              <p>
                We are an agent&apos;s most reliable buyer — and if we&apos;re not the buyer, we have a buyer
                for it. Vivo Homes is backed by a 20-year Arizona track record under Spencer Caldwell.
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
            <a
              href={site.smsHref}
              className="mt-8 inline-flex items-center justify-center border border-ink-deep bg-ink-deep px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-black"
            >
              Text Josh · {site.phoneDisplay}
            </a>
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
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-ink/50">Agent Q&amp;A</p>
          <h2
            id="agent-qa-heading"
            className="mt-4 max-w-3xl font-serif text-4xl font-light leading-[1.05] tracking-[0.02em] text-ink-deep md:text-5xl"
          >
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
          <p className="mt-10 max-w-3xl text-[13px] leading-relaxed text-ink/55">
            {cityPages.map((city, index) => (
              <span key={city.slug}>
                {index > 0 ? <span className="text-ink/35"> · </span> : null}
                <Link
                  href={city.path}
                  className="underline decoration-black/20 underline-offset-4 hover:text-ink hover:decoration-black/50"
                >
                  {city.name}
                </Link>
              </span>
            ))}
          </p>
        </div>
      </section>
    </>
  );
}
