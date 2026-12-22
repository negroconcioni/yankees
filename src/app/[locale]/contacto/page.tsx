import type {Metadata} from "next";
import {hasLocale} from "next-intl";
import {getTranslations, setRequestLocale} from "next-intl/server";
import {notFound} from "next/navigation";
import {io} from "next/cache";
import {Suspense} from "react";
import {ContactForm} from "@/components/ContactForm";
import styles from "@/components/Contacto.module.css";
import {routing, type Locale} from "@/i18n/routing";
import {parseConsultaQuery, upcomingMonths} from "@/lib/consulta-schema";

type SearchParams = Promise<{
  interes?: string | string[];
  duracion?: string | string[];
}>;

type Props = {
  params: Promise<{locale: string}>;
  searchParams: SearchParams;
};

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {locale} = await params;
  const t = await getTranslations({locale, namespace: "meta"});
  return {title: t("contact")};
}

async function ContactFormLoader({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: SearchParams;
}) {
  const query = await searchParams;
  await io();
  const parsed = parseConsultaQuery(query.interes, query.duracion);

  return (
    <ContactForm
      months={upcomingMonths(locale)}
      initialInterest={parsed.interest}
      initialLength={parsed.length}
    />
  );
}

export default async function ContactoPage({params, searchParams}: Props) {
  const {locale: localeParam} = await params;
  if (!hasLocale(routing.locales, localeParam)) notFound();
  const locale = localeParam as Locale;
  setRequestLocale(locale);

  const t = await getTranslations({locale, namespace: "contact"});
  const pages = await getTranslations({locale, namespace: "pages"});
  const footer = await getTranslations({locale, namespace: "footer"});

  return (
    <main>
      <div className="wrap phead">
        <span className="eyebrow">{t("eyebrow")}</span>
        <h1 className="t-xl">{pages("contact.title")}</h1>
        <p className="lead">{t("lead")}</p>
      </div>

      <div className={`wrap sec tight ${styles.consulta}`} id="consulta">
        <div className={styles.split}>
          <div className={styles.card}>
            <Suspense
              fallback={
                <ContactForm months={[]} initialInterest={null} initialLength={null} />
              }
            >
              <ContactFormLoader locale={locale} searchParams={searchParams} />
            </Suspense>
          </div>

          <div>
            <p className={styles.sideLabel}>{t("next")}</p>
            <ol className={styles.next}>
              <li>
                <b>1</b>
                <span>{t("next1")}</span>
              </li>
              <li>
                <b>2</b>
                <span>{t("next2")}</span>
              </li>
              <li>
                <b>3</b>
                <span>{t("next3")}</span>
              </li>
            </ol>

            <p className={`${styles.sideLabel} ${styles.direct}`}>{t("direct")}</p>
            <ul className={styles.cdata}>
              <li>
                <small>WhatsApp</small>
                <a href={`https://wa.me/${footer("phoneTel").replace("+", "")}`}>{footer("phone")}</a>
              </li>
              <li>
                <small>Email</small>
                <a href={`mailto:${footer("email")}`}>{footer("email")}</a>
              </li>
              <li>
                <small>Instagram</small>
                <a href="https://www.instagram.com/yankees.cordoba/">{footer("instagram")}</a>
              </li>
              <li>
                <small>{t("hours")}</small>
                <span>{t("hoursValue")}</span>
              </li>
            </ul>
            <p className={`${styles.note} ${styles.placeholder}`}>{t("placeholderNote")}</p>
          </div>
        </div>
      </div>
    </main>
  );
}
