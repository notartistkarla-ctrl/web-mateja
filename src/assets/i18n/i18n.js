import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./en.json";
import hr from "./hr.json";

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: en,
      },
      hr: {
        translation: hr,
      },
    },

    lng: "hr", // default jezik
    fallbackLng: "en", // ako nešto fali u HR, koristi EN

    interpolation: {
      escapeValue: false, // React već radi XSS zaštitu
    },
  });

export default i18n;
