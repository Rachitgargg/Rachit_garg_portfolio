"use client";

import { useState } from "react";
import Image from "next/image";

type AboutPhotoProps = {
  className?: string;
  sizes?: string;
  priority?: boolean;
};

/** Portrait with a clean initials fallback if the image file is missing. */
export default function AboutPhoto({
  className = "",
  sizes = "(max-width: 768px) 80vw, 320px",
  priority = false,
}: AboutPhotoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        aria-label="Rachit Garg"
        role="img"
        className={`flex items-center justify-center bg-[#2B2A27] font-serif text-3xl text-[#F3EFE9] ${className}`}
      >
        RG
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src="/about-photo.jpg"
        alt="Rachit Garg"
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover object-top"
        onError={() => setFailed(true)}
      />
    </div>
  );
}
