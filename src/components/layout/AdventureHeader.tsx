import { Map, Users } from "lucide-react";
import { Link } from "react-router";
import { ROUTES } from "../../app/routes";
import { useSession } from "../../hooks/useSession";
import { SoundToggle } from "../audio/SoundToggle";
import { ButtonLink } from "../ui/Button";
import { CompassLogo } from "./CompassLogo";
import { ReaderTurn } from "./ReaderTurn";

interface AdventureHeaderProps {
  showMapButton?: boolean;
  showReaderTurn?: boolean;
}

export function AdventureHeader({ showMapButton = true, showReaderTurn = false }: AdventureHeaderProps) {
  const { state } = useSession();
  const session = state.activeSession;
  return (
    <header className="sticky top-0 z-30 border-b-4 border-sun bg-surface/95 shadow-card backdrop-blur">
      <div className="mx-auto flex min-h-[var(--header-height)] max-w-[var(--content-width)] flex-wrap items-center gap-x-4 gap-y-2 px-6 py-2 lg:px-10">
        <Link to={session ? ROUTES.map : ROUTES.cover} className="flex items-center gap-2 rounded-button pr-2">
          <CompassLogo size={40} />
          <span className="hidden text-[19px] font-black leading-tight sm:block">
            <span className="text-ocean-dark">Peta Petualangan</span>
            <br />
            <span className="text-orange-dark">Membaca</span>
          </span>
        </Link>
        {session && (
          <p className="flex items-center gap-1.5 rounded-full bg-leaf px-3 py-1 text-[16px] font-extrabold text-text">
            <Users size={18} aria-hidden="true" />
            <span className="sr-only">Nama: </span>
            {session.groupName}
          </p>
        )}
        <div className="ml-auto flex flex-wrap items-center gap-2">
          {showReaderTurn && session && <ReaderTurn compact />}
          <SoundToggle />
          {showMapButton && session && (
            <ButtonLink to={ROUTES.map} variant="primary" icon={<Map size={20} aria-hidden="true" />}>
              Peta
            </ButtonLink>
          )}
        </div>
      </div>
    </header>
  );
}
