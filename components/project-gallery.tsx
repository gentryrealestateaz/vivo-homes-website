import Image from "next/image";
import { projectGallery, site } from "@/lib/site";

export function ProjectGallery() {
  return (
    <div className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-10">
      {projectGallery.map((item) => (
        <a
          key={item.src}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
        >
          <div className="relative aspect-[4/3] overflow-hidden bg-stone">
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
            />
          </div>
          <p className="mt-3 text-[10px] font-medium uppercase tracking-[0.18em] text-ink/50">
            {item.label}
          </p>
          <p className="mt-1 font-serif text-xl font-light leading-tight tracking-[0.01em] text-ink-deep group-hover:underline group-hover:decoration-black/20 group-hover:underline-offset-4">
            {item.title}
          </p>
          <p className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-ink/45 transition group-hover:text-ink">
            View on Zillow ↗
          </p>
        </a>
      ))}

      <div className="bg-ink-deep text-white">
        <div className="flex aspect-[4/3] flex-col justify-between p-5">
          <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/55">
            100+ monthly closings
          </p>
          <div>
            <p className="font-serif text-[1.65rem] font-light leading-tight tracking-[0.01em]">
              More 2026 projects in motion.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-white/75">
              Have a distressed property in Arizona?
            </p>
            <a
              href={site.smsHref}
              className="mt-4 inline-flex text-[11px] font-medium uppercase tracking-[0.18em] text-white/80 underline decoration-white/30 underline-offset-4 hover:text-white"
            >
              Text Josh
            </a>
            <a
              href={site.emailHref}
              className="mt-2 block text-[12px] tracking-[0.01em] text-white/70 underline decoration-white/25 underline-offset-4 hover:text-white"
            >
              {site.email}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
