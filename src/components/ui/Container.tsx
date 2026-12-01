import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface ContainerProps extends Omit<
  HTMLAttributes<HTMLElement>,
  "children"
> {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "header" | "footer" | "main" | "nav";
}

/**
 * Shared layout container consuming centralized layout tokens.
 * Forwards native attributes (aria-*, id, data-*, …) to the rendered element.
 */
export function Container({
  children,
  className,
  as: Component = "div",
  ...rest
}: ContainerProps) {
  return (
    <Component
      className={cn(
        "mx-auto w-full max-w-[var(--container-max-width)] px-[var(--container-padding)]",
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}
