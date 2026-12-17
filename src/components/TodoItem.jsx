import { motion } from 'motion/react'

function TodoItem({ todo, onToggle, onRemove }) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, x: -30, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 30, scale: 0.9 }}
      transition={{ type: 'spring', stiffness: 500, damping: 35 }}
      className="todo-item"
      whileHover={{ backgroundColor: '#f7fafc' }}
    >
      <label className="todo-checkbox-label">
        <input
          type="checkbox"
          checked={todo.done}
          onChange={() => onToggle(todo.id)}
          className="todo-checkbox"
        />
        {/* Conditional rendering #3: class 'done' untuk coret teks */}
        <span className={`todo-text ${todo.done ? 'done' : ''}`}>
          {todo.text}
        </span>
      </label>
      <motion.button
        onClick={() => onRemove(todo.id)}
        className="todo-delete-btn"
        whileHover={{ scale: 1.1, backgroundColor: '#fed7d7' }}
        whileTap={{ scale: 0.9 }}
      >
        Hapus
      </motion.button>
    </motion.li>
  )
}

export default TodoItem