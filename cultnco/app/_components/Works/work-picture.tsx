import Image from "next/image";
import type { Picture } from "./works-data";

/**
 * A picture standing on its color. It shows whole and never grows past its
 * real size, so small pictures stay sharp. Put it in a box with a height.
 */
export default function WorkPicture({
  picture: { src, alt, background },
  preload = false,
}: {
  picture: Picture;
  preload?: boolean;
}) {
  return (
    <div
      style={{ background }}
      className="absolute inset-0 flex items-center justify-center p-6 md:p-10"
    >
      <Image
        src={src}
        alt={alt}
        preload={preload}
        style={{ width: src.width }}
        className="h-auto max-h-full max-w-full object-contain transition-transform duration-700 ease-out group-hover:scale-105"
      />
    </div>
  );
}
