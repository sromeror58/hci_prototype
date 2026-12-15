import { Link, useParams } from 'react-router-dom';
import { SampleNotice } from '../components/SampleNotice';
import { getResource, getWeek } from '../data/courses';
import type { DocumentSection } from '../data/types';
import { paths } from '../lib/paths';
import { panelClass, primaryButtonClass, secondaryButtonClass, textLinkClass } from '../lib/styles';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { useRouteCourse } from '../lib/useRouteCourse';
import { NotFoundPage } from './NotFoundPage';

function DocumentBody({ sections }: { sections: DocumentSection[] }) {
  return (
    <article className={panelClass}>
      {sections.map((section) => (
        <section key={section.heading} className="mt-6 first:mt-0">
          <h2 className="text-base font-semibold text-slate-900">{section.heading}</h2>
          {section.paragraphs?.map((paragraph) => (
            <p key={paragraph} className="mt-2 text-base leading-7 text-slate-700">
              {paragraph}
            </p>
          ))}
          {section.bullets ? (
            <ul className="mt-2 list-disc space-y-1 pl-5 text-base leading-7 text-slate-700">
              {section.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}
    </article>
  );
}

export function ResourceDetailPage() {
  const course = useRouteCourse();
  const { weekId, resourceId } = useParams();
  const resource = course ? getResource(course, resourceId) : undefined;
  const week = course ? getWeek(course, weekId) : undefined;
  const missing = !course || !resource || !week || resource.weekId !== week.id;

  useDocumentTitle(
    course && resource && !missing
      ? `LearnPath prototype · ${course.name} · ${resource.title}`
      : 'LearnPath prototype · Page not found',
  );

  if (!course) return null;
  if (!resource || !week || resource.weekId !== week.id) {
    return <NotFoundPage contained message="That material is not in the sample course." />;
  }

  const backToWeek = (
    <Link className={`${textLinkClass} inline-flex min-h-11 items-center`} to={paths.materials(course.id, week.id)}>
      Back to {week.label}
    </Link>
  );

  if (resource.external) {
    const reading = resource.external;
    return (
      <div>
        <header className="mb-4">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">{resource.title}</h1>
          <p className="mt-2 text-sm text-slate-600">
            {course.name} · {week.label} · {week.topic}
          </p>
        </header>
        <SampleNotice>
          Sample record. The title and destination stay visible before you open the simulated library.
        </SampleNotice>
        <section aria-labelledby="reading-details" className={panelClass}>
          <h2 id="reading-details" className="text-base font-semibold text-slate-900">
            Reading details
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
          </dl>
          <p className="mt-4 text-base leading-7 text-slate-700">{reading.whyUsed}</p>
          <p className="mt-2 text-sm leading-6 text-slate-600">{reading.citation}</p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <Link className={primaryButtonClass} to={paths.library(course.id, resource.id)}>
              Open simulated library view
            </Link>
            <Link className={secondaryButtonClass} to={paths.materials(course.id, week.id)}>
              Back to {week.label}
            </Link>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      <header className="mb-4">
        {backToWeek}
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">{resource.title}</h1>
        <p className="mt-2 text-sm text-slate-600">
          {course.name} · {week.label} · {week.topic}
        </p>
        <p className="mt-2 max-w-3xl text-base leading-7 text-slate-700">{resource.summary}</p>
      </header>
      <SampleNotice>Sample document preview. This is not a file from a live course.</SampleNotice>
      {resource.document ? <DocumentBody sections={resource.document} /> : null}
    </div>
  );
}
