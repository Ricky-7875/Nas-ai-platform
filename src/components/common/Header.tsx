import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className="bg-white shadow">
      <div className="container mx-auto px-4 py-4">
        <nav className="flex justify-between items-center">
          <Link to="/" className="text-xl font-bold text-blue-600">
            NAS AI Platform
          </Link>
          <div className="space-x-4">
            <Link to="/" className="text-gray-600 hover:text-blue-600">
              首页
            </Link>
            <Link to="/dashboard" className="text-gray-600 hover:text-blue-600">
              仪表盘
            </Link>
          </div>
        </nav>
      </div>
    </header>
  )
}
