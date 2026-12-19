import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

import { cn } from "@/utils/cn";

export type ActionVariant = "solid" | "ghost";

export function actionClassName(variant: ActionVariant, wide = false, className?: string): string {
  return cn("btn", variant === "solid" ? "btn-solid" : "btn-ghost", wide && "btn-wide", className);
}

interface ActionLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ActionVariant;
  wide?: boolean;
  /** Opens in a new tab with safe rel attributes. */
  external?: boolean;
}

export function ActionLink({
  variant = "ghost",
  wide = false,
  external = false,
  className,
  children,
  ...rest
}: ActionLinkProps) {
  return (
    <a
      className={actionClassName(variant, wide, className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}

interface ActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ActionVariant;
  wide?: boolean;
}

export function ActionButton({
  variant = "solid",
  wide = false,
  className,
  type = "button",
  children,
  ...rest
}: ActionButtonProps) {
  return (
    <button type={type} className={actionClassName(variant, wide, className)} {...rest}>
      {children}
    </button>
  );
}
