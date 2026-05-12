import ImageFrame from "./ImageFrame";

type HeroSectionProps = {
  brandInfo: {
    business: string;
    role: string;
  };
  productInfo: {
    heroTitle: string;
    heroSubtitle: string;
    heroImage: string;
    heroTags: string[];
    quoteRule: string;
  };
  contactInfo: {
    wechatId: string;
  };
};

export default function HeroSection({ brandInfo, productInfo, contactInfo }: HeroSectionProps) {
  return (
    <section className="bg-gradient-to-b from-leaf-50 to-earth-50">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 pb-12 pt-8 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:pb-16 lg:pt-14">
        <div className="flex flex-col justify-center">
          <p className="mb-3 text-sm font-semibold text-harvest-500">{brandInfo.business}</p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-normal text-leaf-900 sm:text-5xl">
            {productInfo.heroTitle}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-earth-500 sm:text-lg">{productInfo.heroSubtitle}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {productInfo.heroTags.map((tag) => (
              <span key={tag} className="rounded border border-leaf-100 bg-white px-3 py-2 text-sm font-medium text-leaf-700 shadow-sm">
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#specs" className="inline-flex justify-center rounded bg-leaf-700 px-5 py-3 text-sm font-semibold text-white shadow-soft hover:bg-leaf-900">
              查看产品参数
            </a>
            <a href="#contact" className="inline-flex justify-center rounded border border-leaf-300 bg-white px-5 py-3 text-sm font-semibold text-leaf-700 hover:bg-leaf-50">
              添加微信咨询
            </a>
          </div>

          <div className="mt-6 rounded-lg border border-harvest-100 bg-harvest-50 px-4 py-3 text-sm leading-6 text-earth-800">
            报价说明：{productInfo.quoteRule}。当前对接区域：{brandInfo.role}。
          </div>
        </div>

        <div className="lg:pt-2">
          <ImageFrame src={productInfo.heroImage} alt="广西百色田东台芒占位图" label="芒果 / 果园素材占位" className="aspect-[4/3] shadow-soft" />
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-white p-4 shadow-soft">
              <p className="text-xs text-earth-500">主推规格</p>
              <p className="mt-1 text-lg font-semibold text-leaf-900">4.5kg净重装</p>
            </div>
            <div className="rounded-lg bg-white p-4 shadow-soft">
              <p className="text-xs text-earth-500">微信咨询</p>
              <p className="mt-1 text-lg font-semibold text-leaf-900">{contactInfo.wechatId}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
