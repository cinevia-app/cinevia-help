export const VERSION = "0.1.2";
export const LANGUAGES = ["en", "de"] as const;
export type Language = (typeof LANGUAGES)[number];
