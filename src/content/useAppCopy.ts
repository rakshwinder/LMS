"use client";

import {useLocale} from "next-intl";
import {getCopy} from "./copy";

export function useAppCopy() {
  const locale = useLocale();
  return getCopy(locale);
}
