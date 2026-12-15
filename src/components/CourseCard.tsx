import { Link } from 'react-router-dom';
import { dashboardAssessment } from '../data/courses';
import type { Course } from '../data/types';
import { formatDeadline } from '../lib/format';
import { paths } from '../lib/paths';
import { textLinkClass } from '../lib/styles';

export function CourseCard({ course }: { course: Course }) {
  const assessment = dashboardAssessment(course);
  const when = assessment
    ? `${assessment.format === 'in-person' ? 'Meets' : 'Current deadline'}: ${assessment.title}, ${formatDeadline(assessment.currentDeadline)}`
    : null;

  return (
    <article className="relative flex h-full flex-col rounded-lg border border-slate-200 bg-white p-5 hover:border-slate-300 focus-within:border-accent">
      <p className="text-sm font-semibold text-accent-strong">{course.code}</p>
      <h2 className="mt-1 text-lg font-semibold text-slate-900">
        <Link to={paths.overview(course.id)} className="after:absolute after:inset-0 after:content-['']">
          {course.name}
        </Link>
      </h2>
      <p className="mt-2 text-sm text-slate-600">{course.term}</p>
      <p className="mt-3 flex-1 text-sm leading-6 text-slate-700">{course.summary}</p>
      {assessment && when ? (
        <p className="relative z-10 mt-4 border-t border-slate-200 pt-3 text-sm leading-6">
          <Link className={textLinkClass} to={paths.assignment(course.id, assessment.id)}>
            {when}
          </Link>
        </p>
      ) : null}
    </article>
  );
}
