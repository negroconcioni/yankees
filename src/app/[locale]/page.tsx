import type {Metadata} from "next";
import {hasLocale} from "next-intl";
import {getTranslations, setRequestLocale} from "next-intl/server";
import {notFound} from "next/navigation";
import {Accent} from "@/components/Accent";
import {Facts} from "@/components/Facts";
import {Hero} from "@/components/Hero";
import {Pair} from "@/components/Pair";
import {Photo} from "@/components/Photo";
import {SectionHead} from "@/components/SectionHead";
import styles from "@/components/Home.module.css";
import {Link} from "@/i18n/navigation";
import {routing} from "@/i18n/routing";

type Props = {
  params: Promise<{locale: string}>;
};

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {locale} = await params;
  const t = await getTranslations({locale, namespace: "meta"});
  return {title: {absolute: t("homeFull")}};
}

export default async function HomePage({params}: Props) {
  const {locale} = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const hero = await getTranslations({locale, namespace: "hero"});
  const home = await getTranslations({locale, namespace: "home"});
  const photos = await getTranslations({locale, namespace: "photos"});
  const clubs = home.raw("clubs") as string[];

  return (
    <main>
      <Hero
        title={hero("title")}
        text={hero("text")}
        cta={hero("cta")}
        imageAlt={hero("imageAlt")}
        scroll={hero("scroll")}
      />

      <div className="wrap sec">
        <span className="eyebrow">{home("eyebrow")}</span>
        <p className={styles.intro}>
          {home("intro")} <em>{home("introEmphasis")}</em>
        </p>
        <div className={styles.stats}>
          <div>
            <b>{home("statDays")}</b>
            <span>{home("statDaysLabel")}</span>
          </div>
          <div>
            <b>{home("statGuests")}</b>
            <span>{home("statGuestsLabel")}</span>
          </div>
        </div>
      </div>

      <div className="wrap sec tight">
        <div className={styles.mosaic}>
          <Link className={`${styles.tile} ${styles.m1}`} href="/actividades">
            <Photo
              src="/images/golf-villa-allende-green.jpg"
              alt={photos("villaGreen")}
              ratio="tall"
              sizes="(max-width: 760px) 100vw, 42vw"
            />
            <div className={styles.cap}>
              <b>{home("golf")}</b>
              <span>{home("golfMeta")}</span>
            </div>
          </Link>
          <Link className={`${styles.tile} ${styles.m2}`} href="/actividades">
            <Photo
              src="/images/polo-partido.jpg"
              alt={photos("poloPartido")}
              ratio="wide"
              sizes="(max-width: 760px) 100vw, 50vw"
            />
            <div className={styles.cap}>
              <b>{home("polo")}</b>
              <span>{home("poloMeta")}</span>
            </div>
          </Link>
          <Link className={`${styles.tile} ${styles.m3}`} href="/actividades">
            <Photo
              src="/images/la-torgnole-mesa.jpg"
              alt={photos("torgnoleMesa")}
              ratio="square"
              sizes="(max-width: 760px) 100vw, 34vw"
            />
            <div className={styles.cap}>
              <b>{home("table")}</b>
              <span>{home("tableMeta")}</span>
            </div>
          </Link>
          <Link className={`${styles.tile} ${styles.m4}`} href="/como-funciona">
            <Photo
              src="/images/casa-alba-aerea.jpg"
              alt={photos("albaAerea")}
              ratio="wide"
              sizes="(max-width: 760px) 100vw, 42vw"
            />
            <div className={styles.cap}>
              <b>{home("stay")}</b>
              <span>{home("stayMeta")}</span>
            </div>
          </Link>
        </div>
      </div>

      <div className="wrap sec">
        <Pair title={home("clubsTitle")}>
          <p>{home("clubsText")}</p>
          <Link className="ghost" href="/actividades">
            {home("clubsCta")} <span className="arr">→</span>
          </Link>
        </Pair>
        <div className={styles.clubs}>
          <small>{home("playAt")}</small>
          {clubs.map((club) => (
            <span key={club}>{club}</span>
          ))}
        </div>
      </div>

      <Photo
        src="/images/caballos-alameda.jpg"
        alt={photos("caballosAlameda")}
        ratio="pano"
        bleed
        sizes="100vw"
      />

      <div className="wrap sec">
        <SectionHead eyebrow={home("withWhom")} title={home("operate")} />
        <Facts
          items={[
            {title: home("hostTitle"), text: home("hostText")},
            {title: home("proposalTitle"), text: home("proposalText")},
            {title: home("includedTitle"), text: home("includedText")},
            {title: home("reachTitle"), text: home("reachText")},
          ]}
        />
      </div>

      <div className="wrap">
        <Accent
          title={home("thinking")}
          text={home("sample")}
          placeholder="tu@email.com"
          submit={home("sendIt")}
          success={home("sampleOk")}
          note={home("oneEmail")}
          emailLabel="Email"
        />
      </div>

      <div className="wrap sec">
        <Pair title={home("tellUs")} titleSize="xl">
          <p>{home("reply")}</p>
          <Link className="pill" href="/contacto">
            {home("askDates")} <span className="arr">→</span>
          </Link>
        </Pair>
      </div>
    </main>
  );
}
