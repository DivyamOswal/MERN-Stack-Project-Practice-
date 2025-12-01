import React, { useEffect, useRef, useState } from "react";
import { assets, blogCategories } from "../../assets/assets";
import Quill from "quill";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";
import { parse } from "marked";

const AddBlog = () => {
  const { axios } = useAppContext();
  const [isAdding, setIsAdding] = useState(false);
  const [loading, setLoading] = useState(false);

  const editorRef = useRef(null);
  const quillRef = useRef(null);
  const [image, setImage] = useState(false);
  const [title, setTitle] = useState("");
  const [subTitle, setSubTitle] = useState("");
  const [category, setCategory] = useState("Startup");
  const [isPublished, setIsPublished] = useState(false);

  // Generate the blog content with AI
  const generateContent = async () => {
    if (!title) return toast.error("Please enter a title");
    try {
      setLoading(true);
      const { data } = await axios.post("/api/blog/generate", { prompt: title });
      if (data.success) {
        quillRef.current.root.innerHTML = parse(data.content);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Store the data into database
  const onSubmitHandler = async (e) => {
    try {
      e.preventDefault();
      setIsAdding(true);

      const blog = {
        title,
        subTitle,
        description: quillRef.current.root.innerHTML,
        category,
        isPublished,
      };

      const formData = new FormData();
      formData.append("blog", JSON.stringify(blog));
      formData.append("image", image);

      const { data } = await axios.post("/api/blog/add", formData);
      if (data.success) {
        toast.success(data.message);
        setImage(false);
        setTitle("");
        quillRef.current.root.innerHTML = "";
        setCategory("Startup");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsAdding(false);
    }
  };

  useEffect(() => {
    // Initiate Quill only once
    if (!quillRef.current && editorRef.current) {
      quillRef.current = new Quill(editorRef.current, { theme: "snow" });
    }
  }, []);

  return (
    <form
      onSubmit={onSubmitHandler}
      className="flex-1 h-full overflow-scroll bg-gray-950 text-gray-200"
    >
      <div className="w-full max-w-3xl p-4 md:p-10 sm:m-10 rounded-xl 
                      bg-gray-900/70 backdrop-blur-md 
                      border border-gray-800 shadow-xl shadow-black/40">
        {/* Thumbnail */}
        <p className="text-sm text-gray-300">Upload thumbnail</p>
        <label htmlFor="image">
          <img
            src={!image ? assets.upload_area : URL.createObjectURL(image)}
            alt=""
            className="mt-2 h-16 rounded cursor-pointer object-cover border border-dashed border-gray-700 bg-gray-800/60"
          />
          <input
            onChange={(e) => setImage(e.target.files[0])}
            type="file"
            id="image"
            hidden
            required
          />
        </label>

        {/* Title */}
        <p className="mt-4 text-sm text-gray-300">Blog title</p>
        <input
          type="text"
          placeholder="Type here"
          required
          className="w-full max-w-lg mt-2 p-2 rounded 
                     bg-gray-900 border border-gray-700 
                     outline-none text-gray-100 placeholder-gray-500
                     focus:border-indigo-400 transition"
          onChange={(e) => setTitle(e.target.value)}
          value={title}
        />

        {/* Subtitle */}
        <p className="mt-4 text-sm text-gray-300">Sub title</p>
        <input
          type="text"
          placeholder="Type here"
          required
          className="w-full max-w-lg mt-2 p-2 rounded 
                     bg-gray-900 border border-gray-700 
                     outline-none text-gray-100 placeholder-gray-500
                     focus:border-indigo-400 transition"
          onChange={(e) => setSubTitle(e.target.value)}
          value={subTitle}
        />

        {/* Description / Quill */}
        <p className="mt-4 text-sm text-gray-300">Blog Description</p>
        <div className="max-w-lg h-74 pb-6 sm:pb-10 pt-2 relative">
          <div
            ref={editorRef}
            className="bg-gray-900 text-gray-100 border border-gray-700 rounded"
          ></div>

          {loading && (
            <div className="absolute right-0 top-0 bottom-0 left-0 flex items-center justify-center bg-black/40 mt-2 rounded">
              <div className="w-8 h-8 rounded-full border-2 border-gray-600 border-t-indigo-400 animate-spin"></div>
            </div>
          )}

          <button
            disabled={loading}
            type="button"
            onClick={generateContent}
            className="absolute bottom-1 right-2 ml-2 text-xs text-white 
                       bg-indigo-500/90 px-4 py-1.5 rounded 
                       hover:bg-indigo-600 disabled:opacity-70
                       cursor-pointer flex items-center gap-1"
          >
            Generate with AI
            <img src={assets.ai} alt="" className="w-4 h-4" />
          </button>
        </div>

        {/* Category */}
        <p className="mt-4 text-sm text-gray-300">Blog Category</p>
        <select
          onChange={(e) => setCategory(e.target.value)}
          value={category}
          className="mt-2 px-3 py-2 rounded bg-gray-900 border border-gray-700 
                     text-gray-200 outline-none focus:border-indigo-400 transition"
        >
          <option value="">Select Category</option>
          {blogCategories.map((item, index) => {
            return (
              <option key={index} value={item}>
                {item}
              </option>
            );
          })}
        </select>

        {/* Publish toggle */}
        <div className="flex gap-2 mt-4 items-center">
          <p className="text-sm text-gray-300">Publish Now</p>
          <input
            type="checkbox"
            checked={isPublished}
            className="scale-125 cursor-pointer accent-indigo-500"
            onChange={(e) => setIsPublished(e.target.checked)}
          />
        </div>

        {/* Submit */}
        <button
          disabled={isAdding}
          type="submit"
          className="mt-8 w-40 h-10 rounded text-sm 
                     bg-indigo-500 hover:bg-indigo-600 
                     text-white cursor-pointer
                     disabled:opacity-70 disabled:cursor-not-allowed
                     transition-all shadow-md shadow-indigo-500/30"
        >
          {isAdding ? "Adding..." : "Add Blog"}
        </button>
      </div>
    </form>
  );
};

export default AddBlog;
