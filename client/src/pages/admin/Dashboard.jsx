import React, { useEffect, useState } from "react";
import { assets } from "../../assets/assets";
import BlogTableItem from "../../components/admin/BlogTableItem";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState({
    blogs: 0,
    comments: 0,
    drafts: 0,
    recentBlogs: [],
  });

  const { axios } = useAppContext();

  const fetchDashboard = async () => {
    try {
      const { data } = await axios.get("/api/admin/dashboard");
      data.success
        ? setDashboardData(data.dashboardData)
        : toast.error(data.message);
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  return (
    <div className="flex-1 p-4 md:p-10 bg-gray-950 text-gray-100">

      {/* ------------------ STATS CARDS ------------------ */}
      <div className="flex flex-wrap gap-4">

        {/* Blogs */}
        <div className="flex items-center gap-4 bg-gray-900/70 backdrop-blur-md 
                        border border-gray-800 p-4 min-w-58 rounded-lg shadow-lg shadow-black/40
                        cursor-pointer hover:scale-105 transition-all">
          <img src={assets.dashboard_icon_1} alt="" className="w-10 invert opacity-80" />
          <div>
            <p className="text-3xl font-semibold text-gray-100">
              {dashboardData.blogs}
            </p>
            <p className="text-gray-400 font-light">Blogs</p>
          </div>
        </div>

        {/* Comments */}
        <div className="flex items-center gap-4 bg-gray-900/70 backdrop-blur-md 
                        border border-gray-800 p-4 min-w-58 rounded-lg shadow-lg shadow-black/40
                        cursor-pointer hover:scale-105 transition-all">
          <img src={assets.dashboard_icon_2} alt="" className="w-10 invert opacity-80" />
          <div>
            <p className="text-3xl font-semibold text-gray-100">
              {dashboardData.comments}
            </p>
            <p className="text-gray-400 font-light">Comments</p>
          </div>
        </div>

        {/* Drafts */}
        <div className="flex items-center gap-4 bg-gray-900/70 backdrop-blur-md 
                        border border-gray-800 p-4 min-w-58 rounded-lg shadow-lg shadow-black/40
                        cursor-pointer hover:scale-105 transition-all">
          <img src={assets.dashboard_icon_3} alt="" className="w-10 invert opacity-80" />
          <div>
            <p className="text-3xl font-semibold text-gray-100">
              {dashboardData.drafts}
            </p>
            <p className="text-gray-400 font-light">Drafts</p>
          </div>
        </div>
      </div>

      {/* ------------------ LATEST BLOGS ------------------ */}
      <div>
        <div className="flex items-center gap-3 m-4 mt-6 text-gray-200">
          <img src={assets.dashboard_icon_4} alt="" className="w-6 invert opacity-80" />
          <p className="text-lg font-medium">Latest Blogs</p>
        </div>

        <div className="relative max-w-4xl overflow-x-auto bg-gray-900/70 
                        backdrop-blur-md border border-gray-800 shadow-xl 
                        shadow-black/40 rounded-lg scrollbar-hide">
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
              {dashboardData.recentBlogs.map((blog, index) => (
                <BlogTableItem
                  key={blog._id}
                  blog={blog}
                  index={index + 1}
                  fetchBlogs={fetchDashboard}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
