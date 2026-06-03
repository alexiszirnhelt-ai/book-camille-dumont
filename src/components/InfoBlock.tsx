import type { ReactNode } from "react";

export default function InfoBlock({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div>
      <p className="uppercase tracking-widest text-xs text-ivory/40 mb-2">
        {label}
      </p>
      <div className="text-ivory">{children}</div>
    </div>
  );
}
