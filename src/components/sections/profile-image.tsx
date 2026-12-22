"use client";

import { useState } from "react";
import Image from "next/image";

type ProfileImageProps = {
  src: string;
  alt: string;
  initials: string;
};

export function ProfileImage({ src, alt, initials }: ProfileImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-indigo-500/25 via-violet-500/15 to-cyan-400/20">
        <span className="font-heading text-7xl font-bold text-gradient select-none">
          {initials}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(max-width: 1023px) 100vw, 40vw"
      className="object-cover"
      onError={() => setHasError(true)}
    />
  );
}
