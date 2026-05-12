import SectionShell from "./SectionShell";

type CustomerType = {
  title: string;
  detail: string;
};

export default function CustomerTypes({ items }: { items: CustomerType[] }) {
  return (
    <SectionShell id="customers" eyebrow="适合客户" title="面向B端渠道的资料展示" intro="页面重点帮助客户快速判断规格、到货、售后和合作方式，不做商城下单。">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {items.map((item) => (
          <article key={item.title} className="rounded-lg border border-leaf-100 bg-white p-5 shadow-soft">
            <h3 className="text-lg font-semibold text-leaf-900">{item.title}</h3>
            <p className="mt-3 text-sm leading-6 text-earth-500">{item.detail}</p>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
