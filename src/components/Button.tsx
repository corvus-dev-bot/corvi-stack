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
 * Props:
 * - variant: intent, never a raw colour chosen at the call site.
 * - className: layout-only additions (for example, an icon-only tool in the
 *   masthead). It is merged after the primitive classes so the button keeps
 *   its 44px target, focus treatment, and press motion.
 * - All other native button props pass through unchanged.
 */
export function Button({
  variant = "solid",
  type = "button",
  children,
  className,
  ref,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "solid" | "accent" | "ghost";
  children: ReactNode;
  ref?: Ref<HTMLButtonElement>;
}) {
  const variantClass =
    variant === "solid" ? "cs-button" : `cs-button cs-button--${variant}`;
  const cls = className ? `${variantClass} ${className}` : variantClass;
  return (
    <button className={cls} ref={ref} type={type} {...props}>
      {children}
    </button>
  );
}
