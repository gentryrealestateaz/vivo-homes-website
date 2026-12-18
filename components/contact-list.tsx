import { site } from "@/lib/site";

export function ContactList({ tone = "light" }: { tone?: "light" | "dark" }) {
  const link = tone === "dark" ? "text-white" : "text-ink";
  const muted = tone === "dark" ? "text-white/65" : "text-ink/60";

  return (
    <ul className="space-y-4 text-[15px] leading-snug">
      <li>
        <a href={site.smsHref} className={`font-medium underline decoration-1 underline-offset-4 ${link}`}>
          Text Josh on the team today
        </a>
        <p className={`mt-1 text-sm tracking-[0.04em] ${link}`}>{site.phoneCompact}</p>
        <p className={`mt-1 text-sm ${muted}`}>Text gets the fastest response. Call the same number if you prefer.</p>
      </li>
      <li>
        <a href={site.telHref} className={link}>
          Call {site.phoneDisplay}
        </a>
      </li>
      <li>
        <a href={site.emailHref} className={link}>
          {site.email}
        </a>
      </li>
      <li>
        <a href={site.mapsHref} className={link} target="_blank" rel="noreferrer">
          {site.addressFull}
        </a>
      </li>
    </ul>
  );
}
