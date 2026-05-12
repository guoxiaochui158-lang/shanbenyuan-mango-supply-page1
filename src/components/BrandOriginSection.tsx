import ImageFrame from "./ImageFrame";
import SectionShell from "./SectionShell";

type BrandOriginSectionProps = {
  brandInfo: {
    about: string;
  };
  productInfo: {
    origin: string;
    variety: string;
    launchRhythm: string;
    channels: string[];
  };
};

export default function BrandOriginSection({ brandInfo, productInfo }: BrandOriginSectionProps) {
  return (
    <SectionShell id="origin" eyebrow="产地介绍" title="关于膳本源" tone="white">
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-lg border border-leaf-100 bg-earth-50 p-5 sm:p-6">
          <h3 className="text-xl font-semibold text-leaf-900">品牌与渠道定位</h3>
          <p className="mt-3 text-base leading-8 text-earth-500">{brandInfo.about}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-[0.9fr_1.1fr]">
          <ImageFrame src="/images/orchard-1.jpg" alt="广西台芒果园占位图" label="产地素材占位" className="min-h-64" />
          <div className="rounded-lg border border-leaf-100 bg-white p-5 shadow-soft">
            <h3 className="text-xl font-semibold text-leaf-900">产地信息</h3>
            <dl className="mt-4 space-y-3 text-sm">
              <InfoRow label="产地" value={productInfo.origin} />
              <InfoRow label="当前品类" value={productInfo.variety} />
              <InfoRow label="上市节奏" value={productInfo.launchRhythm} />
              <InfoRow label="适合渠道" value={productInfo.channels.join("、")} />
            </dl>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[6rem_1fr] gap-3">
      <dt className="text-earth-500">{label}</dt>
      <dd className="font-medium leading-6 text-leaf-900">{value}</dd>
    </div>
  );
}
