import Image from "next/image";
import { asset, cn } from "@/lib/utils";

export function Portrait({
  className,
  alt = "",
  priority = false,
  framed = false,
}: {
  className?: string;
  alt?: string;
  priority?: boolean;
  framed?: boolean;
}) {
  if (!framed) {
    return (
      <Image
        src={asset("/portrait.jpg")}
        alt={alt}
        width={631}
        height={630}
        priority={priority}
        className={cn("object-cover object-[center_28%]", className)}
      />
    );
  }

  return (
    <span className={cn("relative block shrink-0 overflow-hidden", className)}>
      <Image
        src={asset("/portrait.jpg")}
        alt={alt}
        fill
        sizes="72px"
        priority={priority}
        className="object-cover object-[center_24%] scale-[1.9]"
      />
    </span>
  );
}
