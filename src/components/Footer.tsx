type FooterProps = {
  brandInfo: {
    name: string;
  };
  productInfo: {
    variety: string;
    origin: string;
  };
};

export default function Footer({ brandInfo, productInfo }: FooterProps) {
  return (
    <footer className="border-t border-leaf-100 bg-leaf-900">
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm leading-7 text-leaf-50 sm:px-6 lg:px-8">
        <p className="font-semibold">{brandInfo.name} · 广西产地水果供应</p>
        <p className="mt-1 text-leaf-100">当前主推：{productInfo.origin}{productInfo.variety}</p>
        <p className="mt-1 text-leaf-100">说明：页面信息会根据产地进度、当批规格和市场情况持续更新。</p>
      </div>
    </footer>
  );
}
