import { Link, useParams } from 'react-router-dom';
import { DeadlineComparison } from '../components/DeadlineComparison';
import { SampleNotice } from '../components/SampleNotice';
import { getAnnouncement, getAssessment, getResource } from '../data/courses';
import type { Announcement, Course } from '../data/types';
import { paths } from '../lib/paths';
import { textLinkClass } from '../lib/styles';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { useRouteCourse } from '../lib/useRouteCourse';
import { NotFoundPage } from './NotFoundPage';

function relatedLink(course: Course, announcement: Announcement): { to: string; label: string } | undefined {
  if (announcement.assessmentId) {
    const assessment = getAssessment(course, announcement.assessmentId);
    if (!assessment) return undefined;
    return {
      to: paths.assignment(course.id, assessment.id),
      label: announcement.showDeadlineComparison ? `Back to ${assessment.title}` : `Open ${assessment.title}`,
    };
  }

  if (announcement.resourceId) {
    const resource = getResource(course, announcement.resourceId);
    if (!resource) return undefined;
    return {
      to: paths.resource(course.id, resource.weekId, resource.id),
      label: `Open ${resource.title}`,
    };
  }

  return undefined;
}

export function AnnouncementDetailPage() {
  const course = useRouteCourse();
  const { announcementId } = useParams();
  const announcement = course ? getAnnouncement(course, announcementId) : undefined;
  const assessment =
    course && announcement?.assessmentId ? getAssessment(course, announcement.assessmentId) : undefined;
  const related = course && announcement ? relatedLink(course, announcement) : undefined;

  useDocumentTitle(
    course && announcement
      ? `LearnPath prototype · ${course.name} · ${announcement.title}`
      : 'LearnPath prototype · Page not found',
  );

  if (!course) return null;
  if (!announcement) {
    return <NotFoundPage contained message="That announcement is not in the sample course." />;
  }

  return (
    <div>
      <header className="mb-4">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">{announcement.title}</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          {announcement.dateLabel} · {announcement.author}, {announcement.role} · {announcement.category}
        </p>
      </header>
      <SampleNotice>Sample announcement. Not an official course message.</SampleNotice>
      <div className="max-w-3xl space-y-3 text-base leading-7 text-slate-700">
        {announcement.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      {announcement.showDeadlineComparison && assessment ? (
        <div className="mt-6">
          <DeadlineComparison
            currentLabel="Current deadline"
            current={assessment.currentDeadline}
            previous={assessment.previousDeadline}
            note={
              assessment.previousDeadline
                ? 'Use this date. The previous deadline is no longer correct.'
                : undefined
            }
          />
        </div>
      ) : null}
      {related ? (
        <p className="mt-6">
          <Link className={`${textLinkClass} inline-flex min-h-11 items-center`} to={related.to}>
            {related.label}
          </Link>
        </p>
      ) : null}
    </div>
  );
}
