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

const backgrounds = {
  cream: "bg-cream",
  coral: "bg-linear-to-b from-peach/80 to-cream",
  forest: "bg-linear-to-b from-mist to-cream",
  sky: "bg-linear-to-b from-skylight to-cream",
  lavender: "bg-linear-to-b from-lilac to-cream",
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
