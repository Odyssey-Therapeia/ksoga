// app/(brochure)/brochure/layout.tsx
import type { ReactNode } from "react";

export default function BrochureLayout({ children }: { children: ReactNode }) {
  return (
    <section className="min-h-dvh bg-neutral-50 p-3 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100 sm:p-4">
      {children}
    </section>
  );
}
