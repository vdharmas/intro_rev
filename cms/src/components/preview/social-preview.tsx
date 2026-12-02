interface SocialPreviewProps {
  title: string;
  description: string;
  siteName: string;
}

export function SocialPreview({
  title,
  description,
  siteName,
}: SocialPreviewProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white">
      <div className="relative flex aspect-[1.91/1] flex-col justify-between overflow-hidden bg-ink p-5 text-canvas">
        <div
          aria-hidden="true"
          className="spectrum-fill absolute -right-10 -top-12 h-44 w-44 rounded-full opacity-80"
        />
        <div className="relative z-10 flex items-center justify-between text-[0.55rem] font-bold uppercase tracking-[0.13em] text-canvas/65">
          <span>{siteName}</span>
          <span>Portfolio / 2026</span>
        </div>
        <div className="relative z-10">
          <p className="line-clamp-2 text-xl font-semibold leading-[1.05] tracking-[-0.04em]">
            {title}
          </p>
          <p className="mt-2 line-clamp-2 text-[0.65rem] leading-4 text-canvas/60">
            {description}
          </p>
        </div>
      </div>
      <div className="p-4">
        <p className="text-[0.58rem] font-bold uppercase tracking-[0.12em] text-muted">
          Social sharing preview
        </p>
        <p className="mt-1 line-clamp-2 text-sm font-semibold">{title}</p>
        <p className="mt-1 line-clamp-2 text-[0.7rem] leading-5 text-muted">
          {description}
        </p>
      </div>
    </div>
  );
}
