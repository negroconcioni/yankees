import Image from "next/image";
import {Link} from "@/i18n/navigation";

type HeroProps = {
  title: string;
  text: string;
  cta: string;
  imageAlt: string;
  scroll: string;
};

export function Hero({title, text, cta, imageAlt, scroll}: HeroProps) {
  return (
    <div className="hero">
      <figure className="ph">
        <Image
          src="/images/hero-jinetes.jpg"
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
        />
      </figure>
      <div className="hero-text">
        <h1 className="t-display">{title}</h1>
        <div className="hero-side">
          <p>{text}</p>
          <Link className="ghost" href="/viajes">
            {cta} <span className="arr">→</span>
          </Link>
        </div>
      </div>
      <div className="scroll-cue" aria-hidden="true">
        <svg width="12" height="14" viewBox="0 0 12 14">
          <path d="M6 0v12M1 7l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <span>{scroll}</span>
      </div>
    </div>
  );
}
