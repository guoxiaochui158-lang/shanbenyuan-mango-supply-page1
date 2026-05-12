import ImageFrame from "./ImageFrame";
import SectionShell from "./SectionShell";

type TimelineItem = {
  stage: string;
  description: string;
  image: string;
  updatedAt: string;
  status: string;
};

export default function TimelineSection({ items }: { items: TimelineItem[] }) {
  return (
    <SectionShell id="timeline" eyebrow="上市进度" title="果子阶段时间轴" intro="按产地进度持续补充图片和到货反馈，方便客户判断试货和备货节奏。">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {items.map((item, index) => (
          <article key={item.stage} className="rounded-lg border border-leaf-100 bg-white p-3 shadow-soft">
            <ImageFrame src={item.image} alt={`${item.stage}图片占位`} label={item.stage} className="aspect-[4/3]" />
            <div className="p-2">
              <div className="mt-2 flex items-center justify-between gap-3">
                <h3 className="text-base font-semibold text-leaf-900">
                  {String(index + 1).padStart(2, "0")} {item.stage}
                </h3>
                <span className={`shrink-0 rounded px-2 py-1 text-xs font-medium ${item.status === "已有素材" ? "bg-leaf-50 text-leaf-700" : "bg-harvest-50 text-earth-800"}`}>
                  {item.status}
                </span>
              </div>
              <p className="mt-2 min-h-20 text-sm leading-6 text-earth-500">{item.description}</p>
              <p className="mt-3 border-t border-leaf-100 pt-3 text-xs text-earth-500">更新时间：{item.updatedAt}</p>
            </div>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
