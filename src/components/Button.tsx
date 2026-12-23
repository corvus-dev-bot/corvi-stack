/**
 * Button — the primary action primitive.
 *
 * Variants carry intent (primary, quiet, danger) so colour is never chosen
 * ad hoc at a call site. Minimum height stays at the 44px touch target even
 * when the visual pill is shorter, because thumbs are not cursors.
 */
import type { ButtonHTMLAttributes, ReactNode, Ref } from "react";

/**
 * Pill button. Variants: solid (default), accent, ghost.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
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
