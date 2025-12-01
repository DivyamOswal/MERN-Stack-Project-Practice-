import React from 'react'

const Loader = () => {
  return (
    <div className="flex justify-center items-center h-screen bg-transparent">
      <div className="h-16 w-16 rounded-full border-4 border-gray-700 border-t-indigo-400 animate-spin shadow-[0_0_20px_rgba(99,102,241,0.4)]"></div>
    </div>
  )
}

export default Loader
