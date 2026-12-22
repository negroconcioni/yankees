import {getTranslations, setRequestLocale} from "next-intl/server";
import type {Locale} from "@/i18n/routing";

const titles = {
  experiences: "experiences",
  trips: "trips",
  how: "how",
  about: "about",
  contact: "contact",
} as const;

type PageTitleProps = {
  locale: Locale;
  name: keyof typeof titles;
};

export async function PageTitle({locale, name}: PageTitleProps) {
  setRequestLocale(locale);
  const t = await getTranslations({locale, namespace: "pages"});

  return (
    <main>
      <div className="wrap phead">
        <h1 className="t-xl">{t(`${titles[name]}.title`)}</h1>
      </div>
    </main>
  );
}
