import type { ReactNode } from "react";

export function PageShell({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <main className="subpage page-shell">
      <div className="subpage-intro">
        <h1>{title}</h1>
        <p>{intro}</p>
      </div>
      {children}
    </main>
  );
}
