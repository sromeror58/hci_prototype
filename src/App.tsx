import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { CourseLayout } from './components/CourseLayout';
import { AnnouncementDetailPage } from './pages/AnnouncementDetailPage';
import { AnnouncementsPage } from './pages/AnnouncementsPage';
import { AssignmentDetailPage } from './pages/AssignmentDetailPage';
import { AssignmentsPage } from './pages/AssignmentsPage';
import { CourseOverviewPage } from './pages/CourseOverviewPage';
import { DashboardPage } from './pages/DashboardPage';
import { LibraryDemoPage } from './pages/LibraryDemoPage';
import { MaterialsPage } from './pages/MaterialsPage';
import { MoreResourcesPage } from './pages/MoreResourcesPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ResourceDetailPage } from './pages/ResourceDetailPage';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/courses/:courseId" element={<CourseLayout />}>
          <Route index element={<Navigate to="overview" replace />} />
          <Route path="overview" element={<CourseOverviewPage />} />
          <Route path="materials" element={<MaterialsPage />} />
          <Route path="materials/:weekId/resources/:resourceId" element={<ResourceDetailPage />} />
          <Route path="assignments" element={<AssignmentsPage />} />
          <Route path="assignments/:assignmentId" element={<AssignmentDetailPage />} />
          <Route path="announcements" element={<AnnouncementsPage />} />
          <Route path="announcements/:announcementId" element={<AnnouncementDetailPage />} />
          <Route path="resources" element={<MoreResourcesPage />} />
          <Route path="*" element={<NotFoundPage contained />} />
        </Route>
        <Route path="/library-demo/:courseId/:resourceId" element={<LibraryDemoPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export function App() {
  return (
    <HashRouter>
      <AppRoutes />
    </HashRouter>
  );
}
