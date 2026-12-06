import { TaskCard } from '@entities/task'
import { FilterButton } from '@shared/ui'
import { useTasks } from '../model'
import type { Filter } from '../model'
import styles from './TaskList.module.css'

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'Все' },
  { value: 'incomplete', label: 'Незавершённые' },
  { value: 'completed', label: 'Завершённые' },
]

export function TaskList() {
  const { tasks, filter, setFilter, removeTask } = useTasks()

  return (
    <section className={styles.list}>
      <div className={styles.toolbar} role="group" aria-label="Фильтр по статусу">
        {FILTERS.map(({ value, label }) => (
          <FilterButton
            key={value}
            active={filter === value}
            onClick={() => setFilter(value)}
          >
            {label}
          </FilterButton>
        ))}
      </div>

      {tasks.length === 0 ? (
        <p className={styles.empty}>Задач нет</p>
      ) : (
        <ul className={styles.items}>
          {tasks.map((task) => (
            <li key={task.id} className={styles.item}>
              <TaskCard task={task} />
              <button
                type="button"
                className={styles.remove}
                aria-label={`Удалить задачу «${task.title}»`}
                onClick={() => removeTask(task.id)}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
