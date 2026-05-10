"use client";

import { useEffect, useState } from "react";
import { useLocale } from "next-intl";
import { useSearchParams } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  Award,
  BookOpenText,
  Clock3,
  Sparkles,
} from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, Text } from "@/components/ui";
import { Button } from "@/components/ui/Button";
import { useAppCopy } from "@/content/useAppCopy";
import { useRouter } from "@/i18n/navigation";

interface CourseData {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  level: string;
  duration: number;
  cmeCredits: number;
}

interface MetricCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  note: string;
  iconClassName: string;
  iconSurfaceClassName: string;
}

function MetricCard({
  icon: Icon,
  label,
  value,
  note,
  iconClassName,
  iconSurfaceClassName,
}: MetricCardProps) {
  return (
    <Card className="rounded-[1.75rem] p-5">
      <div
        className={[
          "mb-5 flex h-12 w-12 items-center justify-center rounded-2xl",
          iconSurfaceClassName,
        ].join(" ")}
      >
        <Icon className={iconClassName} />
      </div>
      <Text
        as="p"
        size="xs"
        weight="semibold"
        className="uppercase tracking-[0.22em] text-secondary dark:text-gray-400"
      >
        {label}
      </Text>
      <Text as="p" size="4xl" weight="bold" className="mt-3 leading-none">
        {value}
      </Text>
      <Text size="sm" color="secondary" className="mt-3">
        {note}
      </Text>
    </Card>
  );
}

function getInitials(title: string) {
  return title
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
}

export default function DashboardClient() {
  const [courses, setCourses] = useState<CourseData[]>([]);
  const [loading, setLoading] = useState(true);
  const locale = useLocale();
  const searchParams = useSearchParams();
  const router = useRouter();
  const { dashboardCopy } = useAppCopy();

  useEffect(() => {
    async function fetchCourses() {
      setLoading(true);
      try {
        const res = await fetch(`/api/courses?locale=${locale}`);
        const json = await res.json();
        if (json.success) setCourses(json.data ?? []);
      } catch {
        // errors handled gracefully
      } finally {
        setLoading(false);
      }
    }

    void fetchCourses();
  }, [locale]);

  useEffect(() => {
    const section = searchParams.get("section");

    if (!section || loading) {
      return;
    }

    const animationFrameId = window.requestAnimationFrame(() => {
      document.getElementById(section)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });

    return () => window.cancelAnimationFrame(animationFrameId);
  }, [loading, searchParams]);

  const accentThemes = [
    {
      tile: "bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary",
      bar: "bg-primary",
      dot: "bg-primary",
    },
    {
      tile: "bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary",
      bar: "bg-primary",
      dot: "bg-primary",
    },
    {
      tile: "bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary",
      bar: "bg-primary",
      dot: "bg-primary",
    },
  ] as const;

  const progressValues = [72, 48, 89];
  const totalHours = Math.round(
    courses.reduce((sum, course) => sum + course.duration, 0) / 60,
  );
  const totalCredits = courses.reduce(
    (sum, course) => sum + (course.cmeCredits ?? 0),
    0,
  );
  const advancedCount = courses.filter(
    (course) => course.level.toLowerCase() === "advanced",
  ).length;

  const continueLearningItems = courses.map((course, index) => {
    const progress = progressValues[index % progressValues.length];
    const moduleCount = Math.max(4, Math.round(course.duration / 120));
    const completedModules = Math.max(
      1,
      Math.min(moduleCount, Math.round((moduleCount * progress) / 100)),
    );

    return {
      ...course,
      progress,
      moduleCount,
      completedModules,
      theme: accentThemes[index % accentThemes.length],
    };
  });

  const overallCompletion =
    continueLearningItems.length > 0
      ? Math.round(
        continueLearningItems.reduce(
          (sum, course) => sum + course.progress,
          0,
        ) / continueLearningItems.length,
      )
      : 0;

  const activityVerbs = [
    dashboardCopy.recentActivity.completed,
    dashboardCopy.recentActivity.reviewed,
    dashboardCopy.recentActivity.resumed,
  ];
  const activityMoments = dashboardCopy.recentActivity.timeMoments;
  const assignmentMoments = [
    dashboardCopy.assignments.dueToday,
    dashboardCopy.assignments.thisWeek,
    dashboardCopy.assignments.nextTenDays,
  ];

  const recentActivityItems = continueLearningItems.map((course, index) => ({
    id: `${course.id}-activity`,
    title: `${activityVerbs[index % activityVerbs.length]} ${course.title}`,
    detail: `${course.completedModules}/${course.moduleCount} ${dashboardCopy.continueLearning.moduleCountSuffix}`,
    time: activityMoments[index % activityMoments.length],
    theme: accentThemes[index % accentThemes.length],
  }));

  const assignmentItems = continueLearningItems.map((course, index) => ({
    id: `${course.id}-assignment`,
    title: `${course.title} ${dashboardCopy.assignments.checkpointSuffix}`,
    detail: `${Math.max(1, Math.round(course.duration / 60))} ${dashboardCopy.continueLearning.durationSuffix} ${dashboardCopy.assignments.contentSuffix}`,
    time: assignmentMoments[index % assignmentMoments.length],
    theme: accentThemes[index % accentThemes.length],
  }));

  const metricCards = [
    {
      icon: BookOpenText,
      label: dashboardCopy.stats.enrolledTitle,
      value: String(courses.length),
      note: dashboardCopy.stats.enrolledNote,
      iconClassName: "h-5 w-5",
      iconSurfaceClassName:
        "bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary",
    },
    {
      icon: Clock3,
      label: dashboardCopy.stats.hoursTitle,
      value: String(totalHours),
      note: dashboardCopy.stats.hoursNote,
      iconClassName: "h-5 w-5",
      iconSurfaceClassName:
        "bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary",
    },
    {
      icon: Sparkles,
      label: dashboardCopy.stats.advancedTitle,
      value: String(advancedCount),
      note: dashboardCopy.stats.advancedNote,
      iconClassName: "h-5 w-5",
      iconSurfaceClassName:
        "bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary",
    },
    {
      icon: Award,
      label: dashboardCopy.stats.creditsTitle,
      value: String(totalCredits),
      note: dashboardCopy.stats.creditsNote,
      iconClassName: "h-5 w-5",
      iconSurfaceClassName:
        "bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary",
    },
  ];

  return (
    <DashboardLayout>
      {loading ? (
        <div className="space-y-6">
          <div className="space-y-3">
            <div className="h-4 w-32 animate-pulse rounded-full bg-gray-200 dark:bg-gray-800" />
            <div className="h-10 w-full max-w-xl animate-pulse rounded-2xl bg-gray-200 dark:bg-gray-800" />
            <div className="h-4 w-full max-w-3xl animate-pulse rounded-full bg-gray-200 dark:bg-gray-800" />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <Card
                key={index}
                className="rounded-[1.75rem] p-5 animate-pulse space-y-4"
              >
                <div className="h-12 w-12 rounded-2xl bg-gray-200 dark:bg-gray-800" />
                <div className="h-3 w-28 rounded-full bg-gray-200 dark:bg-gray-800" />
                <div className="h-10 w-20 rounded-full bg-gray-200 dark:bg-gray-800" />
                <div className="h-4 w-36 rounded-full bg-gray-200 dark:bg-gray-800" />
              </Card>
            ))}
          </div>
        </div>
      ) : courses.length === 0 ? (
        <Card className="mx-auto max-w-2xl rounded-[2rem] p-10 text-center">
          <Text as="h1" size="3xl" weight="bold" className="mb-3">
            {dashboardCopy.emptyStateTitle}
          </Text>
          <Text size="sm" color="secondary" className="mx-auto max-w-xl">
            {dashboardCopy.emptyStateSubtitle}
          </Text>
          <div className="mt-6 flex justify-center">
            <Button onClick={() => router.push("/profile")}>
              {dashboardCopy.openProfile}
            </Button>
          </div>
        </Card>
      ) : (
        <div className="space-y-8">
          <section className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
            <div>
              <Text
                as="p"
                size="xs"
                weight="semibold"
                className="uppercase tracking-[0.26em] text-primary"
              >
                {dashboardCopy.overviewLabel}
              </Text>
              <Text
                as="h1"
                size="4xl"
                weight="bold"
                className="mt-3 leading-tight"
              >
                {dashboardCopy.homeTitle}
              </Text>
              <Text
                size="sm"
                color="secondary"
                className="mt-2 max-w-3xl leading-relaxed"
              >
                {dashboardCopy.homeSubtitle}
              </Text>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button
                onClick={() => router.push("/courses")}
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                {dashboardCopy.viewCourses}
              </Button>
              <Button variant="outline" onClick={() => router.push("/profile")}>
                {dashboardCopy.openProfile}
              </Button>
            </div>
          </section>

          <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            {metricCards.map((card) => (
              <MetricCard key={card.label} {...card} />
            ))}
          </section>

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.55fr)_360px]">
            <div className="space-y-6">
              <section>
                <div className="mb-4 flex items-center justify-between gap-4">
                  <Text as="h2" size="2xl" weight="bold">
                    {dashboardCopy.continueLearning.heading}
                  </Text>
                  <button
                    type="button"
                    onClick={() => router.push("/courses")}
                    className="text-sm font-semibold text-primary transition-opacity hover:opacity-80 cursor-pointer"
                  >
                    <Text
                      as="span"
                      size="inherit"
                      weight="inherit"
                      color="primary"
                    >
                      {dashboardCopy.continueLearning.viewAll}
                    </Text>
                  </button>
                </div>

                <Card className="overflow-hidden rounded-[1.75rem] p-0">
                  <div className="divide-y divide-gray-100 dark:divide-gray-800">
                    {continueLearningItems.map((course) => (
                      <div
                        key={course.id}
                        className="flex flex-col gap-4 px-5 py-5 lg:flex-row lg:items-center"
                      >
                        <div
                          className={[
                            "flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl text-sm font-bold",
                            course.theme.tile,
                          ].join(" ")}
                        >
                          {getInitials(course.title)}
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                            <div className="min-w-0">
                              <Text
                                as="h3"
                                size="lg"
                                weight="bold"
                                className="truncate"
                              >
                                {course.title}
                              </Text>
                              <Text
                                size="xs"
                                weight="semibold"
                                className="mt-1 uppercase tracking-[0.2em] text-secondary dark:text-gray-400"
                              >
                                {course.level} • {course.completedModules}/
                                {course.moduleCount}{" "}
                                {
                                  dashboardCopy.continueLearning
                                    .moduleCountSuffix
                                }
                              </Text>
                            </div>
                            <Text
                              as="span"
                              size="sm"
                              weight="bold"
                              color="primary"
                            >
                              {course.progress}%
                            </Text>
                          </div>

                          <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
                            <div
                              className={[
                                "h-full rounded-full transition-all duration-500",
                                course.theme.bar,
                              ].join(" ")}
                              style={{ width: `${course.progress}%` }}
                            />
                          </div>
                        </div>

                        <Button
                          variant="outline"
                          className="shrink-0"
                          onClick={() => router.push(`/tracks/${course.id}`)}
                        >
                          {dashboardCopy.continueLearning.openCourse}
                        </Button>
                      </div>
                    ))}
                  </div>
                </Card>
              </section>

              <section>
                <Text as="h2" size="2xl" weight="bold" className="mb-4">
                  {dashboardCopy.recentActivity.heading}
                </Text>

                <Card className="rounded-[1.75rem] p-0">
                  <div className="divide-y divide-gray-100 dark:divide-gray-800">
                    {recentActivityItems.map((item) => (
                      <div key={item.id} className="flex gap-4 px-5 py-5">
                        <div
                          className={[
                            "mt-1 h-3 w-3 flex-shrink-0 rounded-full",
                            item.theme.dot,
                          ].join(" ")}
                        />
                        <div className="min-w-0">
                          <Text
                            as="p"
                            size="md"
                            weight="semibold"
                            className="leading-snug"
                          >
                            {item.title}
                          </Text>
                          <Text size="sm" color="secondary" className="mt-1">
                            {item.detail}
                          </Text>
                          <Text
                            size="xs"
                            className="mt-2 uppercase tracking-[0.18em] text-secondary dark:text-gray-400"
                          >
                            {item.time}
                          </Text>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </section>
            </div>

            <div className="space-y-6">
              <Card className="rounded-[1.75rem] p-6">
                <div className="mb-5">
                  <Text as="h2" size="2xl" weight="bold">
                    {dashboardCopy.overallProgress.heading}
                  </Text>
                  <Text size="sm" color="secondary" className="mt-2">
                    {dashboardCopy.overallProgress.subtitle}
                  </Text>
                </div>

                <div className="mx-auto mb-6 grid place-items-center overflow-hidden">
                  <div className="relative h-40 w-40">
                    <div
                      className="absolute inset-0 rounded-full"
                      style={{
                        background: `conic-gradient(var(--primary) ${Math.min(overallCompletion, 100) * 3.6}deg, rgba(0, 208, 132, 0.12) 0deg)`,
                      }}
                    />
                    <div className="absolute inset-4 rounded-full bg-card" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden">
                      <p className="text-3xl font-bold whitespace-nowrap text-foreground">
                        {overallCompletion}%
                      </p>
                      <Text size="sm" color="secondary" className="mt-1">
                        {dashboardCopy.overallProgress.completeLabel}
                      </Text>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  {continueLearningItems.map((course) => (
                    <div key={`${course.id}-summary`}>
                      <div className="mb-2 flex items-center justify-between gap-3">
                        <Text
                          as="p"
                          size="sm"
                          weight="semibold"
                          className="truncate"
                        >
                          {course.title}
                        </Text>
                        <Text as="span" size="sm" weight="bold" color="primary">
                          {course.progress}%
                        </Text>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-muted">
                        <div
                          className={[
                            "h-full rounded-full",
                            course.theme.bar,
                          ].join(" ")}
                          style={{ width: `${course.progress}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <section id="assignments">
                <Card className="rounded-[1.75rem] p-6">
                  <div className="mb-5">
                    <Text as="h2" size="2xl" weight="bold">
                      {dashboardCopy.assignments.heading}
                    </Text>
                    <Text size="sm" color="secondary" className="mt-2">
                      {dashboardCopy.assignments.subtitle}
                    </Text>
                  </div>

                  <div className="space-y-4">
                    {assignmentItems.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-2xl border border-gray-100 bg-gray-50/80 p-4 dark:border-gray-800 dark:bg-gray-950/60"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <Text
                              as="h3"
                              size="md"
                              weight="bold"
                              className="leading-snug"
                            >
                              {item.title}
                            </Text>
                            <Text size="sm" color="secondary" className="mt-1">
                              {item.detail}
                            </Text>
                          </div>
                          <div
                            className={[
                              "inline-flex rounded-full px-3 py-1 text-xs font-semibold",
                              item.theme.tile,
                            ].join(" ")}
                          >
                            {item.time}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Button
                    className="mt-5 w-full"
                    onClick={() => router.push("/courses")}
                  >
                    {dashboardCopy.assignments.reviewButton}
                  </Button>
                </Card>
              </section>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
