import type {Metadata} from "next";
import {hasLocale} from "next-intl";
import {getTranslations, setRequestLocale} from "next-intl/server";
import {notFound} from "next/navigation";
import {Extras} from "@/components/Extras";
import {Pair} from "@/components/Pair";
import {Photo} from "@/components/Photo";
import styles from "@/components/Viajes.module.css";
import {incluidos, paquetes} from "@/data/paquetes";
import {Link} from "@/i18n/navigation";
import {routing, type Locale} from "@/i18n/routing";

type Props = {params: Promise<{locale: string}>};

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {locale} = await params;
  const t = await getTranslations({locale, namespace: "meta"});
  return {title: t("trips")};
}

export default async function ViajesPage({params}: Props) {
  const {locale: localeParam} = await params;
  if (!hasLocale(routing.locales, localeParam)) notFound();
  const locale = localeParam as Locale;
  setRequestLocale(locale);

  const t = await getTranslations({locale, namespace: "trips"});
  const pages = await getTranslations({locale, namespace: "pages"});

  return (
    <main>
      <div className="wrap phead">
        <span className="eyebrow">{t("eyebrow")}</span>
        <h1 className="t-xl">{pages("trips.title")}</h1>
        <p className="lead">{t("lead")}</p>
      </div>

      <div className="wrap">
        <div className={styles.pkgs}>
          {paquetes.map((paquete) => (
            <article className={styles.pkg} key={paquete.id}>
              <Photo
                src={paquete.image}
                alt={paquete.alt[locale]}
                compact
                sizes="(max-width: 760px) 100vw, 50vw"
              />
              <div className={styles.top}>
                <h3>{paquete.name[locale]}</h3>
                <span>{paquete.nights[locale]}</span>
              </div>
              <p className={styles.desc}>{paquete.description[locale]}</p>
              <p className={styles.included}>{t("included")}</p>
              <ul className={styles.list}>
                {paquete.extras.map((extra) => (
                  <li className={styles.plus} key={extra.label.es}>
                    <span>{extra.label[locale]}</span>
                    <small>{extra.meta[locale]}</small>
                  </li>
                ))}
                {incluidos.map((item) => (
                  <li key={item.es}>
                    <span>{item[locale]}</span>
                  </li>
                ))}
              </ul>
              <Link
                className={`ghost ${styles.ask}`}
                href={{pathname: "/contacto", query: {duracion: String(paquete.days)}}}
              >
                {t("ask")} <span className="arr">→</span>
              </Link>
            </article>
          ))}
        </div>
      </div>

      <div className="wrap sec">
        <Pair title={t("customTitle")}>
          <p>{t("customText")}</p>
          <Link className="ghost" href={{pathname: "/contacto", query: {interes: "a-medida"}}}>
            {t("customCta")} <span className="arr">→</span>
          </Link>
        </Pair>
      </div>

      <Extras locale={locale} zonaOnPage={false} />

      <div className="wrap sec tight">
        <Pair title={t("datesTitle")} titleSize="xl">
          <p>{t("datesText")}</p>
          <Link className="pill" href="/contacto">
            {t("datesCta")} <span className="arr">→</span>
          </Link>
        </Pair>
      </div>
    </main>
  );
}
