import { ChevronDown, ChevronRight } from 'lucide-react';
import { resourcesForWeek } from '../data/courses';
import type { Course } from '../data/types';
import { cx } from '../lib/styles';
import { ResourceRow } from './ResourceRow';

export function WeekAccordion({
  course,
  openWeekIds,
  onToggle,
}: {
  course: Course;
  openWeekIds: ReadonlySet<string>;
  onToggle: (weekId: string) => void;
}) {
  return (
    <ul className="divide-y divide-slate-200 overflow-hidden rounded-lg border border-slate-200 bg-white">
      {course.weeks.map((week) => {
        const resources = resourcesForWeek(course, week.id);
        const open = openWeekIds.has(week.id);
        const buttonId = `${course.id}-${week.id}-button`;
        const panelId = `${course.id}-${week.id}-panel`;
        const countLabel = resources.length === 1 ? '1 item' : `${resources.length} items`;

        return (
          <li key={week.id}>
            <button
              type="button"
              id={buttonId}
              className={cx(
                'flex min-h-12 w-full items-start gap-3 px-4 py-3 text-left sm:items-center',
                open ? 'bg-accent-soft' : 'hover:bg-slate-50',
              )}
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => onToggle(week.id)}
            >
              {open ? (
                <ChevronDown className="mt-1 size-4 shrink-0 text-slate-700 sm:mt-0" aria-hidden="true" />
              ) : (
                <ChevronRight className="mt-1 size-4 shrink-0 text-slate-700 sm:mt-0" aria-hidden="true" />
              )}
              <span className="flex min-w-0 flex-1 flex-col items-start gap-0.5 sm:flex-row sm:items-baseline sm:gap-3">
                <span className="font-semibold text-slate-900">{week.label}</span>
                <span className="text-slate-700">{week.topic}</span>
              </span>
              <span className="shrink-0 text-sm text-slate-600">{countLabel}</span>
            </button>
            <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!open}>
              <p className="px-4 pt-3 text-sm leading-6 text-slate-700">{week.summary}</p>
              {resources.length === 0 ? (
                <p className="px-4 py-3 text-sm text-slate-700">No sample materials are listed for this week.</p>
              ) : (
                <ul className="mt-2 divide-y divide-slate-200 border-t border-slate-200">
                  {resources.map((resource) => (
                    <ResourceRow key={resource.id} courseId={course.id} resource={resource} />
                  ))}
                </ul>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
