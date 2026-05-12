type ImageFrameProps = {
  src: string;
  alt: string;
  label?: string;
  className?: string;
};

const fallbackSvg =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" width="900" height="620" viewBox="0 0 900 620">
    <rect width="900" height="620" fill="#f5f8ef"/>
    <rect x="42" y="42" width="816" height="536" rx="16" fill="#fff9e8" stroke="#b6c99a" stroke-width="3"/>
    <circle cx="450" cy="276" r="98" fill="#ffd86f"/>
    <path d="M389 263c41-74 123-76 158-13 32 59-3 145-73 156-78 12-122-76-85-143z" fill="#e8aa22"/>
    <path d="M473 178c40-46 84-51 126-16-57 5-94 22-126 62z" fill="#4e713b"/>
    <text x="450" y="480" text-anchor="middle" font-family="Arial, sans-serif" font-size="34" fill="#315c35">膳本源图片占位</text>
  </svg>`);

export default function ImageFrame({ src, alt, label, className = "" }: ImageFrameProps) {
  return (
    <figure className={`relative overflow-hidden rounded-lg bg-leaf-50 ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover"
        onError={(event) => {
          event.currentTarget.src = fallbackSvg;
        }}
      />
      {label ? (
        <figcaption className="absolute bottom-3 left-3 rounded bg-white/90 px-3 py-1 text-xs font-medium text-leaf-700 shadow-sm">
          {label}
        </figcaption>
      ) : null}
    </figure>
  );
}
