import { Navigate, Route, Routes } from "react-router-dom";
import { lazy, Suspense } from "react";
import PortalShell from "@/components/portal/PortalShell.jsx";
import PortalRouteFallback from "@/components/portal/PortalRouteFallback.jsx";
import { useAuth } from "@/context/AuthContext.jsx";
import AcademyCourses from "./AcademyCourses.jsx";

const AcademyOperations = lazy(() => import("./AcademyOperations.jsx"));
const AcademyStudio = lazy(() => import("./AcademyStudio.jsx"));

const Profile = lazy(() => import("@/components/portal/ProfilePage.jsx"));

export default function AcademyPortal() {
  const { role } = useAuth();
  return (
    <PortalShell>
      <Suspense fallback={<PortalRouteFallback />}>
        <Routes>
          <Route path="dashboard" element={<AcademyCourses />} />
          <Route path="operations" element={<AcademyOperations role={role} />} />
          {role === "tutor" && <Route path="studio" element={<AcademyStudio role={role} />} />}
          <Route path="profile" element={<Profile />} />
          <Route path="*" element={<Navigate to="dashboard" replace />} />
        </Routes>
      </Suspense>
    </PortalShell>
  );
}
