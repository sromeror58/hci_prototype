import { courses } from '../data/courses';
import { CourseCard } from '../components/CourseCard';
import { useDocumentTitle } from '../lib/useDocumentTitle';

export function DashboardPage() {
  useDocumentTitle('LearnPath prototype · My Courses');

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 md:px-6 md:py-8">
      <header className="mb-6 max-w-3xl">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">My Courses</h1>
        <p className="mt-2 text-base leading-7 text-slate-700">
          Sample courses for an HCI coursework prototype. This is not the University of Edinburgh Learn
          platform, and it has not been evaluated with students.
        </p>
      </header>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <li key={course.id} className="min-w-0">
            <CourseCard course={course} />
          </li>
        ))}
      </ul>
    </div>
  );
}
