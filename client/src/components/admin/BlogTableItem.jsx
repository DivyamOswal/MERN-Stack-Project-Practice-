import React from "react";
import { assets } from "../../assets/assets";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const BlogTableItem = ({ blog, fetchBlogs, index }) => {
  const { title, createdAt, isPublished } = blog;
  const BlogDate = new Date(createdAt);

  const { axios } = useAppContext();

  // Delete the blog
  const deleteBlog = async () => {
    const confirmed = window.confirm("Are you sure you want to delete this blog?");
    if (!confirmed) return;

    try {
      const { data } = await axios.post("/api/blog/delete", { _id: blog._id });
      if (data.success) {
        toast.success(data.message);
        await fetchBlogs();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || "Something went wrong");
    }
  };

  // Publish or Unpublish
  const togglePublish = async () => {
    try {
      const { data } = await axios.post("/api/blog/toggle-publish", { _id: blog._id });
      if (data.success) {
        toast.success(data.message);
        await fetchBlogs();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || "Something went wrong");
    }
  };

  return (
    <tr className="border-y border-gray-800 bg-gray-900/50 backdrop-blur-sm">
      <td className="px-2 py-4 text-left text-gray-300">{index}</td>

      <td className="px-2 py-4 font-medium text-gray-100 text-left">
        {title}
      </td>

      <td className="px-2 py-4 hidden sm:table-cell text-gray-400">
        {BlogDate.toDateString()}
      </td>

      <td className="px-2 py-4 hidden sm:table-cell">
        <p
          className={
            isPublished
              ? "text-green-400 font-medium"
              : "text-yellow-400 font-medium"
          }
        >
          {isPublished ? "Published" : "Unpublished"}
        </p>
      </td>

      <td className="px-2 py-4 flex gap-3 text-sm">

        <button
          onClick={togglePublish}
          className="px-3 py-1 rounded bg-indigo-500/20 border border-indigo-500/40 
                     text-indigo-300 hover:bg-indigo-500/30 active:scale-95 
                     transition-all cursor-pointer"
        >
          {isPublished ? "Unpublish" : "Publish"}
        </button>

        <img
          onClick={deleteBlog}
          src={assets.cross_icon}
          className="w-6 h-6 p-1 rounded-full bg-red-500/10 border border-red-500/40 
                     hover:bg-red-500/20 hover:scale-110 transition-all cursor-pointer"
          alt="delete"
        />
      </td>
    </tr>
  );
};

export default BlogTableItem;
