import { Home, Map } from "lucide-react";
import { ROUTES } from "../app/routes";
import { AdventureLayout } from "../components/layout/AdventureLayout";
import { MessageScreen } from "../components/layout/MessageScreen";
import { ButtonLink } from "../components/ui/Button";
import { useSession } from "../hooks/useSession";

export function NotFoundPage() {
  const { state } = useSession();
  const hasSession = Boolean(state.activeSession);
  return (
    <AdventureLayout>
      <MessageScreen
        title="Wah, jalannya tidak ditemukan"
        message={hasSession ? "Tidak apa-apa! Ayo kembali ke peta petualangan." : "Tidak apa-apa! Ayo kembali ke halaman depan."}
        actions={
          <ButtonLink
            to={hasSession ? ROUTES.map : ROUTES.cover}
            size="lg"
            icon={hasSession ? <Map size={22} aria-hidden="true" /> : <Home size={22} aria-hidden="true" />}
          >
            {hasSession ? "Kembali ke Peta" : "Ke Halaman Depan"}
          </ButtonLink>
        }
      />
    </AdventureLayout>
  );
}
