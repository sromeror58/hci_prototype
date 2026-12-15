import { useParams } from 'react-router-dom';
import { DeadlineComparison } from '../components/DeadlineComparison';
import { SampleNotice } from '../components/SampleNotice';
import { StatusTag } from '../components/StatusTag';
import { getAssessment } from '../data/courses';
import type { Assessment, Venue } from '../data/types';
import { paths } from '../lib/paths';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { useRouteCourse } from '../lib/useRouteCourse';
import { NotFoundPage } from './NotFoundPage';

function VenueCard({ venue }: { venue: Venue }) {
  return (
    <section
      aria-labelledby="presentation-time"
      className="rounded-lg border border-l-4 border-slate-200 border-l-accent bg-white p-4"
    >
      <h2 id="presentation-time" className="text-sm font-semibold text-accent-strong">
        Presentation time
      </h2>
      <p className="mt-1 text-xl font-semibold text-slate-900">{venue.when}</p>
      <p className="text-sm text-slate-700">{venue.timezoneLabel}</p>
      <p className="mt-3 text-sm font-semibold text-slate-900">Room</p>
      <p className="text-base text-slate-800">{venue.where}</p>
    </section>
  );
}

function RubricTable({ assessment }: { assessment: Assessment }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
        <caption className="sr-only">Sample marking rubric</caption>
        <thead>
          <tr className="border-b border-slate-200 text-slate-600">
            <th scope="col" className="py-2 pr-4 font-medium">
              Criterion
            </th>
            <th scope="col" className="py-2 pr-4 font-medium">
              What it covers
            </th>
            <th scope="col" className="py-2 text-right font-medium">
              Marks
            </th>
          </tr>
        </thead>
        <tbody>
          {assessment.rubric.map((row) => (
            <tr key={row.criterion} className="border-b border-slate-100">
              <th scope="row" className="py-3 pr-4 align-top font-medium text-slate-900">
                {row.criterion}
              </th>
              <td className="py-3 pr-4 align-top text-slate-700">{row.description}</td>
              <td className="py-3 text-right align-top tabular-nums text-slate-800">{row.marks}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row" colSpan={2} className="py-3 pr-4 text-left font-semibold text-slate-900">
              Total
            </th>
            <td className="py-3 text-right font-semibold tabular-nums text-slate-900">{assessment.marksTotal}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

export function AssignmentDetailPage() {
  const course = useRouteCourse();
  const { assignmentId } = useParams();
  const assessment = course ? getAssessment(course, assignmentId) : undefined;

  useDocumentTitle(
    course && assessment
      ? `LearnPath prototype · ${course.name} · ${assessment.title}`
      : 'LearnPath prototype · Page not found',
  );

  if (!course) return null;
  if (!assessment) {
    return <NotFoundPage contained message="That assessment is not in the sample course." />;
  }

  return (
    <div>
      <header className="mb-4">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">{assessment.title}</h1>
        <p className="mt-2 max-w-3xl text-base leading-7 text-slate-700">{assessment.summary}</p>
        <p className="mt-3">
          <StatusTag>{assessment.status}</StatusTag>
        </p>
      </header>
      <SampleNotice>
        Illustrative assessment for this prototype. Not an official brief, deadline, or submission record.
      </SampleNotice>

      <div className="space-y-6">
        {assessment.format === 'in-person' && assessment.venue ? (
          <VenueCard venue={assessment.venue} />
        ) : (
          <DeadlineComparison
            currentLabel="Current deadline"
            current={assessment.currentDeadline}
            previous={assessment.previousDeadline}
            note={assessment.previousDeadline ? 'This date replaces an earlier deadline.' : undefined}
            announcementTo={
              assessment.announcementId ? paths.announcement(course.id, assessment.announcementId) : undefined
            }
          />
        )}

        <section>
          <h2 className="text-base font-semibold text-slate-900">Requirements</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-base leading-7 text-slate-700">
            {assessment.requirements.map((requirement) => (
              <li key={requirement}>{requirement}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-base font-semibold text-slate-900">Marking rubric</h2>
          <div className="mt-3 rounded-lg border border-slate-200 bg-white px-4">
            <RubricTable assessment={assessment} />
          </div>
        </section>

        <section>
          <h2 className="text-base font-semibold text-slate-900">{assessment.deliveryHeading}</h2>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-base leading-7 text-slate-700">
            {assessment.deliverySteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
