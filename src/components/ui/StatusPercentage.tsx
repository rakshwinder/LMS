import React from "react";
import { Text } from "@/components/ui/Text";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

export type TrendType = "up" | "down" | "neutral";
export type StatusColor = "primary" | "success" | "danger" | "secondary";

export interface StatusPercentageProps {
  percentage: number;
  label?: string;
  trendType?: TrendType;
  color?: StatusColor;
  className?: string;
  showIcon?: boolean;
}

const colorMap: Record<StatusColor, string> = {
  primary: "text-primary bg-primary/10",
  success: "text-success bg-primary/10",
  danger: "text-danger bg-primary/10",
  secondary: "text-secondary bg-primary/10",
};

const iconMap: Record<TrendType, React.ElementType> = {
  up: TrendingUp,
  down: TrendingDown,
  neutral: Minus,
};

export function StatusPercentage({
  percentage,
  label,
  trendType = "neutral",
  color = "primary",
  className = "",
  showIcon = true,
}: StatusPercentageProps) {
  const Icon = iconMap[trendType];
  const colorClass = colorMap[color];

  return (
    <div className={`flex flex-col items-start gap-1 ${className}`}>
      <div className="flex items-center gap-2">
        <div
          className={`flex items-center justify-center px-2 py-1 rounded-full text-sm font-semibold ${colorClass}`}
        >
          {showIcon && <Icon className="w-4 h-4 mr-1" strokeWidth={2.5} />}
          {percentage}%
        </div>
        {label && (
          <Text as="span" size="sm" color="secondary" weight="medium">
            {label}
          </Text>
        )}
      </div>
    </div>
  );
}
