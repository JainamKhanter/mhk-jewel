
"use client";

import { useState } from "react";
import ImagePlaceholder from "./ImagePlaceholder";

type ProductImageProps = {
  imageUrl: string | null;
  name: string;
  placeholderLabel: string;
  className?: string;
};

export default function ProductImage({
  imageUrl,
  name,
  placeholderLabel,
  className,
}: ProductImageProps) {
  const [imageFailed, setImageFailed] = useState(false);

  if (!imageUrl || imageFailed) {
    return (
      <ImagePlaceholder
        label={placeholderLabel}
        className={className}
      />
    );
  }

  return (
    <div className={`overflow-hidden ${className ?? ""}`}>
      <img
        src={imageUrl}
        alt={name}
        onError={() => setImageFailed(true)}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
      />
    </div>
  );
}
