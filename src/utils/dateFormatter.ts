import type { Task } from '@/types/tasks'

export const dateFormatter = (date: Task) => {
  if (!date) return '--'

  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
  }).format(new Date(date.created_at))
}
