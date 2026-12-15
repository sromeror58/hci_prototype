export interface StaffMember {
  id: string;
  name: string;
  role: string;
  email: string;
}

export interface OfficeHour {
  id: string;
  who: string;
  when: string;
  where: string;
}

export interface ClassSession {
  id: string;
  kind: string;
  when: string;
  where: string;
}

export interface DocumentSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface ExternalResource {
  authors: string;
  resourceType: string;
  citation: string;
  whyUsed: string;
  destination: string;
}

export interface CourseResource {
  id: string;
  weekId: string;
  title: string;
  kind: 'slides' | 'notes' | 'reading' | 'worksheet';
  kindLabel: string;
  summary: string;
  document?: DocumentSection[];
  external?: ExternalResource;
}

export interface TeachingWeek {
  id: string;
  label: string;
  topic: string;
  summary: string;
}

export interface Deadline {
  dateLabel: string;
  timeLabel: string;
  timezoneLabel: string;
}

export interface Venue {
  when: string;
  where: string;
  timezoneLabel: string;
}

export interface RubricRow {
  criterion: string;
  description: string;
  marks: string;
}

export interface Assessment {
  id: string;
  title: string;
  summary: string;
  format: 'online' | 'in-person';
  formatLabel: string;
  status: string;
  currentDeadline: Deadline;
  previousDeadline?: Deadline;
  announcementId?: string;
  requirements: string[];
  rubric: RubricRow[];
  marksTotal: string;
  deliveryHeading: string;
  deliverySteps: string[];
  venue?: Venue;
  showOnDashboard?: boolean;
}

export interface Announcement {
  id: string;
  title: string;
  dateLabel: string;
  author: string;
  role: string;
  category: string;
  paragraphs: string[];
  assessmentId?: string;
  resourceId?: string;
  showDeadlineComparison?: boolean;
}

export interface ExtraItem {
  label: string;
  detail: string;
  href?: string;
}

export interface ExtraResource {
  id: string;
  title: string;
  description: string;
  items: ExtraItem[];
}

export interface Course {
  id: string;
  code: string;
  name: string;
  term: string;
  summary: string;
  description: string;
  staff: StaffMember[];
  officeHours: OfficeHour[];
  schedule: ClassSession[];
  weeks: TeachingWeek[];
  resources: CourseResource[];
  assessments: Assessment[];
  announcements: Announcement[];
  extras: ExtraResource[];
}
