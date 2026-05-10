"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useLocale } from "next-intl";
import { useSearchParams } from "next/navigation";
import { useTheme } from "next-themes";
import {
  BookOpenText,
  ChevronDown,
  ClipboardList,
  FileText,
  LayoutGrid,
  LogOut,
  MessageSquareText,
  Moon,
  Sun,
  User,
} from "lucide-react";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { useAuth } from "@/hooks/useAuth";
import type { Resource } from "@/types";
import { Text } from "@/components/ui/Text";
import { useAppCopy } from "@/content/useAppCopy";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";

export default function Header() {
  const { theme, setTheme } = useTheme();
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const locale = useLocale();
  const { common, navigation, getRoleLabel } = useAppCopy();
  const [mounted, setMounted] = useState(false);
  const [showResources, setShowResources] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [resources, setResources] = useState<Resource[]>([]);
  const resourcesMenuRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    async function fetchResources() {
      try {
        const res = await fetch(`/api/resources?locale=${locale}`);
        const json = await res.json();

        if (json.success) {
          setResources(json.data ?? []);
        }
      } catch {
        // Resources are helpful, but not critical to the page.
      }
    }

    void fetchResources();
  }, [locale]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        resourcesMenuRef.current &&
        !resourcesMenuRef.current.contains(event.target as Node)
      ) {
        setShowResources(false);
      }

      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(event.target as Node)
      ) {
        setShowUserMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  async function handleLogout() {
    await logout();
  }

  const groupedResources = resources.reduce<Record<string, Resource[]>>(
    (acc, resource) => {
      (acc[resource.category] ??= []).push(resource);
      return acc;
    },
    {}
  );

  const activeNavKey = pathname.startsWith("/profile")
    ? "profile"
    : pathname === "/courses" ||
      pathname.startsWith("/courses/") ||
      pathname.startsWith("/tracks/")
      ? "courses"
      : pathname === "/assessments" || pathname.startsWith("/assessments/")
      ? "assessments"
      : pathname === "/dashboard" &&
        searchParams.get("section") === "assignments"
        ? "assignments"
        : "dashboard";

  const appNavItems = [
    {
      key: "dashboard",
      href: "/dashboard",
      label: navigation.dashboard,
      icon: LayoutGrid,
    },
    {
      key: "courses",
      href: "/courses",
      label: navigation.courses,
      icon: BookOpenText,
    },
    {
      key: "assessments",
      href: "/assessments",
      label: "Assessments",
      icon: ClipboardList,
    },
    // {
    //   key: "profile",
    //   href: "/profile",
    //   label: navigation.profile,
    //   icon: User,
    // },
  ] as const;

  function handleSectionNavigation(section: string) {
    setShowResources(false);
    setShowUserMenu(false);

    if (pathname === "/dashboard") {
      document.getElementById(section)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      return;
    }

    router.push(`/dashboard?section=${section}`);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 shadow-sm backdrop-blur-sm transition-colors duration-200 dark:border-gray-800 dark:bg-gray-900/95">
      <div className="mx-auto px-4 sm:px-6">
        <div className="flex h-20 items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <Link href="/dashboard" className="flex items-center flex-shrink-0">
              <span className="text-3xl font-bold tracking-tight text-primary">AI Academy</span>
            </Link>

            <nav className="hidden lg:flex items-center gap-2">
              {appNavItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeNavKey === item.key;
                const sharedClasses = [
                  "inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-sm font-semibold whitespace-nowrap transition-all duration-200",
                  isActive
                    ? "bg-primary text-white shadow-sm shadow-blue-200/60 dark:bg-primary dark:text-white dark:shadow-blue-950/40"
                    : "bg-transparent text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white",
                ].join(" ");

                if ("section" in item) {
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => handleSectionNavigation(item.section as string)}
                      className={sharedClasses}
                    >
                      <Icon className="h-4 w-4" />
                      <Text
                        as="span"
                        size="inherit"
                        weight="inherit"
                        color="primary"
                      >
                        {item.label}
                      </Text>
                    </button>
                  );
                }

                return (
                  <Link key={item.key} href={item.href} className={sharedClasses}>
                    <Icon className="h-4 w-4" />
                    <Text
                      as="span"
                      size="inherit"
                      weight="inherit"
                      color="primary"
                    >
                      {item.label}
                    </Text>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label={navigation.toggleTheme}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-secondary hover:bg-muted transition-colors duration-200 cursor-pointer"
            >
              {mounted ? (
                theme === "dark" ? (
                  <Sun className="w-5 h-5 fill-current" />
                ) : (
                  <Moon className="w-5 h-5 fill-current" />
                )
              ) : (
                <Text as="span" color="custom" className="block w-5 h-5" aria-hidden="true" />
              )}
            </button>

            <div className="relative" ref={resourcesMenuRef}>
              <button
                onClick={() => setShowResources((value) => !value)}
                className="flex items-center space-x-2 text-accent dark:text-primary hover:opacity-80 transition-opacity duration-200 cursor-pointer"
              >
                <MessageSquareText className="w-5 h-5" strokeWidth={2} />
                <Text
                  as="span"
                  size="lg"
                  weight="medium"
                  color="primary"
                  className="hidden sm:inline-block tracking-tight"
                >
                  {navigation.resources}
                </Text>
                <ChevronDown
                  strokeWidth={3}
                  className={`w-5 h-5 text-gray-400 transition-transform duration-200 cursor-pointer ${showResources ? "rotate-180" : ""}`}
                />
              </button>

              {showResources && (
                <div className="fixed left-4 right-4 top-[calc(var(--app-header-height)+0.5rem)] sm:absolute sm:top-full sm:left-auto sm:right-0 sm:mt-2 sm:w-80 max-h-[calc(100vh-var(--app-header-height)-2rem)] sm:max-h-96 overflow-y-auto rounded-lg border border-gray-200 bg-white py-2 shadow-lg z-50 dark:border-gray-700 dark:bg-gray-900">
                  {Object.entries(groupedResources).map(([category, items]) => (
                    <div key={category} className="px-4 py-2">
                      <Text
                        as="h3"
                        size="xs"
                        weight="semibold"
                        variant="muted"
                        className="uppercase tracking-wider mb-2"
                      >
                        {category}
                      </Text>
                      {items.map((resource) => (
                        <a
                          key={resource.id}
                          href={resource.file_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-start space-x-3 px-3 py-2 hover:bg-muted rounded-md transition-colors duration-150"
                          onClick={() => setShowResources(false)}
                        >
                          <FileText className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                          <div>
                            <Text size="sm" weight="medium">
                              {resource.title}
                            </Text>
                            {resource.description && (
                              <Text size="xs" variant="muted" className="mt-0.5">
                                {resource.description}
                              </Text>
                            )}
                          </div>
                        </a>
                      ))}
                    </div>
                  ))}
                  {resources.length === 0 && (
                    <Text
                      as="div"
                      size="sm"
                      variant="muted"
                      className="px-4 py-3 text-center"
                    >
                      {navigation.noResources}
                    </Text>
                  )}
                </div>
              )}
            </div>

            {/* <LanguageSwitcher /> */}

            <div className="relative" ref={userMenuRef}>
              <button
                onClick={() => setShowUserMenu((value) => !value)}
                className="flex items-center space-x-2 sm:space-x-3 px-2 sm:px-4 py-2 bg-gray-50 dark:bg-gray-800 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 cursor-pointer"
              >
                <div className="w-9 h-9 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="w-5 h-5 text-white" />
                </div>

                <div className="hidden sm:block text-sm text-left">
                  <Text weight="medium" className="leading-tight">
                    {user?.name ?? common.fallbackUserName}
                  </Text>
                  <Text size="xs" variant="muted" className="capitalize">
                    {getRoleLabel(user?.role)}
                  </Text>
                </div>

                <ChevronDown
                  className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${showUserMenu ? "rotate-180" : ""
                    }`}
                />
              </button>

              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-56 bg-card rounded-xl shadow-xl border border-border py-2 z-50 overflow-hidden">
                  {user && (
                    <div className="px-4 py-3 border-b border-border">
                      <Text size="sm" weight="medium" className="truncate">
                        {user.name}
                      </Text>
                      <Text
                        size="xs"
                        variant="muted"
                        className="truncate mt-0.5"
                      >
                        {user.email}
                      </Text>
                    </div>
                  )}

                  <div className="py-1">
                    <button
                      onClick={() => router.push("/profile")}
                      className="w-full flex items-center space-x-3 cursor-pointer px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-muted transition-colors duration-150"
                    >
                      <User className="w-4 h-4" />
                      <Text
                        as="span"
                        size="inherit"
                        weight="inherit"
                        color="primary"
                      >
                        {navigation.myProfile}
                      </Text>
                    </button>
                  </div>

                  <div className="border-t border-border my-1" />

                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center cursor-pointer space-x-3 px-4 py-2.5 text-sm text-danger dark:text-danger hover:bg-red-50 dark:hover:bg-primary transition-colors duration-150"
                  >
                    <LogOut className="w-4 h-4" />
                    <Text
                      as="span"
                      size="inherit"
                      weight="inherit"
                      color="primary"
                    >
                      {navigation.signOut}
                    </Text>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Navigation (Hidden on Desktop) */}
        <div className="flex lg:hidden h-14 items-center border-t border-border">
          <nav className="flex w-full items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {appNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeNavKey === item.key;
              const sharedClasses = [
                "inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-sm font-semibold whitespace-nowrap transition-all duration-200",
                isActive
                  ? "bg-primary text-white shadow-sm shadow-blue-200/60 dark:bg-primary dark:text-white dark:shadow-blue-950/40"
                  : "bg-transparent text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white",
              ].join(" ");

              if ("section" in item) {
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => handleSectionNavigation(item.section as string)}
                    className={sharedClasses}
                  >
                    <Icon className="h-4 w-4" />
                    <Text
                      as="span"
                      size="inherit"
                      weight="inherit"
                      color="primary"
                    >
                      {item.label}
                    </Text>
                  </button>
                );
              }

              return (
                <Link key={item.key} href={item.href} className={sharedClasses}>
                  <Icon className="h-4 w-4" />
                  <Text
                    as="span"
                    size="inherit"
                    weight="inherit"
                    color="primary"
                  >
                    {item.label}
                  </Text>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
