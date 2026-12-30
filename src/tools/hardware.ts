import type { Language } from "../constants.js";
import { knowledge } from "../knowledge.js";
import { tr } from "../locales.js";

export const MACHINES = ["none", "pi5", "pi4", "pi3_or_older", "nas", "linux_pc", "windows_pc", "mac"] as const;
export interface Wishes {
  dvds?: number; blurays?: number; uhds?: number; hddvds?: number;
  machine?: (typeof MACHINES)[number];
  apple_device?: boolean; away?: boolean;
}

/** GB per disc, smallest and largest (cinevia-sichern docs/checking.md) */
const SIZE = { dvds: [4, 8], blurays: [25, 50], uhds: [50, 100], hddvds: [15, 30] } as const;
const NAME = { dvds: "DVD", blurays: "Blu-ray", uhds: "4K UHD", hddvds: "HD DVD" } as const;
const DISKS = [1, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24];

export function recommendHardware(w: Wishes, lang: Language): string {
  const t = (k: Parameters<typeof tr>[1], v?: Record<string, string | number>) => tr(lang, k, v);
  const facts = knowledge.facts as Record<string, any>;
  const kinds = (Object.keys(SIZE) as Array<keyof typeof SIZE>).filter((k) => (w[k] ?? 0) > 0);
  const tb = (n: number) => (n < 1 ? `${Math.max(1, Math.round(n * 1000))} GB` : `${Math.round(n * 10) / 10} TB`).replace(".", lang === "de" ? "," : ".");
  const converts = (w.dvds ?? 0) > 0;
  const server = {
    none: `${t("hw.server.pi5")}${converts ? " " + t("hw.server.pi5.reason") : ""}`,
    pi5: t("hw.server.pi5own"), pi4: t("hw.server.pi4"), pi3_or_older: t("hw.server.pi3"), nas: t("hw.server.nas"),
    linux_pc: t("hw.server.linux"), windows_pc: t("hw.server.windows"), mac: t("hw.server.mac"),
  }[w.machine ?? "none"];

  const storage: string[] = [];
  if (kinds.length) {
    const sum = (i: 0 | 1) => kinds.reduce((a, k) => a + (w[k] ?? 0) * SIZE[k][i], 0) / 1000;
    const need = sum(1) * 1.2;
    const size = DISKS.find((d) => d >= need) ?? Math.ceil(need);
    storage.push(t("hw.disk.sum", { discs: kinds.map((k) => `${w[k]} ${NAME[k]}`).join(" + "), low: tb(sum(0)), high: tb(sum(1)), size, headroom: t("hw.disk.headroom") }));
    if (need > DISKS.at(-1)!) storage.push(t("hw.disk.split"));
  } else storage.push(t("hw.disk.none"));
  storage.push(t("hw.disk.kind"));

  const player = [t("hw.player.text", { minOS: facts.minOS[lang], price: facts.price[lang], appStore: facts.appStore })];
  if (w.apple_device === false) player.unshift(t("hw.player.noapple"));
  const drives = kinds.map((k) => t(`hw.drive.${{ dvds: "dvd", blurays: "bluray", uhds: "uhd", hddvds: "hddvd" }[k] as "dvd"}`));
  const parts = [
    `# ${t("hw.title")}`, `**${t("hw.server")}:** ${server}`, `**${t("hw.disk")}:** ${storage.join(" ")}`,
    `**${t("hw.net")}:** ${t("hw.net.text")}`, `**${t("hw.player")}:** ${player.join(" ")}`,
  ];
  if (drives.length) parts.push(`**${t("hw.drive")}:**\n${drives.map((d) => `- ${d}`).join("\n")}`);
  if (converts) parts.push(t("hw.convert"));
  if (w.away) parts.push(t("hw.away"));
  return [...parts, t("hw.next")].join("\n\n");
}
