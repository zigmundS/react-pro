import type { Task } from '../model'
import styles from './TaskCard.module.css'

interface TaskCardProps {
  task: Task
}

export function TaskCard({ task }: TaskCardProps) {
  const { title, completed } = task

  return (
    <article
      className={styles.card}
      data-completed={completed}
      aria-label={`${title}, ${completed ? 'выполнена' : 'не выполнена'}`}
    >
      <span className={styles.status} aria-hidden="true">
        {completed ? '✓' : '○'}
      </span>
      <span className={styles.title}>{title}</span>
      <span className={styles.badge}>{completed ? 'Выполнена' : 'В работе'}</span>
    </article>
  )
}
