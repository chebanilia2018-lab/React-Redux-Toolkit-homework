export default function TaskCard({
  task,
  onDelete,
  onToggle,
}) {
  return (
    <div className="bg-white p-5 rounded-xl shadow-md flex justify-between items-center">
      <div>
        <h3 className={`text-lg font-semibold ${
          task.completed
            ? 'line-through text-gray-400'
            : 'text-black'
        }`}>
          {task.title}
        </h3>

        <p className="text-sm text-gray-500 mt-1">
          {task.description}
        </p>
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => onToggle(task.id)}
          className="bg-green-500 text-white px-4 py-2 rounded-lg"
        >
          Done
        </button>

        <button
          onClick={() => onDelete(task.id)}
          className="bg-red-500 text-white px-4 py-2 rounded-lg"
        >
          Delete
        </button>
      </div>
    </div>
  )
}