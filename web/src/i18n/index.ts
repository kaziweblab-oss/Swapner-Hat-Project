import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import bnCommon from "./locales/bn/common.json";
import bnHome from "./locales/bn/home.json";
import enCommon from "./locales/en/common.json";
import enHome from "./locales/en/home.json";

i18n.use(initReactI18next).init({
  resources: {
    bn: {
      common: bnCommon,
      home: bnHome,
    },
    en: {
      common: enCommon,
      home: enHome,
    },
  },
  defaultNS: "common",
  fallbackLng: "bn",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
