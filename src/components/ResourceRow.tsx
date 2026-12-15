import { FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { CourseResource } from '../data/types';
import { paths } from '../lib/paths';

export function ResourceRow({ courseId, resource }: { courseId: string; resource: CourseResource }) {
  const location = resource.external ? resource.external.destination : 'Opens in this prototype';

  return (
    <li>
      <Link
        to={paths.resource(courseId, resource.weekId, resource.id)}
        className="flex min-h-12 items-start gap-3 px-4 py-3 no-underline hover:bg-slate-50"
      >
        <FileText className="mt-0.5 size-4 shrink-0 text-slate-500" aria-hidden="true" />
        <span className="min-w-0">
          <span className="block font-medium text-slate-900">{resource.title}</span>
          <span className="mt-0.5 block text-sm text-slate-600">
            {resource.kindLabel} · {location}
          </span>
        </span>
      </Link>
    </li>
  );
}
