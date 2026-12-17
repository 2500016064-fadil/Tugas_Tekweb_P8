import { useState } from 'react'
import { motion } from 'motion/react'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import './App.css'

function App() {
  // 🎯 State utama (lifting state up) — dikelola di App
  const [todos, setTodos] = useState([
    { id: 1, text: 'Belajar React', done: false },
    { id: 2, text: 'Mengerjakan praktikum', done: false },
  ])
  const [filter, setFilter] = useState('all') // 'all' | 'active' | 'done'

  // Tambah todo — dipanggil dari TodoForm via props
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text: text.trim(),
      done: false,
    }
    setTodos((prev) => [...prev, newTodo])
  }

  // Toggle done — dipanggil dari TodoItem
  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    )
  }

  // Hapus todo — dipanggil dari TodoItem
  const removeTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  // Statistik
  const totalCount = todos.length
  const doneCount = todos.filter((t) => t.done).length
  const activeCount = totalCount - doneCount

  // Filter list berdasarkan state filter
  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.done
    if (filter === 'done') return todo.done
    return true
  })

  const filterButtons = [
    { key: 'all', label: 'Semua', count: totalCount },
    { key: 'active', label: 'Aktif', count: activeCount },
    { key: 'done', label: 'Selesai', count: doneCount },
  ]

  return (
    <div className="app-container">
      <motion.div
        className="app-card"
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <motion.h1
          className="app-title"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15, duration: 0.4 }}
        >
          📝 To-Do List
        </motion.h1>

        <motion.p
          className="app-subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25, duration: 0.4 }}
        >
          {doneCount} dari {totalCount} tugas selesai
        </motion.p>

        <TodoForm onAdd={addTodo} />

        {/* Filter dengan animasi hover/tap */}
        <div className="filter-bar">
          {filterButtons.map((btn) => (
            <motion.button
              key={btn.key}
              onClick={() => setFilter(btn.key)}
              className={`filter-btn ${filter === btn.key ? 'active' : ''}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              layout
            >
              {btn.label} ({btn.count})
            </motion.button>
          ))}
        </div>

        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onRemove={removeTodo}
        />
      </motion.div>
    </div>
  )
}

export default App