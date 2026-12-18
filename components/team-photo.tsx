import Image from "next/image";

const caption = "The Vivo Homes team, outside the Gentry Real Estate office.";

export function TeamPhoto({
  priority = false,
  tone = "light",
  className = "",
}: {
  priority?: boolean;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <figure className={`w-full max-w-[560px] ${className}`}>
      <Image
        src="/images/team-photo.jpg"
        alt={caption}
        width={560}
        height={420}
        priority={priority}
        sizes="(min-width: 1024px) 560px, 100vw"
        className="h-auto w-full"
      />
      <figcaption
        className={`mt-3 text-[12px] uppercase tracking-[0.16em] ${
          tone === "dark" ? "text-white/70" : "text-ink/60"
        }`}
      >
        {caption}
      </figcaption>
    </figure>
  );
}
