"use client";

import {useLocale, useTranslations} from "next-intl";
import {useEffect, useId, useState} from "react";
import {Link, usePathname} from "@/i18n/navigation";
import type {AppPathname} from "@/i18n/routing";
import {Mark} from "./Mark";

const leftLinks: {href: AppPathname; label: "experiences" | "trips" | "how"}[] = [
  {href: "/actividades", label: "experiences"},
  {href: "/viajes", label: "trips"},
  {href: "/como-funciona", label: "how"},
];

const drawerLinks: {href: AppPathname; label: "home" | "experiences" | "trips" | "how" | "about" | "inquire"}[] = [
  {href: "/", label: "home"},
  {href: "/actividades", label: "experiences"},
  {href: "/viajes", label: "trips"},
  {href: "/como-funciona", label: "how"},
  {href: "/nosotros", label: "about"},
  {href: "/contacto", label: "inquire"},
];

export function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const locale = useLocale();
  const isHome = pathname === "/";
  const routeKey = `${locale}${pathname}`;
  const drawerId = useId();
  const [overHero, setOverHero] = useState(isHome);
  const [openKey, setOpenKey] = useState<string | null>(null);
  const open = openKey === routeKey;

  useEffect(() => {
    const update = () => {
      if (!isHome) {
        setOverHero(false);
        return;
      }
      const hero = document.querySelector(".hero");
      const height = hero instanceof HTMLElement ? hero.offsetHeight : window.innerHeight;
      setOverHero(window.scrollY < height - 80);
    };

    update();
    const onResize = () => {
      if (window.innerWidth > 980) setOpenKey(null);
      update();
    };
    window.addEventListener("scroll", update, {passive: true});
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", onResize);
    };
  }, [isHome]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenKey(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className={`nav ${overHero ? "over" : "solid"}`}>
        <div className="nav-left">
          <button
            className="burger"
            type="button"
            aria-expanded={open}
            aria-controls={drawerId}
            onClick={() => setOpenKey(routeKey)}
          >
            <span className="sr">{t("menu")}</span>
            <svg width="24" height="10" viewBox="0 0 24 10" aria-hidden="true">
              <path d="M0 1h24M0 9h24" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
          {leftLinks.map((link) => (
            <Link
              key={link.href}
              className="nl"
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
            >
              {t(link.label)}
            </Link>
          ))}
        </div>
        <Link className="nav-brand" href="/" aria-label={t("brand")}>
          <Mark />
          <span>{t("brand")}</span>
        </Link>
        <div className="nav-right">
          <Link
            className="nl"
            href="/nosotros"
            aria-current={pathname === "/nosotros" ? "page" : undefined}
          >
            {t("about")}
          </Link>
          <LanguageSwitch />
          <Link
            className="nl cta"
            href="/contacto"
            aria-current={pathname === "/contacto" ? "page" : undefined}
          >
            <span>{t("inquire")}</span>
          </Link>
        </div>
      </header>
      <div
        className={`drawer${open ? " open" : ""}`}
        id={drawerId}
        aria-label={t("menu")}
        aria-hidden={!open}
      >
        <button className="ghost close" type="button" onClick={() => setOpenKey(null)}>
          {t("close")}
        </button>
        {drawerLinks.map((link) => (
          <Link key={link.href} href={link.href} onClick={() => setOpenKey(null)}>
            {t(link.label)}
          </Link>
        ))}
        <LanguageSwitch long />
      </div>
    </>
  );
}

function LanguageSwitch({long = false}: {long?: boolean}) {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const locale = useLocale();

  return (
    <div className="lang" role="group" aria-label={t("langLabel")}>
      <Link href={pathname} locale="es" aria-pressed={locale === "es"}>
        {long ? t("esLong") : t("es")}
      </Link>
      <Link href={pathname} locale="en" aria-pressed={locale === "en"}>
        {long ? t("enLong") : t("en")}
      </Link>
    </div>
  );
}
