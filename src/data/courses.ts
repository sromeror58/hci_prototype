import { databasesCourse } from './databases';
import { hciCourse } from './hci';
import { distributedSystemsCourse } from './distributedSystems';
import type {
  Announcement,
  Assessment,
  Course,
  CourseResource,
  TeachingWeek,
} from './types';

export const courses: readonly Course[] = [hciCourse, databasesCourse, distributedSystemsCourse];

function assertCourse(course: Course): void {
  const weekIds = new Set(course.weeks.map((week) => week.id));
  const resourceIds = new Set<string>();
  const assessmentIds = new Set<string>();
  const announcementIds = new Set<string>();

  for (const resource of course.resources) {
    if (resourceIds.has(resource.id)) {
      throw new Error(`${course.id} has a duplicate resource id ${resource.id}`);
    }
    resourceIds.add(resource.id);
    if (!weekIds.has(resource.weekId)) {
      throw new Error(`${course.id} resource ${resource.id} uses unknown week ${resource.weekId}`);
    }
    const hasDocument = resource.document !== undefined;
    const hasExternal = resource.external !== undefined;
    if (hasDocument === hasExternal) {
      throw new Error(`${course.id} resource ${resource.id} should be a document or an external reading`);
    }
  }

  for (const week of course.weeks) {
    if (!course.resources.some((resource) => resource.weekId === week.id)) {
      throw new Error(`${course.id} ${week.id} has no resources`);
    }
  }

  for (const assessment of course.assessments) {
    if (assessmentIds.has(assessment.id)) {
      throw new Error(`${course.id} has a duplicate assessment id ${assessment.id}`);
    }
    assessmentIds.add(assessment.id);
    if (assessment.requirements.length === 0 || assessment.rubric.length === 0) {
      throw new Error(`${course.id} assessment ${assessment.id} is missing requirements or a rubric`);
    }
    if (assessment.deliverySteps.length === 0) {
      throw new Error(`${course.id} assessment ${assessment.id} is missing delivery steps`);
    }
    if (assessment.format === 'in-person' && assessment.venue === undefined) {
      throw new Error(`${course.id} assessment ${assessment.id} needs a venue`);
    }
    if (assessment.format === 'online' && assessment.venue !== undefined) {
      throw new Error(`${course.id} assessment ${assessment.id} should not have a venue`);
    }
    const deliveryText = [assessment.deliveryHeading, assessment.summary, ...assessment.deliverySteps]
      .join(' ')
      .toLowerCase();
    if (assessment.format === 'in-person' && deliveryText.includes('upload')) {
      throw new Error(`${course.id} assessment ${assessment.id} mentions upload`);
    }
  }

  if (!course.assessments.some((assessment) => assessment.showOnDashboard)) {
    throw new Error(`${course.id} needs one assessment flagged for the dashboard`);
  }

  for (const announcement of course.announcements) {
    if (announcementIds.has(announcement.id)) {
      throw new Error(`${course.id} has a duplicate announcement id ${announcement.id}`);
    }
    announcementIds.add(announcement.id);
    if (announcement.assessmentId !== undefined && !assessmentIds.has(announcement.assessmentId)) {
      throw new Error(`${course.id} announcement ${announcement.id} links to an unknown assessment`);
    }
    if (announcement.resourceId !== undefined && !resourceIds.has(announcement.resourceId)) {
      throw new Error(`${course.id} announcement ${announcement.id} links to an unknown resource`);
    }
    if (announcement.showDeadlineComparison && announcement.assessmentId === undefined) {
      throw new Error(`${course.id} announcement ${announcement.id} compares a deadline without an assessment`);
    }
  }

  for (const assessment of course.assessments) {
    if (
      assessment.announcementId !== undefined &&
      !announcementIds.has(assessment.announcementId)
    ) {
      throw new Error(`${course.id} assessment ${assessment.id} links to an unknown announcement`);
    }
  }
}

for (const course of courses) {
  assertCourse(course);
}

export function getCourse(courseId: string | undefined): Course | undefined {
  if (!courseId) return undefined;
  return courses.find((course) => course.id === courseId);
}

export function getWeek(course: Course, weekId: string | undefined): TeachingWeek | undefined {
  if (!weekId) return undefined;
  return course.weeks.find((week) => week.id === weekId);
}

export function getResource(course: Course, resourceId: string | undefined): CourseResource | undefined {
  if (!resourceId) return undefined;
  return course.resources.find((resource) => resource.id === resourceId);
}

export function resourcesForWeek(course: Course, weekId: string): CourseResource[] {
  return course.resources.filter((resource) => resource.weekId === weekId);
}

export function getAssessment(course: Course, assessmentId: string | undefined): Assessment | undefined {
  if (!assessmentId) return undefined;
  return course.assessments.find((assessment) => assessment.id === assessmentId);
}

export function getAnnouncement(
  course: Course,
  announcementId: string | undefined,
): Announcement | undefined {
  if (!announcementId) return undefined;
  return course.announcements.find((announcement) => announcement.id === announcementId);
}

export function dashboardAssessment(course: Course): Assessment | undefined {
  return course.assessments.find((assessment) => assessment.showOnDashboard);
}
