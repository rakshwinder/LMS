import React from "react";

export type TextSize =
  | "inherit"
  | "xs"
  | "sm"
  | "md"
  | "lg"
  | "xl"
  | "2xl"
  | "3xl"
  | "4xl"
  | "5xl";

export type TextColor =
  | "primary"
  | "secondary"
  | "muted"
  | "green"
  | "red"
  | "custom"
  | "neutral-dark"
  | "success-dark"
  | "critical"
  | "link"
  | "error"
  | "neutral";


export type TextVariant = TextColor;
export type TextWeight = "inherit" | "normal" | "medium" | "semibold" | "bold";
export type TextAs =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6"
  | "p"
  | "span"
  | "div"
  | "li"
  | "label";

export interface TextProps extends React.HTMLAttributes<HTMLElement> {
  as?: TextAs;
  size?: TextSize;
  color?: TextColor;
  variant?: TextVariant;
  weight?: TextWeight;
  className?: string;
  htmlFor?: string;
}

const sizeClasses: Record<TextSize, string> = {
  inherit: "",
  xs: "text-xs", // 12px
  sm: "text-sm", // 14px
  md: "text-base", // 16px
  lg: "text-lg", // 18px
  xl: "text-xl", // 20px
  "2xl": "text-2xl", // 24px
  "3xl": "text-3xl", // 30px
  "4xl": "text-4xl", // 36px
  "5xl": "text-5xl", // 42px
};

const colorClasses: Record<TextColor, string> = {
  primary: "text-foreground",
  secondary: "text-muted-foreground",
  muted: "text-muted-foreground",
  error: "text-error",
  green: "text-success",
  red: "text-danger",
  custom: "",
  "neutral-dark": "text-gray-500",
  "success-dark": "text-green-600 dark:text-green-400",
  critical: "text-red-600 dark:text-red-400",
  link: "text-primary hover:underline",
  neutral: "text-gray-400",
};

const weightClasses: Record<TextWeight, string> = {
  inherit: "",
  normal: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
  bold: "font-bold",
};

export function Text({
  as: Component = "p",
  size = "md",
  color,
  variant,
  weight = "normal",
  className = "",
  children,
  ...props
}: TextProps) {
  const resolvedColor = color ?? variant ?? "primary";
  const baseClasses = [
    sizeClasses[size],
    colorClasses[resolvedColor],
    weightClasses[weight],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Component className={baseClasses} {...props}>
      {children}
    </Component>
  );
}
