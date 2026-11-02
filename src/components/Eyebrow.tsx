import { cn } from "@/lib/utils";

/** Small section label with a hairline lead-in. */
export function Eyebrow({ children, light, className }: { children: React.ReactNode; light?: boolean; className?: string }) {
  return (
    <p className={cn("mb-5 flex items-center gap-2.5 text-sm font-semibold", light ? "text-atlas-600" : "text-atlas-300", className)}>
      <span className={cn("h-px w-6", light ? "bg-atlas-600" : "bg-atlas-300")} />
      {children}
    </p>
  );
}
