'use client'

import { toggleTodoAction, deleteTodoAction } from '../actions'
import type { Todo } from '../store'

export function TodoItem({ todo }: { todo: Todo }) {
  return (
    <li className="flex items-center gap-3 py-3 border-b border-zinc-100 dark:border-zinc-800 last:border-0">
      <form action={toggleTodoAction.bind(null, todo.id)}>
        <button
          type="submit"
          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
            todo.completed
              ? 'bg-zinc-900 border-zinc-900 dark:bg-zinc-100 dark:border-zinc-100'
              : 'border-zinc-300 dark:border-zinc-600 hover:border-zinc-500'
          }`}
          aria-label={todo.completed ? 'Mark incomplete' : 'Mark complete'}
        >
          {todo.completed && (
            <svg
              className="w-3 h-3 text-white dark:text-zinc-900"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M5 13l4 4L19 7"
              />
            </svg>
          )}
        </button>
      </form>

      <span
        className={`flex-1 text-base ${
          todo.completed
            ? 'line-through text-zinc-400'
            : 'text-zinc-900 dark:text-zinc-50'
        }`}
      >
        {todo.text}
      </span>

      <form action={deleteTodoAction.bind(null, todo.id)}>
        <button
          type="submit"
          className="text-zinc-400 hover:text-red-500 transition-colors"
          aria-label="Delete task"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </form>
    </li>
  )
}
