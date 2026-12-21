import Image from "next/image";
import { PHOTOS, type PhotoKey } from "@/data/attributions";

type Props = {
  photo: PhotoKey;
  alt: string;
  sizes: string;
  className?: string;
  preload?: boolean;
  credit?: boolean;
};

/** Fills its (relatively positioned) parent with a locally hosted Wikimedia Commons photo. */
export function Photo({ photo, alt, sizes, className = "", preload, credit }: Props) {
  const p = PHOTOS[photo];
  return (
    <>
      <Image
        src={p.src}
        alt={alt}
        fill
        sizes={sizes}
        preload={preload}
        loading={preload ? "eager" : undefined}
        className={`object-cover ${className}`}
      />
      {credit ? (
        <a
          href={p.commonsUrl}
          target="_blank"
          rel="noreferrer"
          className="absolute right-2 bottom-2 z-10 max-w-[85%] truncate rounded-md bg-slate-950/65 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm hover:bg-slate-950/80"
        >
          © {p.author} · {p.license}
        </a>
      ) : null}
    </>
  );
}
