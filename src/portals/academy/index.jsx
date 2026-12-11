import { Navigate, Route, Routes } from "react-router-dom";
import { lazy, Suspense } from "react";
import PortalShell from "@/components/portal/PortalShell.jsx";
import PortalRouteFallback from "@/components/portal/PortalRouteFallback.jsx";
import { useAuth } from "@/context/AuthContext.jsx";
import AcademyCourses from "./AcademyCourses.jsx";
import { studentPages } from "./studentNavigation.js";

const AcademyOperations = lazy(() => import("./AcademyOperations.jsx"));
const AcademyStudentProfile = lazy(() => import("./AcademyStudentProfile.jsx"));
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
          {role === "student" && <>
            <Route path="learning" element={<AcademyCourses studentMode="learning" />} />
            <Route path="homework" element={<AcademyCourses studentMode="homework" />} />
            {studentPages.filter(({ section }) => section && section !== "overview").map(({ path, section }) =>
              <Route key={path} path={path} element={<AcademyOperations role={role} studentSection={section} />} />
            )}
          </>}
          {role === "tutor" && <Route path="studio" element={<AcademyStudio role={role} />} />}
          {role === "tutor" && <Route path="students/:studentId" element={<AcademyStudentProfile role={role} />} />}
          <Route path="profile" element={<Profile />} />
          <Route path="*" element={<Navigate to="dashboard" replace />} />
        </Routes>
      </Suspense>
    </PortalShell>
  );
}
