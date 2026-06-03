import type { ReactNode } from "react";

export default function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px w-8 bg-gold" />
      <span className="text-gold uppercase tracking-[0.25em] text-xs">
        {children}
      </span>
    </div>
  );
}
