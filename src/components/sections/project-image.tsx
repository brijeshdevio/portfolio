"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageIcon } from "lucide-react";

type ProjectImageProps = {
  src: string;
  alt: string;
  title: string;
};

export function ProjectImage({ src, alt, title }: ProjectImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-indigo-500/20 via-violet-500/10 to-cyan-400/20 p-6 text-center">
        <ImageIcon
          aria-hidden="true"
          className="size-8 text-muted-foreground"
        />
        <span className="font-mono text-xs text-muted-foreground">{title}</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(max-width: 767px) 100vw, 50vw"
      className="object-cover"
      onError={() => setHasError(true)}
    />
  );
}
