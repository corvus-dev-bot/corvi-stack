import type { ButtonHTMLAttributes, ReactNode, Ref } from "react";

/** Pill button. Variants: solid (default), accent, ghost. */
export function Button({
  variant = "solid",
  type = "button",
  children,
  ref,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "solid" | "accent" | "ghost";
  children: ReactNode;
  ref?: Ref<HTMLButtonElement>;
}) {
  const cls = variant === "solid" ? "cs-button" : `cs-button cs-button--${variant}`;
  return (
    <button className={cls} ref={ref} type={type} {...props}>
      {children}
    </button>
  );
}
