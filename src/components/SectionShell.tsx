import type { ReactNode } from "react";

type SectionShellProps = {
  id: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  children: ReactNode;
  tone?: "light" | "white";
};

export default function SectionShell({ id, eyebrow, title, intro, children, tone = "light" }: SectionShellProps) {
  return (
    <section id={id} className={tone === "white" ? "bg-white" : "bg-earth-50"}>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-7 max-w-3xl">
          {eyebrow ? <p className="mb-2 text-sm font-semibold text-harvest-500">{eyebrow}</p> : null}
          <h2 className="text-2xl font-semibold tracking-normal text-leaf-900 sm:text-3xl">{title}</h2>
          {intro ? <p className="mt-3 text-base leading-7 text-earth-500">{intro}</p> : null}
        </div>
        {children}
      </div>
    </section>
  );
}
