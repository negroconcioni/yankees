import {getTranslations} from "next-intl/server";
import {Pair} from "@/components/Pair";
import {Photo} from "@/components/Photo";
import styles from "@/components/Extras.module.css";
import {extraDestinations, extraFishing, extraHills, type ExtraInterest, type ExtraPhotoCard} from "@/data/extras";
import {Link} from "@/i18n/navigation";
import type {Locale} from "@/i18n/routing";

type ExtrasProps = {
  locale: Locale;
  zonaOnPage?: boolean;
};

function creditLabel(locale: Locale, credit: string) {
  return locale === "es" ? `Foto: ${credit}` : `Photo: ${credit}`;
}

function PhotoCard({item, locale}: {item: ExtraPhotoCard; locale: Locale}) {
  return (
    <article className={styles.photoCard}>
      <Photo
        src={item.image}
        alt={item.alt[locale]}
        ratio="wide"
        credit={creditLabel(locale, item.credit)}
        sizes="(max-width: 560px) 100vw, (max-width: 1000px) 50vw, 25vw"
      />
      <span className={styles.meta}>{item.meta[locale]}</span>
      <h3>{item.title[locale]}</h3>
      <p>{item.text[locale]}</p>
    </article>
  );
}

function AskLink({interest, children}: {interest: ExtraInterest; children: string}) {
  return (
    <Link className="ghost" href={{pathname: "/contacto", query: {interes: interest}}}>
      {children} <span className="arr">→</span>
    </Link>
  );
}

export async function Extras({locale, zonaOnPage = true}: ExtrasProps) {
  const t = await getTranslations({locale, namespace: "extras"});

  return (
    <div className="wrap sec" id="extras">
      <span className="eyebrow">{t("eyebrow")}</span>
      <div className={styles.pairGap}>
        <Pair title={t("title")} titleSize="xl">
          <p>{t("text")}</p>
        </Pair>
      </div>

      <div className={styles.block}>
        <div className={styles.head}>
          <h3 className="t-md">{t("hillsTitle")}</h3>
          <AskLink interest="a-medida">{t("inquire")}</AskLink>
        </div>
        <div className={`${styles.grid} ${styles.three}`}>
          {extraHills.map((item) => (
            <div className={styles.xcard} key={item.id}>
              <h3>{item.title[locale]}</h3>
              <p>
                {item.text[locale]}
                {item.id === "paseos" ? (
                  <>
                    {" "}
                    {zonaOnPage ? (
                      <a href="#zona">{t("seeArea")}</a>
                    ) : (
                      <Link href={{pathname: "/actividades", hash: "zona"}}>{t("seeArea")}</Link>
                    )}
                  </>
                ) : null}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.block}>
        <div className={styles.head}>
          <h3 className="t-md">{t("keepTitle")}</h3>
          <AskLink interest="extension">{t("keepCta")}</AskLink>
        </div>
        <p className={styles.lead}>{t("keepText")}</p>
        <div className={`${styles.grid} ${styles.four}`}>
          {extraDestinations.map((item) => (
            <PhotoCard item={item} locale={locale} key={item.id} />
          ))}
        </div>
        <p className={styles.note}>{t("elsewhere")}</p>
      </div>

      <div className={styles.block}>
        <div className={styles.head}>
          <h3 className="t-md">{t("fishingTitle")}</h3>
          <AskLink interest="pesca">{t("fishingCta")}</AskLink>
        </div>
        <p className={styles.lead}>{t("fishingText")}</p>
        <div className={`${styles.grid} ${styles.two}`}>
          {extraFishing.map((item) => (
            <PhotoCard item={item} locale={locale} key={item.id} />
          ))}
        </div>
      </div>
    </div>
  );
}
