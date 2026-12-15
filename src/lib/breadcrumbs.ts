import { getAnnouncement, getAssessment, getResource, getWeek } from '../data/courses';
import type { Course, CourseResource } from '../data/types';
import { paths } from './paths';
import type { SectionId } from './sections';

export interface Crumb {
  label: string;
  to?: string;
}

const sectionLabels: Record<SectionId, string> = {
  overview: 'Overview',
  materials: 'Lecture Materials',
  assignments: 'Assignments',
  announcements: 'Announcements',
  resources: 'More Resources',
};

export function sectionFromPath(pathname: string): SectionId {
  if (pathname.includes('/materials')) return 'materials';
  if (pathname.includes('/assignments')) return 'assignments';
  if (pathname.includes('/announcements')) return 'announcements';
  if (pathname.includes('/resources')) return 'resources';
  return 'overview';
}

function sectionPath(courseId: string, section: SectionId): string {
  switch (section) {
    case 'overview':
      return paths.overview(courseId);
    case 'materials':
      return paths.materials(courseId);
    case 'assignments':
      return paths.assignments(courseId);
    case 'announcements':
      return paths.announcements(courseId);
    case 'resources':
      return paths.moreResources(courseId);
  }
}

export function buildCourseCrumbs(
  course: Course,
  pathname: string,
  params: {
    weekId?: string;
    resourceId?: string;
    assignmentId?: string;
    announcementId?: string;
  },
): Crumb[] {
  const section = sectionFromPath(pathname);
  const crumbs: Crumb[] = [
    { label: 'My Courses', to: paths.home },
    { label: course.name, to: paths.overview(course.id) },
  ];

  if (section === 'materials' && params.resourceId) {
    const resource = getResource(course, params.resourceId);
    const week = getWeek(course, params.weekId) ?? (resource ? getWeek(course, resource.weekId) : undefined);
    crumbs.push({ label: 'Lecture Materials', to: paths.materials(course.id) });
    if (week) {
      crumbs.push({ label: week.label, to: paths.materials(course.id, week.id) });
    }
    crumbs.push({ label: resource?.title ?? 'Material' });
    return crumbs;
  }

  if (section === 'assignments' && params.assignmentId) {
    const assessment = getAssessment(course, params.assignmentId);
    crumbs.push({ label: 'Assignments', to: paths.assignments(course.id) });
    crumbs.push({ label: assessment?.title ?? 'Assignment' });
    return crumbs;
  }

  if (section === 'announcements' && params.announcementId) {
    const announcement = getAnnouncement(course, params.announcementId);
    crumbs.push({ label: 'Announcements', to: paths.announcements(course.id) });
    crumbs.push({ label: announcement?.title ?? 'Announcement' });
    return crumbs;
  }

  crumbs.push({ label: sectionLabels[section], to: sectionPath(course.id, section) });
  return crumbs;
}

export function buildLibraryCrumbs(course: Course, resource: CourseResource, weekLabel: string): Crumb[] {
  return [
    { label: 'My Courses', to: paths.home },
    { label: course.name, to: paths.overview(course.id) },
    { label: 'Lecture Materials', to: paths.materials(course.id) },
    { label: weekLabel, to: paths.materials(course.id, resource.weekId) },
    { label: resource.title, to: paths.resource(course.id, resource.weekId, resource.id) },
    { label: 'Simulated library' },
  ];
}
