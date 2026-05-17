import { useState } from 'react'

export default function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!title || !description) {
      return
    }

    const newTask = {
      id: Date.now(),
      title,
      description,
      completed: false,
    }

    onAddTask(newTask)

    setTitle('')
    setDescription('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-xl shadow-md mb-6"
    >
      <div className="mb-4">
        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(event) =>
            setTitle(event.target.value)
          }
          className="w-full border p-3 rounded-lg"
        />
      </div>

      <div className="mb-4">
        <textarea
          placeholder="Task description"
          value={description}
          onChange={(event) =>
            setDescription(event.target.value)
          }
          className="w-full border p-3 rounded-lg"
        />
      </div>

      <button
        type="submit"
        className="bg-blue-600 text-white px-5 py-3 rounded-lg"
      >
        Add Task
      </button>
    </form>
  )
}