import type { Language } from "../constants.js";
import { entry, knowledge, render } from "../knowledge.js";
import { tr } from "../locales.js";

export const STEPS = ["overview", "prepare", "films", "install", "browser", "app", "check"] as const;
export const TARGETS = ["pi", "linux", "docker"] as const;
type Step = (typeof STEPS)[number];
type Target = (typeof TARGETS)[number];

const topic = (id: string, lang: Language) => render(entry(id)!, lang);

export function setupGuide(step: Step, target: Target, lang: Language): string {
  const t = (k: Parameters<typeof tr>[1], v?: Record<string, string | number>) => tr(lang, k, v);
  const steps = STEPS.slice(1) as Exclude<Step, "overview">[];
  if (step === "overview") {
    return [`# ${t("guide.overview")}`, steps.map((s, i) => `${i + 1}. ${t(`guide.${s}`)} (step=${s})`).join("\n"),
      t("guide.start", { command: `\`${(knowledge.facts as Record<string, string>).setupCommand}\`` }), t("guide.rule")].join("\n\n");
  }
  const body: Record<typeof steps[number], () => string> = {
    prepare: () => (target === "pi" ? topic("pi-os", lang) : t(`guide.prepare.${target}`)),
    films: () => t("guide.films.text"),
    install: () => topic(target === "docker" ? "install-docker" : "install-script", lang),
    browser: () => `${topic("first-access", lang)}\n\n${topic("choose-folders", lang)}`,
    app: () => `${topic("get-the-app", lang)}\n\n${topic("pair", lang)}`,
    check: () => t("guide.check.text"),
  };
  const n = steps.indexOf(step), next = steps[n + 1];
  return [`**${t("guide.progress", { n: n + 1, total: steps.length, title: t(`guide.${step}`) })}**`, body[step](),
    next ? t("guide.next", { step: next }) : t("guide.done"), t("guide.rule")].join("\n\n");
}
