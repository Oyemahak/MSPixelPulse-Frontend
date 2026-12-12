// frontend/src/portals/admin/index.jsx
import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import PortalShell from "@/components/portal/PortalShell.jsx";
import PortalRouteFallback from "@/components/portal/PortalRouteFallback.jsx";

import AdminDashboard from "./AdminDashboard.jsx";
const AcademyCourses = lazy(() => import("../academy/AcademyCourses.jsx"));
const AcademyOperations = lazy(() => import("../academy/AcademyOperations.jsx"));
const AcademyStudentProfile = lazy(() => import("../academy/AcademyStudentProfile.jsx"));
const AcademyStudio = lazy(() => import("../academy/AcademyStudio.jsx"));
const AcademyAiSettings = lazy(() => import("../academy/AcademyStudio.jsx").then((module) => ({ default: module.AcademyAiSettings })));
const Users = lazy(() => import("./Users.jsx"));
const UserDetail = lazy(() => import("./UserDetail.jsx"));
const CreateUser = lazy(() => import("./CreateUser.jsx"));
const Projects = lazy(() => import("./Projects.jsx"));
const ProjectDetail = lazy(() => import("./ProjectDetail.jsx"));
const ProjectNew = lazy(() => import("./ProjectNew.jsx"));
const Leads = lazy(() => import("./Leads.jsx"));
const Growth = lazy(() => import("./Growth.jsx"));
const Testimonials = lazy(() => import("./Testimonials.jsx"));
const SiteContent = lazy(() => import("./SiteContent.jsx"));
const Billings = lazy(() => import("./Billings.jsx"));
const Discussions = lazy(() => import("./Discussions.jsx"));
const DirectIndex = lazy(() => import("./DirectIndex.jsx"));
const Direct = lazy(() => import("./Direct.jsx"));
const Requirements = lazy(() => import("./Requirements.jsx"));
const MyAccount = lazy(() => import("./MyAccount.jsx"));
const NotificationsPage = lazy(() => import("@/components/portal/NotificationsPage.jsx"));

export default function AdminPortal() {
  return (
    <PortalShell>
      <Suspense fallback={<PortalRouteFallback />}>
        <Routes>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="approvals" element={<Navigate to="../users" replace />} />
        <Route path="training" element={<AcademyCourses />} />
        <Route path="training/students/new" element={<CreateUser studentOnly />} />
        <Route path="training/students/:studentId" element={<AcademyStudentProfile role="admin" />} />
        <Route path="training/tutors/new" element={<CreateUser tutorOnly />} />
        <Route path="training/operations" element={<AcademyOperations role="admin" />} />
        <Route path="training/studio" element={<AcademyStudio role="admin" />} />
        <Route path="training/ai-settings" element={<AcademyAiSettings />} />
        <Route path="leads" element={<Leads />} />
        <Route path="growth" element={<Growth />} />
        <Route path="testimonials" element={<Testimonials />} />
        <Route path="content" element={<SiteContent />} />

        <Route path="users" element={<Users />} />
        <Route path="users/new" element={<CreateUser />} />
        <Route path="users/:userId" element={<UserDetail />} />

        <Route path="projects" element={<Projects />} />
        <Route path="projects/new" element={<ProjectNew />} />
        <Route path="projects/:projectId" element={<ProjectDetail />} />
        <Route path="projects/:projectId/requirements" element={<Requirements />} />

        <Route path="billing" element={<Billings />} />
        <Route path="notifications" element={<NotificationsPage />} />

        <Route path="discussions" element={<Discussions />} />
        <Route path="discussions/:projectId" element={<Discussions />} />

        <Route path="direct" element={<DirectIndex />} />
        <Route path="direct/:peerId" element={<Direct />} />
        <Route path="messages" element={<DirectIndex />} />
        <Route path="messages/:peerId" element={<Direct />} />

        <Route path="my-account" element={<MyAccount />} />
        <Route path="profile" element={<MyAccount />} />
        <Route path="settings" element={<MyAccount />} />

        <Route path="*" element={<Navigate to="dashboard" replace />} />
        </Routes>
      </Suspense>
    </PortalShell>
  );
}
