import { useEffect, useState } from 'react'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import {
  addTask,
  deleteTask,
  toggleTask,
  fetchTasks,
} from '../features/tasks/tasksSlice'

export default function TasksPage() {
  const dispatch = useAppDispatch()
  const { tasks, loading } = useAppSelector(
    state => state.tasks
  )

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  useEffect(() => {
    dispatch(fetchTasks())
  }, [dispatch])

  const handleAdd = () => {
    if (!title.trim() || !description.trim()) return

    dispatch(
      addTask({
        id: Date.now(),
        title,
        description,
        completed: false,
      })
    )

    setTitle('')
    setDescription('')
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">
        My Tasks
      </h2>

      {loading && (
        <p className="text-blue-500 mb-2">
          Loading tasks...
        </p>
      )}

      <div className="bg-white p-4 shadow mb-4 space-y-2">
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Task title"
          className="border p-2 w-full"
        />

        <textarea
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="Task description"
          className="border p-2 w-full"
        />

        <button
          onClick={handleAdd}
          className="bg-blue-600 text-white px-4 py-2"
        >
          Add Task
        </button>
      </div>

      <div className="space-y-3">
        {tasks.map(task => (
          <div
            key={task.id}
            className="bg-white p-4 shadow flex justify-between"
          >
            <div>
              <h3
                className={
                  task.completed
                    ? 'line-through text-gray-400'
                    : ''
                }
              >
                {task.title}
              </h3>

              <p className="text-sm text-gray-500">
                {task.description}
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() =>
                  dispatch(toggleTask(task.id))
                }
                className="bg-green-500 text-white px-3 py-1"
              >
                Done
              </button>

              <button
                onClick={() =>
                  dispatch(deleteTask(task.id))
                }
                className="bg-red-500 text-white px-3 py-1"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}