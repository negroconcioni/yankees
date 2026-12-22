import {defineRouting} from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['es', 'en'],
  defaultLocale: 'es',
  localePrefix: 'always',
  localeDetection: true,
  pathnames: {
    '/': '/',
    '/actividades': {
      es: '/actividades',
      en: '/experiences',
    },
    '/viajes': {
      es: '/viajes',
      en: '/trips',
    },
    '/como-funciona': {
      es: '/como-funciona',
      en: '/how-it-works',
    },
    '/nosotros': {
      es: '/nosotros',
      en: '/about',
    },
    '/contacto': {
      es: '/contacto',
      en: '/contact',
    },
  },
});

export type Locale = (typeof routing.locales)[number];
export type AppPathname = keyof typeof routing.pathnames;
