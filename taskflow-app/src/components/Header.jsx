import { Link } from 'react-router'

export default function Header() {
  return (
    <header className="bg-white shadow-md">
      <div className="max-w-6xl mx-auto px-6 py-5 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">
          TaskFlow
        </h1>

        <nav>
          <ul className="flex gap-6 text-gray-700">
            <li>
              <Link to="/">Home</Link>
            </li>

            <li>
              <Link to="/tasks">Tasks</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}