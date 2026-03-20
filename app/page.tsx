import { getTodos } from './store'
import { TodoForm } from './components/TodoForm'
import { TodoItem } from './components/TodoItem'

export default function Home() {
  const todos = getTodos()
  const completedCount = todos.filter((t) => t.completed).length

  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 dark:bg-black pt-16 px-4">
      <main className="w-full max-w-lg">
        <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50 mb-1">
          Tasks
        </h1>
        {todos.length > 0 && (
          <p className="text-sm text-zinc-500 mb-6">
            {completedCount} of {todos.length} completed
          </p>
        )}
        {todos.length === 0 && <div className="mb-6" />}

        <TodoForm />

        {todos.length === 0 ? (
          <p className="text-center text-zinc-400 py-12">
            No tasks yet. Add one above!
          </p>
        ) : (
          <ul className="bg-white dark:bg-zinc-900 rounded-xl shadow-sm border border-zinc-100 dark:border-zinc-800 px-4">
            {todos.map((todo) => (
              <TodoItem key={todo.id} todo={todo} />
            ))}
          </ul>
        )}
      </main>
    </div>
  )
}
