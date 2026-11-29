import { useEffect, useState, type ReactNode } from "react";
import { AudioManager } from "../services/audioManager";
import { AudioManagerContext } from "./audioStore";

export function AudioProvider({
  children,
  manager,
}: {
  children: ReactNode;
  manager?: AudioManager;
}) {
  const [instance] = useState(() => manager ?? new AudioManager());
  useEffect(() => () => instance.stop(), [instance]);
  return <AudioManagerContext.Provider value={instance}>{children}</AudioManagerContext.Provider>;
}
