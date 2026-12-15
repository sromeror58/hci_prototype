import type { Deadline } from '../data/types';

export function formatDeadline(deadline: Deadline): string {
  return `${deadline.dateLabel}, ${deadline.timeLabel}`;
}
