import Image from "next/image";
import { cn } from "@/lib/utils";

// Intrinsic dimensions of the colour wordmark asset (public/assets/logo-color.png).
const LOGO_RATIO = 900 / 172;

/**
 * Dockttier wordmark logo — the real full-colour mark, so it renders identically
 * in both light and dark themes (colour on transparent, no recolouring needed).
 */
export function Logo({
  className,
  height = 28,
}: {
  className?: string;
  height?: number;
}) {
  const width = Math.round(height * LOGO_RATIO);
  return (
    <Image
      src="/assets/logo-color.png"
      alt="Dockttier"
      width={width}
      height={height}
      priority
      className={cn("w-auto select-none", className)}
      style={{ height, width: "auto" }}
    />
  );
}
