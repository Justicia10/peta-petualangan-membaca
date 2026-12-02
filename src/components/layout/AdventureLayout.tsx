import type { ReactNode } from "react";
import { cn } from "../../utils/cn";
import { AdventureHeader } from "./AdventureHeader";
import { Stage } from "./Stage";
import { StorageNotice } from "./StorageNotice";

interface AdventureLayoutProps {
  children: ReactNode;
  showHeader?: boolean;
  showMapButton?: boolean;
  showReaderTurn?: boolean;
  /** Dipertahankan untuk kompatibilitas; semua halaman memakai latar petualangan yang sama. */
  background?: "cream" | "coral" | "forest" | "sky" | "lavender";
  className?: string;
}

/** Tata letak halaman: header mengambang + area konten yang selalu muat satu layar. */
export function AdventureLayout({
  children,
  showHeader = true,
  showMapButton = true,
  showReaderTurn = false,
  className,
}: AdventureLayoutProps) {
  return (
    <Stage>
      {showHeader && <AdventureHeader showMapButton={showMapButton} showReaderTurn={showReaderTurn} />}
      <StorageNotice />
      <main id="konten" className={cn("relative flex min-h-0 w-full flex-1 flex-col px-6 pb-4 pt-3", className)}>
        {children}
      </main>
    </Stage>
  );
}
