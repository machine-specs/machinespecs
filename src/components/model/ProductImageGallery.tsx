"use client";

import React, { useState } from "react";

interface GalleryImage {
  imageUrl: string;
  caption?: string | null;
}

interface ProductImageGalleryProps {
  images: GalleryImage[];
  alt: string;
}

export function ProductImageGallery({ images, alt }: ProductImageGalleryProps) {
  const validImages = images.filter((img) => Boolean(img?.imageUrl));
  const [activeIndex, setActiveIndex] = useState(0);

  if (validImages.length === 0) {
    return (
      <div className="w-full h-64 sm:h-80 flex items-center justify-center p-4 text-xs font-mono text-neutral-500">
        OEM product photograph pending verification
      </div>
    );
  }

  const safeIndex = activeIndex < validImages.length ? activeIndex : 0;
  const current = validImages[safeIndex];

  return (
    <div className="w-full">
      <div className="w-full h-64 sm:h-80 flex items-center justify-center p-4 relative">
        <img
          src={current.imageUrl}
          alt={current.caption ? `${alt} - ${current.caption}` : alt}
          className="max-h-full max-w-full object-contain"
          loading="eager"
        />
        {validImages.length > 1 && (
          <span className="absolute top-2.5 right-2.5 px-2 py-0.5 bg-neutral-900/90 border border-neutral-700 text-[11px] font-mono text-neutral-200">
            {safeIndex + 1} / {validImages.length}
          </span>
        )}
      </div>

      {validImages.length > 1 && (
        <div className="flex items-center gap-2 px-4 py-2.5 bg-neutral-900 border-t border-neutral-800 overflow-x-auto">
          {validImages.map((img, idx) => (
            <button
              key={`${img.imageUrl}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`shrink-0 w-16 h-12 bg-neutral-950 border p-1 flex items-center justify-center transition-colors ${
                idx === safeIndex
                  ? "border-amber-400 ring-1 ring-amber-400"
                  : "border-neutral-700 hover:border-neutral-400 opacity-75 hover:opacity-100"
              }`}
              title={img.caption || `View ${idx + 1}`}
            >
              <img
                src={img.imageUrl}
                alt={`${alt} view ${idx + 1}`}
                className="max-h-full max-w-full object-contain"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
