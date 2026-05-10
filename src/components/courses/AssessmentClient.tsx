"use client";

import { useState, useRef, useEffect } from "react";
import { useLocale } from "next-intl";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Check,
  BadgeCheckIcon,
  ListChecks,
} from "lucide-react";
import { useRouter } from "@/i18n/navigation";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Text, TextColor } from "@/components/ui/Text";
import AssessmentReview from "./AssessmentReview";
import { Button } from "../ui/Button";
import { useAppCopy } from "@/content/useAppCopy";

// ─── Types ─────────────────────────────────────────────────────────────────────

interface Option {
  id: string;
  text: string;
}

interface Question {
  id: string;
  question_text: string;
  options: Option[];
  correct_answer: string;
  explanation: string;
  points: number;
  order_index: number;
}

interface CourseInfo {
  id: string;
  title: string;
  assessmentVideoUrl: string;
  keyNotes: string[];
}

interface AssessmentClientProps {
  courseId: string;
}

const OPTION_LABELS = ["A", "B", "C", "D", "E"];

// ─── Right sidebar: Assessment info panel ────────────────────────────────────

function AssessmentSidebar({
  course,
  timerDisplay,
}: {
  course: CourseInfo | null;
  timerDisplay: string;
}) {
  const { assessmentCopy } = useAppCopy();

  return (
    <div className="space-y-6 w-full">
      {/* Course title card */}
      <div>
        <Text as="h4" size="2xl" weight="bold">
          {course?.title ?? assessmentCopy.defaultCourseTitle}
        </Text>

        <div className="flex justify-center">
          <div className="bg-primary rounded-xl flex items-center justify-center gap-2 py-3 px-4 mt-4 w-full max-w-md">
            <Clock className="w-5 h-5 text-white" />
            <Text
              as="span"
              size="sm"
              weight="bold"
              color="primary"
              className="tracking-wider"
            >
              {timerDisplay}
            </Text>
          </div>
        </div>
      </div>

      {/* Key Notes */}
      <div>
        <Text as="h4" size="2xl" weight="bold" className="mb-3">
          {assessmentCopy.keyNotesTitle}
        </Text>
        <ul className="space-y-2">
          {(course?.keyNotes ?? [...assessmentCopy.defaultKeyNotes]).map(
            (note, i) => (
              <Text
                key={i}
                as="li"
                color="primary"
                className="flex items-start gap-2 text-[13px] border-b border-border pb-2 last:border-none"
              >
                {note}
              </Text>
            ),
          )}
        </ul>
      </div>
    </div>
  );
}

// Right-side results card intentionally hidden for now.

// ─── Main Component ───────────────────────────────────────────────────────────

export default function AssessmentClient({ courseId }: AssessmentClientProps) {
  const router = useRouter();
  const locale = useLocale();
  const { assessmentCopy, assessmentResult } = useAppCopy();

  const [course, setCourse] = useState<CourseInfo | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState("");
  const [responses, setResponses] = useState<Record<string, string>>({});
  const [view, setView] = useState<"question" | "result" | "review">(
    "question",
  );

  // Timer state
  const [seconds, setSeconds] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const finalSeconds = useRef(0);

  useEffect(() => {
    async function fetchData() {
      try {
        const [courseRes, questRes] = await Promise.all([
          fetch(`/api/courses/${courseId}?locale=${locale}`),
          fetch(`/api/courses/${courseId}/assessment?locale=${locale}`),
        ]);
        const courseJson = await courseRes.json();
        const questJson = await questRes.json();
        if (courseJson.success) setCourse(courseJson.data);
        if (questJson.success) setQuestions(questJson.data ?? []);
      } finally {
        setLoading(false);
      }
    }

    void fetchData();
  }, [courseId, locale]);

  // Start timer when loaded
  useEffect(() => {
    if (!loading && view === "question") {
      timerRef.current = setInterval(() => setSeconds((s) => s + 1), 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [loading, view]);

  function formatTime(s: number) {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")} ${assessmentCopy.timeUnit}`;
  }

  function handleNext() {
    if (!selected) return;
    const newResponses = {
      ...responses,
      [questions[currentIndex].id]: selected,
    };
    setResponses(newResponses);
    setSelected("");

    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1);
    } else {
      // Complete assessment
      finalSeconds.current = seconds;
      if (timerRef.current) clearInterval(timerRef.current);
      setView("result");
    }
  }

  const progressPct =
    questions.length > 0
      ? Math.round((currentIndex / questions.length) * 100)
      : 0;

  // ── LOADING ────────────────────────────────────────────────────────────────
  if (loading) {
    return (
      <DashboardLayout>
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-gray-200 dark:bg-gray-800 rounded-xl w-1/3" />
          <div className="h-3 bg-gray-200 dark:bg-gray-800 rounded-full" />
          <div className="h-48 bg-gray-200 dark:bg-gray-800 rounded-2xl" />
        </div>
      </DashboardLayout>
    );
  }

  // ── RESULTS VIEW ───────────────────────────────────────────────────────────
  if (view === "result") {
    const r = assessmentResult;
    const passPct = Math.round((r.performanceScore / r.maxScore) * 100);

    return (
      <DashboardLayout>
        {/* Back link */}
        <div className="max-w-3xl mx-auto w-full mb-8">
          <button
            onClick={() => router.push(`/courses/${courseId}`)}
            className="flex items-center gap-2 text-gray-500 hover:text-gray-800 dark:hover:text-gray-100 transition-colors text-sm font-medium cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <Text as="span" size="inherit" weight="inherit" color="primary">
              {assessmentCopy.backToCourse}
            </Text>
          </button>
        </div>

        <div className="text-center mb-8 animate-fade-in">
          {/* Trophy icon */}
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary dark:bg-primary mb-5">
            <BadgeCheckIcon className="w-12 h-12 text-success" />
          </div>
          <Text as="h1" size="3xl" weight="bold" className="text-4xl mb-3">
            {assessmentCopy.resultTitle}
          </Text>
          <Text size="md" weight="semibold" variant="green">
            {assessmentCopy.resultSubtitle}
          </Text>
        </div>

        {/* Score card */}
        <div className="bg-card rounded-2xl border border-border shadow-sm p-6 mb-6 animate-fade-in max-w-3xl mx-auto">
          <div className="flex items-start justify-between mb-3">
            <div>
              <Text
                size="md"
                weight="semibold"
                variant="muted"
                className="uppercase tracking-widest mb-1"
              >
                {assessmentCopy.performanceScore}
              </Text>
              <Text size="3xl" weight="bold" className="text-4xl">
                {r.performanceScore}{" "}
                <Text as="span" size="2xl" weight="semibold" variant="muted">
                  / {r.maxScore}
                </Text>
              </Text>
            </div>
            <Text
              as="span"
              variant="secondary"
              weight="bold"
              className="bg-muted text-md px-3 py-1.5 rounded-full tracking-wider"
            >
              {r.globalRank}
            </Text>
          </div>

          {/* Progress bar */}
          <div className="flex items-center justify-between text-[12px] mb-2">
            <Text
              as="span"
              variant="secondary"
              weight="medium"
              className="text-[12px]"
            >
              {assessmentCopy.progressToMastery}
            </Text>
            <Text as="span" variant="secondary" className="text-[12px]">
              {assessmentCopy.passThreshold}: {r.passThreshold}%
            </Text>
          </div>
          <div className="w-full h-2.5 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-700"
              style={{ width: `${passPct}%` }}
            />
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 animate-fade-in max-w-3xl mx-auto">
          {[
            {
              icon: (
                <Clock className="w-5 h-5 text-secondary" strokeWidth={2} />
              ),
              label: assessmentCopy.timeTakenLabel,
              value: r.timeTaken,
              sub: r.timeDelta,
              valueColor: "primary",
            },
            {
              icon: (
                <ListChecks
                  className="w-5 h-5 text-secondary"
                  strokeWidth={2}
                />
              ),
              label: assessmentCopy.correctResponsesLabel,
              value: r.correctResponses,
              sub: r.accuracyRate,
              valueColor: "success-dark",
            },
            // {
            //   icon: (
            //     <Text
            //       as="span"
            //       size="inherit"
            //       weight="bold"
            //       color="red"
            //       className="text-[20px] leading-none text-center inline-block w-5"
            //     >
            //       !
            //     </Text>
            //   ),
            //   label: "CRITICAL ACCURACY",
            //   value: r.criticalAccuracy,
            //   sub: r.criticalNote,
            //   valueColor: "critical",
            // },
          ].map(
            ({
              icon,
              label,
              value,
              sub,

              valueColor,
            }) => (
              <div
                key={label}
                className="bg-card rounded-2xl p-5 shadow-[0_2px_8px_rgb(0,0,0,0.04)] dark:border-gray-800"
              >
                <div className="flex items-center gap-2 mb-4">
                  {icon}
                  <Text
                    variant="muted"
                    weight="bold"
                    size="md"
                    className=" uppercase tracking-wide"
                  >
                    {label}
                  </Text>
                </div>
                <Text
                  weight="semibold"
                  color={valueColor as TextColor}
                  className="text-[28px] leading-tight mb-1"
                >
                  {value}
                </Text>
                <Text variant="neutral-dark" className="text-[13px]">
                  {sub}
                </Text>
              </div>
            ),
          )}
        </div>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in">
          <button
            onClick={() => router.push("/dashboard")}
            className="text-gray-700 dark:text-gray-300 font-semibold text-sm hover:underline px-6 py-3 cursor-pointer"
          >
            <Text as="span" size="inherit" weight="inherit" color="primary">
              {assessmentCopy.returnToDashboard}
            </Text>
          </button>
          <Button
            type="button"
            variant="primary"
            size="lg"
            className="w-full sm:w-auto"
            onClick={() => setView("review")}
          >
            {assessmentCopy.exploreAdvancedModules}
          </Button>
        </div>
      </DashboardLayout>
    );
  }

  // ── REVIEW VIEW ────────────────────────────────────────────────────────────
  if (view === "review") {
    return (
      <DashboardLayout>
        <AssessmentReview
          questions={questions}
          responses={responses}
          onBack={() => setView("result")}
          onReturnDashboard={() => router.push("/dashboard")}
        />
      </DashboardLayout>
    );
  }

  // ── QUESTION VIEW ──────────────────────────────────────────────────────────
  const question = questions[currentIndex];
  const isLast = currentIndex === questions.length - 1;

  return (
    <DashboardLayout
      rightSidebar={
        <AssessmentSidebar course={course} timerDisplay={formatTime(seconds)} />
      }
    >
      {/* Back link */}
      <button
        onClick={() => router.push(`/courses/${courseId}`)}
        className="flex items-center gap-2 text-gray-500 hover:text-gray-800 dark:hover:text-gray-100 transition-colors mb-6 text-sm font-medium cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <Text as="span" size="inherit" weight="inherit" color="primary">
          {assessmentCopy.backToCourse}
        </Text>
      </button>

      {/* Assessment Phase header + progress */}
      <div className="bg-card rounded-2xl border border-border shadow-sm p-6 mb-6">
        <div className="flex items-center justify-between mb-3">
          <Text as="h2" size="2xl" weight="bold">
            {assessmentCopy.phaseTitle}
          </Text>
          <Text
            as="span"
            size="xs"
            weight="semibold"
            variant="muted"
            className="uppercase tracking-wider"
          >
            {progressPct}% {assessmentCopy.completeSuffix}
          </Text>
        </div>
        <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-500 rounded-full"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Question card */}
      {question && (
        <div className="animate-fade-in mt-4">
          {/* Question number */}
          <Text
            size="xs"
            weight="bold"
            variant="muted"
            className="text-[11px] uppercase tracking-widest mb-4"
          >
            {assessmentCopy.questionLabel} {currentIndex + 1}{" "}
            {assessmentCopy.ofLabel} {questions.length}
          </Text>

          {/* Question text */}
          <Text
            as="h3"
            size="2xl"
            weight="bold"
            className="mb-6 leading-relaxed"
          >
            {question.question_text}
          </Text>

          {/* Options */}
          <div className="space-y-4 mb-8">
            {question.options.map((opt, idx) => {
              const label = OPTION_LABELS[idx] ?? String(idx + 1);
              const isSelected = selected === opt.id;
              return (
                <button
                  key={opt.id}
                  id={`option-${opt.id}`}
                  onClick={() => setSelected(opt.id)}
                  className={`w-full flex items-center gap-5 p-2 pr-6 rounded-2xl text-left transition-all duration-200 group cursor-pointer ${
                    isSelected
                      ? "border-2 border-primary bg-primary/5 dark:bg-primary/10 shadow-sm"
                      : "bg-white dark:bg-gray-800 border-2 border-transparent hover:shadow-sm"
                  }`}
                >
                  {/* Letter badge */}
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                      isSelected
                        ? "bg-primary text-white"
                        : "bg-muted dark:bg-gray-700 text-foreground group-hover:bg-gray-200 dark:group-hover:bg-gray-600"
                    }`}
                  >
                    <Text as="span" size="xl" weight="bold" color="primary">
                      {label}
                    </Text>
                  </div>
                  <Text
                    as="span"
                    variant={isSelected ? "link" : "primary"}
                    weight="bold"
                    className="text-[17px] flex-1"
                  >
                    {opt.text}
                  </Text>
                  {isSelected && (
                    <div className="flex items-center gap-2 bg-accent p-1 rounded-full">
                      <Check className="w-5 h-5 text-white flex-shrink-0" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Next / Complete button */}
          <div className="flex items-center justify-end">
            <Button
              id="next-question-btn"
              disabled={!selected}
              onClick={handleNext}
              className="px-7 py-3 rounded-xl shadow-md transition-all duration-200 hover:scale-105"
              rightIcon={<ArrowRight className="w-5 h-5" />}
            >
              <Text as="span" size="inherit" weight="inherit" color="primary">
                {isLast
                  ? assessmentCopy.completeAssessment
                  : assessmentCopy.nextQuestion}
              </Text>
            </Button>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
