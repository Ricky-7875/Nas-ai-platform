import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="text-center py-12">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">
        欢迎使用 NAS AI 应用平台
      </h1>
      <p className="text-gray-600 mb-8">
        统一管理您的家庭 AI 应用，随时随地安全访问
      </p>
      <Link
        to="/dashboard"
        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
      >
        进入仪表盘
      </Link>
    </div>
  )
}
