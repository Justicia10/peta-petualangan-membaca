import { useState } from "react";
import { ImageIcon } from "lucide-react";
import { cn } from "../../utils/cn";

interface ImagePlaceholderProps {
  src?: string;
  label: string;
  className?: string;
}

/** Menampilkan gambar jika tersedia; jika belum ada/gagal dimuat, tampil kotak penanda yang jelas. */
export function ImageOrPlaceholder({ src, label, className }: ImagePlaceholderProps) {
  const [failed, setFailed] = useState(false);
  if (src && !failed) {
    return (
      <img
        src={src}
        alt={label}
        onError={() => setFailed(true)}
        className={cn("rounded-card object-contain", className)}
      />
    );
  }
  return (
    <span
      role="img"
      aria-label={`${label} (gambar belum tersedia)`}
      className={cn(
        "flex flex-col items-center justify-center gap-1 rounded-card border-2 border-dashed border-sand bg-cream/70 p-3 text-center text-muted",
        className,
      )}
    >
      <ImageIcon size={28} aria-hidden="true" />
      <span className="text-[14px] font-bold leading-tight">{label}</span>
      <span className="text-[12px] leading-tight">Gambar belum tersedia</span>
    </span>
  );
}
