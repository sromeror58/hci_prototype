import { Link } from 'react-router-dom';
import { PageIntro } from '../components/PageIntro';
import { paths } from '../lib/paths';
import { useRouteCourse } from '../lib/useRouteCourse';

export function AnnouncementsPage() {
  const course = useRouteCourse();
  if (!course) return null;

  return (
    <div>
      <PageIntro title="Announcements" description="Course updates. Messages and dates are sample text." />
      {course.announcements.length === 0 ? (
        <p className="rounded-lg border border-slate-200 bg-white px-4 py-6 text-sm text-slate-700">
          No sample announcements are listed for this course.
        </p>
      ) : (
        <ul className="space-y-3">
          {course.announcements.map((announcement) => (
            <li key={announcement.id}>
              <h2 className="text-base font-semibold">
                <Link
                  to={paths.announcement(course.id, announcement.id)}
                  className="flex min-h-12 flex-col gap-1 rounded-lg border border-slate-200 bg-white px-4 py-3 no-underline hover:border-slate-300"
                >
                  <span className="text-slate-900">{announcement.title}</span>
                  <span className="text-sm font-normal text-slate-600">
                    {announcement.dateLabel} · {announcement.author}, {announcement.role} · {announcement.category}
                  </span>
                </Link>
              </h2>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
