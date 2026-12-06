import { useMemo, useState } from 'react'
import type { Task } from '@entities/task'

export type Filter = 'all' | 'completed' | 'incomplete'

const INITIAL_TASKS: Task[] = [
  { id: '1', title: 'Сверстать карточку задачи', completed: true },
  { id: '2', title: 'Реализовать фильтрацию списка', completed: false },
  { id: '3', title: 'Добавить удаление задачи', completed: false },
  { id: '4', title: 'Вынести сущность в слой entities', completed: true },
]

export function useTasks(
  initial: Task[] = INITIAL_TASKS,
): {
  tasks: Task[]
  filter: Filter
  setFilter: (f: Filter) => void
  removeTask: (id: string) => void
} {
  const [allTasks, setAllTasks] = useState<Task[]>(initial)
  const [filter, setFilter] = useState<Filter>('all')

  const tasks = useMemo(() => {
    if (filter === 'completed') {
      return allTasks.filter((task) => task.completed)
    }
    if (filter === 'incomplete') {
      return allTasks.filter((task) => !task.completed)
    }
    return allTasks
  }, [allTasks, filter])

  const removeTask = (id: string) => {
    setAllTasks((prev) => prev.filter((task) => task.id !== id))
  }

  return { tasks, filter, setFilter, removeTask }
}
