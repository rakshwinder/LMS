"use client";

import { useEffect, useState } from "react";
import { useLocale } from "next-intl";
import { ClipboardList, PlayCircle, CheckCircle, Clock } from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, Text, Badge } from "@/components/ui";
import { Button } from "@/components/ui/Button";
import { useRouter } from "@/i18n/navigation";

interface CourseData {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  level: string;
  duration: number;
}

function AssessmentCardSkeleton() {
  return (
    <div className="bg-card rounded-[1.75rem] border border-border p-5 animate-pulse">
      <div className="h-6 w-3/4 bg-muted rounded-full mb-3" />
      <div className="h-4 w-full bg-muted rounded-full mb-2" />
      <div className="h-4 w-5/6 bg-muted rounded-full mb-6" />
      <div className="flex gap-2 mb-6">
        <div className="h-6 w-20 bg-muted rounded-full" />
        <div className="h-6 w-24 bg-muted rounded-full" />
      </div>
      <div className="h-12 w-full bg-muted rounded-xl" />
    </div>
  );
}

export default function AssessmentsListClient() {
  const [courses, setCourses] = useState<CourseData[]>([]);
  const [loading, setLoading] = useState(true);
  const locale = useLocale();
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

  return (
    <DashboardLayout>
      <div className="space-y-8 pb-10">
        
        {/* Header Section */}
        <section className="flex flex-col gap-4">
          <div>
            <Text
              as="p"
              size="xs"
              weight="semibold"
              className="uppercase tracking-[0.26em] text-primary"
            >
              Evaluations & Exams
            </Text>
            <Text
              as="h1"
              size="4xl"
              weight="bold"
              className="mt-3 leading-tight text-foreground"
            >
              Assessments
            </Text>
            <Text
              size="sm"
              color="secondary"
              className="mt-2 max-w-3xl leading-relaxed"
            >
              Test your knowledge with interactive, real-world scenarios. Choose an assessment below to begin.
            </Text>
          </div>
        </section>

        {/* List Section */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <AssessmentCardSkeleton key={n} />
            ))}
          </div>
        ) : courses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {courses.map((course) => (
              <Card key={course.id} className="p-6 rounded-[1.75rem] flex flex-col h-full hover:border-primary hover:shadow-lg transition-all duration-300">
                <div className="flex items-start justify-between mb-4">
                  <div className="bg-primary/10 p-3 rounded-2xl">
                    <ClipboardList className="w-6 h-6 text-primary" />
                  </div>
                  <Badge variant="neutral">{course.level}</Badge>
                </div>

                <div className="mb-auto">
                  <Text as="h3" size="xl" weight="bold" className="mb-2 line-clamp-2 leading-tight">
                    {course.title}
                  </Text>
                  <Text size="sm" variant="secondary" className="line-clamp-3 mb-6">
                    {course.description}
                  </Text>
                </div>

                <div className="flex items-center gap-4 mb-6 border-y border-border py-3">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <Text size="xs" weight="medium">{course.duration} mins</Text>
                  </div>
                  <div className="flex items-center gap-1.5 text-success">
                    <CheckCircle className="w-4 h-4" />
                    <Text size="xs" weight="medium">Auto-Graded</Text>
                  </div>
                </div>

                <Button 
                  className="w-full"
                  rightIcon={<PlayCircle className="w-5 h-5" />}
                  onClick={() => router.push(`/courses/${course.id}/assessment`)}
                >
                  Start Assessment
                </Button>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="p-12 text-center rounded-[2rem] max-w-xl mx-auto">
             <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-4">
               <ClipboardList className="w-8 h-8 text-gray-400" />
             </div>
             <Text as="h2" size="2xl" weight="bold" className="mb-2">
               No Assessments Found
             </Text>
             <Text size="sm" color="secondary">
               Check back later when more courses and assessments are published.
             </Text>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
