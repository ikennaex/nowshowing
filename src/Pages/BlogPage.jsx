import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { baseUrl } from "../baseUrl";
import Loader from "../Components/Loader";
import AdvertDisplay from "../Components/AdvertDisplay";
import { Eye } from "lucide-react";

const BlogPage = () => {
  const [fetchedBlogPosts, setBlogPosts] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogPosts = async () => {
      try {
        const response = await axios.get(`${baseUrl}blog`);
        setBlogPosts(response.data);
        console.log(response.data);
      } catch (err) {
        setError("Failed to fetch movies");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogPosts();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="bg-black text-white p-9 py-1 fade-in">
      <AdvertDisplay />
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-8 mt-5">
        {fetchedBlogPosts.length > 0
          ? "Latest Posts"
          : error || "No posts found"}
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {fetchedBlogPosts
          .slice()
          .reverse()
          .map((post) => (
            <Link to={`/blog/${post._id}`} key={post._id}>
              <div className="bg-zinc-900 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition flex flex-col h-full">
                {/* Image */}
                <img
                  className="h-48 w-full object-cover"
                  src={post.img}
                  alt={post.title}
                />

                {/* Content */}
                <div className="p-4 flex flex-col flex-grow">
                  <h2 className="text-lg font-semibold text-white mb-2 line-clamp-2">
                    {post.title}
                  </h2>
                  <p className="text-sm text-gray-400 mb-2">By {post.author}</p>
                  <p className="text-gray-300 text-sm line-clamp-3 flex-grow">
                    {post.content}
                  </p>

                  {/* Footer */}
                  <div className="flex items-center justify-between text-gray-400 text-sm mt-4">
                    <span className="flex items-center gap-1">
                      <Eye className="h-4 w-4" /> {post.views}
                    </span>
                    <span>
                      {new Date(post.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
      </div>
    </div>
  );
};

export default BlogPage;
