import { ReactNode, CSSProperties } from "react";
import { Text } from "./Text";
import { PlayButton } from "./PlayButton";
import { VideoPlayer } from "./VideoPlayer";
import { Modal } from "./Modal";
import { Tabs } from "./Tabs";

export { Text, PlayButton, VideoPlayer, Modal, Tabs };

// ─── Card ────────────────────────────────────────────────────────────────────────

interface CardProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  hover?: boolean;
}

export function Card({
  children,
  className = "",
  style,
  hover = false,
}: CardProps) {
  return (
    <div
      style={style}
      className={[
        "bg-card text-card-foreground rounded-[2rem] border border-border shadow-sm",
        hover &&
        "hover:border-primary hover:shadow-xl transition-all duration-300",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  );
}

// ─── Badge ───────────────────────────────────────────────────────────────────────

type BadgeVariant = "success" | "primary" | "warning" | "danger" | "neutral";

const badgeVariants: Record<BadgeVariant, string> = {
  success: "bg-primary/10 text-success",
  primary: "bg-primary/10 text-primary",
  warning: "bg-primary/10 text-secondary",
  danger: "bg-primary/10 text-danger",
  neutral: "bg-muted text-muted-foreground",
};

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

export function Badge({
  children,
  variant = "danger",
  className = "",
}: BadgeProps) {
  return (
    <Text
      as="span"
      size="sm"
      weight="semibold"
      variant="custom"
      className={[
        "inline-flex items-center px-3 py-1 rounded-full",
        badgeVariants[variant],
        className,
      ].join(" ")}
    >
      {children}
    </Text>
  );
}

// ─── LoadingSpinner ───────────────────────────────────────────────────────────────

interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const spinnerSizes = { sm: "w-4 h-4", md: "w-8 h-8", lg: "w-16 h-16" };

export function LoadingSpinner({ size = "md", className = "" }: SpinnerProps) {
  return (
    <div
      className={[
        "border-4 border-primary border-t-transparent rounded-full animate-spin",
        spinnerSizes[size],
        className,
      ].join(" ")}
    />
  );
}

// ─── SkeletonCard ─────────────────────────────────────────────────────────────────

export function SkeletonCard() {
  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden animate-pulse">
      <div className="h-48 bg-muted" />
      <div className="p-6 space-y-3">
        <div className="h-4 bg-muted rounded w-3/4" />
        <div className="h-4 bg-muted rounded w-1/2" />
        <div className="h-12 bg-muted rounded" />
        <div className="h-10 bg-muted rounded" />
      </div>
    </div>
  );
}

// ─── PageLoader ───────────────────────────────────────────────────────────────────

interface PageLoaderProps {
  message?: string;
}

export function PageLoader({ message = "Loading…" }: PageLoaderProps) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center">
        <LoadingSpinner size="lg" className="mx-auto mb-4" />
        <Text variant="secondary">{message}</Text>
      </div>
    </div>
  );
}
export * from "./StatusPercentage";
