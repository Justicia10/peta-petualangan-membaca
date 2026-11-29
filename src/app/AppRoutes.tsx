import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router";
import { Station1Page } from "../features/station-1/Station1Page";
import { Station2Page } from "../features/station-2/Station2Page";
import { Station3Page } from "../features/station-3/Station3Page";
import { Station4Page } from "../features/station-4/Station4Page";
import { AppreciationPage } from "../pages/AppreciationPage";
import { CoverPage } from "../pages/CoverPage";
import { FinishPage } from "../pages/FinishPage";
import { GroupSetupPage } from "../pages/GroupSetupPage";
import { MapPage } from "../pages/MapPage";
import { NotFoundPage } from "../pages/NotFoundPage";
import { ReflectionPage } from "../pages/ReflectionPage";
import { RequireSession } from "./RequireSession";
import { ROUTES } from "./routes";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo?.({ top: 0 });
  }, [pathname]);
  return null;
}

const guarded = (element: React.ReactNode) => <RequireSession>{element}</RequireSession>;

export function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path={ROUTES.cover} element={<CoverPage />} />
        <Route path={ROUTES.group} element={<GroupSetupPage />} />
        <Route path={ROUTES.map} element={guarded(<MapPage />)} />
        <Route path={ROUTES.station("gerbang-huruf")} element={guarded(<Station1Page />)} />
        <Route path={ROUTES.station("hutan-suku-kata")} element={guarded(<Station2Page />)} />
        <Route path={ROUTES.station("kampung-cerita")} element={guarded(<Station3Page />)} />
        <Route path={ROUTES.station("puncak-tantangan")} element={guarded(<Station4Page />)} />
        <Route path={ROUTES.appreciation} element={guarded(<AppreciationPage />)} />
        <Route path={ROUTES.reflection} element={guarded(<ReflectionPage />)} />
        <Route path={ROUTES.finish} element={guarded(<FinishPage />)} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}
