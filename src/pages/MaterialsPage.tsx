import { useSearchParams } from 'react-router-dom';
import { PageIntro } from '../components/PageIntro';
import { WeekAccordion } from '../components/WeekAccordion';
import { useRouteCourse } from '../lib/useRouteCourse';

export function MaterialsPage() {
  const course = useRouteCourse();
  const [params, setSearchParams] = useSearchParams();

  if (!course) return null;

  const currentCourse = course;
  const openWeekIds = new Set(
    params.getAll('week').filter((weekId) => currentCourse.weeks.some((week) => week.id === weekId)),
  );

  function toggleWeek(weekId: string) {
    const nextOpen = new Set(openWeekIds);
    if (nextOpen.has(weekId)) nextOpen.delete(weekId);
    else nextOpen.add(weekId);

    const next = new URLSearchParams(params);
    next.delete('week');
    for (const week of currentCourse.weeks) {
      if (nextOpen.has(week.id)) next.append('week', week.id);
    }
    setSearchParams(next, { replace: true });
  }

  return (
    <div>
      <PageIntro
        title="Lecture Materials"
        description="Open a week to see its files. Each name says what the file or reading is before you open it."
      />
      {course.weeks.length === 0 ? (
        <p className="rounded-lg border border-slate-200 bg-white px-4 py-6 text-sm text-slate-700">
          No weekly modules are listed in the sample data for this course.
        </p>
      ) : (
        <WeekAccordion course={course} openWeekIds={openWeekIds} onToggle={toggleWeek} />
      )}
    </div>
  );
}
