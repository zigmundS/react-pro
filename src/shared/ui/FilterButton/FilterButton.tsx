import type { ButtonHTMLAttributes, ReactNode } from 'react'
import styles from './FilterButton.module.css'

interface FilterButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'type'> {
  active?: boolean
  children: ReactNode
}

export function FilterButton({
  active = false,
  className,
  children,
  ...rest
}: FilterButtonProps) {
  return (
    <button
      type="button"
      className={className ? `${styles.filter} ${className}` : styles.filter}
      aria-pressed={active}
      {...rest}
    >
      {children}
    </button>
  )
}
