import { createContext } from "react";
import type { AudioManager } from "../services/audioManager";

export const AudioManagerContext = createContext<AudioManager | null>(null);
