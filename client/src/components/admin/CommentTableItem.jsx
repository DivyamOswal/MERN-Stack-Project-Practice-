import React from "react";
import { assets } from "../../assets/assets";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const CommentTableItem = ({ comment, fetchComments }) => {
  const { axios } = useAppContext();
  const { blog, createdAt, _id } = comment;
  const BlogDate = new Date(createdAt);

  // Approve Comment
  const approveComment = async () => {
    try {
      const { data } = await axios.post("/api/admin/approve-comment", { id: _id });
      if (data.success) {
        toast.success(data.message);
        fetchComments();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Delete Comment
  const deleteComment = async () => {
    try {
      const confirm = window.confirm("Are you sure you want to delete this comment");
      if (!confirm) return;

      const { data } = await axios.post("/api/admin/delete-comment", { id: _id });
      if (data.success) {
        toast.success(data.message);
        fetchComments();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <tr className="bg-gray-900/50 backdrop-blur-sm border-y border-gray-800">
      <td className="pl-6 py-4 align-top">
        <b className="font-medium text-gray-200">Blog</b> :{" "}
        <span className="text-gray-100">{blog.title}</span>
        <br />
        <br />
        <b className="font-medium text-gray-200">Name</b> :{" "}
        <span className="text-gray-300">{comment.name}</span>
        <br />
        <b className="font-medium text-gray-200">Comments</b> :{" "}
        <span className="text-gray-300">{comment.content}</span>
      </td>

      <td className="px-6 py-4 max-sm:hidden text-gray-400 border-y border-gray-800">
        {BlogDate.toLocaleDateString()}
      </td>

      <td className="px-6 py-4 border-y border-gray-800">
        <div className="inline-flex items-center gap-4">
          {!comment.isApproved ? (
            <img
              onClick={approveComment}
              src={assets.tick_icon}
              alt="Approve"
              className="w-5 p-1 rounded-full bg-green-500/10 border border-green-500/40
                         hover:bg-green-500/30 hover:scale-110 transition-all cursor-pointer"
            />
          ) : (
            <p className="text-xs border border-green-500 bg-green-500/10 text-green-300 rounded-full px-3 py-1">
              Approved
            </p>
          )}

          <img
            onClick={deleteComment}
            src={assets.bin_icon}
            alt="Delete"
            className="w-5 p-1 rounded-full bg-red-500/10 border border-red-500/40
                       hover:bg-red-500/30 hover:scale-110 transition-all cursor-pointer"
          />
        </div>
      </td>
    </tr>
  );
};

export default CommentTableItem;
