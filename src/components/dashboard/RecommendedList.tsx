"use client";

import { Play } from "lucide-react";
import { Card, Text } from "@/components/ui";
import { dashboardCopyEs } from "@/content/uiCopy.es";

interface RecommendedItem {
  id: string;
  title: string;
  thumbnail: string;
}

interface RecommendedListProps {
  items?: RecommendedItem[];
}

const defaultItems: RecommendedItem[] = [
  {
    id: "rec-1",
    title: dashboardCopyEs.recommended.items[0],
    thumbnail:
      "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?w=100",
  },
  {
    id: "rec-2",
    title: dashboardCopyEs.recommended.items[1],
    thumbnail:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=100",
  },
  {
    id: "rec-3",
    title: dashboardCopyEs.recommended.items[2],
    thumbnail:
      "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=100",
  },
];

export default function RecommendedList({
  items = defaultItems,
}: RecommendedListProps) {
  return (
    <div className="w-full flex-shrink-0">
      <Text as="h3" size="xl" weight="semibold" className="mb-3 px-0.5">
        {dashboardCopyEs.recommended.heading}
      </Text>

      <Card className="w-full rounded-2xl border border-border bg-card shadow-sm overflow-hidden p-0">
        <div className="divide-y divide-gray-100 dark:divide-gray-800">
          {items.map((item) => (
            <button
              key={item.id}
              className="flex items-center gap-3 w-full px-4 py-3.5 hover:bg-muted/60 transition-colors duration-150 text-left group"
            >
              {/* Square thumbnail */}
              <div className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0 bg-muted shadow-sm">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              {/* Title */}
              <Text
                as="span"
                size="sm"
                weight="semibold"
                color="primary"
                className="flex-1 line-clamp-2 leading-snug pr-1 group-hover:text-accent dark:group-hover:text-accent transition-colors duration-200"
              >
                {item.title}
              </Text>

              {/* Play icon */}
              <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:bg-accent transition-all duration-200 shadow-sm shadow-blue-200 dark:shadow-blue-900/30">
                <Play className="w-3.5 h-3.5 text-white fill-white ml-0.5" />
              </div>
            </button>
          ))}
        </div>
      </Card>
    </div>
  );
}
