import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ProjectGallery } from "@/components/project-gallery";
import { TeamPhoto } from "@/components/team-photo";
import { footprint, markets, pillars, site, stats } from "@/lib/site";

const container = "mx-auto w-full max-w-7xl px-5 sm:px-8";

const story = [
  "Vivo Homes was built by Realtors, for Realtors. Twenty years of Arizona relationships and a vetted buyer network sit with the team, brokered by Gentry Real Estate.",
  "The team is closing on over 100 properties every month across Arizona, with direct, transparent communication from the first call through closing.",
];

function PillarBody({ body }: { body: string }) {
  const emailAt = body.indexOf(site.email);
  if (emailAt === -1) return body;
  return (
    <>
      {body.slice(0, emailAt)}
      <a href={site.emailHref} className="underline decoration-black/30 underline-offset-4 hover:text-ink">
        {site.email}
      </a>
      {body.slice(emailAt + site.email.length)}
    </>
  );
}

function Label({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`text-[11px] font-medium uppercase tracking-[0.24em] ${light ? "text-white/70" : "text-ink/50"}`}>
      {children}
    </p>
  );
}

export function HomeView() {
  return (
    <>
      <section id="top" className="relative min-h-svh bg-ink-deep text-white">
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
        <div className="relative mx-auto flex min-h-svh max-w-5xl flex-col items-center justify-center px-5 pb-10 pt-28 text-center sm:px-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-white/80">
            Vivo Homes · Built by Realtors, for Realtors
          </p>
          <h1 className="mt-5 max-w-4xl font-serif text-[2.45rem] font-light leading-[1.02] tracking-[0.015em] text-balance sm:text-6xl lg:text-[4.35rem]">
            Arizona Real Estate Agents&apos; #1 Source for Selling Distressed Properties.
          </h1>
          <p className="mt-5 max-w-2xl text-base font-light leading-relaxed text-white/85 sm:text-xl">
            We either are the buyer, or we have the buyer, for any property you bring us.
          </p>
          <a
            href={site.smsHref}
            className="mt-8 inline-flex items-center justify-center border border-white bg-white px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-black transition hover:bg-white/90"
          >
            Text Josh on the team today
          </a>
          <p className="mt-4 flex flex-wrap items-center justify-center gap-x-2 text-[13px] tracking-[0.06em] text-white">
            <a href={site.telHref} className="border-b border-white/70 pb-0.5">
              {site.phoneCompact}
            </a>
            <span className="text-white/65" aria-hidden>
              ·
            </span>
            <a href={site.emailHref} className="border-b border-white/70 pb-0.5">
              {site.email}
            </a>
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
            <p className="text-[13px] tracking-[0.04em] text-white">
              {site.licensee}
              <span className="text-white/40"> · </span>
              {site.licenseLabel}
            </p>
            <p className="text-[13px] text-white/75">{site.addressFull}</p>
          </div>
        </div>
      </section>

      <section id="track-record" className="scroll-mt-24 bg-white py-20 lg:py-28">
        <div className={container}>
          <Label>By the numbers</Label>
          <h2 className="mt-4 max-w-3xl font-serif text-4xl font-light leading-[1.05] tracking-[0.02em] text-ink-deep md:text-6xl">
            Twenty years of trust, counted plainly.
          </h2>
          <dl className="mt-14 grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="border-t border-black/15 pt-5">
                <dt className="font-sans text-5xl font-medium tracking-tight text-ink-deep md:text-6xl">
                  {stat.value}
                </dt>
                <dd className="mt-3 max-w-[14rem] text-[12px] font-medium uppercase leading-relaxed tracking-[0.16em] text-ink/60">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-12 max-w-2xl text-[15px] leading-relaxed text-ink/75">
            Closing on over 100 properties every month in Arizona, backed by twenty years of local
            relationships, $350M+ in 2026 closed volume, and $3B+ in lifetime closed volume.
          </p>
        </div>
      </section>

      <section id="team" className="scroll-mt-24 bg-canvas py-20 lg:py-28">
        <div className={`${container} grid items-start gap-12 lg:grid-cols-2`}>
          <TeamPhoto className="lg:sticky lg:top-28" />
          <div>
            <Label>Twenty years of trust</Label>
            <h2 className="mt-4 font-serif text-4xl font-light leading-[1.05] tracking-[0.02em] text-ink-deep md:text-6xl">
              Meet the team.
            </h2>
            <p className="mt-6 font-serif text-3xl font-light italic tracking-[0.01em] text-ink-deep">
              We close. We communicate. We are transparent.
            </p>
            <div className="mt-6 space-y-4 text-[16px] leading-relaxed text-ink/80">
              {story.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-6 text-[15px] leading-relaxed text-ink/80">
              Listing agents can send a distressed MLS listing or a pocket deal on the{" "}
              <Link href="/for-agents" className="underline decoration-black/30 underline-offset-4 hover:text-ink">
                For Agents
              </Link>{" "}
              page.
            </p>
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
          </div>
        </div>
        <div className={`${container} mt-16 grid gap-10 md:grid-cols-3`}>
          {pillars.map((pillar) => (
            <article key={pillar.title} className="border-t border-black/15 pt-6">
              <p className="text-[11px] uppercase tracking-[0.2em] text-ink/45">{pillar.index}</p>
              <h3 className="mt-3 font-serif text-3xl font-light tracking-[0.02em] text-ink-deep">
                {pillar.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink/75">
                <PillarBody body={pillar.body} />
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="projects" className="scroll-mt-24 bg-white py-20 lg:py-28">
        <div className={container}>
          <Label>2026 Projects</Label>
          <h2 className="mt-4 max-w-3xl font-serif text-4xl font-light leading-[1.05] tracking-[0.02em] text-ink-deep md:text-6xl">
            Selected 2026 Arizona projects.
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/75">
            Renovations and residential acquisitions across Phoenix Metro, Scottsdale, Gilbert, and
            the East Valley. Across that work, project values run $250K–$1M+ ARV.
          </p>

          <div className="mt-10">
            <ProjectGallery />
          </div>

          <p className="mt-10 max-w-3xl text-sm leading-relaxed text-ink/65">
            The team is also working in {footprint.join(", ")}.
          </p>
          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
            {markets.map((market) => (
              <Link
                key={market.id}
                href={`/sell-my-house-fast-arizona#${market.id}`}
                className="text-[12px] uppercase tracking-[0.16em] text-ink/70 hover:text-ink"
              >
                {market.name}
              </Link>
            ))}
          </div>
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
            Text Josh on the team today.
          </h2>
          <p className="mt-5 max-w-xl text-lg font-light leading-relaxed text-white/85">
            We either are the buyer, or we have the buyer, for any property you bring us.
          </p>
          <a
            href={site.smsHref}
            className="mt-8 inline-flex border border-white bg-white px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-black transition hover:bg-white/90"
          >
            Text Josh on the team today
          </a>
          <p className="mt-6 flex max-w-3xl flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[14px] tracking-[0.04em] text-white/90">
            <a href={site.telHref} className="border-b border-white/50 pb-0.5">
              {site.phoneCompact}
            </a>
            <span className="text-white/60">(call or text)</span>
            <span className="text-white/40" aria-hidden>
              ·
            </span>
            <a href={site.emailHref} className="border-b border-white/50 pb-0.5">
              {site.email}
            </a>
            <span className="text-white/40" aria-hidden>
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
