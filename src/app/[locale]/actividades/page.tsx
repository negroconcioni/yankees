import type {Metadata} from "next";
import type {ReactNode} from "react";
import {hasLocale} from "next-intl";
import {getTranslations, setRequestLocale} from "next-intl/server";
import {notFound} from "next/navigation";
import styles from "@/components/Actividades.module.css";
import {Extras} from "@/components/Extras";
import {Facts} from "@/components/Facts";
import {Pair} from "@/components/Pair";
import {Photo} from "@/components/Photo";
import {canchas} from "@/data/canchas";
import {routing, type Locale} from "@/i18n/routing";

type Props = {params: Promise<{locale: string}>};

const rich = {
  b: (chunks: ReactNode) => <b>{chunks}</b>,
};

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {locale} = await params;
  const t = await getTranslations({locale, namespace: "meta"});
  return {title: t("experiences")};
}

export default async function ExperienciasPage({params}: Props) {
  const {locale: localeParam} = await params;
  if (!hasLocale(routing.locales, localeParam)) notFound();
  const locale = localeParam as Locale;
  setRequestLocale(locale);

  const t = await getTranslations({locale, namespace: "experiences"});
  const pages = await getTranslations({locale, namespace: "pages"});
  const photos = await getTranslations({locale, namespace: "photos"});

  return (
    <main>
      <div className="wrap phead">
        <span className="eyebrow">{t("eyebrow")}</span>
        <h1 className="t-xl">{pages("experiences.title")}</h1>
        <p className="lead">{t("lead")}</p>
      </div>

      <div id="golf">
        <div className="wrap">
          <Photo
            src="/images/golf-el-terron-atardecer.jpg"
            alt={photos("terronAtardecer")}
            ratio="pano"
            sizes="(max-width: 1440px) 100vw, 1440px"
            priority
          />
        </div>
        <div className="wrap sec">
          <div className={`${styles.split} ${styles.top}`}>
            <h2 className="t-xl">{t("golfTitle")}</h2>
            <div>
              <p>{t("golfText")}</p>
              <ul className={styles.rows}>
                <li>{t.rich("caddie", rich)}</li>
                <li>{t.rich("cart", rich)}</li>
                <li>{t.rich("rental", rich)}</li>
                <li>{t.rich("lunch", rich)}</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="wrap">
          <div className={styles.courses}>
            {canchas.map((cancha) => (
              <a className={styles.card} href="#golf" key={cancha.id}>
                <Photo
                  src={cancha.image}
                  alt={cancha.alt[locale]}
                  ratio="wide"
                  sizes="(max-width: 640px) 100vw, (max-width: 1100px) 33vw, 20vw"
                />
                <span className={styles.meta}>{cancha.meta[locale]}</span>
                <h3>{cancha.name[locale]}</h3>
                <p>{cancha.text[locale]}</p>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="wrap sec" id="polo">
        <div className={`${styles.split} ${styles.rev}`}>
          <div className={styles.media}>
            <Photo src="/images/polo-caballos.jpg" alt={photos("poloCaballos")} ratio="taller" sizes="(max-width: 640px) 100vw, 30vw" />
            <Photo src="/images/polo-yeguas.jpg" alt={photos("poloYeguas")} ratio="square" sizes="(max-width: 640px) 100vw, 22vw" />
          </div>
          <div>
            <span className="eyebrow">{t("poloEyebrow")}</span>
            <h2 className="t-xl">{t("poloTitle")}</h2>
            <p>{t("poloText")}</p>
            <ul className={styles.rows}>
              <li>{t.rich("clinic", rich)}</li>
              <li>{t.rich("match", rich)}</li>
              <li>{t.rich("ride", rich)}</li>
            </ul>
          </div>
        </div>
        <div className={styles.gallery}>
          <Photo src="/images/polo-pelota.jpg" alt={photos("poloPelota")} sizes="(max-width: 760px) 50vw, 25vw" />
          <div className={styles.g2}>
            <Photo src="/images/polo-luna.jpg" alt={photos("poloLuna")} ratio="taller" sizes="(max-width: 760px) 50vw, 18vw" />
          </div>
          <div className={styles.g3}>
            <Photo src="/images/polo-equipos.jpg" alt={photos("poloEquipos")} sizes="(max-width: 760px) 50vw, 24vw" />
          </div>
          <div className={styles.g4}>
            <Photo src="/images/polo-arco.jpg" alt={photos("poloArco")} ratio="square" sizes="(max-width: 760px) 50vw, 22vw" />
          </div>
        </div>
      </div>

      <div className="wrap sec" id="vinos">
        <div className={styles.pairGap}>
          <Pair title={t("tableTitle")} titleSize="xl">
            <p>{t("tableText")}</p>
          </Pair>
        </div>
        <div className={`${styles.split} ${styles.block}`}>
          <div className={styles.media}>
            <Photo src="/images/la-torgnole-mesa.jpg" alt={photos("torgnoleMesa")} ratio="taller" sizes="(max-width: 640px) 100vw, 30vw" />
            <Photo src="/images/la-torgnole-noche.jpg" alt={photos("torgnoleNoche")} ratio="square" sizes="(max-width: 640px) 100vw, 22vw" />
          </div>
          <div>
            <span className="eyebrow">{t("torgnolePlace")}</span>
            <h3 className={`t-lg ${styles.placeTitle}`}>{t("torgnoleName")}</h3>
            <p>{t("torgnoleText")}</p>
          </div>
        </div>
        <div className={`${styles.split} ${styles.rev}`}>
          <div className={styles.media}>
            <Photo src="/images/terra-camiare-barricas.jpg" alt={photos("barricas")} ratio="taller" sizes="(max-width: 640px) 100vw, 30vw" />
            <Photo src="/images/terra-camiare-restaurante.jpg" alt={photos("terraRestaurante")} ratio="square" sizes="(max-width: 640px) 100vw, 22vw" />
          </div>
          <div>
            <span className="eyebrow">{t("terraPlace")}</span>
            <h3 className={`t-lg ${styles.placeTitle}`}>{t("terraName")}</h3>
            <p>{t("terraText")}</p>
          </div>
        </div>
        <div className={`${styles.split} ${styles.blockLast}`}>
          <Photo src="/images/asado-aire-libre.jpg" alt={photos("asado")} ratio="tall" sizes="(max-width: 860px) 100vw, 50vw" />
          <div>
            <span className="eyebrow">{t("asadoEyebrow")}</span>
            <h3 className={`t-lg ${styles.placeTitle}`}>{t("asadoTitle")}</h3>
            <p>{t("asadoText")}</p>
          </div>
        </div>
        <Facts
          className={styles.factsGap}
          columns={2}
          items={[
            {title: t("clubLunchTitle"), text: t("clubLunchText")},
            {title: t("moreTitle"), text: t("moreText")},
          ]}
        />
      </div>

      <div className="wrap sec" id="zona">
        <div className={styles.pairGapSm}>
          <Pair title={t("areaTitle")} titleSize="xl">
            <p>{t("areaText")}</p>
          </Pair>
        </div>
        <div className={styles.zona}>
          <article className={styles.card}>
            <Photo src="/images/zona-santa-catalina.jpg" alt={photos("catalina")} ratio="wide" sizes="(max-width: 640px) 100vw, (max-width: 980px) 50vw, 25vw" />
            <span className={styles.meta}>{t("catalinaMeta")}</span>
            <h3>{t("catalinaName")}</h3>
            <p>{t("catalinaText")}</p>
          </article>
          <article className={styles.card}>
            <Photo src="/images/zona-estancia-la-paz.jpg" alt={photos("estanciaLapaz")} ratio="wide" sizes="(max-width: 640px) 100vw, (max-width: 980px) 50vw, 25vw" />
            <span className={styles.meta}>{t("lapazMeta")}</span>
            <h3>{t("lapazName")}</h3>
            <p>{t("lapazText")}</p>
          </article>
          <article className={styles.card}>
            <Photo src="/images/zona-tres-cascadas.jpg" alt={photos("cascadas")} ratio="wide" sizes="(max-width: 640px) 100vw, (max-width: 980px) 50vw, 25vw" />
            <span className={styles.meta}>{t("fallsMeta")}</span>
            <h3>{t("fallsName")}</h3>
            <p>{t("fallsText")}</p>
          </article>
          <article className={styles.card}>
            <Photo src="/images/zona-camino-del-pungo.jpg" alt={photos("pungo")} ratio="wide" sizes="(max-width: 640px) 100vw, (max-width: 980px) 50vw, 25vw" />
            <span className={styles.meta}>{t("pungoMeta")}</span>
            <h3>{t("pungoName")}</h3>
            <p>{t("pungoText")}</p>
          </article>
        </div>
      </div>

      <Extras locale={locale} />
    </main>
  );
}
