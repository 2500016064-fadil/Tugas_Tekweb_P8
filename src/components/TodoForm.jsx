import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'

function TodoForm({ onAdd }) {
  const [text, setText] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    // Validasi input tidak boleh kosong
    if (text.trim() === '') {
      setError('Tugas tidak boleh kosong!')
      return
    }
    onAdd(text)
    setText('') // Kosongkan input setelah submit
    setError('')
  }

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <div className="todo-form-row">
        <input
          type="text"
          value={text}
          onChange={(e) => {
            setText(e.target.value)
            if (error) setError('')
          }}
          placeholder="Tambah tugas baru..."
          className="todo-input"
        />
        <motion.button
          type="submit"
          className="todo-add-btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Tambah
        </motion.button>
      </div>

      {/* Conditional rendering #1: error hanya muncul jika ada */}
      <AnimatePresence>
        {error && (
          <motion.p
            className="todo-error"
            initial={{ opacity: 0, y: -5, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -5, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  )
}

export default TodoForm