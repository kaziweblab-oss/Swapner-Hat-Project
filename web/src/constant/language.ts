export const LANGUAGE = {
  BN: "bn",
  EN: "en",
} as const;

export type Language = (typeof LANGUAGE)[keyof typeof LANGUAGE];

export const LANGUAGE_OPTIONS = [
  { code: LANGUAGE.BN, label: "বাংলা" },
  { code: LANGUAGE.EN, label: "English" },
];

export const LANGUAGE_LABEL: Record<Language, string> = {
  [LANGUAGE.BN]: "বাংলা",
  [LANGUAGE.EN]: "English",
};
