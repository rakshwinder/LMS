"use client";

import { useState, useEffect } from "react";
import { useLocale } from "next-intl";
import {
  ArrowLeft,
  UserRound,
  GraduationCap,
  PlayCircle,
  CheckCircle,
  FileText
} from "lucide-react";
import { useRouter } from "@/i18n/navigation";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Text } from "@/components/ui/Text";
import { Card, Tabs } from "@/components/ui";
import { Button } from "@/components/ui/Button";
import { VideoPlayer } from "../ui/VideoPlayer";
import { Modal } from "../ui/Modal";
import { useAppCopy } from "@/content/useAppCopy";

interface PatientOverview {
  name: string;
  age: number;
  gender: string;
  chiefConcern: string;
  duration: string;
  referredBy: string;
  occupation: string;
  journalReference: string;
  evidenceLevel: string;
}

interface CourseDetail {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  level: string;
  duration: number;
  rating: number;
  enrolledCount: number;
  cmeCredits: number;
  introVideoUrl: string;
  assessmentVideoUrl: string;
  facultyVideoUrl?: string;
  keyNotes: string[];
  patientOverview?: PatientOverview;
  totalScenarios: number;
  currentScenario: number;
}

interface CourseDetailClientProps {
  courseId: string;
}

type OverviewModalType = "patient" | "faculty" | null;
type TabType = "overview" | "assessment";

function OverviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-1.5 sm:grid-cols-[130px_1fr] sm:gap-4 border-b border-gray-100 dark:border-gray-800 pb-3 last:border-0">
      <Text weight="bold" className="leading-tight">
        {label}
      </Text>
      <Text color="secondary" className="leading-snug">
        {value}
      </Text>
    </div>
  );
}

export default function CourseDetailClient({
  courseId,
}: CourseDetailClientProps) {
  const router = useRouter();
  const locale = useLocale();
  const { courseDetailCopy, defaultPatientOverview } = useAppCopy();

  const [course, setCourse] = useState<CourseDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [starting, setStarting] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>("overview");
  const [activeOverview, setActiveOverview] = useState<OverviewModalType>(null);

  useEffect(() => {
    async function fetchCourse() {
      try {
        const res = await fetch(`/api/courses/${courseId}?locale=${locale}`);
        const json = await res.json();
        if (json.success) setCourse(json.data);
      } catch {
        // graceful fallback
      } finally {
        setLoading(false);
      }
    }

    void fetchCourse();
  }, [courseId, locale]);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="animate-pulse space-y-6 max-w-5xl mx-auto">
          <div className="h-8 bg-gray-200 dark:bg-gray-800 rounded-xl w-2/3" />
          <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded-xl w-full" />
          <div className="h-[440px] bg-gray-200 dark:bg-gray-800 rounded-2xl" />
        </div>
      </DashboardLayout>
    );
  }

  if (!course) {
    return (
      <DashboardLayout>
        <div className="text-center py-20">
          <Text size="lg" variant="muted">
            {courseDetailCopy.courseNotFound}
          </Text>
          <button
            onClick={() => router.push("/dashboard")}
            className="mt-4 hover:underline cursor-pointer"
          >
            <Text as="span" weight="medium" color="primary">
              {courseDetailCopy.returnToDashboard}
            </Text>
          </button>
        </div>
      </DashboardLayout>
    );
  }

  const patientOverview = course.patientOverview ?? defaultPatientOverview;
  const facultyVideoUrl = course.facultyVideoUrl ?? course.introVideoUrl ?? "";

  const rightSidebarContent = (
    <div className="space-y-6">
      {activeTab === "overview" ? (
        <>
          <Card className="p-6">
            <Text size="lg" weight="bold" className="mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" /> Course Details
            </Text>
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-border pb-2">
                <Text variant="secondary" size="sm">Level</Text>
                <Text weight="semibold" size="sm">{course.level}</Text>
              </div>
              <div className="flex justify-between items-center border-b border-border pb-2">
                <Text variant="secondary" size="sm">CME Credits</Text>
                <Text weight="semibold" size="sm">{course.cmeCredits}</Text>
              </div>
              <div className="flex justify-between items-center pb-2">
                <Text variant="secondary" size="sm">Enrolled</Text>
                <Text weight="semibold" size="sm">{course.enrolledCount.toLocaleString()}</Text>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <Text size="lg" weight="bold" className="mb-4">Key Learning Objectives</Text>
            <ul className="space-y-3">
              {course.keyNotes.map((note, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-success shrink-0 mt-0.5" />
                  <Text size="sm" variant="secondary">{note}</Text>
                </li>
              ))}
            </ul>
          </Card>
        </>
      ) : (
        <Card className="p-6 h-full flex flex-col">
          <Text size="xl" weight="bold" className="mb-2">Your Assessment</Text>
          <Text size="sm" variant="secondary" className="mb-6">
            Review the case details and proceed when ready to begin your evaluation.
          </Text>

          <div className="space-y-4 mb-auto">
            <div className="bg-muted p-4 rounded-xl border border-border relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
              <Text size="xs" weight="bold" className="uppercase tracking-wider text-primary mb-1">Current Step</Text>
              <Text size="sm" weight="medium">Patient Evaluation</Text>
            </div>

            <div className="bg-muted/50 p-4 rounded-xl border border-border/50 relative overflow-hidden opacity-70">
              <Text size="xs" weight="bold" className="uppercase tracking-wider text-muted-foreground mb-1">Up Next</Text>
              <Text size="sm" weight="medium" className="text-muted-foreground">Diagnosis & Planning</Text>
            </div>
          </div>

          <div className="pt-8">
            <Button
              variant="primary"
              size="lg"
              isLoading={starting}
              className="w-full text-[15px] font-bold py-4 rounded-xl shadow-md transition-all duration-200 hover:scale-[1.02] hover:shadow-lg"
              onClick={async (e) => {
                e.stopPropagation();
                if (!course || starting) return;
                try {
                  setStarting(true);
                  try {
                    await fetch(`/api/courses/${course.id}/assessment/start`, {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                    });
                  } catch {
                    // ignore
                  }
                  router.push(`/courses/${course.id}/assessment`);
                } finally {
                  setStarting(false);
                }
              }}
            >
              {courseDetailCopy.startAssessment}
            </Button>
          </div>
        </Card>
      )}
    </div>
  );

  return (
    <DashboardLayout rightSidebar={rightSidebarContent}>
      <div className="max-w-4xl mx-auto py-2">
        {/* Header Section */}
        <button
          onClick={() => router.push("/dashboard")}
          className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-6 text-sm font-medium cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{courseDetailCopy.backToDashboard}</span>
        </button>

        <div className="bg-card px-8 py-8 rounded-3xl border border-border shadow-sm mb-8">
          <div className="mb-8">
            <Text as="h1" size="3xl" weight="bold" className="mb-3 text-foreground">
              {course.title}
            </Text>
            <Text size="md" variant="secondary" className="max-w-3xl leading-relaxed">
              {course.description}
            </Text>
          </div>

          <Tabs
            tabs={[
              { id: "overview", label: "Course Overview" },
              { id: "assessment", label: "Interactive Assessment", icon: <PlayCircle className="w-4 h-4" /> }
            ]}
            activeTab={activeTab}
            onChange={(id) => setActiveTab(id as TabType)}
            className="mb-0 border-b-0"
          />
        </div>

        {/* Tab Content */}
        {activeTab === "overview" && (
          <div className="animate-fade-in">
            <Card className="p-2 sm:p-3 shadow-md rounded-3xl bg-card border-border overflow-hidden">
              <VideoPlayer
                src={course.introVideoUrl}
                wrapperClassName="rounded-2xl shadow-inner bg-black"
                onEnded={() => setActiveTab("assessment")}
                overlayContent={
                  <button
                    onClick={() => setActiveTab("assessment")}
                    className="absolute bottom-6 right-6 bg-primary text-primary-foreground text-sm font-bold px-6 py-2.5 rounded-full shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl z-10 cursor-pointer flex items-center gap-2"
                  >
                    Start Assessment <ArrowLeft className="w-4 h-4 rotate-180" />
                  </button>
                }
              />
            </Card>
          </div>
        )}

        {activeTab === "assessment" && (
          <div className="animate-fade-in">
            <Card className="p-2 sm:p-3 shadow-lg rounded-[2rem] bg-card border-border flex flex-col">
              <div className="flex-1 rounded-2xl overflow-hidden relative bg-black min-h-[400px] xl:min-h-[500px]">
                <VideoPlayer
                  src={course.assessmentVideoUrl}
                  wrapperClassName="h-full w-full object-cover"
                />
                {/* Floating Action Buttons overlaid on video */}
                <div className="absolute top-6 left-6 flex flex-col gap-4 z-10">
                  <button
                    type="button"
                    onClick={() => setActiveOverview("patient")}
                    className="group flex items-center gap-3 bg-background/90 backdrop-blur-md p-2 pr-4 rounded-full shadow-lg border border-border transition-all hover:border-primary hover:scale-105 cursor-pointer"
                  >
                    <div className="bg-primary/10 p-2 rounded-full">
                      <UserRound className="h-5 w-5 text-primary" strokeWidth={2.5} />
                    </div>
                    <span className="text-sm font-semibold hidden md:block">Patient Profile</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveOverview("faculty")}
                    className="group flex items-center gap-3 bg-background/90 backdrop-blur-md p-2 pr-4 rounded-full shadow-lg border border-border transition-all hover:border-primary hover:scale-105 cursor-pointer"
                  >
                    <div className="bg-secondary/10 p-2 rounded-full">
                      <GraduationCap className="h-5 w-5 text-secondary-foreground" strokeWidth={2.5} />
                    </div>
                    <span className="text-sm font-semibold hidden md:block">Expert Guidance</span>
                  </button>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>

      {/* Modals */}
      <Modal
        isOpen={activeOverview === "patient"}
        title={courseDetailCopy.patientOverviewTitle}
        onClose={() => setActiveOverview(null)}
        panelClassName="max-w-[600px] rounded-3xl"
        bodyClassName="pt-6 pb-2"
      >
        <div className="bg-muted/30 p-6 rounded-2xl border border-border">
          <div className="space-y-4">
            <OverviewRow label="Name" value={patientOverview.name} />
            <OverviewRow label="Age / Gender" value={`${patientOverview.age} / ${patientOverview.gender}`} />
            <OverviewRow label="Chief Concern" value={patientOverview.chiefConcern} />
            <OverviewRow label="Duration" value={patientOverview.duration} />
            <OverviewRow label="Referred By" value={patientOverview.referredBy} />
            <OverviewRow label="Occupation" value={patientOverview.occupation} />
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={activeOverview === "faculty"}
        title="Expert Faculty Insights"
        onClose={() => setActiveOverview(null)}
        panelClassName="max-w-[800px] rounded-[2rem]"
        bodyClassName="p-4"
      >
        <div className="rounded-[1.5rem] overflow-hidden bg-black shadow-xl">
          <VideoPlayer
            src={facultyVideoUrl}
            wrapperClassName="w-full"
          />
        </div>
      </Modal>
    </DashboardLayout>
  );
}
