import SectionShell from "./SectionShell";

export default function CooperationProcess({ steps }: { steps: string[] }) {
  return (
    <SectionShell id="cooperation" eyebrow="合作方式" title="从试货到长期供货的流程" tone="white">
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-7">
        {steps.map((step, index) => (
          <article key={step} className="rounded-lg border border-leaf-100 bg-white p-4 shadow-soft">
            <p className="text-sm font-semibold text-harvest-500">STEP {index + 1}</p>
            <p className="mt-3 text-sm leading-6 text-earth-800">{step}</p>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
