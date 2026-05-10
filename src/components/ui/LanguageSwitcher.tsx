"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ChevronDown, Languages } from "lucide-react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { Text } from "@/components/ui/Text";

export default function LanguageSwitcher() {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();
  const t = useTranslations("LanguageSwitcher");
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  const languageMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        languageMenuRef.current &&
        !languageMenuRef.current.contains(event.target as Node)
      ) {
        setShowLanguageMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleLocaleChange(nextLocale: "en" | "es") {
    setShowLanguageMenu(false);

    if (nextLocale === locale) {
      return;
    }

    router.replace(pathname, { locale: nextLocale });
  }

  return (
    <div className="relative" ref={languageMenuRef}>
      <button
        onClick={() => setShowLanguageMenu((value) => !value)}
        className="flex items-center space-x-2 text-accent dark:text-primary hover:opacity-80 transition-opacity duration-200 cursor-pointer"
      >
        <Languages className="w-5 h-5" strokeWidth={2} />
        <Text
          as="span"
          size="lg"
          weight="medium"
          color="primary"
          className="hidden sm:inline-block tracking-tight"
        >
          {t("label")}
        </Text>
        <ChevronDown
          strokeWidth={3}
          className={`w-5 h-5 text-gray-400 transition-transform duration-200 cursor-pointer ${showLanguageMenu ? "rotate-180" : ""}`}
        />
      </button>

      {showLanguageMenu && (
        <div className="absolute right-0 mt-2 w-44 bg-card rounded-xl shadow-xl border border-border py-2 z-50 overflow-hidden">
          {([
            ["en", t("english")],
            ["es", t("spanish")],
          ] as const).map(([nextLocale, label]) => (
            <button
              key={nextLocale}
              type="button"
              onClick={() => handleLocaleChange(nextLocale)}
              className={`w-full flex items-center justify-between px-4 py-2.5 text-sm transition-colors duration-150 ${
                nextLocale === locale
                  ? "bg-gray-50 dark:bg-gray-800 text-accent dark:text-primary"
                  : "text-gray-700 dark:text-gray-300 hover:bg-muted"
              }`}
            >
              <Text
                as="span"
                size="inherit"
                weight="medium"
                color="primary"
              >
                {label}
              </Text>
              {nextLocale === locale && (
                <Text as="span" size="xs" weight="bold" color="primary">
                  {locale.toUpperCase()}
                </Text>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
