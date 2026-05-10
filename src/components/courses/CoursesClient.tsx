"use client";

import { useEffect, useState } from "react";
import { useLocale } from "next-intl";
import {
  BookOpen,
  Clock,
  Users,
  Award,
  Star,
  Search,
  ChevronRight,
  Play,
} from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, Badge, Text } from "@/components/ui";
import { Button } from "@/components/ui/Button";
import { useAppCopy } from "@/content/useAppCopy";
import { useRouter } from "@/i18n/navigation";
import FeaturedCourseCard from "./FeaturedCourseCard";

interface CourseData {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  level: string;
  duration: number;
  rating?: number;
  enrolledCount?: number;
  cmeCredits?: number;
}

type FilterTab = "all" | "advanced" | "intermediate" | "beginner";

function CourseCardSkeleton() {
  return (
    <div className="bg-card rounded-2xl border border-border overflow-hidden animate-pulse">
      <div className="h-48 bg-muted" />
      <div className="p-5 space-y-3">
        <div className="h-3 bg-muted rounded-full w-20" />
        <div className="h-5 bg-muted rounded-full w-3/4" />
        <div className="h-4 bg-muted rounded-full w-full" />
        <div className="h-4 bg-muted rounded-full w-2/3" />
        <div className="flex gap-3 pt-1">
          <div className="h-3 bg-muted rounded-full w-16" />
          <div className="h-3 bg-muted rounded-full w-16" />
        </div>
        <div className="h-10 bg-muted rounded-xl mt-2" />
      </div>
    </div>
  );
}

const FILTER_TABS: { key: FilterTab; label: string }[] = [
  { key: "all", label: "All courses" },
  { key: "advanced", label: "Advanced" },
  { key: "intermediate", label: "Intermediate" },
  { key: "beginner", label: "Beginner" },
];

export default function CoursesClient() {
  const [courses, setCourses] = useState<CourseData[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<FilterTab>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const locale = useLocale();
  const { dashboardCopy } = useAppCopy();
  const router = useRouter();

  useEffect(() => {
    async function fetchCourses() {
      setLoading(true);
      try {
        const res = await fetch(`/api/courses?locale=${locale}`);
        const json = await res.json();
        if (json.success) {
          setCourses(json.data ?? []);
        }
      } catch {
        // fail gracefully
      } finally {
        setLoading(false);
      }
    }
    void fetchCourses();
  }, [locale]);

  const filteredCourses = courses.filter((course) => {
    const matchesFilter =
      activeFilter === "all" ||
      course.level.toLowerCase() === activeFilter;
    const matchesSearch =
      searchQuery.trim() === "" ||
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <DashboardLayout>
      <div className="space-y-6 pb-10">

        {/* ── Top Bar: Search + Filter Tabs ───────────────────────── */}
        <section className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {/* Filter tabs */}
          <div className="flex items-center gap-1 p-1 bg-muted rounded-xl flex-shrink-0">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveFilter(tab.key)}
                className={[
                  "px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap",
                  activeFilter === tab.key
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-gray-700 dark:hover:text-gray-300",
                ].join(" ")}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative flex-1 max-w-sm sm:ml-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            <input
              type="text"
              placeholder="Search courses…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border border-border bg-card text-foreground placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-lilly-red/30 focus:border-lilly-red transition-all"
            />
          </div>
        </section>

        {/* ── Course Grid ──────────────────────────────────────────── */}
        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <CourseCardSkeleton key={n} />
            ))}
          </div>
        ) : filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course) => (
              <FeaturedCourseCard
                key={course.id}
                id={course.id}
                title={course.title}
                description={course.description}
                thumbnail={course.thumbnail}
                level={course.level}
              />
            ))}
          </div>
        ) : courses.length === 0 ? (
          /* No courses at all */
          <Card className="rounded-2xl p-12 text-center mx-auto max-w-lg">
            <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-4">
              <BookOpen className="w-8 h-8 text-gray-400" />
            </div>
            <Text as="h2" size="2xl" weight="bold" className="mb-2">
              {dashboardCopy.noTracksFound}
            </Text>
            <Text size="sm" color="secondary" className="mb-6">
              Check back soon — new programs are added regularly.
            </Text>
            <Button
              variant="outline"
              onClick={() => router.push("/dashboard")}
            >
              Go to dashboard
            </Button>
          </Card>
        ) : (
          /* No search / filter results */
          <Card className="rounded-2xl p-12 text-center mx-auto max-w-lg">
            <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <Text as="h2" size="xl" weight="bold" className="mb-2">
              No courses match your search
            </Text>
            <Text size="sm" color="secondary" className="mb-6">
              Try adjusting your filters or search term.
            </Text>
            <Button
              variant="ghost"
              onClick={() => { setSearchQuery(""); setActiveFilter("all"); }}
            >
              Clear filters
            </Button>
          </Card>
        )}

      </div>
    </DashboardLayout>
  );
}
