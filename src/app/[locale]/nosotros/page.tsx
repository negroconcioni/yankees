import type {Metadata} from "next";
import {hasLocale} from "next-intl";
import {getTranslations, setRequestLocale} from "next-intl/server";
import {notFound} from "next/navigation";
import {Facts} from "@/components/Facts";
import {Faq} from "@/components/Faq";
import styles from "@/components/Nosotros.module.css";
import {Pair} from "@/components/Pair";
import {Photo} from "@/components/Photo";
import {routing, type Locale} from "@/i18n/routing";

type Props = {params: Promise<{locale: string}>};

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {locale} = await params;
  const t = await getTranslations({locale, namespace: "meta"});
  return {title: t("about")};
}

export default async function NosotrosPage({params}: Props) {
  const {locale: localeParam} = await params;
  if (!hasLocale(routing.locales, localeParam)) notFound();
  const locale = localeParam as Locale;
  setRequestLocale(locale);

  const t = await getTranslations({locale, namespace: "about"});
  const pages = await getTranslations({locale, namespace: "pages"});
  const photos = await getTranslations({locale, namespace: "photos"});

  return (
    <main>
      <div className="wrap phead">
        <span className="eyebrow">{t("eyebrow")}</span>
        <h1 className="t-xl">{pages("about.title")}</h1>
        <p className="lead">{t("lead")}</p>
      </div>

      <div className="wrap">
        <Photo
          src="/images/pompeya-canchas.jpg"
          alt={photos("pompeya")}
          ratio="pano"
          sizes="(max-width: 1440px) 100vw, 1440px"
        />
      </div>

      <div className="wrap sec">
        <span className="eyebrow">{t("workEyebrow")}</span>
        <h2 className={`t-lg ${styles.workTitle}`}>{t("workTitle")}</h2>
        <Facts
          items={[
            {title: t("writtenTitle"), text: t("writtenText")},
            {title: t("priceTitle"), text: t("priceText")},
            {title: t("termsTitle"), text: t("termsText")},
            {title: t("contactTitle"), text: t("contactText")},
          ]}
        />
      </div>

      <div className="wrap sec">
        <div className={styles.quotesHead}>
          <Pair title={t("quotesTitle")}>
            <p>{t("quotesNote")}</p>
          </Pair>
        </div>
        <div className={styles.quotes}>
          <figure>
            <blockquote>{t("quote1")}</blockquote>
            <figcaption>{t("quote1By")}</figcaption>
          </figure>
          <figure>
            <blockquote>{t("quote2")}</blockquote>
            <figcaption>{t("quote2By")}</figcaption>
          </figure>
          <figure>
            <blockquote>{t("quote3")}</blockquote>
            <figcaption>{t("quote3By")}</figcaption>
          </figure>
        </div>
      </div>

      <div className="wrap sec">
        <div className={styles.twoCol}>
          <h2 className="t-lg">{t("worriesTitle")}</h2>
          <Faq
            openFirst
            items={[
              {question: t("safe"), answer: t("safeText")},
              {question: t("visa"), answer: t("visaText")},
              {question: t("money"), answer: t("moneyText")},
              {question: t("group"), answer: t("groupText")},
            ]}
          />
        </div>
      </div>
    </main>
  );
}
