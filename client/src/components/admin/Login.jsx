import React, { useState } from 'react'
import { useAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'

const Login = () => {
  const { axios, setToken } = useAppContext()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const { data } = await axios.post('/api/admin/login', { email, password })
      if (data.success) {
        setToken(data.token)
        localStorage.setItem('token', data.token)
        axios.defaults.headers.common['Authorization'] = data.token
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <div className="flex items-center justify-center h-screen bg-gray-950">

      <div className="w-full max-w-sm p-6 mx-6 rounded-xl
                      bg-gray-900/60 backdrop-blur-md 
                      border border-gray-700 shadow-xl shadow-black/40">

        <div className="flex flex-col items-center text-center text-gray-300">

          {/* Title */}
          <h1 className="text-3xl font-bold mb-2 text-gray-100">
            <span className="text-indigo-400">Admin</span> Login
          </h1>
          <p className="text-sm text-gray-400">
            Enter your credentials to access the admin portal
          </p>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="mt-8 w-full text-gray-300"
          >
            <div className="flex flex-col mb-6">
              <label className="text-sm text-gray-400 mb-1">Email</label>
              <input
                onChange={e => setEmail(e.target.value)}
                value={email}
                type="email"
                required
                placeholder="Enter your Email"
                className="bg-transparent border-b-2 border-gray-700
                           focus:border-indigo-400 transition
                           p-2 outline-none text-gray-200"
              />
            </div>

            <div className="flex flex-col mb-8">
              <label className="text-sm text-gray-400 mb-1">Password</label>
              <input
                onChange={e => setPassword(e.target.value)}
                value={password}
                type="password"
                required
                placeholder="Enter your Password"
                className="bg-transparent border-b-2 border-gray-700
                           focus:border-indigo-400 transition
                           p-2 outline-none text-gray-200"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 font-medium bg-indigo-500 hover:bg-indigo-600
                         text-white rounded-md cursor-pointer
                         transition-all shadow-md shadow-indigo-500/25"
            >
              Login
            </button>
          </form>
        </div>
      </div>

    </div>
  )
}

export default Login
