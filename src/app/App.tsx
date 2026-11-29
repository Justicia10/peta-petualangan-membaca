import { HashRouter } from "react-router";
import { AudioProvider } from "../contexts/AudioProvider";
import { SessionProvider } from "../contexts/SessionProvider";
import { AppRoutes } from "./AppRoutes";

/**
 * HashRouter dipakai agar hasil build dapat disajikan dari server statis lokal mana pun
 * tanpa konfigurasi rewrite — mendukung target offline.
 */
export function App() {
  return (
    <SessionProvider>
      <AudioProvider>
        <HashRouter>
          <AppRoutes />
        </HashRouter>
      </AudioProvider>
    </SessionProvider>
  );
}
