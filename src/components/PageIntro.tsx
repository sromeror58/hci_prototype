import { useDocumentTitle } from '../lib/useDocumentTitle';
import { useRouteCourse } from '../lib/useRouteCourse';

export function PageIntro({ title, description }: { title: string; description?: string }) {
  const course = useRouteCourse();
  useDocumentTitle(
    course
      ? `LearnPath prototype · ${course.name} · ${title}`
      : `LearnPath prototype · ${title}`,
  );

  return (
    <header className="mb-5">
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900">{title}</h1>
      {description ? (
        <p className="mt-2 max-w-3xl text-base leading-7 text-slate-700">{description}</p>
      ) : null}
    </header>
  );
}
