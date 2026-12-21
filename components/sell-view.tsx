import Image from "next/image";
import Link from "next/link";
import { DealForm } from "@/components/forms";
import { TeamPhoto } from "@/components/team-photo";
import { faqs, markets, site, steps } from "@/lib/site";

const container = "mx-auto w-full max-w-7xl px-5 sm:px-8";

export function SellView({
  submitted,
  reference,
}: {
  submitted?: string;
  reference?: string;
}) {
  return (
    <>
      <section className="relative min-h-svh bg-ink-deep text-white">
        <Image
          src="/images/arizona-sunset-hero.jpg"
          alt="Saguaro cacti at sunset in the Arizona desert"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_42%]"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/25 to-black/75" />
        <div className="relative mx-auto flex min-h-svh max-w-5xl flex-col items-center justify-center px-5 pb-10 pt-28 text-center sm:px-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-white/80">
            Gilbert · Phoenix · Arizona
          </p>
          <h1 className="mt-5 max-w-4xl font-serif text-[2.5rem] font-light leading-[1.02] tracking-[0.015em] text-balance sm:text-6xl lg:text-[4.2rem]">
            A property in Gilbert, Phoenix, or anywhere in Arizona.
          </h1>
          <p className="mt-5 max-w-2xl text-base font-light leading-relaxed text-white/85 sm:text-xl">
            We either are the buyer, or we have the buyer. Homeowners and agents can both send the
            address.
          </p>
          <div className="mt-8 flex w-full max-w-xl flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row">
            <a
              href={site.smsHref}
              className="inline-flex items-center justify-center border border-white bg-white px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-black"
            >
              Text Josh on the team today
            </a>
            <a
              href="#cash-offer"
              className="inline-flex items-center justify-center border border-white px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-white hover:text-black"
            >
              Contact the Team
            </a>
          </div>
          <p className="mt-4 text-[13px] tracking-[0.12em]">
            <a href={site.telHref} className="border-b border-white/70 pb-0.5">
              {site.phoneCompact}
            </a>
            <span className="text-white/65"> · Call if you prefer</span>
          </p>
          <div className="mt-8 flex flex-col items-center gap-2.5">
            <span className="inline-flex bg-white px-2.5 py-1.5">
              <Image
                src="/images/gentry-logo.png"
                alt="Gentry Real Estate"
                width={2048}
                height={561}
                className="h-6 w-auto sm:h-7"
              />
            </span>
            <p className="text-[11px] uppercase tracking-[0.22em] text-white/85">
              Brokered by {site.broker}
            </p>
            <p className="text-[13px] tracking-[0.04em]">
              {site.licensee}
              <span className="text-white/40"> · </span>
              {site.licenseLabel}
            </p>
            <p className="text-[13px] text-white/75">{site.addressFull}</p>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className={container}>
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-ink/50">How it works</p>
          <h2 className="mt-4 max-w-3xl font-serif text-4xl font-light tracking-[0.02em] text-ink-deep md:text-6xl">
            An offer, then you decide.
          </h2>
          <ol className="mt-14 grid gap-10 md:grid-cols-3">
            {steps.map((step) => (
              <li key={step.index} className="border-t border-black/15 pt-6">
                <p className="font-serif text-4xl font-light text-ink-deep">{step.index}</p>
                <h3 className="mt-3 font-serif text-3xl font-light tracking-[0.02em]">{step.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink/75">{step.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-14 grid items-center gap-10 border border-black/10 bg-canvas p-6 lg:grid-cols-[minmax(0,460px)_1fr] lg:p-8">
            <TeamPhoto />
            <div>
              <h3 className="font-serif text-3xl font-light tracking-[0.02em]">Listing agents</h3>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink/75">
                Send the pocket or the MLS listing. Commission is confirmed in writing before the
                property is committed. Proof of funds, underwriting, and in-person walks are part of
                the file.
              </p>
              <Link
                href="/for-agents"
                className="mt-5 inline-flex text-[12px] font-medium uppercase tracking-[0.16em]"
              >
                How agents work with Vivo Homes
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-canvas py-20 lg:py-28">
        <div className={container}>
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-ink/50">Cities</p>
          <h2 className="mt-4 max-w-3xl font-serif text-4xl font-light tracking-[0.02em] text-ink-deep md:text-6xl">
            Gilbert, the East Valley, Phoenix, and the rest of Arizona.
          </h2>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {markets.map((market) => (
              <article id={market.id} key={market.id} className="scroll-mt-28 border border-black/10 bg-white p-6">
                <h3 className="font-serif text-3xl font-light tracking-[0.02em]">{market.name}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink/75">{market.body}</p>
              </article>
            ))}
          </div>
          <p className="mt-8 max-w-3xl text-[15px] leading-relaxed text-ink/75">
            Northern and rural Arizona land is in the conversation too. Send the address or APN with
            a note on the condition. The Gilbert office is {site.addressFull}.
          </p>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className={`${container} grid gap-12 lg:grid-cols-2`}>
          <div>
            <h2 className="font-serif text-4xl font-light tracking-[0.02em] text-ink-deep">What you can send</h2>
            <ul className="mt-6 space-y-3 text-[15px] leading-relaxed text-ink/80">
              <li>Houses that need repairs, and houses you would rather not list the usual way.</li>
              <li>Vacant houses and inherited houses.</li>
              <li>Off-market properties and listings that need a buyer.</li>
              <li>Single-family homes, condos, townhomes, multi-family, and land.</li>
            </ul>
          </div>
          <div>
            <h2 className="font-serif text-4xl font-light tracking-[0.02em] text-ink-deep">
              What this page does not promise
            </h2>
            <ul className="mt-6 space-y-3 text-[15px] leading-relaxed text-ink/80">
              <li>A close on a fixed number of days. The date is agreed on the file.</li>
              <li>A price before we see the property. Past projects are examples, not a quote for your house.</li>
              <li>Repairs before an offer. Send the house in its current condition.</li>
              <li>An obligation. Sending the form does not list the house, and you can say no.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-canvas py-20 lg:py-28" aria-labelledby="faq-heading">
        <div className={container}>
          <h2 id="faq-heading" className="font-serif text-4xl font-light tracking-[0.02em] text-ink-deep md:text-6xl">
            Questions, answered plainly
          </h2>
          <div className="mt-10 divide-y divide-black/10 border-y border-black/10">
            {faqs.map((faq) => (
              <article key={faq.question} className="py-6">
                <h3 className="font-serif text-2xl font-light tracking-[0.02em]">{faq.question}</h3>
                <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-ink/75">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="cash-offer" className="scroll-mt-24 bg-ink-deep py-20 text-white lg:py-28">
        <div className={`${container} grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr]`}>
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-white/60">Contact the team</p>
            <h2 className="mt-4 font-serif text-4xl font-light tracking-[0.02em] md:text-6xl">
              Text Josh on the team today.
            </h2>
            <p className="mt-5 text-lg font-light leading-relaxed text-white/80">
              Homeowners and agents use the same form. Text {site.phoneCompact} if you want Josh
              directly. Text gets the fastest response.
            </p>
            <a
              href={site.smsHref}
              className="mt-8 inline-flex border border-white bg-white px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-black"
            >
              Text Josh on the team today
            </a>
            <p className="mt-4 text-[13px] tracking-[0.12em]">
              <a href={site.telHref} className="border-b border-white/60 pb-0.5">
                {site.phoneCompact}
              </a>
              <span className="text-white/65"> · Call if you prefer</span>
            </p>
            <p className="mt-8 text-sm leading-relaxed text-white/70">
              {site.licensee} · {site.licenseLabel}
              <br />
              Brokered by {site.broker}
              <br />
              {site.addressFull}
            </p>
          </div>
          <DealForm source="sell-fast-page" submitted={submitted === "offer"} reference={reference} />
        </div>
      </section>
    </>
  );
}
