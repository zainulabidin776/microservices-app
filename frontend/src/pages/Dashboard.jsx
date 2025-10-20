import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Dashboard() {
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      setUser(JSON.parse(userData))
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
            >
              Logout
            </button>
          </div>

          {user && (
            <div className="bg-blue-50 p-6 rounded-lg">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Welcome, {user.firstName}!</h2>
              <div className="space-y-2 text-gray-700">
                <p><strong>Name:</strong> {user.firstName} {user.lastName}</p>
                <p><strong>Email:</strong> {user.email}</p>
              </div>
            </div>
          )}

          <div className="mt-8 grid grid-cols-3 gap-4">
            <div className="bg-blue-100 p-4 rounded-lg">
              <h3 className="font-bold text-blue-800">Profile</h3>
              <p className="text-sm text-blue-600">View your profile information</p>
            </div>
            <div className="bg-green-100 p-4 rounded-lg">
              <h3 className="font-bold text-green-800">Settings</h3>
              <p className="text-sm text-green-600">Manage your account settings</p>
            </div>
            <div className="bg-purple-100 p-4 rounded-lg">
              <h3 className="font-bold text-purple-800">Security</h3>
              <p className="text-sm text-purple-600">Update your password</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}