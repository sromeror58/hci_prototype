import { Link } from 'react-router-dom';
import { PageIntro } from '../components/PageIntro';
import { formatDeadline } from '../lib/format';
import { paths } from '../lib/paths';
import { useRouteCourse } from '../lib/useRouteCourse';

export function AssignmentsPage() {
  const course = useRouteCourse();
  if (!course) return null;

  return (
    <div>
      <PageIntro
        title="Assignments"
        description="Each assessment keeps its current deadline, requirements, rubric and delivery method in one place."
      />
      {course.assessments.length === 0 ? (
        <p className="rounded-lg border border-slate-200 bg-white px-4 py-6 text-sm text-slate-700">
          No assessments are listed in the sample data for this course.
        </p>
      ) : (
        <ul className="space-y-3">
          {course.assessments.map((assessment) => (
            <li key={assessment.id}>
              <h2 className="text-base font-semibold">
                <Link
                  to={paths.assignment(course.id, assessment.id)}
                  className="flex min-h-12 flex-col gap-1 rounded-lg border border-slate-200 bg-white px-4 py-3 no-underline hover:border-slate-300"
                >
                  <span className="text-slate-900">{assessment.title}</span>
                  <span className="text-sm font-normal text-slate-600">
                    {assessment.formatLabel}
                    {' · '}
                    {assessment.format === 'in-person' ? 'Meets' : 'Due'}{' '}
                    {formatDeadline(assessment.currentDeadline)}
                  </span>
                  <span className="text-sm font-normal text-slate-600">{assessment.status}</span>
                </Link>
              </h2>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
