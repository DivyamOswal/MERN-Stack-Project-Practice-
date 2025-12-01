import React from 'react'

const NewsLetter = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center space-y-2 my-32">

      {/* Title */}
      <h1 className="md:text-4xl text-2xl font-semibold text-gray-100">
        Never Miss a Blog!
      </h1>

      {/* Subtitle */}
      <p className="md:text-lg text-gray-400 pb-8">
        Subscribe to get the latest blogs, tech updates and exclusive news.
      </p>

      {/* Form */}
      <form className="flex items-center justify-between max-w-2xl w-full md:h-13 h-12
                       bg-gray-900/60 backdrop-blur-md border border-gray-700
                       rounded-md overflow-hidden shadow-lg shadow-black/20">

        <input
          type="text"
          placeholder="Enter your Email"
          required
          className="h-full w-full px-3 bg-transparent text-gray-200 placeholder-gray-500
                     outline-none"
        />

        <button
          type="submit"
          className="md:px-12 px-8 h-full bg-indigo-500 hover:bg-indigo-600
                     text-white transition-all cursor-pointer
                     rounded-l-none rounded-md font-medium"
        >
          Subscribe
        </button>
      </form>

    </div>
  )
}

export default NewsLetter
