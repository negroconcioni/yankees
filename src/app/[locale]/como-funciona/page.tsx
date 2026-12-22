import type {Metadata} from "next";
import {hasLocale} from "next-intl";
import {getTranslations, setRequestLocale} from "next-intl/server";
import {notFound} from "next/navigation";
import styles from "@/components/ComoFunciona.module.css";
import {Faq} from "@/components/Faq";
import {Pair} from "@/components/Pair";
import {Photo} from "@/components/Photo";
import {casas} from "@/data/casas";
import {routing, type Locale} from "@/i18n/routing";

type Props = {params: Promise<{locale: string}>};

const STEPS = [1, 2, 3, 4, 5, 6] as const;

const SEASON = [
  {key: "seasonGolf", levels: [2, 2, 3, 3, 3, 1, 1, 1, 2, 3, 3, 2]},
  {key: "seasonPolo", levels: [2, 2, 3, 3, 3, 2, 2, 2, 3, 3, 3, 2]},
  {key: "seasonWeather", levels: [2, 2, 3, 3, 2, 1, 1, 2, 3, 3, 3, 2]},
] as const;

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {locale} = await params;
  const t = await getTranslations({locale, namespace: "meta"});
  return {title: t("how")};
}

export default async function ComoFuncionaPage({params}: Props) {
  const {locale: localeParam} = await params;
  if (!hasLocale(routing.locales, localeParam)) notFound();
  const locale = localeParam as Locale;
  setRequestLocale(locale);

  const t = await getTranslations({locale, namespace: "how"});
  const pages = await getTranslations({locale, namespace: "pages"});
  const months = t("months").split(", ");
  const monthsFull = t("monthsFull").split(", ");
  const levelLabel = {
    1: t("off"),
    2: t("good"),
    3: t("prime"),
  } as const;

  return (
    <main>
      <div className="wrap phead">
        <span className="eyebrow">{t("eyebrow")}</span>
        <h1 className="t-xl">{pages("how.title")}</h1>
      </div>

      <div className="wrap sec tight">
        <ol className={styles.steps}>
          {STEPS.map((step) => (
            <li key={step}>
              <span className={styles.num}>{String(step).padStart(2, "0")}</span>
              <h3>{t(`step${step}Title`)}</h3>
              <p>{t(`step${step}Text`)}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="wrap sec" id="alojamiento">
        <span className="eyebrow">{t("stayEyebrow")}</span>
        <h2 className={`t-lg ${styles.stayTitle}`}>{t("stayTitle")}</h2>

        {casas.map((casa, index) => (
          <div key={casa.id}>
            <div className={`${styles.house} ${index > 0 ? styles.houseNext : ""}`}>
              <Photo
                src={casa.image}
                alt={casa.alt[locale]}
                ratio="tall"
                sizes="(max-width: 860px) 100vw, 50vw"
              />
              <div>
                <span className="eyebrow">{casa.place[locale]}</span>
                <h3 className={`t-lg ${styles.houseTitle}`}>{casa.name[locale]}</h3>
                <p>{casa.text[locale]}</p>
                <p className={styles.meta}>{casa.meta[locale]}</p>
                <ul className={styles.rows}>
                  {casa.amenities.map((item) => (
                    <li key={item.es}>{item[locale]}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className={styles.strip}>
              {casa.gallery.map((photo) => (
                <Photo
                  key={photo.image}
                  src={photo.image}
                  alt={photo.alt[locale]}
                  ratio="square"
                  sizes="(max-width: 760px) 50vw, 25vw"
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="wrap sec">
        <div className={styles.seasonHead}>
          <Pair title={t("seasonTitle")}>
            <p>{t("seasonText")}</p>
          </Pair>
        </div>
        <table className={styles.season}>
          <caption className="sr">{t("seasonTitle")}</caption>
          <thead>
            <tr>
              <th scope="col">
                <span className="sr">{t("seasonTitle")}</span>
              </th>
              {months.map((month) => (
                <th scope="col" key={month}>
                  {month}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SEASON.map((row) => {
              const activity = t(row.key);
              return (
                <tr key={row.key}>
                  <th scope="row">{activity}</th>
                  {row.levels.map((level, index) => {
                    const label = `${activity}, ${monthsFull[index]}: ${levelLabel[level]}`;
                    return (
                      <td key={`${row.key}-${months[index]}`}>
                        <span className={`${styles.sq} ${styles[`s${level}`]}`} title={label}>
                          <span className="sr">{label}</span>
                        </span>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
        <div className={styles.legend}>
          <span>
            <i className={`${styles.sq} ${styles.s3}`} />
            {t("prime")}
          </span>
          <span>
            <i className={`${styles.sq} ${styles.s2}`} />
            {t("good")}
          </span>
          <span>
            <i className={`${styles.sq} ${styles.s1}`} />
            {t("off")}
          </span>
        </div>
      </div>

      <div className="wrap sec">
        <span className="eyebrow">{t("surprisesEyebrow")}</span>
        <h2 className={`t-lg ${styles.blockTitle}`}>{t("surprisesTitle")}</h2>
        <div className={styles.twoCol}>
          <div>
            <p className={styles.label}>{t("notIncluded")}</p>
            <ul className={styles.plainRows}>
              <li>{t("notInsurance")}</li>
              <li>{t("notDrinks")}</li>
              <li>{t("notShopping")}</li>
              <li>{t("notTips")}</li>
            </ul>
          </div>
          <div>
            <p className={styles.label}>{t("tipsLabel")}</p>
            <ul className={styles.plainRows}>
              <li>{t("tipCaddie")}</li>
              <li>{t("tipGroom")}</li>
              <li>{t("tipHouse")}</li>
              <li>{t("tipDriver")}</li>
            </ul>
            <p className={styles.note}>{t("tipNote")}</p>
          </div>
        </div>
      </div>

      <div className="wrap sec">
        <div className={styles.twoCol}>
          <h2 className="t-lg">{t("faqTitle")}</h2>
          <Faq
            items={[
              {question: t("faqCost"), answer: t("faqCostText")},
              {question: t("faqExperience"), answer: t("faqExperienceText")},
              {question: t("faqClubs"), answer: t("faqClubsText")},
              {question: t("faqFlights"), answer: t("faqFlightsText")},
            ]}
          />
        </div>
      </div>
    </main>
  );
}
