"use client";

import { useRouter } from "@/i18n/navigation";
import { Badge, Card, Text, PlayButton } from "@/components/ui";
import { useAppCopy } from "@/content/useAppCopy";

interface FeaturedCourseCardProps {
  id?: string;
  title?: string;
  description?: string;
  thumbnail?: string;
  level?: string;
}

export default function FeaturedCourseCard({
  id = "featured-1",
  title,
  description,
  thumbnail = "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=800",
  level,
}: FeaturedCourseCardProps) {
  const router = useRouter();
  const { dashboardCopy } = useAppCopy();
  const resolvedTitle = title ?? dashboardCopy.featuredCourseDefaults.title;
  const resolvedDescription =
    description ?? dashboardCopy.featuredCourseDefaults.description;
  const resolvedLevel = level ?? dashboardCopy.featuredCourseDefaults.level;

  const handleClick = () => {
    router.push(`/tracks/${id}`);
  };

  return (
    <Card className="p-4 mb-5 bg-card border border-border shadow-sm rounded-2xl card-hover">
      {/* Image & Banner Wrapper */}
      <div
        onClick={handleClick}
        className="relative h-[280px] sm:h-[320px] w-full group cursor-pointer mb-8"
      >
        {/* Image + overlays clipped together */}
        <div className="absolute inset-0 rounded-2xl sm:rounded-3xl overflow-hidden bg-muted">
          <img
            src={thumbnail}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />

          {/* Bottom gradient banner */}
          <div
            className="absolute bottom-0 left-0 right-0 px-5 py-6 flex items-center pr-24 bg-primary"
          >
            <Text
              as="h3"
              size="2xl"
              weight="bold"
              color="primary"
              className="truncate !text-white"
            >
              {resolvedTitle}
            </Text>
          </div>
        </div>

        {/* Level Badge */}
        <div className="absolute top-3 left-3 z-10">
          <Badge className="bg-primary hover:bg-primary text-white px-3 py-1 rounded-full shadow-md tracking-wide">
            {resolvedLevel}
          </Badge>
        </div>

        {/* Play Button — sits on the bottom edge */}
        <PlayButton
          onClick={(e) => {
            e.stopPropagation();
            handleClick();
          }}
          className="absolute right-6 bottom-[-22px]"
        />
      </div>

      {/* Content Section */}
      <div className="px-2 pb-1">
        <Text size="sm" className="mb-4 leading-relaxed line-clamp-2">
          {resolvedDescription}
        </Text>

        {/* Stats Row */}
        {/* <div className="flex items-center gap-4 sm:gap-5 text-[12px] font-semibold flex-wrap">
          <Text
            as="span"
            size="xs"
            weight="semibold"
            color="secondary"
            className="flex items-center gap-1.5"
          >
            <Clock className="w-3.5 h-3.5 text-danger" />
            {duration}
          </Text>

          <Text
            as="span"
            size="xs"
            weight="semibold"
            color="secondary"
            className="flex items-center gap-1.5"
          >
            <Star className="w-3.5 h-3.5 text-secondary fill-amber-500" />
            {rating} RATING
          </Text>

          <Text
            as="span"
            size="xs"
            weight="semibold"
            color="secondary"
            className="flex items-center gap-1.5"
          >
            <Users className="w-3.5 h-3.5 text-primary" />
            {enrolledCount.toLocaleString()} ENROLLED
          </Text>

          <Text
            as="span"
            size="xs"
            weight="semibold"
            color="secondary"
            className="flex items-center gap-1.5"
          >
            <Award className="w-3.5 h-3.5 text-secondary" />
            {cmeCredits} CME
          </Text>
        </div> */}
      </div>
    </Card>
  );
}
