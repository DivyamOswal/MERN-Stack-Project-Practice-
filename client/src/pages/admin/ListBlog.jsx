import React, { useEffect, useState } from "react";
import BlogTableItem from "../../components/admin/BlogTableItem";
import toast from "react-hot-toast";
import { useAppContext } from "../../context/AppContext";

const ListBlog = () => {
  const [blogs, setBlogs] = useState([]);
  const { axios } = useAppContext();

  const fetchBlogs = async () => {
    try {
      const { data } = await axios.get("/api/admin/blogs");
      data.success ? setBlogs(data.blogs) : toast.error(data.message);
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <div className="flex-1 pt-5 px-5 sm:pt-12 sm:pl-16 bg-gray-950 text-gray-100">

      <h1 className="text-xl font-semibold mb-2">All Blogs</h1>

      <div
        className="relative h-4/5 mt-4 max-w-4xl overflow-x-auto 
                   bg-gray-900/70 backdrop-blur-md 
                   border border-gray-800 shadow-xl shadow-black/40
                   rounded-lg scrollbar-hide"
      >
        <table className="w-full text-sm text-gray-300">
          <thead className="text-xs uppercase bg-gray-900/80 text-gray-400">
            <tr>
              <th scope="col" className="px-2 py-4 xl:px-6">#</th>
              <th scope="col" className="px-2 py-4">Blog Title</th>
              <th scope="col" className="px-2 py-4 max-sm:hidden">Date</th>
              <th scope="col" className="px-2 py-4 max-sm:hidden">Status</th>
              <th scope="col" className="px-2 py-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {blogs.map((blog, index) => (
              <BlogTableItem
                key={blog._id}
                blog={blog}
                fetchBlogs={fetchBlogs}
                index={index + 1}
              />
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default ListBlog;
