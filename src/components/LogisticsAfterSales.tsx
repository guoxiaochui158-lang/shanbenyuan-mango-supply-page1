import SectionShell from "./SectionShell";

type LogisticsAfterSalesProps = {
  logisticsInfo: {
    method: string;
    transitTime: string;
    shipTime: string;
    arrivalFocus: string[];
    afterSales: string;
  };
};

export default function LogisticsAfterSales({ logisticsInfo }: LogisticsAfterSalesProps) {
  const cards = [
    ["物流方式", logisticsInfo.method],
    ["到货参考时效", logisticsInfo.transitTime],
    ["发货时效", logisticsInfo.shipTime],
    ["到货关注", logisticsInfo.arrivalFocus.join("、")],
  ];

  return (
    <SectionShell id="logistics" eyebrow="物流售后" title="发货时效与售后说明" intro="物流和售后按真实履约情况沟通，减少前置承诺，便于长期合作。">
      <div className="grid gap-4 md:grid-cols-4">
        {cards.map(([label, value]) => (
          <div key={label} className="rounded-lg border border-leaf-100 bg-white p-5 shadow-soft">
            <p className="text-sm text-earth-500">{label}</p>
            <p className="mt-2 text-lg font-semibold leading-6 text-leaf-900">{value}</p>
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-lg border border-harvest-100 bg-harvest-50 p-5 text-sm leading-7 text-earth-800">
        <span className="font-semibold text-leaf-900">售后说明：</span>
        {logisticsInfo.afterSales}
      </div>
    </SectionShell>
  );
}
