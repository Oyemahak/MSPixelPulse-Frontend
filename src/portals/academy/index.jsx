import { Navigate, Route, Routes } from "react-router-dom";
import { lazy, Suspense } from "react";
import PortalShell from "@/components/portal/PortalShell.jsx";
import PortalRouteFallback from "@/components/portal/PortalRouteFallback.jsx";
import AcademyCourses from "./AcademyCourses.jsx";

const Profile = lazy(() => import("@/components/portal/ProfilePage.jsx"));

export default function AcademyPortal() {
  return (
    <PortalShell>
      <Suspense fallback={<PortalRouteFallback />}>
        <Routes>
          <Route path="dashboard" element={<AcademyCourses />} />
          <Route path="profile" element={<Profile />} />
          <Route path="*" element={<Navigate to="dashboard" replace />} />
        </Routes>
      </Suspense>
    </PortalShell>
  );
}
