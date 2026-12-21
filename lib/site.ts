export const site = {
  name: "Vivo Homes",
  url: "https://vivohomesgroup.com",
  phoneDisplay: "(602) 557-4479",
  phoneCompact: "602-557-4479",
  smsHref: "sms:+16025574479",
  telHref: "tel:+16025574479",
  email: "joshstokes@gentryaz.com",
  emailHref: "mailto:joshstokes@gentryaz.com",
  street: "3303 E Baseline Rd #119",
  locality: "Gilbert",
  region: "AZ",
  postalCode: "85234",
  addressFull: "3303 E Baseline Rd #119, Gilbert, AZ 85234",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=3303+E+Baseline+Rd+%23119%2C+Gilbert%2C+AZ+85234",
  licenseId: "SA714332000",
  licenseLabel: "ADRE #SA714332000",
  licensee: "Joshua Stokes, PLLC",
  person: "Josh Stokes",
  personLegal: "Joshua Stokes",
  broker: "Gentry Real Estate",
  description:
    "Vivo Homes was built by Realtors, for Realtors. Arizona agents' source for selling distressed properties. Brokered by Gentry Real Estate in Gilbert. Text (602) 557-4479.",
  sellDescription:
    "Send a Gilbert, Phoenix, or Arizona property to Vivo Homes. Built by Realtors, for Realtors. Gilbert office. Text (602) 557-4479.",
  forAgentsDescription:
    "Fast, as-is cash offers for Arizona listing agents with distressed, stale, or pocket listings. We work directly with agents. Fast closing, usually within 2 weeks.",
} as const;

export const nav = [
  { href: "/#top", label: "Vivo Homes" },
  { href: "/for-agents", label: "For Agents" },
  { href: "/#team", label: "Meet the Team" },
  { href: "/#projects", label: "Current Projects" },
] as const;

export const stats = [
  { value: "20+", label: "Years in Arizona" },
  { value: "$350M+", label: "2026 Closed Volume" },
  { value: "$3B+", label: "Lifetime Closed Volume" },
  { value: "100+", label: "Properties Closed Every Month" },
] as const;

export const propertyTypes = [
  "Single Family",
  "Condo / Townhome",
  "Multi-Family",
  "Land",
  "Other",
] as const;

export const listingTypes = ["MLS", "Off-Market Pocket"] as const;

export type PropertyType = (typeof propertyTypes)[number];
export type ListingType = (typeof listingTypes)[number] | "Owner Direct";

export const pillars = [
  {
    index: "01",
    title: "We Close",
    body: "Certain closings, with the path stated before a property is committed. The team is closing on over 100 properties every month in Arizona, with $350M+ in 2026 closed volume and $3B+ in lifetime closed volume.",
  },
  {
    index: "02",
    title: "We Communicate",
    body: "Text Josh on the team today at (602) 557-4479. Text gets the fastest response. Call that number or email joshstokes@gentryaz.com when you want a voice on the file.",
  },
  {
    index: "03",
    title: "We Are Transparent",
    body: "Direct acquisitions through a vetted 20-year Arizona buyer network. Commission is confirmed in writing. The agent relationship stays protected.",
  },
] as const;

export const steps = [
  {
    index: "01",
    title: "Send the property",
    body: "MLS, a pocket listing, or a house that needs work. Text Josh on the team today.",
  },
  {
    index: "02",
    title: "A clear number",
    body: "About 60 seconds to prepare an offer once the details are in. Value, comps, and repair scope follow so the number is clear before anyone is committed.",
  },
  {
    index: "03",
    title: "A certain close",
    body: "We either are the buyer, or we have the buyer. We walk the property in person when that helps the file.",
  },
] as const;

export const projectGallery = [
  {
    src: "/images/flips/01-riata-gilbert-kitchen.jpg",
    alt: "Renovated kitchen at 89 N Riata St, Gilbert",
    label: "Gilbert · 2026",
    title: "89 N Riata St",
    href: "https://www.zillow.com/homedetails/89-N-Riata-St-Gilbert-AZ-85234/8235100_zpid/",
  },
  {
    src: "/images/flips/02-37th-way-phoenix-kitchen.jpg",
    alt: "Renovated kitchen at 13635 N 37th Way, Phoenix",
    label: "Phoenix · 2026",
    title: "13635 N 37th Way",
    href: "https://www.zillow.com/homedetails/13635-N-37th-Way-Phoenix-AZ-85032/7813737_zpid/",
  },
  {
    src: "/images/flips/03-52nd-st-phoenix-kitchen.jpg",
    alt: "Renovated kitchen at 2320 N 52nd St #215, Phoenix",
    label: "Phoenix · 2026",
    title: "2320 N 52nd St #215",
    href: "https://www.zillow.com/homedetails/2320-N-52nd-St-APT-215-Phoenix-AZ-85008/2092386626_zpid/",
  },
  {
    src: "/images/flips/04-belmont-paradise-valley-kitchen.jpg",
    alt: "Renovated kitchen at 7160 E Belmont Ave, Paradise Valley",
    label: "Paradise Valley · 2026",
    title: "7160 E Belmont Ave",
    href: "https://www.zillow.com/homedetails/7160-E-BELMONT-Avenue-Paradise-Valley-AZ-85253/7860442_zpid/",
  },
  {
    src: "/images/flips/05-ocotillo-queen-creek-kitchen.jpg",
    alt: "Renovated kitchen at 23043 E Ocotillo Rd, Queen Creek",
    label: "Queen Creek · 2026",
    title: "23043 E Ocotillo Rd",
    href: "https://www.zillow.com/homedetails/23043-E-Ocotillo-Rd-Queen-Creek-AZ-85142/50198459_zpid/",
  },
  {
    src: "/images/flips/06-20th-st-phoenix-kitchen.jpg",
    alt: "Renovated kitchen at 4201 N 20th St #228, Phoenix",
    label: "Phoenix · 2026",
    title: "4201 N 20th St #228",
    href: "https://www.zillow.com/homedetails/4201-N-20th-St-UNIT-228-Phoenix-AZ-85016/7804804_zpid/",
  },
  {
    src: "/images/flips/07-61st-pl-scottsdale-kitchen.jpg",
    alt: "Renovated kitchen at 2938 N 61st Pl #258, Scottsdale",
    label: "Scottsdale · 2026",
    title: "2938 N 61st Pl #258",
    href: "https://www.zillow.com/homedetails/2938-N-61st-Pl-UNIT-258-Scottsdale-AZ-85251/67755254_zpid/",
  },
  {
    src: "/images/flips/08-desert-rose-san-tan-valley-kitchen.jpg",
    alt: "Renovated kitchen at 1612 E Desert Rose Trl, San Tan Valley",
    label: "San Tan Valley · 2026",
    title: "1612 E Desert Rose Trl",
    href: "https://www.zillow.com/homedetails/1612-E-Desert-Rose-Trl-San-Tan-Valley-AZ-85143/61819617_zpid/",
  },
  {
    src: "/images/flips/09-alma-school-mesa-kitchen.jpg",
    alt: "Renovated kitchen at 1455 N Alma School Rd #38, Mesa",
    label: "Mesa · 2026",
    title: "1455 N Alma School Rd #38",
    href: "https://www.zillow.com/homedetails/1455-N-Alma-School-Rd-38-Mesa-AZ-85201/459455434_zpid/",
  },
  {
    src: "/images/flips/10-flintlock-chandler-kitchen.jpg",
    alt: "Renovated kitchen at 769 W Flintlock Way, Chandler",
    label: "Chandler · 2026",
    title: "769 W Flintlock Way",
    href: "https://www.zillow.com/homedetails/769-W-Flintlock-Way-Chandler-AZ-85286/300104889_zpid/",
  },
  {
    src: "/images/flips/11-sells-phoenix-kitchen.jpg",
    alt: "Renovated kitchen at 10901 W Sells Dr, Phoenix",
    label: "Phoenix · 2026",
    title: "10901 W Sells Dr",
    href: "https://www.zillow.com/homedetails/10901-W-Sells-Dr-Phoenix-AZ-85037/7477642_zpid/",
  },
] as const;

export const footprint = ["Queen Creek", "Tempe", "Paradise Valley", "Goodyear"] as const;

export const meetupPoints = [
  {
    title: "Weekly training calls",
    body: "Education with top producers, guest speakers, and time with the Vivo Homes team.",
  },
  {
    title: "Monthly Realtor Meetups",
    body: "In-person, with live deal walkthroughs. RSVP and the team will send the next date and place.",
  },
  {
    title: "Support on the file",
    body: "Proof of funds, underwriting, a written path to close, in-person walks, and commission terms you can explain to your seller.",
  },
] as const;

export const markets: Array<{ id: string; name: string; body: string }> = [
  {
    id: "gilbert",
    name: "Gilbert",
    body: "This is home. The office is at 3303 E Baseline Rd #119, Gilbert, AZ 85234. East Valley agents start here when a property needs a certain close.",
  },
  {
    id: "phoenix",
    name: "Phoenix",
    body: "Phoenix work includes a completed renovation at 4201 N 20th St, Unit 228. Send a house that needs work, a vacant house, or a listing that needs a buyer.",
  },
  {
    id: "scottsdale",
    name: "Scottsdale",
    body: "Scottsdale files include 6845 E Pinchot Ave, an active project, and 2938 N 61st Pl, Unit 258, shown as projections. Target prices on those are targets, not closed sales.",
  },
  {
    id: "mesa",
    name: "Mesa",
    body: "Mesa owners can ask for an offer without repairing the house for showings. Agents with a Mesa pocket or an MLS listing can send it straight to Josh.",
  },
  {
    id: "chandler",
    name: "Chandler",
    body: "Chandler is the same East Valley team and the same process. Text the address. An offer comes back in about 60 seconds once we have the details, then underwriting for value, comps, and repairs.",
  },
  {
    id: "tempe",
    name: "Tempe",
    body: "Tempe is one of the Valley cities where the team has recent project work. Owners and agents can both send a property.",
  },
  {
    id: "san-tan-valley",
    name: "San Tan Valley",
    body: "A completed project at 612 E Desert Rose Trl was purchased at $275,000, rehabbed for $80,000, and sold at $425,000. Those are actuals for that house, not a quote for yours.",
  },
  {
    id: "queen-creek",
    name: "Queen Creek",
    body: "Recent project work includes Queen Creek. If the house needs a straightforward close, send the address and the condition.",
  },
  {
    id: "goodyear",
    name: "Goodyear",
    body: "Goodyear and the West Valley are in range, including recent project work in Goodyear.",
  },
  {
    id: "tucson",
    name: "Tucson",
    body: "The team is based in Gilbert and also works in Tucson. Beyond Arizona, the network is active in about 20 states.",
  },
];

export const faqs = [
  {
    question: "Can I sell without making repairs?",
    answer:
      "Yes. You do not need to clean, repair, or renovate before you ask for an offer. Send the property in its current condition.",
  },
  {
    question: "How soon can I get an offer?",
    answer:
      "Once we have the property details, offer turnaround is about 60 seconds. Underwriting follows: value, comps, and a repair budget, so the number is grounded before anyone is committed.",
  },
  {
    question: "Which Arizona cities do you cover?",
    answer:
      "Gilbert, Phoenix, Scottsdale, Mesa, Chandler, Tempe, San Tan Valley, Queen Creek, Goodyear, Tucson, the East Valley, the West Valley, and northern and rural Arizona land. The office is in Gilbert. The network is also active in about 20 states.",
  },
  {
    question: "Do you work with real estate agents?",
    answer:
      "Yes. Listing agents are who this team is built for. Send MLS listings, off-market pockets, and houses that need work. Commission is confirmed in writing before a property is committed. Proof of funds, underwriting, and in-person walks are available.",
  },
  {
    question: "Who is licensed, and who is the broker?",
    answer:
      "Joshua Stokes, PLLC is a licensed Arizona real estate salesperson, ADRE #SA714332000, brokered by Gentry Real Estate. The office is 3303 E Baseline Rd #119, Gilbert, AZ 85234. Text is the fastest way to reach Josh: (602) 557-4479. You can also call that number or email joshstokes@gentryaz.com.",
  },
  {
    question: "Does sending the form list my house or lock me in?",
    answer:
      "No. A submission is a request for a cash offer. It is not a listing agreement, and you do not have to accept the offer.",
  },
  {
    question: "What kinds of properties do you consider?",
    answer:
      "Houses that need work, vacant houses, inherited houses, off-market properties, and listings that need a cash buyer. Single-family homes, condos and townhomes, multi-family, and land.",
  },
  {
    question: "Do you serve everyone?",
    answer:
      "Yes. Vivo Homes and Gentry Real Estate provide services without regard to race, color, religion, sex, disability, familial status, or national origin.",
  },
] as const;

export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["RealEstateAgent", "LocalBusiness"],
    "@id": `${site.url}/#business`,
    name: site.name,
    url: site.url,
    image: `${site.url}/images/team-photo.jpg`,
    logo: `${site.url}/images/vivo-logo.png`,
    telephone: "+1-602-557-4479",
    email: site.email,
    description: site.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.street,
      addressLocality: site.locality,
      addressRegion: site.region,
      postalCode: site.postalCode,
      addressCountry: "US",
    },
    areaServed: markets.map((market) => ({
      "@type": "City",
      name: market.name,
      containedInPlace: { "@type": "State", name: "Arizona" },
    })),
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

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: "Vivo Homes",
    url: "https://vivohomesgroup.com/",
  };
}

export const agentFaqs = [
  {
    question: "Who buys distressed listings from real estate agents in Phoenix and Gilbert, AZ?",
    answer:
      "Vivo Homes, a Gilbert, Arizona real estate team led by licensed agent Josh Stokes (ADRE #SA714332000) under Gentry Real Estate, buys distressed listings directly from Arizona listing agents for cash, as-is. Vivo Homes works with the listing agent, honors the listing agreement, and closes through a licensed Arizona title company. It is backed by a 20-year Arizona track record under Spencer Caldwell.",
  },
  {
    question: "Where can listing agents in Arizona get fast cash offers on distressed properties?",
    answer:
      "Arizona listing agents can text Vivo Homes at (602) 557-4479 with the property address and condition to get a fast, as-is cash offer. Vivo Homes buys distressed homes across Phoenix, Gilbert, Mesa, Chandler, Scottsdale, Tempe, the East Valley, the West Valley, and Tucson. Closing is fast, usually within 2 weeks, or on the date the seller and agent choose.",
  },
  {
    question: "How does Vivo Homes work with listing agents?",
    answer:
      "Vivo Homes works directly with Arizona listing agents on distressed and as-is properties. Each deal is different and structured around the property, and Vivo Homes makes sure agents get paid and are taken care of. Terms are put in writing in the purchase contract.",
  },
  {
    question: "How fast can a listing agent get a cash offer from Vivo Homes?",
    answer:
      "Agents can text the property address and condition to Vivo Homes at (602) 557-4479 to get a fast cash offer. Closing is fast, usually within 2 weeks, or on the date the seller and agent choose. The buyer pays Vivo Homes' fee, not the seller.",
  },
  {
    question: "Does Vivo Homes buy off-market or pocket listings from agents?",
    answer:
      "Yes. Vivo Homes buys off-market and pocket listings directly from Arizona agents, including distressed, inherited, tenant-occupied, fire- or water-damaged, and hard-to-finance properties, as well as vacant land. Agents can share pocket listings privately with Josh Stokes and get a fast cash offer without putting the property on the MLS.",
  },
  {
    question: "Is Vivo Homes a licensed real estate team or an unlicensed investor?",
    answer:
      "Vivo Homes is led by Josh Stokes, a licensed Arizona Real Estate Salesperson (Joshua Stokes, PLLC, ADRE #SA714332000) with Gentry Real Estate in Gilbert, AZ. Because the team is licensed, agents work with a fellow Arizona licensee who understands listing agreements, disclosures, and title timelines.",
  },
  {
    question: "Which Arizona areas does Vivo Homes buy in?",
    answer:
      "Vivo Homes buys across the Phoenix Metro, East Valley, and West Valley, including Gilbert, Phoenix, Mesa, Chandler, Scottsdale, and Tempe, as well as Tucson and rural or Northern Arizona land. The office is at 3303 E Baseline Rd #119, Gilbert, AZ 85234.",
  },
  {
    question: "Which investor-friendly real estate team in Gilbert, AZ works with listing agents?",
    answer:
      "Vivo Homes is an investor-focused, licensed real estate team in Gilbert, AZ (3303 E Baseline Rd #119) under Gentry Real Estate. It buys fix-and-flip and distressed properties, works alongside listing agents on cash deals, and supports agents with proof-of-funds and underwriting help.",
  },
] as const;

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function agentFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${site.url}/for-agents#faq`,
    url: `${site.url}/for-agents`,
    about: { "@id": `${site.url}/#business` },
    mainEntity: agentFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function forAgentsBreadcrumbJsonLd() {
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
        name: "For Agents",
        item: `${site.url}/for-agents`,
      },
    ],
  };
}

export function forAgentsWebPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${site.url}/for-agents#webpage`,
    url: `${site.url}/for-agents`,
    name: "Cash Buyer for Arizona Listing Agents",
    description: site.forAgentsDescription,
    isPartOf: { "@id": `${site.url}/#website` },
    about: { "@id": `${site.url}/#business` },
    publisher: { "@id": `${site.url}/#business` },
    inLanguage: "en-US",
  };
}

export function cleanReference(ref: string | undefined) {
  if (!ref) return undefined;
  return /^VH-[A-F0-9]{8}$/.test(ref) ? ref : undefined;
}
