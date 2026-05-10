"use client";

import { useEffect, useState } from "react";
import { Edit2, Copy, Heart, Award, FileText, Download, Flame } from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, Text } from "@/components/ui";
import { Button } from "@/components/ui/Button";

interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: string;
  created_at: string;
}

export default function ProfilePage() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProfile() {
      setLoading(true);
      try {
        const res = await fetch("/api/auth/me");
        const json = await res.json();
        if (json.success) {
          setUser(json.data);
        }
      } catch {
        // handled gracefully
      } finally {
        setLoading(false);
      }
    }
    void fetchProfile();
  }, []);

  if (loading || !user) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-full">
          <Text color="secondary">Loading profile...</Text>
        </div>
      </DashboardLayout>
    );
  }

  // Format date
  const memberSince = new Date(user.created_at).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
  });
  const memberYear = new Date(user.created_at).getFullYear();

  // Get initials
  const initials = user.name
    .split(" ")
    .map((w) => w[0]?.toUpperCase())
    .join("")
    .slice(0, 2);

  // Get formatted role
  const formattedRole = user.role.charAt(0).toUpperCase() + user.role.slice(1);

  return (
    <DashboardLayout
      rightSidebar={
        <div className="flex flex-col gap-6 w-full">
          {/* Certifications Card */}
          <Card className="p-6">
            <Text as="h3" size="lg" weight="bold" className="mb-6">
              Certifications
            </Text>
            <div className="space-y-5 mb-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-orange-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Award className="w-5 h-5 text-orange-500" />
                </div>
                <div>
                  <Text weight="bold" size="sm">Emergency Triage</Text>
                  <Text size="xs" color="secondary">Issued Apr 2026</Text>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FileText className="w-5 h-5 text-blue-500" />
                </div>
                <div>
                  <Text weight="bold" size="sm">Patient Communication</Text>
                  <Text size="xs" color="secondary">Issued Feb 2026</Text>
                </div>
              </div>
            </div>
            <Button variant="outline" className="w-full gap-2 justify-center border-border">
              <Download className="w-4 h-4" />
              Download All
            </Button>
          </Card>

          {/* Learning Stats Card */}
          <Card className="p-6">
            <Text as="h3" size="lg" weight="bold" className="mb-6">
              Learning Stats
            </Text>
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-4 border-b border-border/50">
                <Text size="sm" color="secondary">Total Hours</Text>
                <Text size="sm" weight="bold">42 hrs</Text>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-border/50">
                <Text size="sm" color="secondary">Lessons Completed</Text>
                <Text size="sm" weight="bold">28</Text>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-border/50">
                <Text size="sm" color="secondary">Average Score</Text>
                <Text size="sm" weight="bold" className="text-green-500">88%</Text>
              </div>
              <div className="flex justify-between items-center">
                <Text size="sm" color="secondary">Current Streak</Text>
                <div className="flex items-center gap-1">
                  <Flame className="w-4 h-4 text-orange-500" />
                  <Text size="sm" weight="bold">7 days</Text>
                </div>
              </div>
            </div>
          </Card>
        </div>
      }
    >
      <div className="max-w-4xl space-y-6">
        <div>
          <Text as="h1" size="2xl" weight="bold" className="mb-1">
            My Profile
          </Text>
          <Text size="sm" color="secondary">
            Manage your personal information and track your progress.
          </Text>
        </div>

        {/* Avatar & Badges Card */}
        <Card className="p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-5">
              <div className="relative">
                <div className="w-20 h-20 bg-[#1e293b] rounded-full flex items-center justify-center">
                  <Text size="2xl" weight="bold" className="text-white">
                    {initials}
                  </Text>
                </div>
                <div className="absolute bottom-0 right-0 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center border-2 border-card">
                  <Edit2 className="w-3 h-3 text-white" />
                </div>
              </div>
              <div>
                <Text as="h2" size="xl" weight="bold">
                  {user.name}
                </Text>
                <Text size="sm" color="secondary" className="mb-2">
                  {user.email}
                </Text>
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-900/30 text-blue-400 border border-blue-800">
                    {formattedRole}
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-900/30 text-green-400 border border-green-800">
                    3 Certificates
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-800 text-gray-300 border border-gray-700">
                    Since {memberYear}
                  </span>
                </div>
              </div>
            </div>
            <Button variant="outline" className="gap-2 self-start sm:self-center border-border">
              <Edit2 className="w-4 h-4" />
              Edit
            </Button>
          </div>
        </Card>

        {/* Personal Information Card */}
        <Card className="p-6">
          <Text as="h3" size="lg" weight="bold" className="mb-6">
            Personal Information
          </Text>
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <Text size="sm" color="secondary">Full Name</Text>
              <Text size="sm" weight="medium" className="sm:col-span-2">
                {user.name}
              </Text>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <Text size="sm" color="secondary">Email</Text>
              <div className="sm:col-span-2 flex items-center gap-2">
                <Text size="sm" weight="medium">{user.email}</Text>
                <Copy className="w-4 h-4 text-blue-400 cursor-pointer" />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <Text size="sm" color="secondary">Role</Text>
              <Text size="sm" weight="medium" className="sm:col-span-2">
                {formattedRole}
              </Text>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <Text size="sm" color="secondary">Specialty</Text>
              <Text size="sm" weight="medium" className="sm:col-span-2">
                Cardiology
              </Text>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <Text size="sm" color="secondary">Member Since</Text>
              <Text size="sm" weight="medium" className="sm:col-span-2">
                {memberSince}
              </Text>
            </div>
          </div>
        </Card>

        {/* Enrolled Courses Card */}
        <Card className="p-6">
          <Text as="h3" size="lg" weight="bold" className="mb-6">
            Enrolled Courses
          </Text>
          <div className="flex items-center justify-between p-4 bg-muted/20 rounded-xl border border-border">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-red-900/20 rounded-lg flex-shrink-0">
                <Heart className="w-5 h-5 text-red-500" />
              </div>
              <Text size="sm" weight="semibold">
                Cardiac Patient Communication
              </Text>
            </div>
            <Text size="sm" weight="bold">
              65%
            </Text>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
