import ImageFrame from "./ImageFrame";

type ContactInfo = {
  name: string;
  title: string;
  wechatId: string;
  qrImage: string;
  prompt: string;
};

export default function ContactSection({ contactInfo }: { contactInfo: ContactInfo }) {
  return (
    <div className="grid gap-5 rounded-lg border border-leaf-100 bg-white p-5 shadow-soft sm:grid-cols-[12rem_1fr] sm:p-6">
      <ImageFrame src={contactInfo.qrImage} alt="微信二维码占位图" label="二维码占位" className="aspect-square w-full max-w-48 justify-self-center" />
      <div className="flex flex-col justify-center">
        <p className="text-sm text-earth-500">联系人</p>
        <h3 className="mt-1 text-2xl font-semibold text-leaf-900">{contactInfo.name}</h3>
        <p className="mt-2 text-base font-medium text-earth-800">{contactInfo.title}</p>
        <div className="mt-5 rounded-lg bg-leaf-50 p-4">
          <p className="text-sm text-earth-500">微信号</p>
          <p className="mt-1 text-lg font-semibold text-leaf-900">{contactInfo.wechatId}</p>
        </div>
        <p className="mt-4 text-sm leading-7 text-earth-500">{contactInfo.prompt}</p>
      </div>
    </div>
  );
}
