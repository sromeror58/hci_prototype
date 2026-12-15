import { Link } from 'react-router-dom';
import type { Deadline } from '../data/types';
import { formatDeadline } from '../lib/format';
import { textLinkClass } from '../lib/styles';

export function DeadlineComparison({
  currentLabel,
  current,
  previous,
  note,
  announcementTo,
}: {
  currentLabel: string;
  current: Deadline;
  previous?: Deadline;
  note?: string;
  announcementTo?: string;
}) {
  const currentHeadingId = 'current-deadline-heading';
  const previousHeadingId = 'previous-deadline-heading';

  return (
    <div className="space-y-3">
      <section
        aria-labelledby={currentHeadingId}
        className="rounded-lg border border-slate-200 border-l-4 border-l-accent bg-white p-4"
      >
        <h2 id={currentHeadingId} className="text-sm font-semibold text-accent-strong">
          {currentLabel}
        </h2>
        <p className="mt-1 text-xl font-semibold text-slate-900">{formatDeadline(current)}</p>
        <p className="text-sm text-slate-700">{current.timezoneLabel}</p>
        {note ? <p className="mt-2 text-sm leading-6 text-slate-700">{note}</p> : null}
        {announcementTo ? (
          <p className="mt-3">
            <Link className={`${textLinkClass} inline-flex min-h-11 items-center`} to={announcementTo}>
              See deadline announcement
            </Link>
          </p>
        ) : null}
      </section>
      {previous ? (
        <section
          aria-labelledby={previousHeadingId}
          className="rounded-lg border border-slate-200 bg-slate-50 p-4"
        >
          <h2 id={previousHeadingId} className="text-sm font-semibold text-slate-800">
            Previous deadline. Do not use.
          </h2>
          <p className="mt-1 text-base text-slate-700 line-through">{formatDeadline(previous)}</p>
          <p className="text-sm text-slate-700">{previous.timezoneLabel}</p>
        </section>
      ) : null}
    </div>
  );
}
