import { Link } from 'react-router-dom';
import { paths } from '../lib/paths';
import { textLinkClass } from '../lib/styles';
import { useDocumentTitle } from '../lib/useDocumentTitle';

export function NotFoundPage({
  message = 'That page is not part of this prototype.',
  contained = false,
}: {
  message?: string;
  contained?: boolean;
}) {
  useDocumentTitle('LearnPath prototype · Page not found');

  return (
    <div className={contained ? 'py-2' : 'mx-auto max-w-6xl px-4 py-10 md:px-6'}>
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Page not found</h1>
      <p className="mt-2 max-w-2xl text-base leading-7 text-slate-700">{message}</p>
      <p className="mt-4">
        <Link className={`${textLinkClass} inline-flex min-h-11 items-center`} to={paths.home}>
          Back to My Courses
        </Link>
      </p>
    </div>
  );
}
