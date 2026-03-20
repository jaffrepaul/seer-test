'use client'

import { useRef } from 'react'
import { addTodoAction } from '../actions'

export function TodoForm() {
  const ref = useRef<HTMLFormElement>(null)

  async function action(formData: FormData) {
    await addTodoAction(formData)
    ref.current?.reset()
  }

  return (
    <form ref={ref} action={action} className="flex gap-2 mb-6">
      <input
        name="text"
        type="text"
        required
        placeholder="Add a new task..."
        className="flex-1 px-4 py-2 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:bg-zinc-800 dark:border-zinc-600 dark:text-white dark:placeholder-zinc-400"
      />
      <button
        type="submit"
        className="px-4 py-2 bg-zinc-900 text-white rounded-lg hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300 transition-colors"
      >
        Add
      </button>
    </form>
  )
}
