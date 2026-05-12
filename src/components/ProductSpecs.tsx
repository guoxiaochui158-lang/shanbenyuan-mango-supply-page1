import SectionShell from "./SectionShell";

type ProductSpecsProps = {
  productInfo: {
    specRows: string[][];
  };
};

export default function ProductSpecs({ productInfo }: ProductSpecsProps) {
  return (
    <SectionShell id="specs" eyebrow="产品参数" title="广西台芒基础供货信息" intro="参数用于合作前沟通和客户内部评估，最终以当批产地分拣和发货情况为准。" tone="white">
      <div className="overflow-hidden rounded-lg border border-leaf-100 bg-white shadow-soft">
        <dl className="grid sm:grid-cols-2 lg:grid-cols-3">
          {productInfo.specRows.map(([label, value]) => (
            <div key={label} className="border-b border-r border-leaf-100 p-4 last:border-b-0">
              <dt className="text-sm text-earth-500">{label}</dt>
              <dd className="mt-2 text-base font-semibold leading-6 text-leaf-900">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </SectionShell>
  );
}
