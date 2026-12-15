import { useParams } from 'react-router-dom';
import { getCourse } from '../data/courses';
import type { Course } from '../data/types';

export function useRouteCourse(): Course | undefined {
  const { courseId } = useParams();
  return getCourse(courseId);
}
