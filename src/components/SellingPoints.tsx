import SectionShell from "./SectionShell";

type SellingPoint = {
  title: string;
  detail: string;
};

export default function SellingPoints({ points }: { points: SellingPoint[] }) {
  return (
    <SectionShell id="quality" eyebrow="品质卖点" title="适合渠道走货的产品特点" intro="卖点表达保持克制，口感、成熟度和果面表现均以当批到货为准。">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {points.map((point) => (
          <article key={point.title} className="rounded-lg border border-leaf-100 bg-white p-5 shadow-soft">
            <h3 className="text-lg font-semibold text-leaf-900">{point.title}</h3>
            <p className="mt-3 text-sm leading-6 text-earth-500">{point.detail}</p>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
