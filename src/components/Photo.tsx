import Image from "next/image";
import styles from "./Photo.module.css";

export type PhotoRatio = "tall" | "taller" | "wide" | "pano" | "square";

type PhotoProps = {
  src: string;
  alt: string;
  ratio?: PhotoRatio;
  credit?: string;
  bleed?: boolean;
  compact?: boolean;
  sizes?: string;
  priority?: boolean;
  className?: string;
};

export function Photo({
  src,
  alt,
  ratio,
  credit,
  bleed = false,
  compact = false,
  sizes = "(max-width: 760px) 100vw, 50vw",
  priority = false,
  className,
}: PhotoProps) {
  const frameClass = [
    styles.frame,
    ratio ? styles[ratio] : "",
    bleed ? styles.bleed : "",
    compact ? styles.compact : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <figure className={styles.photo}>
      <div className={frameClass}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={styles.image} />
      </div>
      {credit ? <figcaption className={styles.credit}>{credit}</figcaption> : null}
    </figure>
  );
}
