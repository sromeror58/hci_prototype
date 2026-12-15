import { Link, useParams } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SampleNotice } from '../components/SampleNotice';
import { getCourse, getResource, getWeek } from '../data/courses';
import { buildLibraryCrumbs } from '../lib/breadcrumbs';
import { paths } from '../lib/paths';
import { panelClass, primaryButtonClass, textLinkClass } from '../lib/styles';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { NotFoundPage } from './NotFoundPage';

export function LibraryDemoPage() {
  const { courseId, resourceId } = useParams();
  const course = getCourse(courseId);
  const resource = course ? getResource(course, resourceId) : undefined;
  const week = course && resource ? getWeek(course, resource.weekId) : undefined;
  const reading = resource?.external;

  useDocumentTitle(
    course && resource && reading
      ? `LearnPath prototype · Simulated library · ${resource.title}`
      : 'LearnPath prototype · Simulated library',
  );

  if (!course || !resource || !week) {
    return <NotFoundPage message="That library record is not in the sample data." />;
  }

  if (!reading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-6 md:px-6">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">No library record for this item</h1>
        <p className="mt-2 max-w-2xl text-base leading-7 text-slate-700">
          This sample file stays inside the course workspace.
        </p>
        <p className="mt-4">
          <Link
            className={`${textLinkClass} inline-flex min-h-11 items-center`}
            to={paths.resource(course.id, week.id, resource.id)}
          >
            Back to {resource.title}
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 md:px-6">
      <Breadcrumbs items={buildLibraryCrumbs(course, resource, week.label)} />
      <div className="mt-4 max-w-3xl">
        <p className="text-sm font-semibold text-accent-strong">Simulated library catalogue</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">{resource.title}</h1>
        <div className="mt-4">
          <SampleNotice>
            This is a simulated catalogue record. It is not the University of Edinburgh Library, it does not
            show live availability, and it does not ask you to sign in.
          </SampleNotice>
        </div>
        <section aria-labelledby="catalogue-record" className={panelClass}>
          <h2 id="catalogue-record" className="text-base font-semibold text-slate-900">
            Catalogue record
          </h2>
          <dl className="mt-3 space-y-3 text-sm">
            <div>
              <dt className="font-semibold text-slate-900">Authors</dt>
              <dd className="mt-0.5 text-base text-slate-800">{reading.authors}</dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-900">Resource type</dt>
              <dd className="mt-0.5 text-base text-slate-800">{reading.resourceType}</dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-900">Destination</dt>
              <dd className="mt-0.5 text-base font-semibold text-slate-900">{reading.destination}</dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-900">Opened from</dt>
              <dd className="mt-0.5 text-base text-slate-800">
                {course.name} · {week.label} · {week.topic}
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-900">Reference</dt>
              <dd className="mt-0.5 text-base leading-7 text-slate-700">{reading.citation}</dd>
            </div>
          </dl>
          <p className="mt-5">
            <Link className={primaryButtonClass} to={paths.resource(course.id, week.id, resource.id)}>
              Return to {course.code} {week.label} reading
            </Link>
          </p>
        </section>
      </div>
    </div>
  );
}
