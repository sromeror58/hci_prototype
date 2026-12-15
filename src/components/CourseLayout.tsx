import { Outlet, useLocation, useParams } from 'react-router-dom';
import { buildCourseCrumbs } from '../lib/breadcrumbs';
import { useRouteCourse } from '../lib/useRouteCourse';
import { Breadcrumbs } from './Breadcrumbs';
import { CourseSidebar } from './CourseSidebar';
import { NotFoundPage } from '../pages/NotFoundPage';

export function CourseLayout() {
  const course = useRouteCourse();
  const { pathname } = useLocation();
  const params = useParams();

  if (!course) {
    return <NotFoundPage message="That course is not in the sample data." />;
  }

  const crumbs = buildCourseCrumbs(course, pathname, {
    weekId: params.weekId,
    resourceId: params.resourceId,
    assignmentId: params.assignmentId,
    announcementId: params.announcementId,
  });

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 md:px-6">
      <Breadcrumbs items={crumbs} />
      <div className="mt-4 md:grid md:grid-cols-[15.5rem_minmax(0,1fr)] md:items-start md:gap-8">
        <CourseSidebar course={course} />
        <div className="min-w-0 pt-4 md:pt-0">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
