import Image from "next/image";
import type { Shot } from "@/config/content";

/** A product screenshot inside a browser-window frame. The dots and address are decoration. */
export function BrowserFrame({
  shot,
  priority = false,
  sizes = "(min-width: 1024px) 1000px, 100vw",
  url = "banayanroot.vercel.app/app",
  className = "",
  imgClassName = "",
}: {
  shot: Shot;
  priority?: boolean;
  sizes?: string;
  url?: string;
  className?: string;
  imgClassName?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-[18px] border border-white/15 bg-night-800 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] ${className}`}
    >
      <div className="flex items-center gap-3 border-b border-white/10 bg-night-700/70 px-4 py-2.5" aria-hidden="true">
        <span className="flex gap-1.5">
          <i className="block h-2.5 w-2.5 rounded-full bg-white/25" />
          <i className="block h-2.5 w-2.5 rounded-full bg-white/25" />
          <i className="block h-2.5 w-2.5 rounded-full bg-white/25" />
        </span>
        <span className="mx-auto max-w-[60%] truncate rounded-full bg-night-900/60 px-4 py-0.5 text-xs text-white/60">
          {url}
        </span>
        <span className="w-9" />
      </div>
      <Image
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        sizes={sizes}
        priority={priority}
        className={`block h-auto w-full ${imgClassName}`}
      />
    </div>
  );
}
