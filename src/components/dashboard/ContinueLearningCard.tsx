"use client";

import { Button } from "@/components/ui/Button";
import { Card, Text } from "@/components/ui";
import { dashboardCopyEs } from "@/content/uiCopy.es";

interface ContinueLearningCardProps {
  title?: string;
  thumbnail?: string;
  progress?: number;
  onResume?: () => void;
}

export default function ContinueLearningCard({
  title = dashboardCopyEs.continueLearning.title,
  thumbnail = "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400",
  progress = 65,
  onResume,
}: ContinueLearningCardProps) {
  return (
    <div className="w-full flex-shrink-0">
      <Text as="h3" size="xl" weight="semibold" className="mb-3 px-0.5">
        {dashboardCopyEs.continueLearning.heading}
      </Text>

      <Card className="w-full overflow-hidden bg-card border border-border shadow-sm card-hover rounded-2xl p-0">
        {/* Thumbnail */}
        <div className="relative h-[130px] w-full bg-gray-200 dark:bg-gray-800 overflow-hidden">
          <img
            src={thumbnail}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
          {/* Subtle gradient overlay at bottom */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        </div>

        {/* Info */}
        <div className="p-4">
          <Text as="h4" size="sm" weight="bold" className="mb-1 leading-snug line-clamp-2">
            {title}
          </Text>
          <Text size="xs" weight="semibold" variant="muted" className="mb-3 tracking-widest uppercase">
            {progress}% {dashboardCopyEs.continueLearning.progress}
          </Text>

          {/* Progress bar */}
          <div className="w-full h-1.5 bg-muted rounded-full mb-4 overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-700 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          <Button
            className="w-full text-white border-0 py-2.5 shadow-none rounded-xl text-[13px] font-semibold"
            onClick={onResume}
            variant="secondary"
          >
            {dashboardCopyEs.continueLearning.resume}
          </Button>
        </div>
      </Card>
    </div>
  );
}
