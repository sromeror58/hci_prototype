import { paths } from './paths';

export const courseSections = [
  { id: 'overview', label: 'Overview', to: (courseId: string) => paths.overview(courseId) },
  {
    id: 'materials',
    label: 'Lecture Materials',
    to: (courseId: string) => paths.materials(courseId),
  },
  {
    id: 'assignments',
    label: 'Assignments',
    to: (courseId: string) => paths.assignments(courseId),
  },
  {
    id: 'announcements',
    label: 'Announcements',
    to: (courseId: string) => paths.announcements(courseId),
  },
  {
    id: 'resources',
    label: 'More Resources',
    to: (courseId: string) => paths.moreResources(courseId),
  },
] as const;

export type SectionId = (typeof courseSections)[number]['id'];
