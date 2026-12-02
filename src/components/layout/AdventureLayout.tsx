import type { ReactNode } from "react";
import { cn } from "../../utils/cn";
import { AdventureHeader } from "./AdventureHeader";
import { StorageNotice } from "./StorageNotice";

interface AdventureLayoutProps {
  children: ReactNode;
  showHeader?: boolean;
  showMapButton?: boolean;
  showReaderTurn?: boolean;
  background?: "cream" | "coral" | "forest" | "sky" | "lavender";
  className?: string;
}

/** Semua halaman memakai latar petualangan ceria; tema pos memberi pita warna di bagian atas. */
const backgrounds = {
  cream: "adventure-bg",
  coral: "adventure-bg",
  forest: "adventure-bg",
  sky: "adventure-bg",
  lavender: "adventure-bg",
};

export function AdventureLayout({
  children,
  showHeader = true,
  showMapButton = true,
  showReaderTurn = false,
  background = "cream",
  className,
}: AdventureLayoutProps) {
  return (
    <div className={cn("flex min-h-screen flex-col", backgrounds[background])}>
      {showHeader && <AdventureHeader showMapButton={showMapButton} showReaderTurn={showReaderTurn} />}
      <StorageNotice />
      <main
        id="konten"
        className={cn("mx-auto w-full max-w-[var(--content-width)] flex-1 px-6 py-6 lg:px-10", className)}
      >
        {children}
      </main>
    </div>
  );
}
