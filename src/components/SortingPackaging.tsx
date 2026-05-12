import ImageFrame from "./ImageFrame";
import SectionShell from "./SectionShell";

type SortingPackagingProps = {
  info: {
    sorting: string;
    packaging: string;
    damageControl: string;
    arrivalFocus: string[];
  };
  gallery: Array<{
    title: string;
    image: string;
  }>;
};

export default function SortingPackaging({ info, gallery }: SortingPackagingProps) {
  const rows = [
    ["分拣", info.sorting],
    ["包装", info.packaging],
    ["防损", info.damageControl],
    ["到货关注", info.arrivalFocus.join("、")],
  ];

  return (
    <SectionShell id="packaging" eyebrow="分拣包装" title="分拣、箱装与到货关注" intro="通过果面、分拣、装箱和发货状态，帮助客户判断当批货源是否适合自己的渠道。" tone="white">
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-lg border border-leaf-100 bg-earth-50 p-5">
          <dl className="space-y-4">
            {rows.map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm font-semibold text-leaf-700">{label}</dt>
                <dd className="mt-1 text-sm leading-6 text-earth-500">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {gallery.map((item) => (
            <ImageFrame key={item.title} src={item.image} alt={`${item.title}占位图`} label={item.title} className="aspect-square" />
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
