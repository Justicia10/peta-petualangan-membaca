import { useEffect, useState, type ReactNode } from "react";
import { cn } from "../../utils/cn";

/** Ukuran kanvas desain. Semua layar dirancang muat di kanvas ini lalu diskalakan ke layar. */
export const STAGE_WIDTH = 1280;
export const STAGE_HEIGHT = 680;
/** Di bawah lebar ini (ponsel/tablet tegak) layout mengalir biasa tanpa skala. */
const MIN_SCALED_WIDTH = 820;

function computeScale(): number | null {
  if (typeof window === "undefined") return 1;
  const { innerWidth: width, innerHeight: height } = window;
  if (width < MIN_SCALED_WIDTH) return null;
  return Math.min(width / STAGE_WIDTH, height / STAGE_HEIGHT);
}

/**
 * Panggung satu layar: konten selalu muat di layar tanpa gulir, proporsional di laptop
 * maupun monitor besar (seperti slide). Latar petualangan memenuhi seluruh jendela.
 */
export function Stage({ children, className, backdrop }: { children: ReactNode; className?: string; backdrop?: ReactNode }) {
  const [scale, setScale] = useState<number | null>(computeScale);

  useEffect(() => {
    const onResize = () => setScale(computeScale());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  if (scale === null) {
    return (
      <div className="adventure-bg relative min-h-screen">
        {backdrop && <div className="absolute inset-0 overflow-hidden">{backdrop}</div>}
        <div id="stage-root" className={cn("relative flex min-h-screen flex-col", className)}>
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className="adventure-bg fixed inset-0 flex items-center justify-center overflow-hidden">
      {/* Latar ilustrasi memenuhi seluruh jendela (tidak ikut diskalakan). */}
      {backdrop && <div className="absolute inset-0">{backdrop}</div>}
      <div
        id="stage-root"
        style={{ width: STAGE_WIDTH, height: STAGE_HEIGHT, transform: `scale(${scale})` }}
        className={cn("relative flex shrink-0 flex-col overflow-hidden", className)}
      >
        {children}
      </div>
    </div>
  );
}
