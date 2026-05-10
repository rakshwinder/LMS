"use client";

import { Award } from "lucide-react";
import { Text } from "@/components/ui/Text";
import { Card } from "@/components/ui";
import { useAppCopy } from "@/content/useAppCopy";

export function CertificationCard() {
  const { certificationCopy } = useAppCopy();

  return (
    <Card
      className="relative overflow-hidden p-8 flex flex-col items-center justify-center text-center shadow-lg border-none !bg-transparent"
      style={{ background: "linear-gradient(to bottom, rgba(0, 208, 132, 0.9), rgba(0, 168, 107, 1))" }}
    >
      {/* Icon */}
      <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm">
        <Award
          className="w-8 h-8 text-primary dark:text-primary/80"
          strokeWidth={2.5}
        />
      </div>

      {/* Title */}
      <Text
        as="h3"
        size="lg"
        weight="bold"
        color="primary"
        className="mb-8 leading-tight px-4"
      >
        {certificationCopy.title}
      </Text>

      {/* Button */}
      <button className="w-full py-3 px-4 bg-white/20 hover:bg-white/30 rounded-lg transition-colors shadow-sm">
        <Text as="span" size="sm" weight="semibold" className="text-white">
          {certificationCopy.download}
        </Text>
      </button>
    </Card>
  );
}
