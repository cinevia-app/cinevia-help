export const VERSION = "0.1.0";
export const LANGUAGES = ["en", "de"] as const;
export type Language = (typeof LANGUAGES)[number];
