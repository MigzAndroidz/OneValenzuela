export const LANGS = ["en", "fil"] as const;
export type Lang = (typeof LANGS)[number];

export type Localized = Record<Lang, string>;
