import {normalizeAppLocale, type AppLocale} from "@/i18n/config";
import * as en from "./en";
import * as es from "./es";

export function getCopy(locale: string | null | undefined) {
  return normalizeAppLocale(locale) === "es" ? es : en;
}

export type CopyDictionary = ReturnType<typeof getCopy>;
export type {AppLocale};
