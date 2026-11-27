import React from "react";
import { cn } from "@/lib/utils";

interface CustomTitleProps
  extends React.HTMLAttributes<HTMLHeadingElement> {
  children: React.ReactNode;
  className?: string;
}

export function CustomTitle({
  children,
  className,
  ...props
}: CustomTitleProps) {
  const text = typeof children === "string" ? children : undefined;

  return (
    <h2
      data-text={text}
      className={cn(
        "leading-6 text-3xl md:text-5xl palatino-bold-text text-foreground",
        className
      )}
      {...props}
    >
      {children}
    </h2>
  );
}