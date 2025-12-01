import React from 'react'
import { useNavigate } from 'react-router-dom'

const BlogCard = ({ blog }) => {
    const { title, description, category, image, _id } = blog
    const navigate = useNavigate()

    return (
        <div
            onClick={() => navigate(`/blog/${_id}`)}
            className="w-full rounded-xl overflow-hidden bg-gray-900/60 backdrop-blur-md border border-gray-700 hover:border-indigo-500 hover:shadow-lg hover:shadow-indigo-500/20 duration-300 cursor-pointer"
        >
            <img src={image} className="aspect-video object-cover" alt="" />

            <span className="ml-5 mt-4 px-3 py-1 inline-block bg-indigo-500/20 text-indigo-400 rounded-full text-xs">
                {category}
            </span>

            <div className="p-5">
                <h5 className="mb-2 font-semibold text-white">{title}</h5>
                <p
                    className="mb-3 text-xs text-gray-300"
                    dangerouslySetInnerHTML={{ "__html": description.slice(0, 80) }}
                ></p>
            </div>
        </div>
    )
}

export default BlogCard
