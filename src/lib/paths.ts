export const paths = {
  home: '/',
  overview: (courseId: string) => `/courses/${courseId}/overview`,
  materials: (courseId: string, weekId?: string) =>
    weekId
      ? `/courses/${courseId}/materials?week=${encodeURIComponent(weekId)}`
      : `/courses/${courseId}/materials`,
  resource: (courseId: string, weekId: string, resourceId: string) =>
    `/courses/${courseId}/materials/${weekId}/resources/${resourceId}`,
  assignments: (courseId: string) => `/courses/${courseId}/assignments`,
  assignment: (courseId: string, assessmentId: string) =>
    `/courses/${courseId}/assignments/${assessmentId}`,
  announcements: (courseId: string) => `/courses/${courseId}/announcements`,
  announcement: (courseId: string, announcementId: string) =>
    `/courses/${courseId}/announcements/${announcementId}`,
  moreResources: (courseId: string) => `/courses/${courseId}/resources`,
  library: (courseId: string, resourceId: string) => `/library-demo/${courseId}/${resourceId}`,
};
