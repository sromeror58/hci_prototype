import { BookOpen, ClipboardList, FolderOpen, Folders, Megaphone, type LucideIcon } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { courseSections, type SectionId } from '../lib/sections';
import { cx } from '../lib/styles';
import type { Course } from '../data/types';

const icons: Record<SectionId, LucideIcon> = {
  overview: BookOpen,
  materials: FolderOpen,
  assignments: ClipboardList,
  announcements: Megaphone,
  resources: Folders,
};

export function CourseSidebar({ course }: { course: Course }) {
  return (
    <div className="md:sticky md:top-14 md:border-r md:border-slate-200 md:pr-4">
      <div className="mb-3 hidden px-3 md:block">
        <p className="text-sm font-semibold text-accent-strong">{course.code}</p>
        <p className="text-sm leading-5 text-slate-700">{course.name}</p>
      </div>
      <nav aria-label="Course sections" className="-mx-1 overflow-x-auto md:mx-0 md:overflow-visible">
        <ul className="flex gap-1 p-1 md:flex-col md:p-0">
          {courseSections.map((section) => {
            const Icon = icons[section.id];
            return (
              <li key={section.id} className="md:w-full">
                <NavLink
                  to={section.to(course.id)}
                  end={section.id === 'overview'}
                  className={({ isActive }) =>
                    cx(
                      'flex min-h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-md px-3 text-sm text-slate-800 md:w-full',
                      isActive ? 'bg-accent-soft font-semibold text-accent-strong' : 'hover:bg-slate-100',
                    )
                  }
                >
                  <Icon className="size-4 shrink-0" aria-hidden="true" />
                  <span>{section.label}</span>
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
