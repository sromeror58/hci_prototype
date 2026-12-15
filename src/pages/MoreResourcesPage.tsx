import { PageIntro } from '../components/PageIntro';
import { panelClass, textLinkClass } from '../lib/styles';
import { useRouteCourse } from '../lib/useRouteCourse';

export function MoreResourcesPage() {
  const course = useRouteCourse();
  if (!course) return null;

  return (
    <div>
      <PageIntro
        title="More Resources"
        description="Items here are specific to this course. The sidebar categories stay the same in every course."
      />
      {course.extras.length === 0 ? (
        <p className="rounded-lg border border-slate-200 bg-white px-4 py-6 text-sm text-slate-700">
          No extra resources are listed in the sample data for this course.
        </p>
      ) : (
        <ul className="space-y-4">
          {course.extras.map((extra) => (
            <li key={extra.id} className={panelClass}>
              <h2 className="text-base font-semibold text-slate-900">{extra.title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-700">{extra.description}</p>
              <dl className="mt-4 space-y-3">
                {extra.items.map((item) => (
                  <div key={item.label}>
                    <dt className="text-sm font-semibold text-slate-900">
                      {item.href ? (
                        <a className={textLinkClass} href={item.href}>
                          {item.label}
                        </a>
                      ) : (
                        item.label
                      )}
                    </dt>
                    <dd className="text-sm leading-6 text-slate-700">{item.detail}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
