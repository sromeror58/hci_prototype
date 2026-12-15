import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { paths } from '../lib/paths';
import { panelClass, textLinkClass } from '../lib/styles';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { useRouteCourse } from '../lib/useRouteCourse';

export function CourseOverviewPage() {
  const course = useRouteCourse();
  useDocumentTitle(course ? `LearnPath prototype · ${course.name} · Overview` : 'LearnPath prototype');

  if (!course) return null;

  const latest = course.announcements[0];

  return (
    <div>
      <header className="mb-5">
        <p className="text-sm font-semibold text-accent-strong">{course.code}</p>
        <p className="text-sm text-slate-600">{course.term}</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">{course.name}</h1>
        <p className="mt-2 max-w-3xl text-base leading-7 text-slate-700">{course.summary}</p>
      </header>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className={panelClass}>
          <h2 className="text-base font-semibold text-slate-900">About this course</h2>
          <p className="mt-2 text-sm leading-6 text-slate-700">{course.description}</p>
        </section>

        <section className={panelClass}>
          <h2 className="text-base font-semibold text-slate-900">Teaching team</h2>
          <ul className="mt-3 space-y-4">
            {course.staff.map((member) => (
              <li key={member.id}>
                <p className="font-medium text-slate-900">{member.name}</p>
                <p className="text-sm text-slate-600">{member.role}</p>
                <a className={`${textLinkClass} text-sm`} href={`mailto:${member.email}`}>
                  {member.email}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className={panelClass}>
          <h2 className="text-base font-semibold text-slate-900">Weekly timetable</h2>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="sr-only">Weekly timetable</caption>
              <thead>
                <tr className="border-b border-slate-200 text-slate-600">
                  <th scope="col" className="py-2 pr-4 font-medium">
                    Session
                  </th>
                  <th scope="col" className="py-2 pr-4 font-medium">
                    When
                  </th>
                  <th scope="col" className="py-2 font-medium">
                    Where
                  </th>
                </tr>
              </thead>
              <tbody>
                {course.schedule.map((session) => (
                  <tr key={session.id} className="border-b border-slate-100 last:border-0">
                    <th scope="row" className="py-3 pr-4 align-top font-medium text-slate-900">
                      {session.kind}
                    </th>
                    <td className="py-3 pr-4 align-top text-slate-700">{session.when}</td>
                    <td className="py-3 align-top text-slate-700">{session.where}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className={panelClass}>
          <h2 className="text-base font-semibold text-slate-900">Office hours</h2>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="sr-only">Office hours</caption>
              <thead>
                <tr className="border-b border-slate-200 text-slate-600">
                  <th scope="col" className="py-2 pr-4 font-medium">
                    Who
                  </th>
                  <th scope="col" className="py-2 pr-4 font-medium">
                    When
                  </th>
                  <th scope="col" className="py-2 font-medium">
                    Where
                  </th>
                </tr>
              </thead>
              <tbody>
                {course.officeHours.map((hour) => (
                  <tr key={hour.id} className="border-b border-slate-100 last:border-0">
                    <th scope="row" className="py-3 pr-4 align-top font-medium text-slate-900">
                      {hour.who}
                    </th>
                    <td className="py-3 pr-4 align-top text-slate-700">{hour.when}</td>
                    <td className="py-3 align-top text-slate-700">{hour.where}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <section className="mt-4">
        <h2 className="mb-2 text-base font-semibold text-slate-900">Latest announcement</h2>
        {latest ? (
          <Link
            to={paths.announcement(course.id, latest.id)}
            className="flex min-h-12 items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 no-underline hover:border-slate-300"
          >
            <span>
              <span className="block text-sm text-slate-600">
                {latest.dateLabel} · {latest.category}
              </span>
              <span className="mt-0.5 block font-medium text-slate-900">{latest.title}</span>
            </span>
            <ChevronRight className="size-4 shrink-0 text-slate-500" aria-hidden="true" />
          </Link>
        ) : (
          <p className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700">
            No sample announcements are listed for this course.
          </p>
        )}
      </section>
    </div>
  );
}
