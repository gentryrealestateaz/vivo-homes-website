import Image from "next/image";
import Link from "next/link";
import { EqualHousing } from "@/components/equal-housing";
import { cityPages } from "@/lib/cities";
import { markets, nav, site } from "@/lib/site";

const container = "mx-auto w-full max-w-7xl px-5 sm:px-8";

export function Footer() {
  return (
    <footer className="bg-[#0B0B0B] text-white">
      <div className={`${container} grid gap-12 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Image
            src="/images/vivo-logo.png"
            alt="Vivo Homes"
            width={824}
            height={801}
            className="h-16 w-auto"
          />
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-white/75">
            Built by Realtors, for Realtors. We close. We communicate. We are transparent.
          </p>
          <div className="mt-8 inline-flex bg-white px-3 py-2">
            <Image
              src="/images/gentry-logo.png"
              alt="Gentry Real Estate"
              width={2048}
              height={561}
              className="h-9 w-auto"
            />
          </div>
          <p className="mt-3 text-[12px] uppercase tracking-[0.18em] text-white/80">
            Brokered by {site.broker}
          </p>
        </div>

        <div className="md:col-span-3">
          <h2 className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/55">Contact</h2>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <a href={site.smsHref} className="tracking-[0.04em] hover:text-white/80">
                Text {site.phoneCompact}
              </a>
              <p className="mt-1 text-[13px] text-white/55">Text gets the fastest response.</p>
            </li>
            <li>
              <a href={site.telHref} className="hover:text-white/80">
                Call {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={site.emailHref} className="hover:text-white/80">
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.mapsHref} target="_blank" rel="noreferrer" className="hover:text-white/80">
                {site.addressFull}
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/55">Explore</h2>
          <ul className="mt-5 space-y-2 text-[13px] uppercase tracking-[0.14em]">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white/70">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/sell-my-house-fast-arizona" className="hover:text-white/70">
                Arizona
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/55">Cities</h2>
          <ul className="mt-5 space-y-2 text-sm">
            {markets.map((market) => (
              <li key={market.id}>
                <Link href={`/sell-my-house-fast-arizona#${market.id}`} className="hover:text-white/70">
                  {market.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className={`${container} py-8`}>
          <h2 className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/55">
            Markets / Service Areas
          </h2>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <li>
              <Link href="/areas-we-buy" className="hover:text-white/70">
                Areas We Buy
              </Link>
            </li>
            {cityPages.map((city) => (
              <li key={city.slug}>
                <Link href={city.path} className="hover:text-white/70">
                  {city.name}, AZ
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className={`${container} grid gap-8 py-8 md:grid-cols-[auto_1fr] md:items-start`}>
          <div className="flex items-start gap-3">
            <EqualHousing className="h-11 w-11 shrink-0 text-white" />
            <div>
              <p className="text-[12px] font-medium uppercase tracking-[0.18em]">Equal Housing Opportunity</p>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/70">
                Vivo Homes and Gentry Real Estate serve all people without regard to race, color,
                religion, sex, disability, familial status, or national origin.
              </p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-white/70 md:text-right">
            {site.name} is a team name of {site.licensee}, a licensed Arizona real estate
            salesperson ({site.licenseLabel}), brokered by {site.broker}. Office: {site.addressFull}.
          </p>
        </div>
      </div>
    </footer>
  );
}
