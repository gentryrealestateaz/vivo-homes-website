import type { Metadata } from "next";
import { site } from "@/lib/site";

export type CityFaq = {
  question: string;
  answer: string;
};

export type CityPage = {
  slug: string;
  name: string;
  path: `/${string}`;
  title: string;
  description: string;
  eyebrow: string;
  headline: string;
  lede: string;
  intro: string[];
  neighborhoods: string[];
  zips: string[];
  housing: string[];
  files: string[];
  projectNote: string;
  hubSummary: string;
  faqs: CityFaq[];
};

export const cityPages: CityPage[] = [
  {
    slug: "gilbert",
    name: "Gilbert",
    path: "/gilbert-az-cash-home-buyers",
    title: "Gilbert, AZ Cash Home Buyers for Listing Agents",
    description:
      "Gilbert listing agents send distressed, stale, inherited, and hard-to-finance properties to Vivo Homes. Written cash offers within a few hours. Average closing is 7 to 10 days. Text (602) 557-4479.",
    eyebrow: "Gilbert, AZ · Listing agents",
    headline: "A Gilbert cash buyer listing agents can put on a hard file",
    lede: "We communicate and we close.",
    intro: [
      "Gilbert is home. The office is 3303 E Baseline Rd #119, Gilbert, AZ 85234. East Valley listing agents send us the Gilbert properties that sit: vacant houses, inherited homes, hoarder houses, stale MLS listings, and files a financed buyer will not take.",
      "We are licensed agents. We buy the projects ourselves, or we have buyers for the project. We currently are closing over 100 deals a month, and almost all of those are done through the relationships we have with other licensed agents.",
    ],
    neighborhoods: [
      "Heritage District and downtown Gilbert",
      "Agritopia",
      "Morrison Ranch",
      "Val Vista Lakes",
      "Power Ranch",
      "Seville",
      "Cooley Station",
      "Higley and the Lindsay / Warner corridor",
      "Baseline Road corridor",
    ],
    zips: ["85233", "85234", "85295", "85296", "85297", "85298"],
    housing: [
      "85233 and 85234 still carry older ranch and patio homes along Baseline, Gilbert Road, and the Heritage District, often with original roofs, plumbing, or pool equipment.",
      "85295 and 85296 run through Val Vista Lakes, Morrison Ranch, and the Higley side of town, where HOA repair standards and occupancy rules can stall a retail listing.",
      "85297 and 85298 cover Power Ranch, Seville, Cooley Station, and newer south Gilbert streets. Those houses still come in as inherited, vacant, tenant-occupied, or in need of work a financed buyer will not take as-is.",
    ],
    files: [
      "Stale Gilbert MLS listings that have sat through price cuts",
      "Inherited or probate homes near Baseline and the Heritage District",
      "HOA properties that need repairs before a conventional buyer can close",
      "Vacant or tenant-occupied rentals, including houses that need a clean-out",
      "Hard-to-finance condos, townhomes, and houses with condition or appraisal issues",
    ],
    projectNote:
      "Recent Gilbert project work includes 89 N Riata St. That house is an example of the team's work, not a quote for the next file.",
    hubSummary:
      "Heritage District, Power Ranch, and Morrison Ranch. Inherited, HOA, vacant, and stale East Valley files.",
    faqs: [
      {
        question: "Do you buy Gilbert houses that need work or have HOA repair issues?",
        answer:
          "Yes. Send the Gilbert property in its current condition, including houses that need repairs, clean-out, or HOA work. Written as-is cash offer within a few hours. Average closing is 7 to 10 days through a licensed Arizona title company, or on the seller and agent's chosen date.",
      },
      {
        question: "Can a Gilbert listing agent send a stale MLS listing or a pocket?",
        answer:
          "Yes. We buy both on-market MLS listings and off-market pockets in Gilbert. Text or call Josh at (602) 557-4479 or email joshstokes@gentryaz.com with the address, condition notes, and photos. Pocket listings stay private.",
      },
      {
        question: "Do you buy inherited, probate, or tenant-occupied homes in Gilbert?",
        answer:
          "Yes. Inherited houses, probate or estate sales, and properties with tenants in place are all in range. We handle title issues that come with those files.",
      },
      {
        question: "How does Vivo Homes handle compensation on a Gilbert listing?",
        answer:
          "Vivo Homes works directly with the listing agent. Each deal is different; we make sure agents get paid and are taken care of, with terms in writing in the purchase contract. The buyer pays our compensation, not the seller.",
      },
      {
        question: "Who is the licensed team behind a Gilbert cash offer?",
        answer:
          "Joshua Stokes, PLLC is a licensed Arizona real estate salesperson, ADRE #SA714332000, brokered by Gentry Real Estate. The office is 3303 E Baseline Rd #119, Gilbert, AZ 85234. Text or call Josh at (602) 557-4479.",
      },
    ],
  },
  {
    slug: "phoenix",
    name: "Phoenix",
    path: "/phoenix-az-cash-home-buyers",
    title: "Phoenix, AZ Cash Home Buyers for Listing Agents",
    description:
      "Phoenix listing agents send distressed, stale, inherited, condo, and hard-to-finance properties to Vivo Homes. Written cash offers within a few hours. Average closing is 7 to 10 days. Text (602) 557-4479.",
    eyebrow: "Phoenix, AZ · Listing agents",
    headline: "A Phoenix cash buyer for listings that will not finance cleanly",
    lede: "We communicate and we close.",
    intro: [
      "Phoenix is the widest file mix in the Valley. Listing agents send mid-century ranch, west Phoenix block homes, Camelback and Central corridor condos, Ahwatukee houses, and north Phoenix properties that need a certain close.",
      "We are licensed agents. We buy the projects ourselves, or we have buyers for the project. We currently are closing over 100 deals a month, and almost all of those are done through the relationships we have with other licensed agents. Distressed MLS listings, stale condos, inherited houses, hoarder houses, and tenant-occupied rentals all come through this desk.",
    ],
    neighborhoods: [
      "Encanto and Coronado",
      "Arcadia and the Biltmore area",
      "Roosevelt and Central Phoenix",
      "Maryvale and west Phoenix",
      "Sunnyslope and north-central Phoenix",
      "Ahwatukee",
      "Laveen",
      "Desert Ridge and north Phoenix",
    ],
    zips: [
      "85008",
      "85016",
      "85018",
      "85020",
      "85022",
      "85032",
      "85033",
      "85035",
      "85037",
      "85044",
      "85045",
      "85083",
      "85085",
    ],
    housing: [
      "85008, 85016, and 85018 include older ranch, patio homes, and condo or townhome conversions. Aging plumbing, roofs, and association rules are common reasons a financed buyer walks.",
      "85032, 85022, and 85020 carry north-central ranch and townhomes. 85033, 85035, and 85037 are west Phoenix tract and block, where vacant, inherited, and heavy-repair houses show up often.",
      "85044 and 85045 are Ahwatukee. 85083 and 85085 are newer north Phoenix. Those later houses still arrive as stale listings, tenant-occupied rentals, or homes that will not pass a conventional appraisal in current condition.",
    ],
    files: [
      "Hard-to-finance Phoenix condos and townhomes",
      "Mid-century houses with original systems or deferred repairs",
      "West Phoenix vacant, inherited, or hoarder houses",
      "Tenant-occupied rentals a retail buyer will not wait on",
      "Stale MLS listings from Arcadia-area pockets through Maryvale and Ahwatukee",
    ],
    projectNote:
      "Recent Phoenix project work includes 13635 N 37th Way, 2320 N 52nd St #215, 4201 N 20th St #228, and 10901 W Sells Dr. Those addresses are examples of the team's work, not a quote for the next file.",
    hubSummary:
      "Encanto, Maryvale, Ahwatukee, and Valley condos. Repair, tenant-occupied, and hard-to-finance files.",
    faqs: [
      {
        question: "Do you buy Phoenix condos and townhomes that are hard to finance?",
        answer:
          "Yes. Phoenix condo and townhome files with association, condition, or appraisal issues are in range, along with single-family houses, multi-family, and land. Written as-is cash offer within a few hours.",
      },
      {
        question: "Can a Phoenix listing agent send a west Phoenix or Ahwatukee house that needs work?",
        answer:
          "Yes. We buy in Phoenix from Maryvale and 85037 through Ahwatukee, Arcadia-area pockets, and north Phoenix. Send the address, condition notes, and photos. Average closing is 7 to 10 days, or on the seller and agent's chosen date.",
      },
      {
        question: "Do you buy inherited, probate, or tenant-occupied homes in Phoenix?",
        answer:
          "Yes. Inherited houses, probate or estate sales, hoarder houses, and properties with tenants in place are all files we take. We handle title issues that come with those sales.",
      },
      {
        question: "How does Vivo Homes handle compensation on a Phoenix listing?",
        answer:
          "Vivo Homes works directly with the listing agent. Each deal is different; we make sure agents get paid and are taken care of, with terms in writing in the purchase contract. The buyer pays our compensation, not the seller.",
      },
      {
        question: "How do I send Vivo Homes a Phoenix listing or pocket deal?",
        answer:
          "Text or call Josh at (602) 557-4479 or email joshstokes@gentryaz.com with the address, condition notes, and photos. Pocket listings stay private. Joshua Stokes, PLLC, ADRE #SA714332000, is brokered by Gentry Real Estate.",
      },
    ],
  },
  {
    slug: "mesa",
    name: "Mesa",
    path: "/mesa-az-cash-home-buyers",
    title: "Mesa, AZ Cash Home Buyers for Listing Agents",
    description:
      "Mesa listing agents send distressed, stale, inherited, and hard-to-finance properties to Vivo Homes. Written cash offers within a few hours. Average closing is 7 to 10 days. Text (602) 557-4479.",
    eyebrow: "Mesa, AZ · Listing agents",
    headline: "A Mesa cash buyer for older stock and stalled East Valley listings",
    lede: "We communicate and we close.",
    intro: [
      "Mesa files split between older west and central streets and newer east Mesa. Listing agents send inherited homes near Alma School, Country Club, and Dobson; stale listings that have sat; condo units that will not finance; and east Mesa houses that need work before a retail buyer will write.",
      "We are licensed agents. We buy the projects ourselves, or we have buyers for the project. We currently are closing over 100 deals a month, and almost all of those are done through the relationships we have with other licensed agents.",
    ],
    neighborhoods: [
      "Downtown Mesa",
      "West Mesa along Alma School and Country Club",
      "Dobson Ranch",
      "Fiesta District",
      "Red Mountain",
      "Las Sendas",
      "Superstition Springs",
      "Eastmark",
      "Lehi",
    ],
    zips: [
      "85201",
      "85202",
      "85203",
      "85204",
      "85205",
      "85206",
      "85207",
      "85208",
      "85209",
      "85210",
      "85212",
      "85213",
      "85215",
    ],
    housing: [
      "85201, 85202, 85204, and 85210 still have 1950s-1970s ranch, smaller lots, and older roofs, HVAC, and plumbing. Inherited and vacant houses in this band often need a cash as-is path.",
      "Dobson Ranch and nearby planned pockets add HOA rules on top of that older stock. Downtown Mesa and the Fiesta District mix older homes with investor rentals and tenant-occupied files.",
      "85207, 85209, 85212, and 85215 cover Red Mountain, Las Sendas, Superstition Springs, Eastmark, and later east Mesa tract. Those houses still come in as stale listings, HOA repair files, or homes a financed buyer will not take in current condition.",
    ],
    files: [
      "Inherited or probate homes in west and central Mesa",
      "Stale MLS listings in 85201, 85202, and 85210",
      "Hard-to-finance Mesa condos and townhomes",
      "East Mesa houses with deferred repairs or HOA work",
      "Vacant, hoarder, or tenant-occupied properties that need a certain close",
    ],
    projectNote:
      "Recent Mesa project work includes 1455 N Alma School Rd #38. That unit is an example of the team's work, not a quote for the next file.",
    hubSummary:
      "West Mesa ranch and east Mesa HOA streets. Inherited, stale, and condo files from Alma School to Eastmark.",
    faqs: [
      {
        question: "Do you buy older Mesa houses that need repairs?",
        answer:
          "Yes. West and central Mesa ranch homes with original systems, deferred repairs, or a needed clean-out can be sent as-is. Written as-is cash offer within a few hours. Average closing is 7 to 10 days through a licensed Arizona title company.",
      },
      {
        question: "Can a Mesa listing agent send an east Mesa or Dobson Ranch listing that stalled?",
        answer:
          "Yes. We buy both on-market MLS listings and off-market pockets across Mesa, including Dobson Ranch, Red Mountain, Las Sendas, Superstition Springs, and Eastmark. Text or call Josh at (602) 557-4479 with the address and condition notes.",
      },
      {
        question: "Do you buy inherited, probate, or tenant-occupied homes in Mesa?",
        answer:
          "Yes. Inherited houses, probate or estate sales, and properties with tenants in place are in range. We handle title issues that come with those files.",
      },
      {
        question: "How does Vivo Homes handle compensation on a Mesa listing?",
        answer:
          "Vivo Homes works directly with the listing agent. Each deal is different; we make sure agents get paid and are taken care of, with terms in writing in the purchase contract. The buyer pays our compensation, not the seller.",
      },
      {
        question: "Who closes a Mesa cash purchase with Vivo Homes?",
        answer:
          "Closings go through a licensed Arizona title company. Joshua Stokes, PLLC, ADRE #SA714332000, is brokered by Gentry Real Estate. The office is 3303 E Baseline Rd #119, Gilbert, AZ 85234. Text or call Josh at (602) 557-4479.",
      },
    ],
  },
  {
    slug: "chandler",
    name: "Chandler",
    path: "/chandler-az-cash-home-buyers",
    title: "Chandler, AZ Cash Home Buyers for Listing Agents",
    description:
      "Chandler listing agents send distressed, stale, inherited, and hard-to-finance properties to Vivo Homes. Written cash offers within a few hours. Average closing is 7 to 10 days. Text (602) 557-4479.",
    eyebrow: "Chandler, AZ · Listing agents",
    headline: "A Chandler cash buyer for north-Chandler ranch and south-Chandler HOA files",
    lede: "We communicate and we close.",
    intro: [
      "Chandler listing agents send north Chandler ranch that needs systems work, Ocotillo and Fulton Ranch listings that stalled, investor rentals with tenants in place, and south Chandler homes a financed buyer will not take as-is.",
      "We are licensed agents. We buy the projects ourselves, or we have buyers for the project. We currently are closing over 100 deals a month, and almost all of those are done through the relationships we have with other licensed agents. The Gilbert office is a short drive from Chandler, and the process is the same: text the address, get a written cash offer, close through a licensed Arizona title company.",
    ],
    neighborhoods: [
      "Downtown Chandler",
      "North Chandler along Arizona Avenue, Alma School, and Dobson",
      "West Chandler toward I-10",
      "Ocotillo",
      "Fulton Ranch",
      "Cooper Commons",
      "Sun Groves",
      "Andersen Springs",
      "Price Road corridor condos and townhomes",
    ],
    zips: ["85224", "85225", "85226", "85248", "85249", "85286"],
    housing: [
      "85224 and 85225 cover much of north and central Chandler, including older ranch along Arizona Avenue, Alma School, and Dobson. Roofs, HVAC, pools, and original plumbing are frequent reasons a retail listing sits.",
      "85226 includes west Chandler. 85248 and 85249 cover Ocotillo, Cooper Commons, and nearby planned communities, where HOA repair standards can keep a financed buyer from closing.",
      "85286 is south Chandler, including Fulton Ranch and later HOA streets. Condo and townhome files near the Price Road corridor often fail conventional financing when the association or the condition is the issue.",
    ],
    files: [
      "North Chandler ranch homes with deferred systems work",
      "Stale Ocotillo, Fulton Ranch, or Cooper Commons listings",
      "Hard-to-finance Chandler condos and townhomes",
      "Inherited or vacant houses that need a clean-out",
      "Tenant-occupied rentals and hoarder houses that need a certain close",
    ],
    projectNote:
      "Recent Chandler project work includes 769 W Flintlock Way. That house is an example of the team's work, not a quote for the next file.",
    hubSummary:
      "North Chandler ranch, Ocotillo, and Fulton Ranch. HOA, rental, and hard-to-finance files.",
    faqs: [
      {
        question: "Do you buy Chandler houses that need repairs or HOA work?",
        answer:
          "Yes. North Chandler ranch and south Chandler HOA homes can be sent in current condition. Written as-is cash offer within a few hours. Average closing is 7 to 10 days, or on the seller and agent's chosen date.",
      },
      {
        question: "Can a Chandler listing agent send a stale Ocotillo or Fulton Ranch listing?",
        answer:
          "Yes. We buy both on-market MLS listings and off-market pockets in Chandler, including Ocotillo, Fulton Ranch, Cooper Commons, and older streets near downtown. Text or call Josh at (602) 557-4479 with the address, condition notes, and photos.",
      },
      {
        question: "Do you buy inherited, probate, or tenant-occupied homes in Chandler?",
        answer:
          "Yes. Inherited houses, probate or estate sales, hoarder houses, and properties with tenants in place are all in range. We handle title issues that come with those files.",
      },
      {
        question: "How does Vivo Homes handle compensation on a Chandler listing?",
        answer:
          "Vivo Homes works directly with the listing agent. Each deal is different; we make sure agents get paid and are taken care of, with terms in writing in the purchase contract. The buyer pays our compensation, not the seller.",
      },
      {
        question: "How do I send Vivo Homes a Chandler listing or pocket deal?",
        answer:
          "Text or call Josh at (602) 557-4479 or email joshstokes@gentryaz.com. Pocket listings stay private. Joshua Stokes, PLLC, ADRE #SA714332000, is brokered by Gentry Real Estate at 3303 E Baseline Rd #119, Gilbert, AZ 85234.",
      },
    ],
  },
  {
    slug: "scottsdale",
    name: "Scottsdale",
    path: "/scottsdale-az-cash-home-buyers",
    title: "Scottsdale, AZ Cash Home Buyers for Listing Agents",
    description:
      "Scottsdale listing agents send distressed, stale, inherited, luxury, condo, and hard-to-finance properties to Vivo Homes. Written cash offers within a few hours. Average closing is 7 to 10 days. Text (602) 557-4479.",
    eyebrow: "Scottsdale, AZ · Listing agents",
    headline: "A Scottsdale cash buyer for condo files, estate sales, and houses that need work",
    lede: "We communicate and we close.",
    intro: [
      "Scottsdale is not one market. South Scottsdale listing agents send older ranch and condo files. Central Scottsdale includes McCormick Ranch, Gainey Ranch, and golf-course HOA homes. North Scottsdale includes DC Ranch, Grayhawk, Troon, and larger-lot properties. Luxury houses that need work, unique properties that will not appraise cleanly, inherited estates, and condos with association issues all come through.",
      "We are licensed agents. We buy anything, from luxury homes to cheap condos. We buy the projects ourselves, or we have buyers for the project. We currently are closing over 100 deals a month, and almost all of those are done through the relationships we have with other licensed agents.",
    ],
    neighborhoods: [
      "Old Town and south Scottsdale",
      "Fifth Avenue and Scottsdale Road corridor",
      "McCormick Ranch",
      "Gainey Ranch",
      "Cactus corridor patio homes and townhomes",
      "DC Ranch",
      "Grayhawk",
      "Troon",
      "North Scottsdale larger-lot streets",
    ],
    zips: ["85250", "85251", "85254", "85255", "85257", "85258", "85259", "85260", "85262", "85266"],
    housing: [
      "85251 and 85257 cover much of south Scottsdale: older ranch, patio homes, and a dense condo and townhome stock. Association issues, deferred repairs, and tenant occupancy are common reasons those listings stall.",
      "85250, 85254, 85258, and 85260 include central Scottsdale patio homes, McCormick Ranch, and nearby planned communities. Golf-course and HOA rules can turn a cosmetic or systems problem into a hard-to-finance file.",
      "85255, 85259, 85262, and 85266 run through north Scottsdale, including DC Ranch, Grayhawk, Troon, and larger-lot streets. Inherited estates, houses that need work, and unique properties that will not appraise cleanly still need a certain cash close.",
    ],
    files: [
      "South Scottsdale condos and townhomes that will not finance",
      "Luxury or larger-lot houses that need work before a retail buyer will write",
      "Inherited or probate estates in central and north Scottsdale",
      "Stale MLS listings and off-market pockets",
      "Tenant-occupied, vacant, or hoarder properties that need a certain close",
    ],
    projectNote:
      "Scottsdale files include 6845 E Pinchot Ave, an active project, and 2938 N 61st Pl, Unit 258, shown as projections. Target prices on those are targets, not closed sales.",
    hubSummary:
      "South Scottsdale condos through north Scottsdale estates. Luxury, inherited, and association files.",
    faqs: [
      {
        question: "Do you buy Scottsdale luxury homes and condos that need work?",
        answer:
          "Yes. We buy anything, from luxury homes to cheap condos, including Scottsdale houses that need repairs and condo or townhome files with association or condition issues. Written as-is cash offer within a few hours.",
      },
      {
        question: "Can a Scottsdale listing agent send a south Scottsdale condo or a north Scottsdale estate?",
        answer:
          "Yes. We buy in south Scottsdale, Old Town, McCormick Ranch, Gainey Ranch, DC Ranch, Grayhawk, Troon, and the rest of Scottsdale. Average closing is 7 to 10 days through a licensed Arizona title company, or on the seller and agent's chosen date.",
      },
      {
        question: "Do you buy inherited, probate, or tenant-occupied homes in Scottsdale?",
        answer:
          "Yes. Inherited estates, probate or estate sales, and properties with tenants in place are in range. We handle title issues that come with those files.",
      },
      {
        question: "How does Vivo Homes handle compensation on a Scottsdale listing?",
        answer:
          "Vivo Homes works directly with the listing agent. Each deal is different; we make sure agents get paid and are taken care of, with terms in writing in the purchase contract. The buyer pays our compensation, not the seller.",
      },
      {
        question: "How do I send Vivo Homes a Scottsdale listing or pocket deal?",
        answer:
          "Text or call Josh at (602) 557-4479 or email joshstokes@gentryaz.com with the address, condition notes, and photos. Pocket listings stay private. Joshua Stokes, PLLC, ADRE #SA714332000, is brokered by Gentry Real Estate.",
      },
    ],
  },
];

export const cityPageBySlug = Object.fromEntries(cityPages.map((city) => [city.slug, city])) as Record<
  CityPage["slug"],
  CityPage
>;

export function getCityPage(slug: string) {
  return cityPages.find((city) => city.slug === slug);
}

export function cityPageMetadata(city: CityPage): Metadata {
  const ogTitle = `${city.title} | Vivo Homes`;
  return {
    title: city.title,
    description: city.description,
    alternates: { canonical: city.path },
    openGraph: {
      title: ogTitle,
      description: city.description,
      url: city.path,
      images: [
        {
          url: "/images/az-market-aerial.jpg",
          width: 1920,
          height: 1279,
          alt: "Aerial view of an Arizona residential community with lakes and desert mountains",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: city.description,
      images: ["/images/az-market-aerial.jpg"],
    },
  };
}

export function cityBusinessJsonLd(city: CityPage) {
  return {
    "@context": "https://schema.org",
    "@type": ["RealEstateAgent", "LocalBusiness"],
    "@id": `${site.url}${city.path}#business`,
    name: site.name,
    url: `${site.url}${city.path}`,
    image: `${site.url}/images/team-photo.jpg`,
    logo: `${site.url}/images/vivo-logo.png`,
    telephone: "+1-602-557-4479",
    email: site.email,
    description: city.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.street,
      addressLocality: site.locality,
      addressRegion: site.region,
      postalCode: site.postalCode,
      addressCountry: "US",
    },
    areaServed: {
      "@type": "City",
      name: city.name,
      containedInPlace: { "@type": "State", name: "Arizona" },
    },
    employee: {
      "@type": "Person",
      name: site.personLegal,
      jobTitle: "Licensed Arizona Real Estate Salesperson",
      identifier: site.licenseLabel,
      telephone: "+1-602-557-4479",
      email: site.email,
    },
    parentOrganization: {
      "@type": "RealEstateAgent",
      name: site.broker,
      address: {
        "@type": "PostalAddress",
        streetAddress: site.street,
        addressLocality: site.locality,
        addressRegion: site.region,
        postalCode: site.postalCode,
        addressCountry: "US",
      },
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+1-602-557-4479",
      email: site.email,
      contactType: "sales",
      areaServed: city.name,
      availableLanguage: ["English"],
    },
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "license",
      identifier: site.licenseLabel,
      recognizedBy: { "@type": "Organization", name: "Arizona Department of Real Estate" },
    },
  };
}

export function cityFaqJsonLd(city: CityPage) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${site.url}${city.path}#faq`,
    url: `${site.url}${city.path}`,
    about: { "@id": `${site.url}${city.path}#business` },
    mainEntity: city.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function cityBreadcrumbJsonLd(city: CityPage) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${site.url}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Areas We Buy",
        item: `${site.url}/areas-we-buy`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `${city.name}, AZ`,
        item: `${site.url}${city.path}`,
      },
    ],
  };
}

export function cityWebPageJsonLd(city: CityPage) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${site.url}${city.path}#webpage`,
    url: `${site.url}${city.path}`,
    name: city.title,
    description: city.description,
    isPartOf: { "@id": `${site.url}/#website` },
    about: { "@id": `${site.url}${city.path}#business` },
    publisher: { "@id": `${site.url}/#business` },
    inLanguage: "en-US",
  };
}

const areasWeBuyPath = "/areas-we-buy";

export function areasWeBuyBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["RealEstateAgent", "LocalBusiness"],
    "@id": `${site.url}${areasWeBuyPath}#business`,
    name: site.name,
    url: `${site.url}${areasWeBuyPath}`,
    image: `${site.url}/images/team-photo.jpg`,
    logo: `${site.url}/images/vivo-logo.png`,
    telephone: "+1-602-557-4479",
    email: site.email,
    description: site.areasWeBuyDescription,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.street,
      addressLocality: site.locality,
      addressRegion: site.region,
      postalCode: site.postalCode,
      addressCountry: "US",
    },
    areaServed: [
      { "@type": "State", name: "Arizona" },
      ...cityPages.map((city) => ({
        "@type": "City",
        name: city.name,
        containedInPlace: { "@type": "State", name: "Arizona" },
      })),
    ],
    employee: {
      "@type": "Person",
      name: site.personLegal,
      jobTitle: "Licensed Arizona Real Estate Salesperson",
      identifier: site.licenseLabel,
      telephone: "+1-602-557-4479",
      email: site.email,
    },
    parentOrganization: {
      "@type": "RealEstateAgent",
      name: site.broker,
      address: {
        "@type": "PostalAddress",
        streetAddress: site.street,
        addressLocality: site.locality,
        addressRegion: site.region,
        postalCode: site.postalCode,
        addressCountry: "US",
      },
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+1-602-557-4479",
      email: site.email,
      contactType: "sales",
      areaServed: "US-AZ",
      availableLanguage: ["English"],
    },
  };
}

export function areasWeBuyCollectionJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${site.url}${areasWeBuyPath}#webpage`,
    url: `${site.url}${areasWeBuyPath}`,
    name: "Areas We Buy in Arizona",
    description: site.areasWeBuyDescription,
    isPartOf: { "@id": `${site.url}/#website` },
    about: { "@id": `${site.url}${areasWeBuyPath}#business` },
    publisher: { "@id": `${site.url}/#business` },
    inLanguage: "en-US",
    mainEntity: {
      "@type": "ItemList",
      name: "Valley city pages",
      numberOfItems: cityPages.length,
      itemListElement: cityPages.map((city, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: `${city.name}, AZ`,
        url: `${site.url}${city.path}`,
      })),
    },
  };
}

export function areasWeBuyBreadcrumbJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${site.url}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Areas We Buy",
        item: `${site.url}${areasWeBuyPath}`,
      },
    ],
  };
}
