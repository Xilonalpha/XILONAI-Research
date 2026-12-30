import { useState } from "react";
import { ImageOff } from "lucide-react";

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  dark?: boolean;
  loading?: "eager" | "lazy";
}

export function ResilientImage({
  src,
  alt,
  className = "",
  fallbackTitle,
  dark = false,
  loading = "lazy",
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 px-6 py-10 text-center ${
          dark
            ? "bg-[#1e1d1b] text-[#b5aea2] border border-[#312f2b]"
            : "bg-[#f2ede4] text-[#524d47] border border-[#ddd6ca]"
        } ${className}`}
      >
        <ImageOff className="h-6 w-6 opacity-70" aria-hidden="true" />
        <p className="font-serif text-lg italic">{fallbackTitle ?? alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
