export type Todo = {
  id: string
  text: string
  completed: boolean
}

// Module-level singleton — persists for the lifetime of the server process
const todos: Todo[] = []

export function getTodos(): Todo[] {
  return todos
}

export function addTodo(text: string): void {
  todos.push({ id: crypto.randomUUID(), text, completed: false })
}

export function toggleTodo(id: string): void {
  const todo = todos.find((t) => t.id === id)
  if (todo) todo.completed = !todo.completed
}

export function deleteTodo(id: string): void {
  const index = todos.findIndex((t) => t.id === id)
  if (index !== -1) todos.splice(index, 1)
}
