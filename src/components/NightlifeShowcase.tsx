import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { nightlifeShowcase } from "@/data/site";

const NIGHTLIFE_MOON = "#5B21B6";

const PHONES = [
  {
    src: "/screenshots/nightlife/discover-kwale.jpg",
    alt: "Travela Discover screen showing Night out in Kwale with club cards",
    caption: "Discover by county",
  },
  {
    src: "/screenshots/nightlife/pass-tandoori.jpg",
    alt: "Night pass detail for a Diani lounge with add to night out and door tips",
    caption: "Venue night pass",
  },
  {
    src: "/screenshots/nightlife/detail-shakatak.jpg",
    alt: "Shakatak Nightclub night-out tips and what to expect in the app",
    caption: "Tips before you go",
  },
] as const;

function MoonIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d="M21 14.5A8.5 8.5 0 0 1 9.5 3 7 7 0 1 0 21 14.5Z" />
    </svg>
  );
}

function PhoneMockup({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  return (
    <figure className="flex flex-col items-center">
      <div className="w-full max-w-[220px] rounded-[2.25rem] border border-line bg-surface p-2 shadow-[0_30px_60px_-45px_rgba(17,17,17,0.55)] sm:max-w-[240px]">
        <Image
          src={src}
          alt={alt}
          width={640}
          height={1391}
          sizes="(max-width: 640px) 45vw, 240px"
          className="h-auto w-full rounded-[1.75rem]"
        />
      </div>
      <figcaption className="mt-3 text-center text-xs font-semibold text-muted">{caption}</figcaption>
    </figure>
  );
}

export function NightlifeShowcase() {
  const { title, body, bullets, disclaimer } = nightlifeShowcase;

  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold">
            <span style={{ color: NIGHTLIFE_MOON }}>
              <MoonIcon className="h-3.5 w-3.5" />
            </span>
            {nightlifeShowcase.eyebrow}
          </span>
          <h2 className="mt-5 text-3xl font-semibold sm:text-4xl">{title}</h2>
          <p className="mt-4 text-base leading-relaxed text-muted">{body}</p>
          <ul className="mt-6 space-y-3">
            {bullets.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink">
                <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-xs leading-relaxed text-muted">{disclaimer}</p>
          <Link
            href="/download"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-ink/85"
          >
            Get the app for the full night-out experience
            <Icon name="arrow" className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-3 gap-3 sm:gap-5">
          {PHONES.map((phone) => (
            <PhoneMockup key={phone.src} {...phone} />
          ))}
        </div>
      </div>
    </section>
  );
}