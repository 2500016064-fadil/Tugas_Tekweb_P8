import { AnimatePresence, motion } from 'motion/react'
import TodoItem from './TodoItem'

function TodoList({ todos, onToggle, onRemove }) {
  // Conditional rendering #2: pesan kosong
  if (todos.length === 0) {
    return (
      <motion.p
        className="todo-empty"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        Belum ada tugas 🎉
      </motion.p>
    )
  }

  return (
    <motion.ul className="todo-list" layout>
      {/* AnimatePresence agar animasi keluar (exit) berjalan saat item dihapus */}
      <AnimatePresence initial={false}>
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onRemove={onRemove}
          />
        ))}
      </AnimatePresence>
    </motion.ul>
  )
}

export default TodoList
