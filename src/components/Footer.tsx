import {getTranslations} from "next-intl/server";
import {Link} from "@/i18n/navigation";
import type {AppPathname} from "@/i18n/routing";
import {Mark} from "./Mark";
import {NewsletterForm} from "./NewsletterForm";

const nav: {href: AppPathname; label: "experiences" | "trips" | "how" | "about" | "inquire"}[] = [
  {href: "/actividades", label: "experiences"},
  {href: "/viajes", label: "trips"},
  {href: "/como-funciona", label: "how"},
  {href: "/nosotros", label: "about"},
  {href: "/contacto", label: "inquire"},
];

export async function Footer() {
  const t = await getTranslations("footer");

  return (
    <footer className="foot">
      <div className="foot-card">
        <div className="foot-head">
          <Link className="foot-brand" href="/" aria-label={t("brand")}>
            <Mark />
            <span className="foot-name">{t("brand")}</span>
            <span className="foot-tag">
              {t("taglineLine1")}
              <br />
              {t("taglineLine2")}
            </span>
          </Link>
          <div className="foot-social">
            <Link href="/contacto">{t("instagram")}</Link>
            <Link href="/contacto">{t("whatsapp")}</Link>
          </div>
        </div>
        <div className="foot-cols">
          <div>
            <h4>{t("navigation")}</h4>
            <ul className="foot-nav">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{t(item.label)}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>{t("contact")}</h4>
            <p className="foot-big">
              <a href={`mailto:${t("email")}`}>{t("email")}</a>
            </p>
            <h4>{t("country")}</h4>
            <p className="foot-big">{t("place")}</p>
            <h4>{t("whatsapp")}</h4>
            <p className="foot-big">
              <a href={`tel:${t("phoneTel")}`}>{t("phone")}</a>
            </p>
          </div>
          <div>
            <h4>{t("newsletter")}</h4>
            <p className="foot-big">{t("newsletterText")}</p>
            <NewsletterForm
              emailLabel={t("emailLabel")}
              placeholder={t("emailPlaceholder")}
              submit={t("subscribe")}
            />
            <p className="foot-fine">{t("newsletterFine")}</p>
          </div>
        </div>
        <div className="foot-bottom">
          <span>{t("copyright")}</span>
          <span className="foot-links">
            <Link href="/contacto">{t("terms")}</Link>
            {" · "}
            <Link href="/contacto">{t("privacy")}</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
