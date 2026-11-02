import { Heart } from "lucide-react";
import { Button } from "./Button";
import { cn } from "@/lib/utils";

/** Heart sponsor button, after GitHub Sponsors. `iconOnly` keeps it in the phone header. */
export function SponsorButton({
  href,
  children = "Sponsor",
  iconOnly,
  className,
}: {
  href: string;
  children?: React.ReactNode;
  iconOnly?: boolean;
  className?: string;
}) {
  return (
    <Button href={href} variant="sponsor" className={cn(iconOnly && "p-0", className)}>
      <Heart className="heartbeat size-4 fill-atlas-700 text-atlas-700" aria-hidden />
      {iconOnly ? <span className="sr-only">{children}</span> : children}
    </Button>
  );
}
