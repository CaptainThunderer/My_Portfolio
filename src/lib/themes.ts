import type { ThemeId } from "@/types";

export interface ThemeMeta {
  id: ThemeId;
  label: string;
  subtitle: string;
  swatchA: string;
  swatchB: string;
}

export const themes: Record<ThemeId, string> = {
  "616": "EARTH-616",
  "42": "EARTH-42",
  "1610": "EARTH-1610",
};

export const themeList: ThemeMeta[] = [
  { id: "616", label: "EARTH-616", subtitle: "Dark · Red & Electric Blue", swatchA: "#E52B43", swatchB: "#1676D2" },
  { id: "42", label: "EARTH-42", subtitle: "Light Mode · Ivory & Red", swatchA: "#F6F4EF", swatchB: "#D9263E" },
  { id: "1610", label: "EARTH-1610", subtitle: "Dark · Red & Cosmic Purple", swatchA: "#E52B43", swatchB: "#9B5DE5" },
];

export const isTheme = (v: unknown): v is ThemeId =>
  typeof v === "string" && Object.hasOwn(themes, v);
